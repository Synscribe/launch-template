#!/usr/bin/env python3
"""Turn a cloned footer into a snippet whose brand is entirely variables.

Reads the JSON that clone-footer.js prints and writes a self-contained HTML
partial where:

  the company name   -> {{COMPANY}}
  every colour       -> var(--ground|--ink|--ink-2|--line|--accent)
  every image/logo   -> a slot div on var(--img-*), never the reference's file
  every font family  -> var(--sans) / var(--display)

So the snippet drops into any project, reads that project's design guide, and
comes out wearing its brand. Nothing of the reference's identity travels: the
MECHANISM is the thing being copied, and a literal hex or a logo file left in
one of these is the reference's brand shipping into the next client's build.

  templatise-footer.py <clone.json> <out.html> [--brand Name] [--slug slug]
"""
import json
import math
import re


def html_escape(v):
    return (str(v or "").replace("&", "&amp;").replace('"', "&quot;")
            .replace("<", "&lt;"))
import sys
from pathlib import Path


def luminance(rgb):
    r, g, b = [c / 255 for c in rgb[:3]]
    f = lambda c: c / 12.92 if c <= 0.03928 else ((c + 0.055) / 1.055) ** 2.4
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b)


def over(fg, bg):
    """Composite fg onto bg using fg's alpha.

    Without this, rgba(255,255,255,0.5) and rgb(255,255,255) have identical
    luminance, so sorting text colours by contrast was arbitrary between them
    and getfernand's dim 50%-white became --ink while full white became
    --ink-2. Alpha is not decoration: it IS the colour a reader sees.
    """
    a = fg[3] if len(fg) > 3 else 1.0
    return tuple(fg[i] * a + bg[i] * (1 - a) for i in range(3)) + (1.0,)


def contrast(fg, bg):
    l1, l2 = luminance(over(fg, bg)), luminance(bg)
    hi, lo = max(l1, l2), min(l1, l2)
    return (hi + 0.05) / (lo + 0.05)


def _nums(body):
    """Every number in a colour function body, either syntax, alpha last.

    Tailwind 3 emits `rgb(111 108 91/var(--tw-text-opacity,1))` — the alpha
    slot is itself a variable. Returning [] on the first thing that is not a
    number meant every Tailwind colour was skipped, which was all six of
    getnudge.info's leftovers. Non-numeric tokens are dropped instead, and
    tw-opacity defaults to 1 anyway, so the three channels are enough.
    """
    body = re.sub(r"var\([^)]*\)", " ", body)
    body = body.replace("/", " ").replace("%", " ")
    out = []
    for x in re.split(r"[,\s]+", body.strip()):
        if not x:
            continue
        try:
            out.append(float(x))
        except ValueError:
            continue
    return out


def oklab_to_srgb(L, A, B, alpha=1.0):
    """Oklab to sRGB 0-255.

    trove.quest reports its footer colours as oklab(), which parse() did not
    understand, so the colour list came back empty, the snap had no anchors and
    returned silently with 39 literals left in the clone. Tailwind 4 and most
    sites built in 2026 emit oklch, so a tokeniser that only speaks rgb/hex
    quietly fails on the modern half of the web.
    """
    l_ = L + 0.3963377774 * A + 0.2158037573 * B
    m_ = L - 0.1055613458 * A - 0.0638541728 * B
    s_ = L - 0.0894841775 * A - 1.2914855480 * B
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    lin = (
        4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
        -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
        -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s,
    )
    def g(c):
        c = max(0.0, min(1.0, c))
        c = 1.055 * (c ** (1 / 2.4)) - 0.055 if c > 0.0031308 else 12.92 * c
        return round(c * 255)
    return (g(lin[0]), g(lin[1]), g(lin[2]), alpha)


def parse(c):
    c = (c or "").strip()
    m = re.match(r"rgba?\(([^)]+)\)", c)
    if m:
        p = _nums(m.group(1))
        if len(p) < 3:
            return None
        a = p[3] if len(p) > 3 else 1.0
        return (p[0], p[1], p[2], a / 100.0 if a > 1.0 else a)
    m = re.match(r"hsla?\(([^)]+)\)", c)
    if m:
        p = _nums(m.group(1))
        if len(p) < 3:
            return None
        a = p[3] if len(p) > 3 else 1.0
        return hsl_to_rgb(p[0], p[1], p[2], a / 100.0 if a > 1.0 else a)
    m = re.match(r"okla(?:b)\(([^)]+)\)", c)
    if m:
        p = _nums(m.group(1))
        if len(p) < 3:
            return None
        a = p[3] if len(p) > 3 else 1.0
        L = p[0] / 100.0 if p[0] > 1.5 else p[0]
        return oklab_to_srgb(L, p[1], p[2], a / 100.0 if a > 1.0 else a)
    m = re.match(r"oklch\(([^)]+)\)", c)
    if m:
        p = _nums(m.group(1))
        if len(p) < 3:
            return None
        a = p[3] if len(p) > 3 else 1.0
        L = p[0] / 100.0 if p[0] > 1.5 else p[0]
        h = math.radians(p[2])
        return oklab_to_srgb(L, p[1] * math.cos(h), p[1] * math.sin(h),
                             a / 100.0 if a > 1.0 else a)
    if c.startswith("#"):
        return hex_to_rgb(c[1:])
    return None


def saturation(rgb):
    r, g, b = rgb[0] / 255, rgb[1] / 255, rgb[2] / 255
    mx, mn = max(r, g, b), min(r, g, b)
    return 0 if mx == 0 else (mx - mn) / mx


def to_hex(value):
    """rgb()/rgba() as the hex a :root default is normally written in.

    A colour carrying real transparency keeps its original form — flattening it
    to hex would silently drop the alpha and paint a see-through overlay solid.
    """
    rgb = parse(value)
    if not rgb:
        return None
    r, g, b, a = rgb
    if a is not None and a < 0.999:
        return value.strip()
    return "#%02x%02x%02x" % (int(round(r)), int(round(g)), int(round(b)))


