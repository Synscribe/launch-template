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


def map_colours(colours, footer_bg):
    """Assign each measured colour a token by the job it does.

    Ground is the footer's own surface. Ink is the text colour nearest maximum
    contrast with it; ink-2 the next most used text colour. A line colour is
    anything doing border duty. An accent is a saturated colour that is none of
    the above — the one colour a footer is allowed to shout with.
    """
    mapping = {}
    bg = parse(footer_bg) or (255, 255, 255, 1)
    if footer_bg and footer_bg.strip() not in ("rgba(0, 0, 0, 0)", "transparent"):
        mapping[footer_bg.strip()] = "--ground"

    texts = [c for c in colours if c["role"] == "text" and c["value"].strip() not in mapping]
    texts.sort(key=lambda c: -contrast(parse(c["value"]) or (0, 0, 0, 1), bg))
    if texts:
        mapping[texts[0]["value"].strip()] = "--ink"
    for c in texts[1:]:
        rgb = parse(c["value"])
        # An accent is a colour a footer SHOUTS with, so it has to be both
        # saturated and legible on the ground. rgb(19,30,64) is 0.70 saturated
        # and invisible on a near-black footer — it was reading as an accent on
        # saturation alone, which is how a background colour got that token.
        if (rgb and saturation(rgb) > 0.45 and contrast(rgb, bg) >= 3.0
                and "--accent" not in mapping.values()):
            mapping[c["value"].strip()] = "--accent"
        else:
            mapping[c["value"].strip()] = "--ink-2"

    for c in colours:
        v = c["value"].strip()
        if v in mapping:
            continue
        if c["role"] == "line":
            mapping[v] = "--line"
        elif c["role"] == "bg":
            mapping[v] = "--ground-2"
        else:
            mapping[v] = "--ink-2"
    return mapping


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
    // name is rarely the old one's length — "Peekshifts" against "Mitra" — so a
    // fixed size would either overflow the footer or sit lost inside it. Start
    // from the height, then shrink until the width fits.
    // SVG wordmark: the <text> replaced outlined letterforms, so the viewBox
    // has to follow the new name's measured advance width or the glyphs are
    // squeezed into the old name's proportions.
    document.querySelectorAll('svg[data-wordmark="svg"]').forEach(function (svg) {
      var t = svg.querySelector('[data-brand="company"]');
      if (!t || !t.getBBox) return;
      try {
        var bb = t.getBBox();
        if (!bb.width || !bb.height) return;
        var pad = bb.height * 0.06;
        svg.setAttribute("viewBox",
          (bb.x - pad) + " " + (bb.y - pad) + " " +
          (bb.width + pad * 2) + " " + (bb.height + pad * 2));
        // Keep the mark's height, let the box take the width the name needs.
        var h = svg.getBoundingClientRect().height;
        if (h > 2) svg.style.width = (h * ((bb.width + pad * 2) / (bb.height + pad * 2))) + "px";
      } catch (e) { /* a detached svg cannot be measured */ }
    });

    // Mask wordmark: the box behind it — its gradient, its animation — is left
    // exactly as the reference wrote it. Only the mask is rebuilt, from the new
    // name set as SVG text, so the effect shows through the new letters.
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
      // Same height as the reference's mark, width as the new name needs.
      el.style.height = boxH + "px";
      el.style.width = (boxH * (bb.width / bb.height)) + "px";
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
      // width. "Peekshifts" is ten letters where "Arlo" was four; measuring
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
      var room = Math.max(boxW, Math.floor(edge - eb.left - 16));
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
    document.documentElement.setAttribute("data-branded", "1");
  };
  /* A clone opened on its own still has to look like something, so it brands
     itself with the defaults rather than showing raw {{COMPANY}} braces. */
  window.applyBrand({ company: "Acme", tagline: "The one line that says what it does.",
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
        if MASKY.search(prop) or prop.startswith("--"):
            return f"{prop}{colon}{SLOT_SHAPE}"
        # Keep a gradient if the declaration also has one; it is a colour
        # instruction, not a picture, and its stops are already tokenised.
        grad = re.search(r'(?:linear|radial|conic)-gradient\([^;}]*\)', value)
        if grad:
            return f"{prop}{colon}{grad.group(0)}"
        return f"{prop}{colon}var(--img-ground, none)"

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
    mapping = map_colours(d["colours"], d.get("footerBg", ""))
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
        pat = re.compile(re.escape(brand), re.I)
        html, extra = pat.subn("{{COMPANY}}", html)
        replaced_name += extra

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

    html, n_img = re.subn(r"<img\b[^>]*>", slot, html)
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
    html = re.sub(r'\s[\w:-]+\s*=\s*"(?:https?:)?//[^"]*"', "", html)
    # Embedded vector artwork first: it has to be caught BEFORE the CDN sweep
    # below, which only matches http urls and would leave a data: URI untouched.
    css, n_art = slot_embedded_art(css)

    # background-image urls point at the reference's CDN; blank them to a token
    css, n_bg = re.subn(r"background-image\s*:\s*url\(\s*(['\"]?)(?!data:)[^)]*\)",
                        "background-image: var(--img-ground, none)", css)
    html = re.sub(r"url\((['\"]?)(https?:)?//[^)]*\1\)", "var(--img-ground, none)", html)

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
    html = re.sub(r"^(\s*<[a-zA-Z][\w-]*)", r"\1 data-fidelity-subject", html, count=1)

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
  --ground: #f2f1e9; --ground-2: #faf9f2; --ink: #2c2623; --ink-2: #6e675c;
  --line: #dbd9c9; --accent: #8d4a22;
  --sans: system-ui, sans-serif; --display: Georgia, serif;
}}
html, body {{ margin: 0; background: var(--ground); }}
.fl-wordmark {{ display: inline-flex; align-items: center; white-space: nowrap;
  font-family: var(--display); color: var(--ink); font-weight: 600;
  letter-spacing: -0.02em; line-height: 1; overflow: visible; }}
.fl-slot {{ display: inline-block; vertical-align: middle;
  width: calc(var(--slot-w, 24) * 1px); height: calc(var(--slot-h, 24) * 1px);
  background: var(--img-ground, color-mix(in srgb, var(--ink) 12%, transparent));
  border-radius: 4px; font-size: 0; color: transparent; }}
</style>
<style>
{css}
{chr(10).join(d.get('keyframes', []))}
</style></head>
<body class="{d.get('bodyCls', '')}">{open_tags}
{html}
{close_tags}</body></html>
"""
    out = out.replace("</body></html>", BRAND_SCRIPT + "</body></html>")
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
