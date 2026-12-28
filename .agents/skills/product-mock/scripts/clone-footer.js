// Clone a live footer into a self-contained, tokenised snippet.
//
// Takes the footer's real markup and the CSS rules that actually apply to it,
// then replaces everything client-specific with a variable:
//   the company name  -> {{COMPANY}}
//   every colour      -> var(--ground|--ink|--ink-2|--line|--accent)
//   every image       -> a slot on var(--img-*), never the reference's file
// so the snippet can be dropped into any project, point at that project's
// design guide, and come out wearing its brand instead of the reference's.
//
// Hover states, transitions and keyframes come along, because they live in the
// CSS rules rather than in computed style — that is why this copies RULES and
// not a flattened style attribute.
const cfg = JSON.parse(await readFile("clone-footer-config.json"));
const page = await browser.getPage("clone-footer");
await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto(cfg.url, { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(cfg.settleMs || 4000);
await page.evaluate(async () => {
  const s = window.innerHeight * 0.8;
  for (let y = 0; y < document.documentElement.scrollHeight; y += s) {
    window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 110));
  }
  window.scrollTo(0, document.documentElement.scrollHeight);
  await new Promise((r) => setTimeout(r, 1200));
});
await page.waitForTimeout(1200);

// Make the unreadable stylesheets readable BEFORE anything is captured.
//
// A browser refuses a script access to `sheet.cssRules` for a cross-origin
// sheet, and the capture simply skipped those — which on a CDN-hosted site is
// most of the CSS. Fetching the same URL and re-adding it as an inline <style>
// makes it same-origin, so the existing walker reads it like any other sheet.
// Same bytes, same cascade position — each copy is inserted right where the
// original <link> sat.
const reread = await page.evaluate(async () => {
  const blocked = [...document.styleSheets].filter((s) => {
    if (!s.href) return false;
    try { return !s.cssRules; } catch (e) { return true; }
  });
  let ok = 0, failed = 0;
  for (const sheet of blocked) {
    try {
      const res = await fetch(sheet.href, { credentials: "omit" });
      if (!res.ok) { failed++; continue; }
      const text = await res.text();
      const style = document.createElement("style");
      style.setAttribute("data-reread", sheet.href);
      // Relative url()s inside the sheet resolved against the sheet's own
      // location; inlined here they would resolve against the page instead.
      style.textContent = text.replace(
        /url\((['"]?)(?!data:|https?:|\/\/|#)([^'")]+)\1\)/g,
        (m, q, u) => `url(${q}${new URL(u, sheet.href).href}${q})`);
      (sheet.ownerNode || document.head).parentNode
        .insertBefore(style, (sheet.ownerNode || document.head).nextSibling);
      ok++;
    } catch (e) { failed++; }
  }
  return { blocked: blocked.length, ok, failed };
});
console.log(`note: ${reread.blocked} unreadable stylesheet(s); ` +
            `${reread.ok} re-read inline, ${reread.failed} still unreadable`);
await page.waitForTimeout(600);

// Force every image to load before anything is measured. A lazy image that has
// not loaded has no intrinsic size, so its box measures zero — and a slot built
// from that box is a hole where the composition expected a picture. leedlime's
// 22 directory badges and getnudge's tree line all came out 0 wide this way.
await page.evaluate(async () => {
  const imgs = [...document.images];
  imgs.forEach((i) => { i.loading = "eager"; i.decoding = "sync"; });
  await Promise.race([
    Promise.all(imgs.map((i) => i.complete ? null
      : new Promise((r) => { i.addEventListener("load", r, { once: true });
                             i.addEventListener("error", r, { once: true }); }))),
    new Promise((r) => setTimeout(r, 5000)),
  ]);
});
await page.waitForTimeout(600);

const out = await page.evaluate(({ sel, brand }) => {
  // --- find the footer, same rules the dissector earned -----------------------
  const DEFAULT_SEL = 'footer, [role=contentinfo], [class*="footer" i], [id*="footer" i]';
  const docH = document.documentElement.scrollHeight;
  const cands = [...document.querySelectorAll(sel || DEFAULT_SEL)]
    .filter((el) => el !== document.documentElement && el !== document.body)
    .map((el) => {
      const b = el.getBoundingClientRect();
      return { el, links: el.querySelectorAll("a").length, height: b.height, width: b.width,
               fromBottom: docH - (b.bottom + window.scrollY) };
    })
    // A footer spans the page. Without the width floor, trove.quest's 553px
    // legal strip won the pick and the "footer" cloned as a 553x41 line of
    // Terms/Privacy — it sat lowest and had 3 links, so every other rule
    // passed it.
    .filter((c) => c.height > 40 && c.height < docH * 0.6 && c.links >= 3
                   && c.width > window.innerWidth * 0.6)
    .sort((a, b) => (a.fromBottom - b.fromBottom) || (b.links - a.links));
  let foot = cands[0]?.el;
  if (!foot) return { error: "no footer found" };

  // Climb to the whole bottom BAND, not just the <footer> tag.
  //
  // What a person calls the footer is often bigger than the element: on
  // cooldock.app the scene behind it, on getmitra.com the aurora and the giant
  // wordmark, on luffu.com the headline and the newsletter all sit OUTSIDE
  // <footer>, in the section that holds it. Copying the tag alone produced a
  // plain band with none of what makes the footer recognisable.
  //
  // The test is that the ancestor ENDS where the footer ends — the footer is
  // its last thing — and that it is still a section rather than the page.
  {
    const fb0 = foot.getBoundingClientRect();
    const cap = Math.min(docH * 0.45, window.innerHeight * 2.2);
    let node = foot.parentElement;
    while (node && node !== document.body && node !== document.documentElement) {
      const b = node.getBoundingClientRect();
      if (Math.abs(b.bottom - fb0.bottom) > 10) break;   // more page below it
      if (b.height > cap) break;                          // that is the page, not a band
      if (b.width < fb0.width - 2) break;                 // narrower: a column, not a band
      foot = node;
      node = node.parentElement;
    }

    // The band is usually not an ancestor — on luffu.com, getmitra.com and
    // cooldock.app the wrapper is exactly the footer's own height. What the
    // eye reads as part of the footer is the section TOUCHING it from above:
    // luffu's headline and newsletter is a full-width 501px block with a 0px
    // gap. So absorb contiguous siblings, and only contiguous ones — the
    // 167px gap above cooldock's stray header is what keeps that out.
    const band = [foot];
    const fw = foot.getBoundingClientRect().width;
    let prev = foot.previousElementSibling;
    // ONE sibling only. Sections stack flush against each other, so after
    // taking getnudge.info's "Let's talk" band the next one up measured as
    // flush too and its 808px Partners block came with it. A footer has one
    // sign-off, not a run of them.
    for (let i = 0; i < 1 && prev; i++) {
      const b = prev.getBoundingClientRect();
      const gap = band[0].getBoundingClientRect().top - b.bottom;
      if (gap > 4 || gap < -4) break;
      if (b.width < fw - 2 || b.height < 24) break;
      if (b.height > window.innerHeight * 0.9) break;
      // A closing band is a sign-off: a line, a field, a button. getnudge.info's
      // "Partners" section is the same shape as luffu.com's newsletter band and
      // sat just as tight against the footer, so size alone let a content
      // section in. Link density is what separates them.
      if (prev.querySelectorAll("a").length > 4) break;
      if (prev.querySelectorAll("h1, h2").length > 1) break;
      band.unshift(prev);
      prev = prev.previousElementSibling;
    }
    if (band.length > 1) {
      // Wrap them so the clone has one root, without moving anything live.
      const holder = document.createElement("div");
      holder.setAttribute("data-fl-band", String(band.length));
      band[0].parentElement.insertBefore(holder, band[0]);
      band.forEach((el) => holder.appendChild(el));
      foot = holder;
    }
  }

  // Split a selector list on TOP-LEVEL commas: `:is(a, b)` holds its own.
  const splitSel = (text) => {
    const parts = []; let depth = 0, buf = "";
    for (const ch of text) {
      if (ch === "(" || ch === "[") depth++;
      else if (ch === ")" || ch === "]") depth--;
      if (ch === "," && depth === 0) { parts.push(buf); buf = ""; } else buf += ch;
    }
    parts.push(buf);
    return parts.map((x) => x.trim()).filter(Boolean);
  };

  // The ancestor chain, captured as data. A footer's layout is routinely owned
  // by a wrapper ABOVE it — `.site .footer-wrap .cols { display: grid }`. Those
  // rules match on the live page, so they were kept, but the clone had no
  // ancestors for them to apply through: good-fella's three side-by-side
  // columns collapsed into one left-hand stack. Rebuilding the chain makes the
  // reference's own selectors work unchanged, which also means no selector
  // rewriting at all.
  const chain = [];
  for (let a = foot.parentElement; a && a !== document.body; a = a.parentElement) {
    chain.unshift({ tag: a.tagName.toLowerCase(), cls: a.getAttribute("class") || "",
                    id: a.getAttribute("id") || "" });
  }
  const htmlCls = document.documentElement.getAttribute("class") || "";
  const bodyCls = document.body.getAttribute("class") || "";

  // Rules that style an ancestor are part of the layout, so they must be kept
  // too — matching only the footer's own subtree dropped every wrapper rule.
  const ancestors = [];
  for (let a = foot.parentElement; a; a = a.parentElement) ancestors.push(a);
  // Pieces that paint across the band from OUTSIDE the footer — getmitra.com's
  // aurora, cooldock.app's scene. These get copied exactly like the footer:
  // the real node and the real rules that match it. Rebuilding them from a few
  // computed values and inventing a fade to cover the difference is what made
  // them read wrong; a copy carries whatever the page actually does.
  const outside = (() => {
    const fb = foot.getBoundingClientRect();
    const taken = new Set();
    const found = [];
    [...document.querySelectorAll("body *")].forEach((el0) => {
      let el = el0;
      if (foot.contains(el) || el.contains(foot)) return;
      if (el.closest("nav, form, button, dialog, [role=dialog]")) return;
      // A backdrop is scenery. 39-bc.com's newsletter popup holds an image and
      // overlapped the band, so it came through as a layer and brought its
      // buttons and their white/black inline styles with it.
      if (el.querySelector("button, form, input, dialog, [role=dialog]")) return;
      if (/fixed|sticky/.test(getComputedStyle(el).position)) return;
      let p = el.parentElement;
      while (p) { if (taken.has(p)) return; p = p.parentElement; }
      const b = el.getBoundingClientRect();
      if (b.width < 60 || b.height < 40) return;
      if (Math.min(b.bottom, fb.bottom) - Math.max(b.top, fb.top) < 24) return;
      const cs = getComputedStyle(el);
      if (cs.visibility === "hidden" || cs.opacity === "0") return;
      const paints = /^(IMG|VIDEO|CANVAS|PICTURE)$/.test(el.tagName) ||
                     (cs.backgroundImage && cs.backgroundImage !== "none") ||
                     el.querySelector("img, video, canvas");
      if (!paints) return;
      // Climb to the whole scenery group. getmitra.com's aurora is a <video>
      // inside "Footer Vid", which sits inside "Footer Vid Wrapper" — a peach
      // block that is what blends the picture into the footer. Copying only
      // the inner container left a black band where that blend should be.
      let top = el;
      for (let up = top.parentElement; up && up !== document.body; up = up.parentElement) {
        if (up.contains(foot)) break;
        const ub = up.getBoundingClientRect();
        if (ub.height > b.height * 2 + 200) break;
        // No overlap test on the GROUP: getmitra.com's "Footer Vid Wrapper"
        // reaches the footer by exactly 1px, and requiring 10 left the peach
        // block that blends the aurora into the band behind on the live page.
        // What has to overlap is the piece inside it, which is already checked.
        if (up.querySelector("button, form, input, dialog, [role=dialog]")) break;
        top = up;
      }
      el = top;
      const tb = el.getBoundingClientRect();
      taken.add(el);
      found.push({ el,
        left: Math.round(tb.left - fb.left), top: Math.round(tb.top - fb.top),
        w: Math.round(tb.width), h: Math.round(tb.height),
        // How far the group's CONTENT reaches above the band, which is not
        // the group's own box: getmitra.com's wrapper stops 422px above the
        // footer while the video inside it reaches 518, so sizing the room
        // from the box alone clipped 96px off the top of the picture.
        vtop: Math.round(Math.min(tb.top, ...[...el.querySelectorAll("*")]
          .map((n) => n.getBoundingClientRect().top)
          .filter((y) => Number.isFinite(y))) - fb.top) });
    });
    return found.sort((a, z) => z.w * z.h - a.w * a.h).slice(0, 3);
  })();
  const outsideEls = outside.flatMap((o) => [o.el, ...o.el.querySelectorAll("*")]);

  const subtree = [...ancestors, foot, ...foot.querySelectorAll("*"), ...outsideEls];

  // --- the CSS rules that actually apply to this subtree ----------------------
  const kept = [];
  const keyframes = new Map();
  const fonts = new Set();
  const fontFaces = new Set();
  // A url() inside a CSS rule resolves against THE STYLESHEET's location, not
  // the document's. Inlining a rule into the page silently re-points every
  // relative url at the wrong place: good-fella's geistMono lives at
  // /_next/static/media/… relative to /_next/static/css/…, so inlined it 404'd
  // and the mono rows — the exact rows the pixel diff showed drifting — fell
  // back to a system face with different metrics.
  const absolutise = (cssText, sheetHref) => {
    if (!sheetHref) return cssText;
    return cssText.replace(/url\((['"]?)([^'")]+)\1\)/g, (m, q, u) => {
      if (/^(https?:|data:|#|\/\/)/.test(u)) return m;
      try { return `url("${new URL(u, sheetHref).href}")`; } catch { return m; }
    });
  };

  const walk = (rules, sheetHref) => {
    for (const rule of rules) {
      try {
        if (rule.type === CSSRule.STYLE_RULE) {
          // A selector list may match on one part only; keep the matching parts.
          const parts = splitSel(rule.selectorText);
          const hits = parts.filter((sp) => {
            // Strip pseudo-classes, but NOT an escaped colon. Tailwind writes its
              // variants as `.lg\:grid-span-3`, and a naive /::?[a-z-]+/ ate the
              // class name itself, leaving `.lg\` — which matches nothing, so every
              // responsive and hover utility was dropped from every Tailwind site.
              // good-fella's three columns were `lg:grid-span-3`; without them each
              // child kept its base `grid-span-12` and stacked.
              const base = sp.replace(/(?<!\\)::?[a-z-]+(\([^)]*\))?/gi, "").trim() || "*";
            try { return subtree.some((el) => el.matches(base)); } catch { return false; }
          });
          if (hits.length) kept.push(absolutise(`${hits.join(", ")} { ${rule.style.cssText} }`, sheetHref));
        } else if (rule.type === CSSRule.MEDIA_RULE) {
          const inner = [];
          for (const r2 of rule.cssRules) {
            if (r2.type !== CSSRule.STYLE_RULE) continue;
            const parts = splitSel(r2.selectorText);
            const hits = parts.filter((sp) => {
              // Strip pseudo-classes, but NOT an escaped colon. Tailwind writes its
              // variants as `.lg\:grid-span-3`, and a naive /::?[a-z-]+/ ate the
              // class name itself, leaving `.lg\` — which matches nothing, so every
              // responsive and hover utility was dropped from every Tailwind site.
              // good-fella's three columns were `lg:grid-span-3`; without them each
              // child kept its base `grid-span-12` and stacked.
              const base = sp.replace(/(?<!\\)::?[a-z-]+(\([^)]*\))?/gi, "").trim() || "*";
              try { return subtree.some((el) => el.matches(base)); } catch { return false; }
            });
            if (hits.length) inner.push(absolutise(`  ${hits.join(", ")} { ${r2.style.cssText} }`, sheetHref));
          }
          if (inner.length) kept.push(`@media ${rule.conditionText} {\n${inner.join("\n")}\n}`);
        } else if (rule.type === CSSRule.KEYFRAMES_RULE) {
          keyframes.set(rule.name, absolutise(rule.cssText, sheetHref));
        } else if (rule.type === CSSRule.FONT_FACE_RULE) {
          fonts.add(rule.style.getPropertyValue("font-family").replace(/["']/g, ""));
          // Keep the RULE, not just the family name. Carrying only the name
          // left every verification twin with 0 font faces loaded against the
          // live page's 9, so the whole footer re-rendered in system fallbacks
          // and ~6% of pixels differed for a reason that had nothing to do with
          // the clone's structure. Relative src URLs resolve via the <base>.
          fontFaces.add(absolutise(rule.cssText, sheetHref));
        } else if (rule.cssRules) {
          walk(rule.cssRules, sheetHref);
        }
      } catch { /* cross-origin sheet: skip */ }
    }
  };
  // Stylesheets the browser will not let a script read. Typekit, Google Fonts
  // and most CDN-hosted sheets are cross-origin, and `sheet.cssRules` throws:
  // good-fella's `aktiv-grotesk` @font-face rules live in one, which is why the
  // twin loaded 0 font faces against the live page's 9 and ~6% of pixels
  // differed on glyph shapes alone. Record them so the verification twin can
  // re-link them — and so the fidelity figure can say it did.
  const unreadable = [];
  for (const sheet of document.styleSheets) {
    try {
      walk(sheet.cssRules, sheet.href || location.href);
    } catch {
      if (sheet.href) unreadable.push(sheet.href);
    }
  }
  // keep only the keyframes the kept rules actually reference
  const cssBody = kept.join("\n");
  const usedKf = [...keyframes.entries()]
    .filter(([name]) => new RegExp(`\\b${name}\\b`).test(cssBody))
    .map(([, text]) => text);

  // --- the colours in play, with the role each one plays -----------------------
  const footCS = getComputedStyle(foot);
  const tally = {};
  const bump = (v, role) => {
    if (!v || /^(rgba?\(0, 0, 0, 0\)|transparent|none|initial)$/.test(v)) return;
    const k = v.trim();
    (tally[k] ||= { n: 0, roles: {} }).n++;
    tally[k].roles[role] = (tally[k].roles[role] || 0) + 1;
  };
  subtree.forEach((el) => {
    const c = getComputedStyle(el);
    bump(c.backgroundColor, "bg");
    bump(c.color, "text");
    ["Top", "Right", "Bottom", "Left"].forEach((s2) => {
      if (parseFloat(c[`border${s2}Width`]) > 0) bump(c[`border${s2}Color`], "line");
    });
  });
  const colours = Object.entries(tally)
    .map(([value, t]) => ({ value, n: t.n,
      role: Object.entries(t.roles).sort((a, b) => b[1] - a[1])[0][0] }))
    .sort((a, b) => b.n - a.n);

  // --- images, as slots -------------------------------------------------------
  const images = [];
  subtree.forEach((el) => {
    const b = el.getBoundingClientRect();
    if (b.width < 2 || b.height < 2) return;
    if (el.tagName === "IMG") {
      images.push({ kind: "img", w: Math.round(b.width), h: Math.round(b.height),
                    alt: el.getAttribute("alt") || "", inLink: !!el.closest("a"),
                    src: (el.getAttribute("src") || "").slice(0, 80) });
    } else if (el.tagName === "svg") {
      images.push({ kind: "svg", w: Math.round(b.width), h: Math.round(b.height) });
    } else {
      const bg = getComputedStyle(el).backgroundImage;
      if (bg && bg !== "none" && /url\(/.test(bg))
        images.push({ kind: "bg", w: Math.round(b.width), h: Math.round(b.height) });
    }
  });

  // --- strip the reference's identity, in the DOM ------------------------------
  // Regex over the serialised HTML cannot see a name that Framer has split into
  // one span per character, which is how joinarlo.com's giant "Arlo" wordmark
  // survived the clone while its copyright line templated correctly. Walking a
  // detached copy fixes that and lets the tagline be slotted the same way.
  // Two copies. `raw` keeps the reference's own name, colours and images and is
  // ONLY ever used to prove the clone is pixel-accurate against the live page;
  // it is never shipped into a project. `copy` is the one that gets templated.
  // Without raw there is nothing to diff against, because the templated clone
  // differs from the live footer by design.
  const raw = foot.cloneNode(true);
  // Absolute URLs so the reference's own assets still load off its CDN in the
  // verification copy — a relative src would 404 and the diff would be noise.
  raw.querySelectorAll("[src], [srcset], [href]").forEach((el) => {
    ["src", "href"].forEach((a) => {
      const v = el.getAttribute(a);
      if (v && !/^(https?:|data:|#|mailto:|tel:)/.test(v)) {
        try { el.setAttribute(a, new URL(v, location.href).href); } catch { /* keep */ }
      }
    });
    const ss = el.getAttribute("srcset");
    if (ss) {
      try {
        el.setAttribute("srcset", ss.split(",").map((part) => {
          const bits = part.trim().split(/\s+/);
          bits[0] = new URL(bits[0], location.href).href;
          return bits.join(" ");
        }).join(", "));
      } catch { /* keep */ }
    }
  });
  // Stamp every picture-bearing element BEFORE cloning, so each copy can find
  // the exact live element it came from. Pairing the two lists by position is
  // what put the wordmark's box on joinarlo's social icons, and leedlime's copy
  // holds 70 images against the live footer's 68 — any index pairing is then
  // wrong by two from that point on. An id survives cloning; a position does not.
  let flId = 0;
  // Every element, not just img and svg: a wordmark is often a plain div wearing
  // a CSS mask, and without an id on it there is no way to find its twin in the
  // copy. The ids are stripped again when the clone is written out.
  foot.querySelectorAll("*").forEach((el) => {
    el.setAttribute("data-fl-id", String(flId++));
  });
  const copy = foot.cloneNode(true);

  // Point every relative asset at the reference's own origin. The clone is
  // served from 127.0.0.1, where leedlime.com's src="/images/lime-field-paint.jpg"
  // and src="/logo.svg" are both 404s — which is why its landscape painting and
  // its clover mark were missing while the markup looked correct.
  [copy, raw].forEach((root) => {
    root.querySelectorAll("img, source, image, use").forEach((el) => {
      ["src", "href", "xlink:href", "poster"].forEach((a) => {
        const v = el.getAttribute(a);
        if (!v || /^(data:|https?:|\/\/|#)/.test(v)) return;
        try { el.setAttribute(a, new URL(v, location.href).href); } catch (e) { }
      });
      const ss = el.getAttribute("srcset");
      if (ss) {
        try {
          el.setAttribute("srcset", ss.split(",").map((part) => {
            const bits = part.trim().split(/\s+/);
            if (!bits[0] || /^(data:|https?:|\/\/)/.test(bits[0])) return part.trim();
            bits[0] = new URL(bits[0], location.href).href;
            return bits.join(" ");
          }).join(", "));
        } catch (e) { }
      }
    });
  });

  const liveById = (el) => {
    const id = el.getAttribute("data-fl-id");
    return id === null ? null : foot.querySelector(`[data-fl-id="${id}"]`);
  };
  let nameHits = 0;
  if (brand) {
    const rx = new RegExp(brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
    // Collapse an element whose ENTIRE text is the brand but whose text is
    // spread over children — the per-character-span case.
    copy.querySelectorAll("*").forEach((el) => {
      const txt = (el.textContent || "").replace(/\s+/g, " ").trim();
      if (!el.children.length || txt.toLowerCase() !== brand.toLowerCase()) return;
      // Put the whole name in the FIRST text node and empty the rest, instead
      // of flattening the element. Flattening threw away the per-letter spans
      // that carried cooldock.app's display sizing, so its giant bottom
      // wordmark came back at body size.
      const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      const ns = [];
      while (w.nextNode()) if (w.currentNode.nodeValue.trim()) ns.push(w.currentNode);
      if (!ns.length) return;
      ns[0].nodeValue = brand;
      for (let i = 1; i < ns.length; i++) ns[i].nodeValue = "";
    });
    const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach((n) => {
      if (rx.test(n.nodeValue)) {
        rx.lastIndex = 0;
        n.nodeValue = n.nodeValue.replace(rx, () => { nameHits++; return "{{COMPANY}}"; });
      }
      rx.lastIndex = 0;
    });
  }
  // The domain is the company name in another shape, and it does not match it
  // literally: good-fella.com never matched the brand "Good Fella", so the
  // clone shipped contact@good-fella.com, julian@ and adrian@ intact. Replace
  // every spelling the name can take in a hostname.
  let domainHits = 0;
  {
    const base = (brand || "").toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
    const forms = new Set();
    if (base) {
      forms.add(base.replace(/\s+/g, ""));
      forms.add(base.replace(/\s+/g, "-"));
      forms.add(base.replace(/\s+/g, ""));
      [...forms].forEach((f) => { forms.add("get" + f); forms.add("join" + f); forms.add("use" + f); forms.add("with" + f); });
    }
    try {
      forms.add(new URL(location.href).hostname.replace(/^www\./, "").split(".")[0]);
    } catch { /* no location */ }
    const alts = [...forms].filter(Boolean).map((f) => f.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|");
    if (alts) {
      const dre = new RegExp(`(?:www\\.)?(?:${alts})\\.[a-z]{2,10}(?:\\.[a-z]{2,6})?`, "gi");
      const w2 = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
      const ns = [];
      while (w2.nextNode()) ns.push(w2.currentNode);
      ns.forEach((n) => {
        n.nodeValue = n.nodeValue.replace(dre, () => { domainHits++; return "{{DOMAIN}}"; });
      });
    }
  }

  // THE WORDMARK BECOMES THE COMPANY NAME, NOT A GREY BOX.
  //
  // A footer library exists to answer one question: what would this footer
  // look like as MY company? A slot where the name goes refuses to answer it —
  // getmitra.com's clone showed a frame the size of "Mitra" and the reader
  // learns nothing. The reference's letterforms are theirs and cannot travel,
  // but the SLOT IT OCCUPIES can be filled with type, so the clone shows the
  // new name at the old name's size, weight and position.
  //
  // Artwork that is not a wordmark — an icon, a badge, a photograph, pengon's
  // mountain scene — still becomes a slot. Only the name becomes text.
  const brandRe = brand ? new RegExp(brand.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i") : null;
  const wordmarkish = (el, b) => {
    const ratio = b.height ? b.width / b.height : 0;
    // A wordmark is a word: wider than it is tall, but not a hairline rule.
    if (b.width < 60 || ratio < 1.8 || ratio > 12) return false;
    const says = [el.getAttribute("alt"), el.getAttribute("aria-label"),
                  el.getAttribute("class"), el.getAttribute("title"),
                  el.querySelector && el.querySelector("title")
                    ? el.querySelector("title").textContent : ""].join(" ");
    if (/logo|wordmark|brand/i.test(says)) return true;
    if (brandRe && brandRe.test(says)) return true;
    // The wrapper often carries the label rather than the drawing itself.
    // withotter.com's mark is a bare <svg> inside
    // <div aria-label="home" class="brand_logo cc-footer">, so nothing ON the
    // svg said "logo" and the name was left as the reference's own.
    const holder = el.parentElement && el.parentElement.closest(
      '[class*="logo" i], [class*="brand" i], [class*="wordmark" i], [aria-label]');
    if (holder) {
      const label = (holder.getAttribute("aria-label") || "") + " " +
                    (holder.getAttribute("class") || "");
      if (/logo|wordmark|brand|^\s*home\s*$|\bhome\b/i.test(label)) return true;
      if (brandRe && brandRe.test(label)) return true;
    }
    // A mark sitting in the link home is the logo, whatever it is called.
    const a = el.closest && el.closest("a");
    if (a) {
      const href = a.getAttribute("href") || "";
      // THIS site's home, not any site's home. Accepting every bare domain made
      // leedlime's 37 directory badges into wordmarks: each one links to the
      // homepage of the directory that listed it, which is someone else's logo
      // pointing at someone else's front door.
      if (href === "/" || href === "#") return true;
      try {
        const u = new URL(href, location.href);
        if (u.host === location.host && (u.pathname === "/" || u.pathname === "")) return true;
      } catch (e) { /* not a url we can judge */ }
    }
    // Nothing labels good-fella.com's giant mark — no alt, no title, no link,
    // a class of "w-full text-foreground opacity-10". What identifies it is the
    // shape of the file: an outlined wordmark is one path per letter and
    // nothing else, so nine paths and no <image>, <text> or gradient across a
    // footer-wide box is a word, not an illustration.
    if (el.tagName.toLowerCase() === "svg") {
      const paths = el.querySelectorAll("path, polygon").length;
      const other = el.querySelectorAll("image, text, foreignObject, circle, ellipse").length;
      const footW = foot.getBoundingClientRect().width || 1;
      if (paths >= 3 && paths <= 24 && other === 0 && b.width > footW * 0.25) return true;
    }
    return false;
  };

  // Gather every piece of artwork with its live box, then decide.
  const artwork = [];
  foot.querySelectorAll("img, svg, *").forEach((el) => {
    if (artwork.some((a) => a.el === el)) return;
    const tag = el.tagName.toLowerCase();
    let isArt = tag === "img" || tag === "svg";
    if (!isArt) {
      const cs = getComputedStyle(el);
      // Test each property on its own. Concatenating them meant that when one
      // was "none" and the other held the url — which is the normal case, since
      // a browser sets only one of the pair — the combined string contained
      // "none" and the element was dismissed. getmitra's 660x264 wordmark was
      // sitting there in plain sight and the check threw it away.
      isArt = [cs.maskImage, cs.webkitMaskImage, cs.mask]
        .some((v) => v && v !== "none" && /url\(/.test(v));
    }
    if (!isArt) return;
    const b = el.getBoundingClientRect();
    if (b.width < 20 || b.height < 6) return;
    artwork.push({ el, b, area: b.width * b.height });
  });

  // The largest wide piece is the wordmark even when nothing names it: that is
  // what the giant name at the foot of the page always is.
  const wide = artwork.filter((a) => a.b.height && a.b.width / a.b.height >= 1.8
                                     && a.b.width / a.b.height <= 12 && a.b.width >= 60);
  wide.sort((x, y) => y.area - x.area);
  // Named as a logo, or unnamed artwork of wordmark proportions. The second
  // clause is what catches a mask on a bare div, which is how Framer draws a
  // wordmark and carries no alt text at all. It is also what keeps leedlime's
  // 22 directory badges out: every one of them says "Featured on <someone>",
  // so they are named artwork and stay slots.
  const described = (el) => {
    const s = [el.getAttribute("alt"), el.getAttribute("aria-label"),
               el.getAttribute("title")].filter(Boolean).join(" ").trim();
    return s.length > 2;
  };
  // The unnamed fallback exists for ONE case: a wordmark drawn as a CSS mask on
  // a bare div, which is how Framer builds them and which carries no alt text.
  // Letting it take any unnamed wide picture turned leedlime.com's full-width
  // landscape painting into the word "an earlier project" three hundred pixels tall.
  const maskedArt = (el) => {
    const cs = getComputedStyle(el);
    return [cs.maskImage, cs.webkitMaskImage, cs.mask]
      .some((v) => v && v !== "none" && /url\(/.test(v));
  };
  const marks = new Set(
    wide.filter((a) => wordmarkish(a.el, a.b)
                    || (!described(a.el) && maskedArt(a.el)
                        && a.b.width / a.b.height <= 8))
        .map((a) => a.el));

  // Change the LETTERS, keep the TREATMENT.
  //
  // Replacing the whole mark with a plain <span> threw away the thing worth
  // copying: the gradient fill, the filter, the mask, whatever animates. The
  // name is the only part that is the reference's to keep, so the name is the
  // only part that goes. How that is done depends on what the mark is made of,
  // and each case keeps the effect because the effect lives on a parent, in a
  // fill attribute, or in the box behind a mask — never in the glyphs.
  let wordmarks = 0;
  marks.forEach((live) => {
    const id = live.getAttribute("data-fl-id");
    const el = id === null ? null : copy.querySelector(`[data-fl-id="${id}"]`);
    if (!el) return;
    const b = live.getBoundingClientRect();
    const tag = el.tagName.toLowerCase();
    const liveCs = getComputedStyle(live);
    const masked = [liveCs.maskImage, liveCs.webkitMaskImage, liveCs.mask]
      .some((v) => v && v !== "none" && /url\(/.test(v));

    if (tag === "svg") {
      // The mark may ALREADY be live <text> inside the svg, and then the
      // faithful move is to change the letters and touch nothing else: its
      // fill, filter, font, size and position are the treatment.
      // vansita.design is this case — a letterpress filter in <defs> (offset,
      // blur, white flood at .8) referenced from the text's filter= — and
      // rebuilding the mark from scratch threw the filter away and painted the
      // word solid black, which is the one colour that footer does not use.
      const inDefs = (n) => n.closest("defs, clipPath, mask, symbol, marker");

      // cooldock.app's giant word is an HTML <p> inside a <foreignObject>: the
      // size, the weight and the near-white colour are all CSS on that <p>.
      // Rebuilding it as SVG <text> threw every one of them away and painted
      // the word solid black over a pale footer.
      const fo = el.querySelector("foreignObject");
      if (fo && (fo.textContent || "").trim()) {
        const holders = [...fo.querySelectorAll("*")]
          .filter((n) => [...n.childNodes].some((c) => c.nodeType === 3 && c.textContent.trim()));
        const holder = holders[holders.length - 1];
        if (holder) {
          [...holder.childNodes].forEach((c) => { if (c.nodeType === 3) c.textContent = ""; });
          holder.textContent = "{{COMPANY}}";
          holder.setAttribute("data-brand", "company");
          el.setAttribute("data-wordmark", "svg-html");
          wordmarks++;
          return;
        }
      }
      // A <text> in <defs> counts, and is in fact the commonest place for the
      // letters to live: vansita.design defines the word once and paints it
      // twice with <use> — a faint pass and a pressed pass — which is what
      // makes the wordmark look embossed. Swapping the letters at the source
      // updates both passes; rebuilding the mark loses them.
      const texts = [...el.querySelectorAll("text")]
        .filter((n) => (n.textContent || "").trim());
      const liveText = texts.find((n) => !inDefs(n)) || texts[0];
      if (liveText) {
        [...liveText.childNodes].forEach((n) => {
          if (n.nodeType === 3) n.textContent = "";
        });
        // tspans carry their own positions; keep the first, clear the rest.
        const spans = [...liveText.querySelectorAll("tspan")];
        spans.slice(1).forEach((s) => s.remove());
        const holder = spans[0] || liveText;
        holder.textContent = "{{COMPANY}}";
        holder.setAttribute("data-brand", "company");
        el.setAttribute("data-wordmark", "svg-text");
        wordmarks++;
        return;
      }

      // Outlined letterforms: swap the paths for <text> IN THE SAME <svg>, and
      // carry the paths' own paint across. A fill of url(#gradient) or a
      // filter= keeps working because those reference defs that are still
      // there — the effect was never in the path data.
      const donor = [...el.querySelectorAll("path, polygon, rect, g")]
        .find((n) => !inDefs(n)) || el;
      const text = document.createElementNS("http://www.w3.org/2000/svg", "text");
      ["fill", "fill-opacity", "filter", "mask", "opacity", "style", "class",
       "clip-path"].forEach((a) => {
        const v = donor.getAttribute && donor.getAttribute(a);
        if (v) text.setAttribute(a, v);
      });
      const vb = (el.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
      const vbH = vb.length === 4 ? vb[3] : Math.round(b.height);
      const vbW = vb.length === 4 ? vb[2] : Math.round(b.width);
      // The box the REFERENCE's letters filled, measured live. Setting the new
      // type to this and leaving the frame alone is what makes a long name
      // crop at the edge the way cooldock.app's and vansita's do, instead of
      // shrinking to fit and leaving a band of empty footer under it.
      let glyphBox = null;
      try {
        const painted = [...live.querySelectorAll("path, polygon, circle, ellipse, rect, text")]
          .filter((n) => !inDefs(n));
        painted.forEach((n) => {
          const bb = n.getBBox();
          if (!bb.width || !bb.height) return;
          glyphBox = glyphBox
            ? { x: Math.min(glyphBox.x, bb.x), y: Math.min(glyphBox.y, bb.y),
                r: Math.max(glyphBox.r, bb.x + bb.width),
                b: Math.max(glyphBox.b, bb.y + bb.height) }
            : { x: bb.x, y: bb.y, r: bb.x + bb.width, b: bb.y + bb.height };
        });
      } catch (e) { glyphBox = null; }

      // Most of these marks are a LOCKUP: an icon, a gap, then the letters —
      // luffu.com's clover beside its serif name, leedlime's asterisk,
      // withotter's otter. Clearing the whole svg took the icon with the name
      // and left a bare word where the live footer has a logo. The two parts
      // separate at the widest horizontal gap between the painted shapes: an
      // icon is roughly square and sits on one side, the letters span the rest.
      let keepLeft = null, textX = 0;
      const SHAPE_SEL = "path, polygon, circle, ellipse, rect";
      const shapes = [...el.querySelectorAll(SHAPE_SEL)].filter((n) => !inDefs(n));
      // Measure on the LIVE svg: `el` belongs to a detached copy, where
      // getBBox() reports nothing, so the split never fired and every lockup
      // lost its icon anyway.
      const liveShapes = [...live.querySelectorAll(SHAPE_SEL)].filter((n) => !inDefs(n));
      if (shapes.length > 1 && liveShapes.length === shapes.length) {
        const boxes = [];
        liveShapes.forEach((n, i) => {
          try {
            const bb = n.getBBox();
            if (bb.width > 0 && bb.height > 0) boxes.push({ n: shapes[i], bb });
          } catch (e) { }
        });
        boxes.sort((a, z) => a.bb.x - z.bb.x);
        if (boxes.length > 1) {
          const span = boxes[boxes.length - 1].bb.x + boxes[boxes.length - 1].bb.width
                     - boxes[0].bb.x;
          let best = -1, bestGap = 0, reach = boxes[0].bb.x + boxes[0].bb.width;
          for (let i = 1; i < boxes.length; i++) {
            const gap = boxes[i].bb.x - reach;
            if (gap > bestGap) { bestGap = gap; best = i; }
            reach = Math.max(reach, boxes[i].bb.x + boxes[i].bb.width);
          }
          if (best > 0 && bestGap > span * 0.04) {
            const left = boxes.slice(0, best);
            const leftW = left[left.length - 1].bb.x + left[left.length - 1].bb.width
                        - left[0].bb.x;
            const leftH = Math.max(...left.map((o) => o.bb.height));
            // An icon: a narrow, roughly square cluster — not half the lockup.
            if (leftW < span * 0.45 && leftW < leftH * 2.2) {
              keepLeft = new Set(left.map((o) => o.n));
              textX = boxes[best].bb.x;
            }
          }
        }
      }

      const gh = glyphBox ? glyphBox.b - glyphBox.y : 0;
      if (glyphBox && gh > 0) {
        text.setAttribute("x", String(keepLeft ? textX : glyphBox.x));
        text.setAttribute("y", String(glyphBox.b));
        // cap height is about 0.72 of the em in most faces
        text.setAttribute("font-size", String(gh / 0.72));
      } else {
        text.setAttribute("x", String(textX));
        text.setAttribute("y", String(vbH * 0.78));
        text.setAttribute("font-size", String(vbH * 0.96));
      }
      text.setAttribute("font-family", "var(--display)");
      text.setAttribute("font-weight", "700");
      text.setAttribute("data-brand", "company");
      text.setAttribute("data-fit", keepLeft ? "svg-lockup" : "svg");
      text.textContent = "{{COMPANY}}";
      if (keepLeft) {
        // Drop only the letterforms; the icon and anything it needs stay.
        [...el.querySelectorAll("path, polygon, circle, ellipse, rect")]
          .forEach((n) => { if (!inDefs(n) && !keepLeft.has(n)) n.remove(); });
      } else {
        while (el.firstChild) el.removeChild(el.firstChild);
      }
      el.appendChild(text);
      // Paint it the colour the letterforms actually were. A donor <g> carries
      // the clip but no fill, and withotter.com's svg root says fill="none",
      // which the new text inherited — so the name was present, correctly
      // placed, and invisible.
      const painted = [...live.querySelectorAll("path, polygon, circle, ellipse, rect")]
        .filter((n) => !inDefs(n))
        .map((n) => getComputedStyle(n).fill)
        .find((f) => f && f !== "none" && f !== "rgba(0, 0, 0, 0)");
      if (painted) text.setAttribute("fill", painted);

      el.setAttribute("data-wordmark", "svg");
      el.setAttribute("preserveAspectRatio", "xMinYMid meet");
      // Same reason as the artwork slots: a mark written width="100%" takes its
      // size from an ancestor the footer does not include.
      if (b.width > 0 && b.height > 0) {
        el.style.width = Math.round(b.width) + "px";
        el.style.height = Math.round(b.height) + "px";
        el.style.maxWidth = "100%";
      }
      wordmarks++;
      return;
    }

    if (masked) {
      // A box — often animated or gradient-filled — showing through a mask cut
      // to the letters. Keep the box exactly as it is and rebuild only the
      // mask from the new name at render time. The shader is untouched.
      el.setAttribute("data-wordmark", "mask");
      el.setAttribute("data-brand-box",
        `${Math.round(b.width)}x${Math.round(b.height)}`);
      while (el.firstChild) el.removeChild(el.firstChild);
      wordmarks++;
      return;
    }

    // A raster logo has no geometry to rebuild, so the name is set as type.
    // This is the one case where the reference's treatment cannot survive.
    const span = document.createElement("span");
    span.className = "fl-wordmark";
    span.setAttribute("data-brand", "company");
    // Carry the mark's OWN paint. vansita.design's wordmark is embossed cream —
    // a pale fill plus a text-shadow pressed into the page — and replacing it
    // with type that took its colour from a token rendered it solid black,
    // which is the one thing that footer has nowhere on it.
    const lcs = getComputedStyle(live);
    const paint = ["color", "text-shadow", "-webkit-text-stroke", "opacity",
                   "letter-spacing", "font-weight", "font-style", "text-transform",
                   "mix-blend-mode", "filter"]
      .map((prop) => {
        const v = lcs.getPropertyValue(prop);
        return v && v !== "none" && v !== "normal" ? `${prop}:${v}` : "";
      })
      .filter(Boolean).join(";");
    span.setAttribute("style",
      `width:${Math.round(b.width)}px;height:${Math.round(b.height)}px` +
      (paint ? ";" + paint : ""));
    span.textContent = "{{COMPANY}}";
    el.replaceWith(span);
    wordmarks++;
  });

  // Record each image's RENDERED box before anything is replaced. Reading the
  // width/height attributes is not enough: most images carry neither, sized by
  // CSS instead, and the slot then came out `calc(auto * 1px)` — which is not a
  // length, so the box collapsed to zero. leedlime.com's 22 directory badges
  // and getnudge's four 900px-wide images all became invisible slivers.
  // Snapshot both lists first, for the same reason the SVG pass does.
  [...copy.querySelectorAll("img")].forEach((el) => {
    const src = liveById(el);
    if (!src) return;
    const b = src.getBoundingClientRect();
    let w = Math.round(b.width), h = Math.round(b.height);
    // Still nothing? Derive the missing side from the file's own proportions,
    // so the slot at least holds the shape the layout was built around.
    const nw = src.naturalWidth, nh = src.naturalHeight;
    if (!w && h && nw && nh) w = Math.round(h * (nw / nh));
    if (!h && w && nw && nh) h = Math.round(w * (nh / nw));
    if (!w && !h && nw && nh) { w = Math.min(nw, 200); h = Math.round(w * (nh / nw)); }
    if (w > 0) el.setAttribute("data-fl-w", String(w));
    if (h > 0) el.setAttribute("data-fl-h", String(h));
  });

  // An inline SVG wordmark is the reference's LOGO. Catalogued as an image but
  // never slotted, joinarlo.com's 760px "Arlo" rendered in the library at full
  // size wearing the next client's ground — the single most visible way a
  // reference's brand can travel. Small SVGs stay: an arrow or a social glyph
  // is mechanism, not identity.
  let svgSlots = 0;
  // Snapshot BOTH lists before touching anything. Looking the source up by
  // index inside the loop was wrong the moment the first replacement landed:
  // the copy's list shrank, every later index shifted by one, and joinarlo's
  // two 32x32 social icons read the 761x304 wordmark's box instead of their
  // own — rendering as two giant slabs that pushed the footer off screen.
  [...copy.querySelectorAll("svg")].forEach((el) => {
    const src = liveById(el);
    // A wordmark svg already holds the project's name as <text>; slotting it
    // here would throw that away and put a grey frame back. The two passes ran
    // in order and the second undid the first.
    if (el.getAttribute("data-wordmark")) return;
    const b = src ? src.getBoundingClientRect() : { width: 0, height: 0 };
    if (b.width < 120 && b.height < 60) return;
    const slot = document.createElement("span");
    // Keep the original's classes so the site's own CSS still shapes the slot.
    // joinarlo's three team photos are circles that overlap; as bare rounded
    // rectangles they merged into one grey blob.
    slot.className = ("fl-slot " + (el.getAttribute("class") || "")).trim();
    slot.setAttribute("data-slot", "wordmark");
    slot.setAttribute("role", "img");
    slot.setAttribute("aria-label", "wordmark");
    // Inline, for the same reason the <img> slots are: the classes carried
    // over from the original can otherwise override the measured box.
    // A zero side falls back to the viewBox's proportions, since an SVG sized
    // by aspect-ratio can measure zero before layout settles — vansita.design's
    // wordmark came out 1296x0.
    let sw = Math.round(b.width), sh = Math.round(b.height);
    const vb = (el.getAttribute("viewBox") || "").split(/[\s,]+/).map(Number);
    if (vb.length === 4 && vb[2] > 0 && vb[3] > 0) {
      if (sw && !sh) sh = Math.round(sw * (vb[3] / vb[2]));
      if (sh && !sw) sw = Math.round(sh * (vb[2] / vb[3]));
    }
    slot.setAttribute("style", `width:${sw}px;height:${sh}px`);
    // No marker text. The slot is sized by --slot-w/--slot-h, and the text was
    // only ever a label — but a site whose own CSS out-specifies .fl-slot makes
    // it visible, which is how a raw {{IMAGE}} ended up rendering in
    // cooldock.app's footer. The aria-label carries the meaning instead.
    // Mark it, do not erase it. An inline <svg> is drawing, and swapping it
    // for an empty box is what took withotter.com's "otter" mark off its card
    // — 128px wide, one pixel over the threshold that kept smaller marks. The
    // slot marker and the measured box stay so a brand guide can replace it;
    // until then the reference's own artwork is what shows.
    el.setAttribute("data-slot", "art");
    el.setAttribute("data-slot-box", `${sw}x${sh}`);
    // Pin the box it had on the live page. withotter.com's otter is written
    // width="100%" height="100%" and takes its size from an ancestor that is
    // not part of the footer, so in the clone it resolved to nothing and the
    // mark was there but zero pixels tall. max-width keeps it able to shrink.
    if (sw > 0 && sh > 0) {
      el.style.width = sw + "px";
      el.style.height = sh + "px";
      el.style.maxWidth = "100%";
    }
    svgSlots++;
  });

  // The reference's own sentences are not a mechanism. A heading left intact
  // ships "Healthcare that doesn't get in the way." into the next client's
  // library page, which is the same leak as a hex that travels.
  let taglines = 0, refTagline = "";
  copy.querySelectorAll("h1, h2, h3, h4, [class*='headline' i], [class*='tagline' i]").forEach((el) => {
    const txt = (el.textContent || "").trim();
    // A tagline is a sentence. A column heading is a label, and replacing one
    // wrecks the footer's structure: cooldock.app's "Get in touch" is 12
    // characters, cleared the old length test, and the whole contact column
    // ended up headed by the tagline.
    const words = txt.split(/\s+/).filter(Boolean).length;
    if (words < 4 || txt.length < 18 || /\{\{COMPANY\}\}/.test(txt)) return;
    // A heading that sits above a list of links is a column heading, whatever
    // its length.
    const holder = el.parentElement;
    if (holder && holder.querySelectorAll("a").length >= 3) return;
    if (!refTagline) refTagline = (el.textContent || "").trim().slice(0, 240);
    el.textContent = "{{TAGLINE}}";
    taglines++;
  });

  return {
    html: copy.outerHTML,
    htmlRaw: raw.outerHTML,
    // What is PAINTED behind the footer, when the footer itself is see-through.
    //
    // cooldock.app's footer has no background of its own: it sits over the
    // page's scene, and its giant wordmark is near-white because of what is
    // behind it. Copy the footer alone and that word is white on pale grey —
    // the colour is right and you cannot see it. Hit-testing through the
    // footer finds the picture it was designed against, which becomes the
    // clone's ground until a brand guide replaces it.
    pageGround: (() => {
      const fb = foot.getBoundingClientRect();
      if (!fb.width || !fb.height) return "";
      const fcs = getComputedStyle(foot);
      const opaque = fcs.backgroundColor &&
        !/rgba\(0, 0, 0, 0\)|transparent/.test(fcs.backgroundColor);
      if (opaque || (fcs.backgroundImage && fcs.backgroundImage !== "none")) return "";
      const pts = [[0.2, 0.3], [0.5, 0.6], [0.8, 0.85]];
      for (const [fx, fy] of pts) {
        const x = fb.left + fb.width * fx;
        const y = Math.min(window.innerHeight - 2, Math.max(2, fb.top + fb.height * fy));
        let stack = [];
        try { stack = document.elementsFromPoint(x, y); } catch (e) { continue; }
        for (const el of stack) {
          if (foot.contains(el) || el === foot) continue;
          if (el.tagName === "IMG" || el.tagName === "VIDEO") {
            const src = el.getAttribute("poster") || el.currentSrc || el.src || "";
            if (src) return `url("${src}")`;
          }
          const cs = getComputedStyle(el);
          if (cs.backgroundImage && cs.backgroundImage !== "none" &&
              !/^linear-gradient/.test(cs.backgroundImage)) return cs.backgroundImage;
        }
      }
      return "";
    })(),
    // Everything the footer points at by id but does not contain.
    //
    // withotter.com's two blobs are plain divs wearing
    // clip-path: url(#footer-shape-left) — the SHAPE is a <clipPath> in a
    // hidden <svg> at the top of the body, nowhere near the footer. Copying
    // the footer subtree alone left the reference pointing at an id that no
    // longer exists, so both blobs rendered as hard rectangles, and the same
    // would happen to any gradient fill, mask or filter kept in a page-level
    // defs block.
    // Each outside layer as its own markup, with its box relative to the
    // footer. Its CSS came along in the harvest above.
    backdrop: outside.map((o) => {
      const c = o.el.cloneNode(true);
      // Copy the playback STATE, not just the tag. getmitra.com's aurora is a
      // <video> the page never loads (paused, readyState 0) — what a visitor
      // sees is its poster still. Letting the clone autoplay showed moving
      // dunes the live site never displays, and no amount of positioning was
      // ever going to make that match.
      // A transform's TRANSLATION is already in the box we measured, so
      // replaying it moves the layer twice. getmitra.com's aurora carries a
      // translateY(-370.5px) from one of its own rules and landed 370px high.
      // The rotation is not: its 180deg flip has to stay.
      // ONLY the group's own root. Its place on the page is what the wrapper
      // reproduces, so replaying its translation would move it twice. Inside
      // the group a translate is layout, not placement — getmitra.com lifts
      // its 741px video out of a 423px wrapper with one, and zeroing that
      // dropped the picture 371px.
      const liveAll = [o.el];
      const copyAll = [c];
      liveAll.forEach((el, i) => {
        const t = copyAll[i];
        if (!t || !t.style) return;
        const m = getComputedStyle(el).transform;
        if (!m || m === "none") return;
        const nums = m.match(/matrix(3d)?\(([^)]+)\)/);
        if (!nums) return;
        const v = nums[2].split(",").map((x) => parseFloat(x));
        if (nums[1]) { v[12] = 0; v[13] = 0; v[14] = 0; }
        else { v[4] = 0; v[5] = 0; }
        t.style.setProperty("transform", `matrix${nums[1] || ""}(${v.join(",")})`, "important");
        // The pivot in pixels, from the live box. A rotation turns about its
        // element's centre, so once the copy is resized to the wrapper that
        // centre moves and the picture slides — which is how a black band got
        // between getmitra.com's aurora and its footer.
        const o0 = getComputedStyle(el).transformOrigin;
        if (o0) t.style.setProperty("transform-origin", o0, "important");
      });

      const liveV = [o.el, ...o.el.querySelectorAll("video")].filter((n) => n.tagName === "VIDEO");
      const copyV = [c, ...c.querySelectorAll("video")].filter((n) => n.tagName === "VIDEO");
      liveV.forEach((v, i) => {
        const t = copyV[i];
        if (!t) return;
        if (v.paused) t.removeAttribute("autoplay");
        else t.setAttribute("autoplay", "");
      });
      [c, ...c.querySelectorAll("*")].forEach((n) => {
        ["src", "href", "xlink:href", "poster"].forEach((a) => {
          const v = n.getAttribute && n.getAttribute(a);
          if (!v || /^(data:|https?:|\/\/|#)/.test(v)) return;
          try { n.setAttribute(a, new URL(v, location.href).href); } catch (e) { }
        });
      });
      return { html: c.outerHTML, left: o.left, top: o.top, w: o.w, h: o.h, vtop: o.vtop };
    }),

    defs: (() => {
      const wanted = new Set();
      const harvest = (s) => {
        if (!s) return;
        const re = /url\((['"]?)#([^)'"]+)\1\)/g;
        let m;
        while ((m = re.exec(s))) wanted.add(m[2]);
      };
      harvest(raw.outerHTML);
      // The captured stylesheet is where a clip-path usually lives — withotter
      // writes it in a class, not as an attribute, so the markup alone names
      // none of its shapes.
      harvest(cssBody);
      // Read computed styles off the LIVE footer. `raw` is a detached clone,
      // and getComputedStyle on a detached node returns empty strings, so this
      // loop silently found nothing at all.
      foot.querySelectorAll("*").forEach((el) => {
        const cs = getComputedStyle(el);
        ["clipPath", "maskImage", "webkitMaskImage", "filter", "fill", "stroke",
         "backgroundImage"].forEach((p) => harvest(cs[p]));
      });

      const picked = [], seen = new Set();
      const take = (id, depth) => {
        if (!id || seen.has(id) || depth > 4) return;
        seen.add(id);
        // Look inside the footer FIRST. withotter.com shows the same otter mark
        // in its header, with the same clipPath id, and getElementById returns
        // whichever comes first in the document — the header's. The footer's
        // own definition was then shadowed by a duplicate measured against a
        // 0x0 svg, which clipped the mark away.
        let node = null;
        try { if (foot.querySelector("#" + CSS.escape(id))) return; } catch (e) { }
        try { node = document.getElementById(id); } catch (e) { return; }
        // Test against the LIVE footer. `raw` is a detached copy and contains()
        // is false for every live node, so defs ALREADY inside the footer were
        // copied out a second time. A duplicate id wins by document order, and
        // withotter.com's otter mark ended up clipped by a <rect width="100%">
        // measured against the 0x0 svg this bundle lives in — present, sized,
        // dark, and painting nothing.
        if (!node || foot.contains(node)) return;
        picked.push(node.outerHTML);
        harvestInto(node.outerHTML, depth);
      };
      const harvestInto = (html, depth) => {
        const re = /url\((['"]?)#([^)'"]+)\1\)|xlink:href="#([^"]+)"|href="#([^"]+)"/g;
        let m;
        while ((m = re.exec(html))) take(m[2] || m[3] || m[4], depth + 1);
      };
      wanted.forEach((id) => take(id, 0));
      return picked.length
        ? `<svg width="0" height="0" style="position:absolute" aria-hidden="true">` +
          picked.join("") + `</svg>`
        : "";
    })(),
    baseHref: location.origin + location.pathname,
    // How far the live page scrolls before the footer. A footer-only document
    // has no scroll distance, so any scroll-linked effect — good-fella's
    // wordmark parallax — sits at its start state and the pixel diff blames the
    // clone. The twin pads this much space above the footer so the same scroll
    // happens.
    scrollLead: Math.max(0, Math.round(
      foot.getBoundingClientRect().top + window.scrollY)),
    chain,
    htmlCls,
    bodyCls,
    nameHits,
    domainHits,
    taglines,
    refTagline,
    svgSlots, wordmarks,
    css: cssBody,
    keyframes: usedKf,
    fonts: [...fonts],
    fontFaces: [...fontFaces],
    unreadable,
    colours,
    images,
    footerBg: footCS.backgroundColor,
    bodyBg: getComputedStyle(document.body).backgroundColor,
    box: { w: Math.round(foot.getBoundingClientRect().width), h: Math.round(foot.getBoundingClientRect().height) },
    tag: foot.tagName.toLowerCase(),
    cls: foot.getAttribute("class") || "",
    // The faces the footer ACTUALLY RENDERS IN, read off computed style.
    //
    // These were being taken from the page's @font-face list, which is every
    // face the site ships — baba.com declares Söhne and sets its footer in
    // Atkinson Hyperlegible Next. The clone asked for Söhne, which was never
    // loaded, fell back to Georgia, and the logotype came out a serif on a
    // footer that has no serif anywhere in it.
    // The WHOLE stack, not just the first name. A webfont often fails to load
    // in the clone, and then the browser walks the rest of the list — so the
    // reference's own fallbacks are what decide how the clone actually looks.
    // Keeping only "Atkinson Hyperlegible Next" and appending Georgia put a
    // serif logotype on a footer whose every fallback is a sans.
    bodyFontStack: getComputedStyle(foot).fontFamily || "",
    bodyFont: (getComputedStyle(foot).fontFamily || "").split(",")[0]
                .replace(/^\s*['"]?|['"]?\s*$/g, ""),
    displayFont: (() => {
      // The display face is whatever the biggest piece of text is set in.
      let best = null, bestSize = 0;
      foot.querySelectorAll("*").forEach((el) => {
        const txt = [...el.childNodes]
          .filter((n) => n.nodeType === 3 && n.textContent.trim()).length;
        if (!txt) return;
        const cs = getComputedStyle(el);
        const size = parseFloat(cs.fontSize) || 0;
        if (size > bestSize) { bestSize = size; best = cs.fontFamily; }
      });
      return (best || getComputedStyle(foot).fontFamily || "").split(",")[0]
               .replace(/^\s*['"]?|['"]?\s*$/g, "");
    })(),
    displayFontStack: (() => {
      let best = null, bestSize = 0;
      foot.querySelectorAll("*").forEach((el) => {
        const txt = [...el.childNodes]
          .filter((n) => n.nodeType === 3 && n.textContent.trim()).length;
        if (!txt) return;
        const cs = getComputedStyle(el);
        const size = parseFloat(cs.fontSize) || 0;
        if (size > bestSize) { bestSize = size; best = cs.fontFamily; }
      });
      return best || getComputedStyle(foot).fontFamily || "";
    })(),
    // A path back to the element this clone was taken FROM, so a check can
    // measure the same region on the live page. Half these sites have no
    // <footer> tag — 39-bc.com's is a plain <div> — so a checker that looks
    // for one falls back to the whole document and compares the live PAGE
    // against the clone's FOOTER. That is how the motion check came to report
    // 16 missing animations that were 16 spinning logos elsewhere on the page.
    livePath: (() => {
      const seg = (el) => {
        if (el.id) return `#${CSS.escape(el.id)}`;
        const tag = el.tagName.toLowerCase();
        const sibs = [...(el.parentElement ? el.parentElement.children : [])]
          .filter((s) => s.tagName === el.tagName);
        return sibs.length > 1 ? `${tag}:nth-of-type(${sibs.indexOf(el) + 1})` : tag;
      };
      const parts = [];
      for (let el = foot; el && el !== document.documentElement; el = el.parentElement) {
        parts.unshift(seg(el));
        if (el.id) break;
      }
      return parts.join(" > ");
    })(),
    brand,
  };
}, { sel: cfg.footerSelector, brand: cfg.brand });

if (out.error) {
  console.log(`\n  FAIL  ${out.error} on ${cfg.url}`);
  console.log("\nVERDICT: FAIL — nothing cloned");
} else {
  console.log("CLONE_JSON_START");
  console.log(JSON.stringify(out));
  console.log("CLONE_JSON_END");
  console.log(`\nVERDICT: PASS — cloned ${out.box.w}×${out.box.h}, ` +
              `${out.css.split("\n").length} rule(s), ${out.colours.length} colour(s), ` +
              `${out.images.length} image(s), ${out.nameHits} name hit(s), ` +
              `${out.taglines} tagline(s), ${out.wordmarks} name wordmark(s), ${out.domainHits} domain(s)`);
}