def map_colours(colours, footer_bg):
    """Give every distinct colour its OWN variable, defaulting to its own value.

    This used to sort colours into six roles — ground, ground-2, ink, ink-2,
    line, accent — and rewrite every measured colour as one of those. On a
    footer with six colours that is tidy. On withotter.com, which has
    fourteen, it was destruction: the dark green card and the mint accent both
    became --ink-2, the heading colour became --ink, which resolved to white,
    and the result was white text on a mint card where the reference has white
    on dark green. The footer was unreadable and the cause was the templating,
    not the copying.

    One variable per colour keeps the reference's design intact and still gives
    a brand guide exactly what it needs: a one-to-one list to map across. The
    role is recorded as a comment beside each so whoever maps them knows what
    each one does.
    """
    mapping, roles = {}, {}
    bg = parse(footer_bg) or (255, 255, 255, 1)

    # Every measured colour gets a plain numbered variable. --ground is NOT
    # handed out here: it names the surface the footer sits on, and when a
    # footer's own background is transparent the most-used colour is its TEXT —
    # which is how pengon.dev, a deep blue footer, ended up with a white ground
    # and white type on it.
    ordered = []
    fb = (footer_bg or "").strip()
    if fb and fb not in ("rgba(0, 0, 0, 0)", "transparent"):
        ordered.append({"value": fb, "role": "the footer's own surface", "n": 10 ** 6})
    for c in sorted(colours, key=lambda c: -c.get("n", 0)):
        if c["value"].strip() not in [o["value"] for o in ordered]:
            ordered.append(c)

    for i, c in enumerate(ordered):
        value = c["value"].strip()
        token = f"--c{i + 1}"
        mapping[value] = token
        rgb = parse(value)
        note = c.get("role", "colour")
        if rgb and contrast(rgb, bg) >= 4.5 and note == "text":
            note = "text (passes contrast on the ground)"
        roles[token] = note
    return mapping, roles


def hexify(css, mapping):
    """Rewrite every mapped colour literal in the CSS as its token.

    Both the rgb() form the browser reports and the hex form the stylesheet may
    have carried, because a rule's cssText keeps whichever the author wrote.
    """
    for value, token in mapping.items():
        rgb = parse(value)
        forms = {value}
        if rgb:
            r, g, b, a = rgb
            forms.add(f"rgb({int(r)}, {int(g)}, {int(b)})")
            forms.add(f"rgba({int(r)}, {int(g)}, {int(b)}, {a})")
            forms.add("#%02x%02x%02x" % (int(r), int(g), int(b)))
            forms.add("#%02X%02X%02X" % (int(r), int(g), int(b)))
        for f in forms:
            css = css.replace(f, f"var({token})")
    return css


HEXR = re.compile(r"#([0-9a-fA-F]{3,8})\b")
FUNCR = re.compile(r"\b(rgba?|hsla?|oklab|oklch|lab|lch)\(((?:[^()]|\([^()]*\))*)\)")


def hex_to_rgb(h):
    if len(h) in (3, 4):
        h = "".join(c * 2 for c in h)
    if len(h) < 6:
        return None
    r, g, b = int(h[0:2], 16), int(h[2:4], 16), int(h[4:6], 16)
    a = int(h[6:8], 16) / 255 if len(h) >= 8 else 1.0
    return (r, g, b, a)


def hsl_to_rgb(h, s, l, a=1.0):
    h = (h % 360) / 360.0
    s, l = s / 100.0, l / 100.0
    if s == 0:
        v = l * 255
        return (v, v, v, a)
    q = l * (1 + s) if l < 0.5 else l + s - l * s
    pp = 2 * l - q
    def hue(tt):
        tt = tt % 1.0
        if tt < 1 / 6: return pp + (q - pp) * 6 * tt
        if tt < 1 / 2: return q
        if tt < 2 / 3: return pp + (q - pp) * (2 / 3 - tt) * 6
        return pp
    return (hue(h + 1 / 3) * 255, hue(h) * 255, hue(h - 1 / 3) * 255, a)


def any_colour(text):
    """Every colour literal in a blob of CSS, as (literal, rgba)."""
    found = []
    for m in HEXR.finditer(text):
        rgb = hex_to_rgb(m.group(1))
        if rgb:
            found.append((m.group(0), rgb))
    for m in FUNCR.finditer(text):
        # Both syntaxes: the legacy rgb(0, 0, 0, .1) and the modern
        # rgb(0 0 0 / 10%). Splitting on commas alone read "0 0 0 / 10%" as a
        # single value and skipped it, which left 680 of baseten.co's 710
        # literals in place — every Tailwind shadow and ring colour.
        rgba = parse(m.group(0))
        if rgba:
            found.append((m.group(0), rgba))
    return found


def snap_remaining(css, mapping, ground):
    """Map every colour the element sweep never saw.

    The measured sweep only reads background-color, color and border-color off
    live elements, so hovers, gradients, shadows, SVG fills and ::before colours
    stay as literals — 708 of them in baseten.co's footer. Each one is snapped
    to the nearest already-mapped token by RGB distance, and an alpha below 1 is
    preserved with color-mix so the DIMMING mechanism survives, since that is
    part of what the library is for studying.
    """
    anchors = []
    for value, token in mapping.items():
        rgb = parse(value)
        if rgb:
            anchors.append((over(rgb, ground), token))
    if not anchors:
        return css, 0
    done, n = {}, 0
    for literal, rgb in any_colour(css):
        if literal in done or "var(" in literal:
            continue
        a = rgb[3] if len(rgb) > 3 else 1.0
        if a <= 0.01:
            # rgba(0,0,0,0) is not a colour anyone chose — it is the absence of
            # one, and snapping it to a token would paint something the
            # reference deliberately left clear.
            done[literal] = "transparent"
            continue
        solid = over(rgb, ground)
        token = min(anchors, key=lambda t: sum((solid[i] - t[0][i]) ** 2 for i in range(3)))[1]
        done[literal] = (f"color-mix(in srgb, var({token}) {round(a * 100)}%, transparent)"
                         if a < 0.98 else f"var({token})")
    for literal, repl in sorted(done.items(), key=lambda kv: -len(kv[0])):
        css = css.replace(literal, repl)
        n += 1
    return css, n



BRAND_SCRIPT = """
<script>
/* Makes the clone self-sufficient: drop it anywhere, call applyBrand(), and it
   wears that project's name and palette. The placeholders are wrapped at load
   so they can be rewritten any number of times without reparsing, which is what
   lets one control panel restyle a whole library at once. */
(function () {
  var ROLE = { COMPANY: "company", TAGLINE: "tagline", DOMAIN: "domain" };
  var re = /\{\{(COMPANY|TAGLINE|DOMAIN)\}\}/g;
  var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var hits = [];
  while (walker.nextNode()) {
    re.lastIndex = 0;
    var par = walker.currentNode.parentElement;
    // An HTML <span> inside an <svg> is in the wrong namespace and draws
    // nothing, and an element already marked as a brand slot sets its own
    // text. Both are handled elsewhere.
    if (!par || par.closest("svg") || par.hasAttribute("data-brand")) continue;
    if (re.test(walker.currentNode.nodeValue)) hits.push(walker.currentNode);
  }
  hits.forEach(function (node) {
    var s = node.nodeValue, frag = document.createDocumentFragment(), last = 0, m;
    re.lastIndex = 0;
    while ((m = re.exec(s))) {
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      var sp = document.createElement("span");
      sp.setAttribute("data-brand", ROLE[m[1]]);
      sp.textContent = "{{" + m[1] + "}}";
      frag.appendChild(sp);
      last = re.lastIndex;
    }
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
  window.applyBrand = function (b) {
    b = b || {};
    if (b.tokens) {
      for (var k in b.tokens) document.documentElement.style.setProperty(k, b.tokens[k]);
    }
    var map = { company: b.company, tagline: b.tagline, domain: b.domain };
    document.querySelectorAll("[data-brand]").forEach(function (el) {
      var v = map[el.getAttribute("data-brand")];
      if (v != null && v !== "") el.textContent = v;
    });
    if (b.domain) {
      document.querySelectorAll('a[href*="DOMAIN"]').forEach(function (a) {
        a.setAttribute("href", a.getAttribute("href").replace(/\{\{DOMAIN\}\}/g, b.domain));
      });
    }
    // Fit each wordmark to the box the reference's own mark occupied. The new
    // name is rarely the old one's length — "an earlier project" against "Mitra" — so a
    // fixed size would either overflow the footer or sit lost inside it. Start
    // from the height, then shrink until the width fits.
    // SVG wordmark: the <text> replaced outlined letterforms, so the viewBox
    // has to follow the new name's measured advance width or the glyphs are
    // squeezed into the old name's proportions.
    // A giant display wordmark KEEPS its frame and crops, the way cooldock's
    // and vansita's do on the live sites. A small logo in a row of links must
    // not: "an earlier project" in luffu.com's frame, built for "Luffu", came out as
    // "Acl". So the small ones grow sideways — height held, never shrunk,
    // which is the move a real rebrand would make.
    document.querySelectorAll('svg[data-wordmark="svg"]').forEach(function (svg) {
      var t = svg.querySelector('[data-brand="company"]');
      if (!t || !t.getBBox) return;
      var box = svg.getBoundingClientRect();
      if (box.height > 90 || box.width > window.innerWidth * 0.45) {
        // NEVER crop sideways when there is room. The frame grows to hold the
        // new name, and max-width scales the whole mark down uniformly if the
        // footer is narrower than that — smaller type, every letter present,
        // and the mark still centred in the space it has. (The bottom crop,
        // which is the reference's own, comes from the frame's height and is
        // untouched by this.)
        try {
          var dvb = (svg.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
          if (dvb.length !== 4) return;
          var db = t.getBBox();
          if (!db.width) return;
          var inset = Math.max(0, parseFloat(t.getAttribute("x") || dvb[0]) - dvb[0]);
          var need = (db.x - dvb[0]) + db.width + inset;
          if (need > dvb[2]) {
            svg.setAttribute("viewBox", dvb[0] + " " + dvb[1] + " " + need + " " + dvb[3]);
            if (box.height > 2) svg.style.width = (box.height * (need / dvb[3])) + "px";
          }
          svg.style.maxWidth = "100%";
        } catch (e) { }
        return;
      }
      try {
        var bb = t.getBBox();
        if (!bb.width || !bb.height) return;
        var vb = (svg.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
        if (vb.length !== 4) return;
        var need = (bb.x + bb.width) + vb[3] * 0.06;
        if (need <= vb[2]) return;                       // the name already fits
        svg.setAttribute("viewBox", vb[0] + " " + vb[1] + " " + need + " " + vb[3]);
        if (box.height > 2) svg.style.width = (box.height * (need / vb[3])) + "px";
      } catch (e) { /* a detached svg cannot be measured */ }
    });

    // Mask wordmark: the box behind it — its gradient, its animation — is left
    // exactly as the reference wrote it. Only the mask is rebuilt, from the new
    // name set as SVG text, so the effect shows through the new letters.
    // cooldock.app's word is an HTML <p> in a <foreignObject>, sized in CSS,
    // so it overflows rather than scaling. Same rule: shrink it until the
    // whole name is on screen.
    document.querySelectorAll('svg[data-wordmark="svg-html"]').forEach(function (svg) {
      var el = svg.querySelector('[data-brand="company"]');
      if (!el) return;
      var fo = svg.querySelector("foreignObject");
      var room = fo ? parseFloat(fo.getAttribute("width") || "0") : 0;
      if (!room) return;
      el.style.whiteSpace = "nowrap";
      el.style.textAlign = "center";
      for (var i = 0; i < 14 && el.scrollWidth > room; i++) {
        var fs = parseFloat(getComputedStyle(el).fontSize);
        if (!fs) break;
        el.style.fontSize = (fs * Math.max(0.78, room / el.scrollWidth)) + "px";
      }
    });

    document.querySelectorAll('[data-wordmark="mask"]').forEach(function (el) {
      var name = (b.company || "Company");
      var box = (el.getAttribute("data-brand-box") || "0x0").split("x").map(Number);
      var boxH = box[1] || el.getBoundingClientRect().height || 40;
      var face = getComputedStyle(el).getPropertyValue("--display").trim()
                 || "Georgia, serif";
      // Measure the name before writing the mask: the viewBox must be the
      // name's own bounding box or the letters come out stretched.
      var ns = "http://www.w3.org/2000/svg";
      var probe = document.createElementNS(ns, "svg");
      probe.setAttribute("style",
        "position:absolute;left:-9999px;top:0;width:10px;height:10px;overflow:visible");
      var pt = document.createElementNS(ns, "text");
      pt.setAttribute("font-size", "100");
      pt.setAttribute("font-family", face);
      pt.setAttribute("font-weight", "700");
      pt.textContent = name;
      probe.appendChild(pt);
      document.body.appendChild(probe);
      var bb;
      try { bb = pt.getBBox(); } catch (e) { bb = null; }
      document.body.removeChild(probe);
      if (!bb || !bb.width || !bb.height) return;

      var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' +
                bb.x + " " + bb.y + " " + bb.width + " " + bb.height +
                '"><text x="0" y="0" font-size="100" font-family="' +
                face.replace(/"/g, "'") + '" font-weight="700" fill="#fff">' +
                name.replace(/&/g, "&amp;").replace(/</g, "&lt;") + "</text></svg>";
      var url = 'url("data:image/svg+xml,' + encodeURIComponent(svg).replace(/'/g, "%27") + '")';
      el.style.maskImage = url;
      el.style.webkitMaskImage = url;
      el.style.maskRepeat = el.style.webkitMaskRepeat = "no-repeat";
      el.style.maskSize = el.style.webkitMaskSize = "100% 100%";
      el.style.maskPosition = el.style.webkitMaskPosition = "left center";
      // Same height as the reference's mark, width as the new name needs —
      // but never past the edge of the screen. getmitra.com's mark starts at
      // x=620 inside a 660px parent with overflow visible, so the width the
      // new name wanted put 328px of "an earlier project" off the right of a 1440px
      // window and the clone read "Peeks". Clamp the width to the room there
      // actually is and take the height down with it, so the letterforms
      // stay the shape the reference drew.
      var wantW = boxH * (bb.width / bb.height);
      var mb = el.getBoundingClientRect();
      var lim = document.documentElement.clientWidth;
      for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        var ov = getComputedStyle(a);
        if (/hidden|clip|scroll|auto/.test(ov.overflowX + ov.overflow)) {
          lim = a.getBoundingClientRect().right;
          break;
        }
      }
      var maskRoom = Math.max(40, Math.floor(lim - mb.left - 16));
      // Shrinking is the LAST resort. getmitra.com's "Mitra" is cut off by the
      // footer's bottom edge — that crop is the design — and scaling the mark
      // down to make a longer name fit sideways throws it away. There are
      // 600-odd empty pixels to the mark's left, so slide into those first,
      // which is the move a real rebrand would make, and keep the reference's
      // size and its bottom crop intact.
      var shift = 0;
      if (wantW > maskRoom) {
        var stage = el.closest("[data-fidelity-subject]") || document.body;
        var leftFloor = stage.getBoundingClientRect().left + 24;
        shift = Math.min(wantW - maskRoom, Math.max(0, mb.left - leftFloor));
        if (shift > 0) {
          var had = el.style.transform || "";
          el.style.transform = (had ? had + " " : "") + "translateX(" + (-shift) + "px)";
          maskRoom += shift;
        }
      }
      var scale = wantW > maskRoom ? maskRoom / wantW : 1;
      el.style.height = (boxH * scale) + "px";
      el.style.width = (wantW * scale) + "px";
      el.style.aspectRatio = "auto";
    });

    document.querySelectorAll(".fl-wordmark").forEach(function (el) {
      var boxH = parseFloat(el.style.height) || el.clientHeight || 40;
      var boxW = parseFloat(el.style.width) || el.clientWidth || 200;
      // Fill the HEIGHT the reference's letterforms filled. Do not GUESS the
      // ratio of font size to ink: assuming caps are 0.72 of the size pushed
      // every mark to about 140% of its box, because the ink measured here runs
      // ascender to descender, not cap height. Set a size, measure what it
      // actually drew, and scale once by the error. Exact in one step, and it
      // stays exact whatever typeface the project picks.
      var size = boxH;
      // Width is bounded by the room actually available, not by the old mark's
      // width. "an earlier project" is ten letters where "Arlo" was four; measuring
      // against Arlo's box shrank it to half height while the space to its
      // right sat empty. Overflow is visible, so it may use that space.
      // The room is the page's right edge, not the old mark's box. A giant
      // wordmark sits in a band with empty space beside it; measuring against
      // the parent alone left joinarlo's name at 55% of its height with half
      // the footer blank to its right.
      var eb = el.getBoundingClientRect();
      // Stop at the first ancestor that would CUT the name off, and use its
      // edge. Measuring to the viewport let cooldock's name run 93px past a
      // footer with overflow hidden, so the fit said 94% while the reader saw
      // the last letters sliced away.
      var edge = document.documentElement.clientWidth;
      for (var a = el.parentElement; a && a !== document.body; a = a.parentElement) {
        var o = getComputedStyle(a);
        if (/hidden|clip|scroll|auto/.test(o.overflowX + o.overflow)) {
          edge = a.getBoundingClientRect().right;
          break;
        }
      }
      // What is actually on screen, NOT the reference's own box. boxW was cut
      // to the REFERENCE's name: keeping it as a floor sliced baseten's small
      // mark in half (91px of box, 178px of word) and pushed its giant one
      // 300px off a 1100px window, because the loop below saw "enough room".
      var room = Math.max(40, Math.floor(edge - eb.left - 16));
      el.style.width = "auto";
      el.style.maxWidth = room + "px";
      el.style.fontSize = size + "px";
      var rng = document.createRange();
      rng.selectNodeContents(el);
      var ink = rng.getBoundingClientRect().height;
      if (ink > 1) {
        size = size * (boxH / ink);
        el.style.fontSize = size + "px";
      }
      // Only now, and only if it is too wide for the room, give up some height.
      for (var i = 0; i < 60 && el.scrollWidth > room && size > 6; i++) {
        size *= 0.97;
        el.style.fontSize = size + "px";
      }
    });
    // LAST: sit the new letters where the reference's letters sat.
    //
    // Every branch above fits the name INSIDE the mark's box and stops there,
    // which assumes the new type fills the box the way the old type did. It
    // does not — descender depth is a property of the typeface. getmitra.com's
    // "Mitra" is cut flush by the footer's bottom edge and good-fella's word
    // all but touches it, while ours floated well above both. So measure the
    // ink that actually got drawn and drop it until its bottom lands on the
    // box bottom: where the reference clipped, this clips too.
    document.querySelectorAll("[data-wordmark]").forEach(function (el) {
      var ink = el.querySelector('[data-brand="company"]');
      if (!ink || !ink.getBoundingClientRect) return;
      var box = el.getBoundingClientRect();
      var ib = ink.getBoundingClientRect();
      if (!ib.height || box.height < 90) return;   // display marks only
      var dy = box.bottom - ib.bottom;
      if (Math.abs(dy) < 1.5) return;
      if (ink.namespaceURI === "http://www.w3.org/2000/svg") {
        // SVG user units, not screen pixels: the frame is scaled.
        var vb = (el.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
        var k = (vb.length === 4 && box.height) ? vb[3] / box.height : 1;
        ink.setAttribute("transform", "translate(0," + (dy * k) + ")");
      } else {
        var had = ink.style.transform || "";
        ink.style.transform = (had ? had + " " : "") + "translateY(" + dy + "px)";
      }
    });

    // A .fl-wordmark span holds its name as plain text, so it has no inner
    // [data-brand] node for the pass above to measure — joinarlo.com's word
    // kept a band of empty footer under it. Measure the text itself.
    document.querySelectorAll(".fl-wordmark").forEach(function (el) {
      var box = el.getBoundingClientRect();
      if (box.height < 90) return;
      var rng = document.createRange();
      rng.selectNodeContents(el);
      var ib = rng.getBoundingClientRect();
      if (!ib.height) return;
      var dy = box.bottom - ib.bottom;
      if (Math.abs(dy) < 1.5) return;
      var had = el.style.transform || "";
      el.style.transform = (had ? had + " " : "") + "translateY(" + dy + "px)";
    });

    document.documentElement.setAttribute("data-branded", "1");
    window.__flBrand = b;
  };

  /* Fitting a wordmark means MEASURING it, and the measurement only holds for
     the font and the window it was taken in. The webfont settles after the
     first pass and the frame is whatever width the browser is, so a name
     fitted at load came out overflowing a moment later. */
  var refit = null;
  function reflow() {
    if (!window.__flBrand) return;
    clearTimeout(refit);
    refit = setTimeout(function () { window.applyBrand(window.__flBrand); }, 60);
  }
  window.addEventListener("resize", reflow);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reflow);
  /* A clone opened on its own still has to look like something, so it brands
     itself with the defaults rather than showing raw {{COMPANY}} braces. */
  window.applyBrand({ company: "Acme", tagline: __DEFAULT_TAGLINE__,
                      domain: "acme.com" });
})();
</script>
"""


# A wordmark is not always text or an <img>. Framer paints one as a coloured
# box MASKED to the letterforms, with the SVG embedded in the stylesheet as a
# data URI — getmitra.com's "Mitra" appeared twice in a clone whose markup
# contained the word zero times. The colour tokenised; the shape, which is the
# word itself, rode straight through. Any embedded vector in mask,
# -webkit-mask or background-image is the reference's artwork and has to become
# a slot like any other image.
# An outline, not a filled box. A solid block in the wordmark's place reads as
# a design decision; an empty frame reads as what it is — a slot waiting for a
# logo. Only the stroke is opaque, so the mask shows the frame alone.
SLOT_SHAPE = ('url("data:image/svg+xml,<svg xmlns=%27http://www.w3.org/2000/svg%27 '
              'viewBox=%270 0 100 100%27 preserveAspectRatio=%27none%27>'
              '<rect x=%272%27 y=%272%27 width=%2796%27 height=%2796%27 rx=%274%27 '
              'fill=%27none%27 stroke=%27white%27 stroke-width=%273%27/></svg>")')

# Every property that can paint a picture, not just background-image. An
# earlier version matched `background-image:` and `data:` URIs only, so
# pengon.dev's footer shipped NINE live links to its own CDN — the ridge, peak,
# sun, forest, bird, star and moon masks plus two sky photographs — because they
# sit in `mask` and the `background` shorthand. A clone that hotlinks the
# reference's server is carrying their artwork and breaks when they move it.
PAINTS = re.compile(
    # `--star: url(...)` is how pengon.dev feeds a mask, so custom properties
    # count: a url held in one is artwork wherever it is finally consumed.
    r'((?:-webkit-)?mask(?:-image)?|background(?:-image)?|border-image(?:-source)?'
    r'|list-style-image|content|cursor|--[\w-]+)'
    r'(\s*:\s*)([^;}]*url\([^;}]*)',
    re.I)
MASKY = re.compile(r'mask', re.I)


def slot_embedded_art(css):
    """Replace every painted picture with a slot, whatever its source.

    Returns (css, count). A MASK keeps the slot outline, so the element holds
    its size and token colour and reads as a frame waiting for artwork. Any
    other painted image becomes a token the project can fill, because keeping
    it would either hotlink the reference's server or spell out their name.

    @font-face src is deliberately untouched: the clone replaces font-family
    with var(--sans), so those rules never paint anything.
    """
    n = 0

    def swap(m):
        nonlocal n
        prop, colon, value = m.group(1), m.group(2), m.group(3)
        if SLOT_SHAPE in value:
            return m.group(0)
        n += 1
        # A custom property gets the slot outline too: we cannot see where it
        # is consumed, and a frame is honest as either a mask or a background.
        # A mask is a SHAPE, not a picture: replacing it with a grey frame
        # deleted withotter.com's blobs and left hard rectangles.
        if MASKY.search(prop) or prop.startswith("--"):
            return f"{prop}{colon}var(--img-ground, {value.strip()})"
        # Keep a gradient if the declaration also has one; it is a colour
        # instruction, not a picture, and its stops are already tokenised.
        grad = re.search(r'(?:linear|radial|conic)-gradient\([^;}]*\)', value)
        if grad:
            return f"{prop}{colon}{grad.group(0)}"
        return f"{prop}{colon}var(--img-ground, {value.strip()})"

    out, skipped = [], 0
    for chunk in re.split(r'(@font-face\s*\{[^}]*\})', css):
        if chunk.startswith("@font-face"):
            out.append(chunk)
            skipped += 1
        else:
            out.append(PAINTS.sub(swap, chunk))
    return "".join(out), n

def main():
    args = sys.argv[1:]
    if len(args) < 2:
        print(__doc__)
        return 1
    src, dst = Path(args[0]), Path(args[1])
    brand = None
    slug = dst.stem
    for i, a in enumerate(args):
        if a == "--brand" and i + 1 < len(args):
            brand = args[i + 1]
        if a == "--slug" and i + 1 < len(args):
            slug = args[i + 1]

    d = json.loads(src.read_text())
    brand = brand or d.get("brand") or ""
    html, css = d["html"], d["css"]

    d["_rawCss"] = d["css"]
    d["_rawKeyframes"] = list(d.get("keyframes", []))
    mapping, colour_roles = map_colours(d["colours"], d.get("footerBg", ""))

    # THE DEFAULTS ARE THE REFERENCE'S OWN VALUES.
    #
    # The point of the library is "this footer, as my company" — the reference's
    # design with one thing changed. Defaulting every clone to one house palette
    # answered a different question: it showed baba's LAYOUT wearing a cream
    # ground and Georgia, when baba is blue and teal and sets its type in a
    # grotesk. Fourteen footers all came out looking like each other instead of
    # like themselves, and the one visible change — the name — was lost among a
    # dozen invisible ones.
    #
    # The values stay tokens, so a brand guide still overrides them one to one.
    # They just start where the reference had them.
    ref_tokens = {}
    # The ground is the footer's own background, or the page's when the footer
    # is transparent — never whichever colour happens to be most common.
    for candidate in (d.get("footerBg", ""), d.get("bodyBg", "")):
        v = (candidate or "").strip()
        if v and v not in ("rgba(0, 0, 0, 0)", "transparent"):
            ref_tokens["--ground"] = to_hex(v) or v
            break
    for value, token in mapping.items():
        # First writer wins: map_colours assigns in order of importance, so the
        # ground's actual ground beats a later colour that shares its token.
        ref_tokens.setdefault(token, to_hex(value) or value)
    ref_faces = {}
    fams = [f for f in d.get("fonts", []) if f and f.strip()]
    body_font = d.get("bodyFont") or (fams[0] if fams else None)
    display_font = d.get("displayFont") or body_font
    # Prefer the reference's own stack, fallbacks and all. Appending our own
    # generic changed what the clone falls back TO, which is the part that
    # actually renders whenever the webfont does not load — and it does not
    # load often, since the faces are usually served from somewhere the clone
    # cannot reach.
    body_stack = (d.get("bodyFontStack") or "").strip()
    display_stack = (d.get("displayFontStack") or "").strip()
    if body_stack:
        ref_faces["--sans"] = body_stack
    elif body_font:
        ref_faces["--sans"] = f"{body_font}, system-ui, sans-serif"
    if display_stack:
        ref_faces["--display"] = display_stack
    elif display_font:
        ref_faces["--display"] = f"{display_font}, Georgia, serif"
    css = hexify(css, mapping)
    html = hexify(html, mapping)   # inline style attributes carry colours too
    ground = parse(d.get("footerBg", "")) or (255, 255, 255, 1)
    css, n_snap = snap_remaining(css, mapping, ground)
    html, n_snap_h = snap_remaining(html, mapping, ground)
    # The keyframes are pasted into the output after this point, so they have to
    # be swept here or they ship with the reference's colours intact.
    kf = []
    for block in d.get("keyframes", []):
        block = hexify(block, mapping)
        block, n_k = snap_remaining(block, mapping, ground)
        n_snap += n_k
        kf.append(block)
    d["keyframes"] = kf

    # --- the company name, wherever it appears -------------------------------
    # clone-footer.js already did this in the DOM, where split-up text is
    # visible; this catches a name left in an attribute (alt, aria-label, title).
    replaced_name = html.count("{{COMPANY}}")
    if brand:
        # An ADDRESS is not a name. leedlime.com's mark and its landscape
        # painting are served from its own host, and renaming inside the url
        # turned them into https://{{COMPANY}}.com/logo.svg — a request to a
        # domain that does not exist. The pictures were in the file all along
        # and neither one could load.
        urls = []

        def stash(m):
            urls.append(m.group(0))
            return f"\x00URL{len(urls) - 1}\x00"

        html = re.sub(r'\s(?:src|srcset|href|xlink:href|poster|data-src|'
                      r'data-srcset|imagesrcset)\s*=\s*"[^"]*"', stash, html)
        pat = re.compile(re.escape(brand), re.I)
        html, extra = pat.subn("{{COMPANY}}", html)
        replaced_name += extra
        html = re.sub(r"\x00URL(\d+)\x00", lambda m: urls[int(m.group(1))], html)

    # --- images become slots -------------------------------------------------
    # A slot keeps the measured box so the composition is unchanged, and shows
    # a labelled placeholder until the project fills it.
    def slot(m):
        tag = m.group(0)
        # The measured box first, the attribute second. A missing number must
        # leave the property UNSET so the stylesheet default applies — writing
        # `auto` produced calc(auto * 1px), which is invalid, and the slot
        # collapsed to nothing.
        w = re.search(r'data-fl-w="(\d+)"', tag) or re.search(r'width="(\d+)"', tag)
        h = re.search(r'data-fl-h="(\d+)"', tag) or re.search(r'height="(\d+)"', tag)
        alt = re.search(r'alt="([^"]*)"', tag)
        # Carry the original's classes: the reference's own CSS is what rounds
        # an avatar, crops a logo or sizes a badge, and a bare rectangle in its
        # place reads as a mistake rather than a slot.
        cls = re.search(r'class="([^"]*)"', tag)
        keep = (" " + cls.group(1)) if cls else ""
        return (f'<span class="fl-slot{keep}" data-slot="image" '
                # Inline width/height, not a custom property. Keeping the
                # original's classes brought their rules with it, and Tailwind's
                # `w-auto` out-ranks anything .fl-slot can say — leedlime's 22
                # badges collapsed to 0 wide while the file held the right
                # number all along. An inline declaration beats every class.
                f'style="{f"width:{w.group(1)}px;" if w else ""}'
                f'{f"height:{h.group(1)}px;" if h else ""}" '
                f'role="img" aria-label="{alt.group(1) if alt else "image"}">'
                '</span>')

    # An <img> KEEPS its picture and is only marked as a slot. Blanking it to
    # an empty span took leedlime.com's landscape painting, pengon.dev's
    # halftone clouds and its QUAD STUDIO logo, luffu.com's clover and
    # withotter.com's otter mark off their footers in one stroke, which is most
    # of why the clones stopped looking like the references. The brand guide
    # overrides the source through the slot; until it does, the reference's own
    # picture is what shows — so these clones load images from the reference's
    # servers.
    def keep_image(m):
        tag = m.group(0)
        if "data-slot=" in tag:
            return tag
        return tag[:-1].rstrip("/") + ' data-slot="image">'
    html, n_img = re.subn(r"<img\b[^>]*>", keep_image, html)
    # Media elements are pictures too. leedlime.com embedded an <iframe> status
    # badge from betteruptime and cooldock.app a <video> whose sources sat in
    # data- attributes; both shipped live, pulling from someone else's server
    # every time the library page opened.
    html, n_media = re.subn(
        r"<(video|iframe|embed|object|audio)\b[^>]*>.*?</\1>|<(video|iframe|embed|source|track)\b[^>]*/?>",
        slot, html, flags=re.S | re.I)
    n_img += n_media
    # An external url hiding in any attribute — data-video-src, data-bg,
    # poster, content — is the same leak wearing a different name.
    # Strip absolute-url attributes, but NOT the ones that paint. Blanking
    # src/srcset took pengon.dev's halftone clouds and its QUAD STUDIO logo off
    # the footer and left a plain gradient, and took the "otter" mark off
    # withotter.com's card. A picture is part of the footer being copied; the
    # brand-guide swap is a DEFAULT to override, not a deletion up front.
    PAINTS = ("src", "srcset", "href", "xlink:href", "poster", "data-src",
              "data-srcset", "imagesrcset")
    html = re.sub(r'\s([\w:-]+)\s*=\s*"((?:https?:)?//[^"]*)"',
                  lambda m: m.group(0) if m.group(1).lower() in PAINTS else "",
                  html)
    # Embedded vector artwork first: it has to be caught BEFORE the CDN sweep
    # below, which only matches http urls and would leave a data: URI untouched.
    css, n_art = slot_embedded_art(css)

    # background-image urls point at the reference's CDN; blank them to a token
    # The token comes FIRST and the reference's own picture is its fallback, so
    # the clone looks like the reference until a brand guide fills --img-ground.
    css, n_bg = re.subn(r"background-image\s*:\s*(url\(\s*(?:['\"]?)(?!data:)[^)]*\))",
                        r"background-image: var(--img-ground, \1)", css)
    html = re.sub(r"(url\((?:['\"]?)(?:https?:)?//[^)]*\))",
                  r"var(--img-ground, \1)", html)

    # --- fonts ----------------------------------------------------------------
    css = re.sub(r"font-family\s*:\s*[^;}]+", "font-family: var(--sans)", css)

    # --- strip what cannot travel ---------------------------------------------
    # Absolute URLs to the reference's own pages become #, so a clone in the
    # library never links a founder off to someone else's site.
    html = re.sub(r'href="(https?:)?//[^"]*"', 'href="#"', html)
    # A mailto: or tel: href carries the reference's real contact details, and
    # the DOM text walk never sees an attribute — good-fella's visible emails
    # templated correctly while href="mailto:contact@good-fella.com" stayed.
    html = re.sub(r'href="mailto:[^"]*"', 'href="mailto:hello@{{DOMAIN}}"', html)
    # The copyright line names the LEGAL entity, which is rarely the brand the
    # name-matching looked for: getmitra.com's footer says "DeusMachina, Inc."
    # and the brand is "Mitra", so every name pass missed it and the clone
    # shipped someone else's company name under a new palette.
    html, n_legal = re.subn(
        r"(©|&copy;|\(c\))(\s*\d{4}(\s*[-–]\s*\d{4})?\s*)([^<,.]{2,40}?)"
        r"(\s*,?\s*(?:Inc\.?|LLC|Ltd\.?|GmbH|B\.?V\.?|Pty|S\.?A\.?S?|AB|Oy|AS))?"
        r"(?=\s*[.,<]|\s*All\b|\s*$)",
        lambda m: f"{m.group(1)}{m.group(2)}{{{{COMPANY}}}}", html, flags=re.I)


    html = re.sub(r'href="tel:[^"]*"', 'href="#"', html)
    # Astro and Framer attributes STAY. They look like build-tool noise, but
    # they are how those tools scope their CSS: Astro writes
    # `.marquee-container[data-astro-cid-sz7xmlte] { animation: ... marquee }`,
    # so stripping the attribute left leedlime's 60s marquee declared, matched
    # by nothing, and frozen. Tidying the markup silently broke the cascade.
    # data-fl-id only existed to pair each copy with the element it came from.
    html = re.sub(r'\sdata-fl-id="\d+"', "", html)
    # Mark the footer's own root element. The fidelity check needs to shoot the
    # same box on both sides: the live page gets an ELEMENT screenshot, and
    # without this the clone got a PAGE screenshot instead — 4000px of document
    # against a 500px footer, which the diff dutifully reported as ~100%
    # different on every site. A number that large is nearly always two
    # pictures of different things.
    defs_block = d.get("defs", "") or ""
    # The picture the footer was designed against, as the ground's default.
    page_ground = (d.get("pageGround") or "").strip()
    ground_layer = (
        f"background-image: var(--img-ground, {page_ground});"
        " background-size: cover; background-position: center bottom;"
        if page_ground else "")
    # The slot's default is the reference's OWN sentence, for the same reason
    # the colour tokens default to its own colours: a clone should read as the
    # footer it was taken from until a project fills it in. An invented line put
    # "The one line that says what it does." where withotter.com states what it
    # actually offers.
    default_tagline = json.dumps(d.get("refTagline") or
                                 "The one line that says what it does.")
    brand_script = BRAND_SCRIPT.replace("__DEFAULT_TAGLINE__", default_tagline)
    if not (d.get("backdrop") or []):
        html = re.sub(r"^(\s*<[a-zA-Z][\w-]*)", r"\1 data-fidelity-subject", html, count=1)

    # The page-level layers that paint across the band — getmitra.com's
    # aurora, cooldock.app's scene. Each one is the reference's OWN markup,
    # carried over with the CSS rules that match it, and placed at the offset
    # it was measured at. Nothing here styles it: rebuilding these from a few
    # computed values is what made the aurora read as a chopped band.
    def backdrop_html(items):
        parts = []
        for it in items or []:
            inner = it.get("html") or ""
            if not inner:
                continue
            css = ["position:absolute",
                   f'left:{it["left"]}px', f'top:{it["top"]}px',
                   f'width:{it["w"]}px', f'height:{it["h"]}px',
                   "z-index:0", "pointer-events:none"]
            parts.append(f'<div class="fl-backdrop" data-slot="ground" '
                         f'aria-hidden="true" style="{";".join(css)}">{inner}</div>')
        return "".join(parts)

    items = d.get("backdrop") or []
    # How far the layers reach ABOVE the footer, in full. Measured on
    # getmitra.com: the video sits at top -518 with height 741, and the
    # footer's own background is opaque rgb(255,234,223) and paints over the
    # 223px of overlap — so what a person sees is the whole 518px strip, cut
    # crisply at the footer's top edge. Capping that at 240 showed a third of
    # the picture and lost the sky-to-peach part, which is the band that read
    # as "chopped".
    rise = 0
    for it in items:
        reach = min(int(it.get("top", 0)), int(it.get("vtop", it.get("top", 0))))
        if reach < 0:
            rise = max(rise, -reach)
    rise = max(0, min(640, rise))
    if rise:
        for it in items:
            it["top"] = int(it.get("top", 0)) + rise

    back = backdrop_html(items)
    if back:
        # Behind the footer, not inside it: the footer's own ground does the
        # cropping, exactly as it does on the live page. The wrapper only
        # makes room for the strip that rises past the top edge.
        html = re.sub(r"^(\s*<[a-zA-Z][\w-]*)", r"\1 data-footer-body", html, count=1)
        html = (f'<div data-fidelity-subject data-has-backdrop '
                f'style="position:relative;padding-top:{rise}px">' +
                back.replace("\\", "\\\\") + html + "</div>")

    # No scoping. Each clone is its own document in its own iframe, so the
    # reference's selectors run exactly as written — which is the point of
    # copying rules rather than computed style. Scoping cost three bugs
    # (:root unreachable, :is() commas split, ancestors unmatched) and bought
    # nothing an iframe does not give for free.
    chain = d.get("chain") or []
    open_tags = "".join(
        f'<{c["tag"]}{" id=" + chr(34) + c["id"] + chr(34) if c["id"] else ""}'
        f'{" class=" + chr(34) + c["cls"] + chr(34) if c["cls"] else ""}>'
        for c in chain)
    close_tags = "".join(f'</{c["tag"]}>' for c in reversed(chain))

    # The reference's measured values first, the house palette only where the
    # reference had nothing to say.
    HOUSE = {"--ground": "#f2f1e9",
             "--sans": "system-ui, sans-serif", "--display": "Georgia, serif"}
    merged = dict(HOUSE)
    # A footer with a transparent background has no ground of its own — it sits
    # on the page's. Without this, five of fourteen footers kept the house cream
    # and went on looking like each other rather than like themselves.
    merged.update({k: v for k, v in ref_tokens.items() if v})
    merged.update({k: v for k, v in ref_faces.items() if v})
    def _line(k, v):
        note = colour_roles.get(k)
        return f"  {k}: {v};" + (f"  /* {note} */" if note else "")
    root_block = "\n".join(_line(k, v) for k, v in merged.items())

    out = f"""<!doctype html>
<!-- cloned from {d.get('_url', 'the reference')} · {d['box']['w']}x{d['box']['h']}
     Everything client-specific is a variable:
       {{{{COMPANY}}}} {{{{DOMAIN}}}} {{{{TAGLINE}}}} {{{{IMAGE}}}}
       var(--ground|--ground-2|--ink|--ink-2|--line|--accent|--sans|--display)
     Fill them from the project's design guide. The ancestor chain below is the
     reference's own, so its layout rules apply as written. -->
<html class="{d.get('htmlCls', '')}"><head><meta charset="utf-8">
<!-- Where this footer was taken from on the live page, so a check can measure
     the same region instead of guessing at a <footer> tag that may not exist.
     Half these sites have no footer element; 39-bc.com's is a plain div. -->
<meta name="fl-live-path" content="{html_escape(d.get('livePath', ''))}">
<meta name="fl-live-url" content="{html_escape(d.get('_url', ''))}">
<style>
:root {{
{root_block}
}}
html, body {{ margin: 0; background: var(--ground); {ground_layer} }}
[data-has-backdrop] {{ position: relative; }}
.fl-backdrop {{ pointer-events: none; }}
/* The wrapper holds the geometry measured on the live page; the copied nodes
   fill it, because their own offsets are relative to a page that no longer
   exists around them (without this the aurora sat 482px low). Resizing a node
   moves the pivot of any rotation on it, so each one's transform-origin is
   carried across in pixels at capture — see clone-footer.js. */
.fl-backdrop > * {{
  position: absolute !important; inset: 0 !important;
  width: 100% !important; height: 100% !important; margin: 0 !important;
  max-width: none !important; max-height: none !important; }}
/* Only the group's own root is pinned. Its children lay themselves out, the
   way they do on the live page — forcing them all to fill squashed
   getmitra.com's 741px video into its 423px wrapper. */
/* The layer has to sit over the footer's own background but under its
   content. A negative z-index put the aurora BEHIND getmitra's peach ground
   and it vanished; at the captured z-index it covered the link columns. So
   lift the content instead and leave the layer at 0. */
[data-has-backdrop] > *:not(.fl-backdrop) {{ position: relative; z-index: 1; }}
[data-footer-body] {{ position: relative; }}
.fl-wordmark {{ display: inline-flex; align-items: center; white-space: nowrap;
  /* Colour, weight and any emboss come from the mark this replaced, carried
     inline at clone time. Imposing a colour here painted vansita.design's
     embossed cream wordmark solid black. */
  font-family: var(--display); color: currentColor; font-weight: 600;
  letter-spacing: -0.02em; line-height: 1; overflow: visible; }}
.fl-slot {{ display: inline-block; vertical-align: middle;
  width: calc(var(--slot-w, 24) * 1px); height: calc(var(--slot-h, 24) * 1px);
  background: var(--img-ground, color-mix(in srgb, currentColor 12%, transparent));
  border-radius: 4px; font-size: 0; color: transparent; }}
</style>
<style>
{css}
{chr(10).join(d.get('keyframes', []))}
</style></head>
<body class="{d.get('bodyCls', '')}">{open_tags}
{defs_block}
{html}
{close_tags}</body></html>
"""
    out = out.replace("</body></html>", brand_script + "</body></html>")
    dst.write_text(out)

    # The verification twin: same ancestors, same CSS, the reference's own
    # colours, images and name. Diffed against a screenshot of the live footer
    # to prove the clone is pixel-accurate. Never shipped into a project.
    raw_css = d["_rawCss"]
    # The twin gets the same marker as the clone, so the fidelity check shoots
    # the same element on both sides. It is built from the UNTOUCHED markup
    # (htmlRaw), which the clone's regex never sees — so marking only the clone
    # left the twin unmarked and the capture fell back to a whole-page shot.
    raw_markup = re.sub(r"^(\s*<[a-zA-Z][\w-]*)", r"\1 data-fidelity-subject",
                        d.get("htmlRaw", ""), count=1)
    raw_doc = f"""<!doctype html>
<html class="{d.get('htmlCls', '')}"><head><meta charset="utf-8">
<!-- Where this footer was taken from on the live page, so a check can measure
     the same region instead of guessing at a <footer> tag that may not exist.
     Half these sites have no footer element; 39-bc.com's is a plain div. -->
<meta name="fl-live-path" content="{html_escape(d.get('livePath', ''))}">
<meta name="fl-live-url" content="{html_escape(d.get('_url', ''))}">
<base href="{d.get('baseHref', '')}">
<style>html,body{{margin:0}}</style>
<style>
{chr(10).join(d.get('fontFaces', []))}
</style>
{chr(10).join('<link rel="stylesheet" href="' + u + '">' for u in d.get('unreadable', []))}
<style>
{raw_css}
{chr(10).join(d.get('_rawKeyframes', d.get('keyframes', [])))}
</style></head>
<body class="{d.get('bodyCls', '')}">
<div style="height:{d.get('scrollLead', 0)}px" aria-hidden="true"></div>{open_tags}
{defs_block}
{raw_markup}
{close_tags}</body></html>
"""
    raw_path = dst.parent.parent / "_verify" / f"{slug}.html"
    raw_path.parent.mkdir(parents=True, exist_ok=True)
    raw_path.write_text(raw_doc)
    n_un = len(d.get("unreadable", []))
    print(f"  verify twin   : {raw_path}")
    if n_un:
        print(f"  NOTE: {n_un} cross-origin stylesheet(s) could not be read and are")
        print("        re-linked in the twin. Their rules are therefore NOT part of what")
        print("        the fidelity check proves — a capture gap inside one would be")
        print("        invisible. Almost always these are font hosts.")
    print(f"written  {dst}")
    print(f"  company name  : {replaced_name} occurrence(s) -> {{{{COMPANY}}}}")
    print(f"  images        : {n_img} <img> + {n_bg} background -> slots")
    print(f"  painted art   : {n_art} mask/background picture(s) -> slot")
    print(f"  legal name    : {n_legal} copyright line(s) -> {{COMPANY}}")
    print(f"  ancestors     : {len(chain)} wrapper(s) rebuilt")
    print(f"  colours mapped: {len(mapping)} measured + {n_snap + n_snap_h} snapped to nearest")
    for v, tok in sorted(mapping.items(), key=lambda kv: kv[1]):
        print(f"      {tok:<12} <- {v}")
    if replaced_name == 0 and brand:
        print(f"  NOTE: the brand '{brand}' never appeared in the markup — its wordmark")
        print("        is probably an image or an inline SVG, so it is already a slot.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
