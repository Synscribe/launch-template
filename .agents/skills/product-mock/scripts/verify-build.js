// Verify a BUILT page against the measured laws in references/library.md.
//
// dissect-site.js measures somebody else's site so you can learn from it.
// This measures YOURS so you can tell whether you actually applied what you
// learned. Everything here was a hand-written throwaway script on some earlier
// build; a law nobody checks is a preference.
//
// Reads the target URL from ~/.dev-browser/tmp/verify-target.txt, writes the
// raw result to ~/.dev-browser/tmp/verify-out.json, prints a pass/fail table.

const URL = (await readFile("verify-target.txt")).trim();
let OPT = {};
try { OPT = JSON.parse(await readFile("verify-opts.json")); } catch (e) { OPT = {}; }

const DESKTOP = OPT.desktop || { width: 1440, height: 900 };
const MOBILE = OPT.mobile || { width: 390, height: 844 };
const SETTLE = OPT.settle ?? 4000;

const out = { url: URL, checks: [] };
const errs = [];
const add = (name, pass, detail, law) => out.checks.push({ name, pass, detail, law });

// ---------------------------------------------------------------- desktop
// A verifier that silently tests a cached copy is worse than no verifier: you
// edit, re-run, and it reports your old page as still broken. Bust it in the
// URL, not with no-cache headers — those trip the CORS preflight on webfonts.
const bust = (u) => u + (u.includes("?") ? "&" : "?") + "_vb=" + Date.now();

const page = await browser.getPage("verify");
// dev-browser reuses named pages across runs, so clear any headers an earlier
// run left on them (no-cache headers break the webfont CORS preflight).
await page.setExtraHTTPHeaders({});
page.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
page.on("pageerror", (e) => errs.push("PAGEERROR " + e.message));
await page.setViewportSize(DESKTOP);
await page.goto(bust(URL), { waitUntil: "networkidle" });
await page.waitForTimeout(SETTLE);

// --- 1. INVENTORY ---------------------------------------------------------
// "Density is not the axis. Gate the inventory instead." titan runs 1 family,
// 1 weight. A page that needs four families is hiding a hierarchy problem.
const inv = await page.evaluate(() => {
  const fam = new Set(), wt = new Set(), col = new Set();
  // body only — <title> and <style> are text nodes too, and they are black.
  for (const el of document.body.querySelectorAll("*")) {
    if (/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(el.tagName)) continue;
    const txt = [...el.childNodes].filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim()).join("").trim();
    if (!txt) continue;
    const s = getComputedStyle(el);
    if (+s.opacity === 0 || s.visibility === "hidden") continue;
    fam.add(s.fontFamily.split(",")[0].replace(/["']/g, "").trim());
    wt.add(s.fontWeight);
    // Inverted text on a dark chip is its own ramp, not a step in the reading
    // ramp — fold it out, or every dark button inflates the count.
    const own = (s.color.match(/[\d.]+/g) || []).map(Number);
    let back = [255, 255, 255];
    for (let p = el; p && p !== document.body; p = p.parentElement) {
      const bg = getComputedStyle(p).backgroundColor;
      if (bg !== "rgba(0, 0, 0, 0)" && bg !== "transparent") {
        back = (bg.match(/[\d.]+/g) || []).map(Number); break;
      }
    }
    const L = (c) => .2126 * c[0] + .7152 * c[1] + .0722 * c[2];
    if (L(own) > L(back)) continue;   // light-on-dark: a different ramp
    col.add(s.color.replace(/rgba?\(([^,]+,[^,]+,[^,)]+).*/, "rgb($1)"));
  }
  return { families: [...fam], weights: [...wt].sort(), colors: [...col],
           willChange: [...document.querySelectorAll("*")]
             .filter((e) => getComputedStyle(e).willChange !== "auto").length };
});
out.inventory = inv;
add("Type families ≤ 2", inv.families.length <= 2,
    `${inv.families.length}: ${inv.families.join(", ")}`,
    "library: hierarchy comes from size and colour, not from more faces");
// Semantic colours (a flag red, a seal green, a highlight) earn their place, so
// the gate is on the neutral ramp: greys doing hierarchy work, not meaning.
const neutrals = inv.colors.filter((c) => {
  const [r, g, b] = (c.match(/[\d.]+/g) || []).map(Number);
  return Math.max(r, g, b) - Math.min(r, g, b) <= 14;
});
add("Neutral text ramp ≤ 4 steps", neutrals.length <= 4,
    `${neutrals.length} neutral of ${inv.colors.length} total: ${neutrals.join(" ")}`,
    "library: titan gets all hierarchy from size + colour on a tiny palette");

// --- 2. VERTICAL RHYTHM ---------------------------------------------------
// "One unit and its double. Every good site here has a quantised vertical
// scale." This is the check that would have caught the 200/160/184 raggedness.
const rhythm = await page.evaluate((sel) => {
  const secs = [...document.querySelectorAll(sel)];
  // Ink is what a reader SEES. A child clipped by an overflow-hidden parent —
  // a bleeding drawing, a cropped plate — is not ink hanging below the
  // section, and counting its full box made a section look 230px taller than
  // it renders, which reported a quantised page as ragged.
  const clipRect = (el) => {
    let r = el.getBoundingClientRect();
    let top = r.top, bottom = r.bottom, left = r.left, right = r.right;
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (/hidden|clip|scroll|auto/.test(o.overflow + " " + o.overflowX + " " + o.overflowY)) {
        const pr = p.getBoundingClientRect();
        top = Math.max(top, pr.top); bottom = Math.min(bottom, pr.bottom);
        left = Math.max(left, pr.left); right = Math.min(right, pr.right);
      }
    }
    return { top, bottom, height: bottom - top, width: right - left };
  };
  const ink = (s) => {
    let top = Infinity, bot = -Infinity;
    for (const el of s.querySelectorAll("*")) {
      if (!el.firstChild || el.ownerSVGElement) continue;
      const q = clipRect(el);
      if (q.height < 1 || q.width < 1) continue;
      const cs = getComputedStyle(el);
      if (+cs.opacity === 0 || cs.visibility === "hidden") continue;
      top = Math.min(top, q.top); bot = Math.max(bot, q.bottom);
    }
    return { id: s.id || ((s.getAttribute("class") || "").trim().split(/\s+/)[0]) || s.tagName.toLowerCase(),
             top: top + scrollY, bot: bot + scrollY };
  };
  const rows = secs.map(ink).filter((r) => isFinite(r.top));
  const gaps = [];
  for (let i = 0; i < rows.length - 1; i++) {
    gaps.push({ between: rows[i].id + " → " + rows[i + 1].id,
                px: Math.round(rows[i + 1].top - rows[i].bot) });
  }
  return gaps;
}, OPT.sectionSelector || "main > section, main > .hero, main > div[id]");

// Infer the unit rather than demanding one: the largest unit every observed
// gap is a multiple of is the scale the page is actually on, if it is on one.
//
// A plain GCD cannot be used on measured pixels. A page whose gaps are 48, 49,
// 48, 48 — one subpixel rounding away from a perfect 48 rhythm — has a GCD of
// 1 and used to FAIL, and so did 121/120/120 on a 120 rhythm. The reported
// defect was the checker's: `getBoundingClientRect` returns fractions, and
// `Math.round` on each end can shift a gap by a pixel either way. So allow
// each gap ±1px of a multiple, and report the slack when it is used.
const vals = rhythm.map((g) => g.px).filter((v) => v > 0);
// Ink extents differ by a pixel or two between blocks with different
// descenders, so a page on one rhythm measures 143/144/141. The window is
// 2px: wide enough for type metrics, far too narrow to admit 200/160/184.
const SLACK = 2;
const fits = (u) => vals.every((v) => {
  const off = Math.abs(v - Math.round(v / u) * u);
  return Math.round(v / u) >= 1 && off <= SLACK;
});
// Of the units that fit, report the one the page is actually on: the largest
// candidate, then refined to whichever nearby value the gaps sit closest to,
// so a 48px rhythm reports 48 and not 49.
const drift = (u) => vals.reduce((s, v) => s + Math.abs(v - Math.round(v / u) * u), 0);
// A unit small enough to divide anything is not a rhythm: 8px "fits"
// 193/200/225 and would pass a page with no vertical system at all. The
// floor is 24px, which is the smallest gap any site in the library uses.
const MIN_UNIT = 24;
let unit = OPT.unit || 0;
if (!unit && vals.length) {
  for (let u = Math.min(...vals) + SLACK; u >= MIN_UNIT; u--) if (fits(u)) { unit = u; break; }
  if (unit) {
    for (let u = unit - SLACK; u <= unit + SLACK; u++) {
      if (u >= 8 && fits(u) && drift(u) < drift(unit)) unit = u;
    }
  }
}
const offUnit = rhythm.filter((g) => g.px > 0 && (!unit ||
  Math.abs(g.px - Math.round(g.px / unit) * unit) > SLACK));
out.rhythm = { gaps: rhythm, unit };
// "No common unit" and "I found nothing to measure" used to print the same
// line, so a page whose sections the selector never matched reported what
// looked like a design verdict, and an agent would go off tuning spacing that
// was never the problem. Caught by selftest.sh: ragged.html and a page with
// no matching sections produced the identical message. Say which it is.
add("Section rhythm measurable", vals.length >= 2,
    vals.length >= 2 ? `${vals.length} gaps between ${rhythm.length + 1} sections`
                     : `only ${vals.length} gap(s) found — the section selector `
                       + `matched ${rhythm.length + 1} element(s) on this page. `
                       + `Nothing was measured, so the rhythm result below means nothing. `
                       + `Pass sectionSelector for this page's own markup.`,
    "a gate that cannot tell 'ragged' from 'measured nothing' is not a gate");
add("Section rhythm quantised", vals.length >= 2 && unit >= 8 && offUnit.length === 0,
    unit >= 8 ? `unit ${unit}px · ${[...new Set(vals)].sort((a, b) => a - b).join(", ")}`
              : `no common unit — gaps ${vals.join(", ")}`,
    "library: one unit and its double (littlebird 136/270, titan 168)");

// --- 3. NOTHING CLIPPED ---------------------------------------------------
// A pinned stage that fits at 900px tall silently eats its own content at 740.
const heights = OPT.heights || [740, 900, 1000];
const clipped = [];
for (const h of heights) {
  await page.setViewportSize({ width: DESKTOP.width, height: h });
  await page.waitForTimeout(600);
  const bad = await page.evaluate(() => {
    const out = [];
    if (document.documentElement.scrollWidth > innerWidth + 1) out.push("horizontal scroll");
    // Anything inside an overflow:hidden ancestor that pokes outside it.
    // Three things are NOT clipping and must not be reported as it:
    //   - a container whose height is driven inline (a deliberate collapse /
    //     unfold, e.g. an accordion or a GSAP-animated panel)
    //   - a container that DECLARES it will change its own size: a morphing
    //     nav pill is a clipped box in its closed state by construction, and
    //     this probe never clicks, so a collapsed panel and a clipping bug
    //     look identical from the outside. The transition is the difference.
    //   - content that is itself invisible (hover affordances at opacity 0)
    for (const box of document.body.querySelectorAll("*")) {
      const cs = getComputedStyle(box);
      if (cs.overflow !== "hidden" && cs.overflowY !== "hidden") continue;
      if (box.style.height || box.style.maxHeight) continue;
      const morphs = cs.transitionDuration !== "0s" &&
        /width|height|clip-path|max-height|transform|all/.test(cs.transitionProperty);
      if (morphs) continue;
      // A child parked outside by a transform is staged, not clipped — and the
      // transform is usually on an ancestor (a drawer layer), not on the text
      // itself, so walk up to the clipping box before deciding.
      const stagedKid = k => {
        for (let n = k; n && n !== box; n = n.parentElement) {
          const s = getComputedStyle(n);
          if (s.transform !== "none" && s.transitionDuration !== "0s" &&
              /transform|all/.test(s.transitionProperty)) return true;
        }
        return false;
      };
      const b = box.getBoundingClientRect();
      if (b.height < 40) continue;
      for (const kid of box.querySelectorAll("*")) {
        const k = kid.getBoundingClientRect();
        if (k.height < 8 || k.width < 8) continue;
        const ks = getComputedStyle(kid);
        if (ks.position === "fixed" || +ks.opacity < .9 || ks.visibility === "hidden") continue;
        if (!kid.textContent.trim()) continue;      // decoration may bleed; copy may not
        if (stagedKid(kid)) continue;
        if (k.bottom > b.bottom + 2 || k.top < b.top - 2) {
          out.push((box.id || ((box.getAttribute("class") || "").trim().split(/\s+/)[0])) + " clips " +
                   (kid.id || ((kid.getAttribute("class") || "").trim().split(/\s+/)[0]) || kid.tagName.toLowerCase()));
          break;
        }
      }
    }
    return [...new Set(out)];
  });
  if (bad.length) clipped.push(h + "px: " + bad.slice(0, 3).join("; "));
}
await page.setViewportSize(DESKTOP);
add("Nothing clipped at any height", clipped.length === 0,
    clipped.length ? clipped.join(" | ") : `clean at ${heights.join("/")}px`,
    "a stage that fits your monitor is not a stage that fits");

// --- 4. CONTRAST OVER TREATED GROUNDS -------------------------------------
// Text on a photograph is the easiest place to lose legibility and the hardest
// to eyeball. Sample the real composited pixels off the page, not the CSS.
const nGrounds = await page.evaluate(() => {
  const gs = [...document.querySelectorAll("canvas, img")].filter((g) => {
    const r = g.getBoundingClientRect();
    return r.width > 200 && r.height > 120;
  });
  gs.forEach((g, i) => g.setAttribute("data-vb-ground", i));
  return gs.length;
});

const samples = [];
let unreadable = 0;
for (let gi = 0; gi < nGrounds; gi++) {
  // A ground below the fold cannot be hit-tested, and a PINNED one is only in
  // its real state once you have scrolled to it. Measure it where it lives.
  await page.evaluate((i) => document.querySelector(`[data-vb-ground="${i}"]`)
    .scrollIntoView({ block: "center" }), gi);
  await page.waitForTimeout(800);

  const r = await page.evaluate((i) => {
    const g = document.querySelector(`[data-vb-ground="${i}"]`);
    const gr = g.getBoundingClientRect();
    if (gr.bottom < 0 || gr.top > innerHeight) return { rows: [], unreadable: 0 };
    let ctx = null;
    try { ctx = g.tagName === "CANVAS" ? g.getContext("2d") : null; } catch (e) {}
    if (!ctx) return { rows: [], unreadable: 1 };   // WebGL / cross-origin: say so, don't guess

    const lum = (c) => { const f = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
                         return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
    const ratio = (a, b) => { const [L, D] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)];
                              return (L + .05) / (D + .05); };
    const parse = (s) => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
    const alpha = (c) => c === "transparent" || c === "rgba(0, 0, 0, 0)" ? 0
      : (/rgba/.test(c) ? parseFloat(c.match(/([\d.]+)\s*\)$/)[1]) : 1);

    // Scrims are pointer-events:none, so the browser's own hit test skips them.
    // Turn that off for the length of the measurement — the scrim IS the layer
    // that decides whether the text is readable; missing it inverts the answer.
    const patch = document.createElement("style");
    patch.textContent = "*{pointer-events:auto!important}";
    document.head.appendChild(patch);

    const rows = [];
    const text = [...document.querySelectorAll("p, span, dt, dd, h1, h2, h3, li, em, b, div")]
      .filter((t) => {
        if (![...t.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) return false;
        const b = t.getBoundingClientRect();
        if (b.width < 10 || b.height < 6) return false;
        if (b.bottom < 0 || b.top > innerHeight) return false;
        // Text waiting its turn (a caption not yet lit) has no contrast to
        // measure — scoring it reports 1:1 and cries wolf.
        for (let p = t; p && p !== document.body; p = p.parentElement) {
          const cs = getComputedStyle(p);
          if (+cs.opacity < .9 || cs.visibility === "hidden") return false;
        }
        return b.left >= gr.left && b.right <= gr.right && b.top >= gr.top && b.bottom <= gr.bottom;
      });

    const range = document.createRange();
    for (const t of text) {
      // Measure at the centre of the WORDS, not of the element — a chip whose
      // rect also covers a sub-label samples the sub-label's backdrop instead.
      const node = [...t.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!node) continue;
      range.selectNode(node);
      const b = range.getBoundingClientRect();
      if (b.width < 6 || b.height < 5) continue;
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      const stack = document.elementsFromPoint(cx, cy);
      // If the browser's own hit test at this text's centre does not return the
      // text, it is not painted there — clipped by an overflow:hidden parent, or
      // covered. A rectangle is not the same thing as being on screen.
      if (stack.indexOf(t) < 0) continue;
      const gIdx = stack.indexOf(g);
      if (gIdx < 0) continue;                 // this text sits over a different ground

      const fx = (cx - gr.left) / gr.width, fy = (cy - gr.top) / gr.height;
      let bg;
      try {
        const d = ctx.getImageData(Math.min(g.width - 1, Math.max(0, Math.round(fx * g.width))),
                                   Math.min(g.height - 1, Math.max(0, Math.round(fy * g.height))), 1, 1).data;
        bg = [d[0], d[1], d[2]];
      } catch (e) { continue; }

      // Everything the browser says paints between the photo and this text,
      // composited bottom-up. Scrims, card fills, translucent panels, all of it.
      const used = [];
      for (let i = gIdx - 1; i >= 0; i--) {
        const el = stack[i];
        // t's OWN background paints under t's own text, so it counts. Only t's
        // descendants paint above it and must be left out.
        if (el !== t && t.contains(el)) continue;
        const cs = getComputedStyle(el);
        const a = alpha(cs.backgroundColor) * +cs.opacity;
        if (a <= 0) continue;
        const c = parse(cs.backgroundColor);
        bg = [0, 1, 2].map((k) => c[k] * a + bg[k] * (1 - a));
        used.push((((el.getAttribute("class") || "").trim().split(/\s+/)[0]) || el.tagName) + " " + cs.backgroundColor);
      }

      const ts = getComputedStyle(t);
      const fa = alpha(ts.color) * +ts.opacity;
      const fg = parse(ts.color);
      const eff = fa >= 1 ? fg : [0, 1, 2].map((k) => fg[k] * fa + bg[k] * (1 - fa));
      const size = parseFloat(ts.fontSize);
      const need = (size >= 24 || (size >= 18.66 && +ts.fontWeight >= 700)) ? 3 : 4.5;
      const got = ratio(bg, eff);
      const path = [];
      for (let p = t; p && p !== document.body; p = p.parentElement) {
        path.unshift(p.id ? "#" + p.id : (((p.getAttribute("class") || "").trim().split(/\s+/)[0]) || p.tagName.toLowerCase()));
      }
      rows.push({ text: t.textContent.trim().slice(0, 34), size: Math.round(size),
                  where: path.slice(-3).join(" > "), ground: g.id || g.tagName,
                  through: used, ratio: +got.toFixed(2), need, pass: got >= need });
    }
    patch.remove();
    return { rows, unreadable: 0 };
  }, gi);
  samples.push(...r.rows);
  unreadable += r.unreadable;
}
await page.evaluate(() => scrollTo(0, 0));
samples.sort((a, b) => a.ratio - b.ratio);
const contrast = { sampled: samples.length, unreadableGrounds: unreadable,
                   failing: samples.filter((s) => !s.pass).slice(0, 6), worst: samples[0] || null };
out.contrast = contrast;
add("Text over grounds passes WCAG AA",
    contrast.sampled === 0 || contrast.failing.length === 0,
    (contrast.sampled === 0
      ? `no 2d-canvas ground (${nGrounds} found, ${unreadable} not readable this way — the picture check below reads them from a screenshot)`
      : `${contrast.sampled} samples over ${nGrounds} grounds, worst ${contrast.worst.ratio}:1 ` +
        `needs ${contrast.worst.need} ("${contrast.worst.text}" in ${contrast.worst.where})`) +
    (contrast.failing.length ? ` — ${contrast.failing.length} failing` : ""),
    "a scrim you eyeballed is a scrim you guessed");

// --- 4b. TEXT OVER PICTURES -----------------------------------------------
// The check above reads a 2d canvas and nothing else. A photograph in an <img>,
// a painting set as a CSS background, a video and a WebGL canvas all fell
// through it as "no readable ground — check by hand", which printed PASS. A dry
// run shipped text on three paintings that way, measured by nobody (24 Dec 2026).
//
// So this does not composite anything by hand. It hides the text, takes a real
// screenshot, and reads the pixels where the words were: whatever the browser
// painted there — picture, gradient veil, blur, card — is the backdrop. Five
// points along the first line, worst one scored, because a picture is not one
// colour and the words must read where it is least kind.
const HIDE = "*,*::before,*::after{color:transparent!important;-webkit-text-fill-color:transparent!important;" +
             "text-shadow:none!important;caret-color:transparent!important;transition:none!important}";
const nPics = await page.evaluate(() => {
  const ps = [...document.querySelectorAll("body *")].filter((g) => {
    const r = g.getBoundingClientRect();
    if (r.width < 200 || r.height < 120) return false;
    if (/^(IMG|VIDEO|PICTURE)$/.test(g.tagName)) return true;
    if (g.tagName === "CANVAS") { let c = null; try { c = g.getContext("2d"); } catch (e) {} return !c; }
    return /url\(/.test(getComputedStyle(g).backgroundImage);
  });
  ps.forEach((g, i) => g.setAttribute("data-vb-pic", i));
  return ps.length;
});
const picRows = [];
let picUnread = 0, picMoving = 0;
for (let gi = 0; gi < Math.min(nPics, 60); gi++) {
  await page.evaluate((i) => document.querySelector(`[data-vb-pic="${i}"]`).scrollIntoView({ block: "center" }), gi);
  await page.waitForTimeout(700);
  const todo = await page.evaluate((i) => {
    const g = document.querySelector(`[data-vb-pic="${i}"]`);
    const gr = g.getBoundingClientRect();
    const patch = document.createElement("style");
    patch.textContent = "*{pointer-events:auto!important}";
    document.head.appendChild(patch);
    const rows = [], range = document.createRange();
    for (const t of document.querySelectorAll("p, span, dt, dd, h1, h2, h3, li, em, b, a, button, div")) {
      if (t.hasAttribute("data-vb-read")) continue;          // one reading per text, however grounds nest
      const node = [...t.childNodes].find((n) => n.nodeType === 3 && n.textContent.trim());
      if (!node) continue;
      range.selectNode(node);
      const b = range.getClientRects()[0];
      if (!b || b.width < 6 || b.height < 5) continue;
      if (b.bottom < 0 || b.top > innerHeight || b.left < 0 || b.right > innerWidth) continue;
      const cx = b.left + b.width / 2, cy = b.top + b.height / 2;
      if (cx < gr.left || cx > gr.right || cy < gr.top || cy > gr.bottom) continue;
      let dim = false;
      for (let q = t; q && q !== document.body; q = q.parentElement) {
        const cs = getComputedStyle(q);
        if (+cs.opacity < .9 || cs.visibility === "hidden") { dim = true; break; }
      }
      if (dim) continue;                                      // text waiting its turn has no contrast yet
      const stack = document.elementsFromPoint(cx, cy);
      if (stack.indexOf(t) < 0 || stack.indexOf(g) < 0) continue;
      const ts = getComputedStyle(t);
      const path = [];
      for (let q = t; q && q !== document.body; q = q.parentElement) {
        path.unshift(q.id ? "#" + q.id : (((q.getAttribute("class") || "").trim().split(/\s+/)[0]) || q.tagName.toLowerCase()));
      }
      t.setAttribute("data-vb-read", String(rows.length));
      rows.push({ color: ts.color,
                  size: parseFloat(ts.fontSize), weight: +ts.fontWeight,
                  text: t.textContent.trim().slice(0, 34), where: path.slice(-3).join(" > ") });
    }
    patch.remove();
    return rows;
  }, gi);
  if (!todo.length) continue;
  await page.evaluate((css) => { const h = document.createElement("style"); h.setAttribute("data-vb-hide", ""); h.textContent = css; document.head.appendChild(h); }, HIDE);
  await page.waitForTimeout(120);
  // Where the words are is read AFTER the text is hidden and again after the
  // shot, with nothing in between but the shot itself. A card on a turning
  // wheel moves a few pixels in the time a slower sequence takes, and the
  // sample then lands on the picture beside the card: the first run of this
  // check failed grey text on a white card at 1.02:1 for exactly that reason.
  const where = () => page.evaluate((n) => {
    const range = document.createRange(), out = [];
    for (let i = 0; i < n; i++) {
      const t = document.querySelector(`[data-vb-read="${i}"]`);
      const node = t && [...t.childNodes].find((x) => x.nodeType === 3 && x.textContent.trim());
      if (!node) { out.push(null); continue; }
      range.selectNode(node);
      const b = range.getClientRects()[0];
      out.push(b ? { x: b.left, y: b.top + b.height / 2, w: b.width } : null);
    }
    return out;
  }, todo.length);
  const before = await where();
  let shot = "";
  try { shot = (await page.screenshot()).toString("base64"); } catch (e) { shot = ""; }
  const after = await where();
  await page.evaluate(() => { document.querySelectorAll("[data-vb-hide]").forEach((e) => e.remove());
                              document.querySelectorAll("[data-vb-read]").forEach((e) => e.setAttribute("data-vb-read", "")); });
  const still = [];
  todo.forEach((r, i) => {
    const a = before[i], z = after[i];
    if (!a || !z || Math.abs(a.x - z.x) > 2 || Math.abs(a.y - z.y) > 2) { picMoving++; return; }
    r.pts = [.1, .3, .5, .7, .9].map((f) => [a.x + a.w * f, a.y]);
    still.push(r);
  });
  todo.length = 0; todo.push(...still);
  if (!todo.length) continue;
  const read = shot ? await page.evaluate(async ({ shot, todo }) => {
    const img = new Image(); img.src = "data:image/png;base64," + shot;
    try { await img.decode(); } catch (e) { return null; }
    const c = document.createElement("canvas"); c.width = img.width; c.height = img.height;
    const x = c.getContext("2d"); x.drawImage(img, 0, 0);
    const k = img.width / innerWidth;
    const lum = (v) => { const f = v.map((n) => { n /= 255; return n <= .03928 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4); });
                         return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
    const ratio = (a, b) => { const [L, D] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)]; return (L + .05) / (D + .05); };
    return todo.map((r) => {
      const m = r.color.match(/[\d.]+/g).map(Number), fa = m.length > 3 ? m[3] : 1;
      let worst = 99, at = null;
      for (const [px, py] of r.pts) {
        // 3x3 mean: film grain on a painting is noise, not the backdrop.
        const d = x.getImageData(Math.max(0, Math.round(px * k) - 1), Math.max(0, Math.round(py * k) - 1), 3, 3).data;
        const bg = [0, 1, 2].map((ch) => { let s = 0; for (let i = 0; i < 9; i++) s += d[i * 4 + ch]; return s / 9; });
        const fg = [0, 1, 2].map((ch) => m[ch] * fa + bg[ch] * (1 - fa));
        const got = ratio(bg, fg);
        if (got < worst) { worst = got; at = bg.map(Math.round); }
      }
      const need = (r.size >= 24 || (r.size >= 18.66 && r.weight >= 700)) ? 3 : 4.5;
      return { text: r.text, where: r.where, size: Math.round(r.size), ratio: +worst.toFixed(2), need, backdrop: at, pass: worst >= need };
    });
  }, { shot, todo }) : null;
  if (!read) { picUnread += todo.length; continue; }
  picRows.push(...read);
}
await page.evaluate(() => { scrollTo(0, 0); document.querySelectorAll("[data-vb-read]").forEach((e) => e.removeAttribute("data-vb-read")); });
picRows.sort((a, b) => a.ratio - b.ratio);
const picFail = picRows.filter((r) => !r.pass);
out.pictures = { grounds: nPics, sampled: picRows.length, unread: picUnread, moving: picMoving, failing: picFail.slice(0, 8), worst: picRows[0] || null };
// Fail closed: text found over a picture that could not be read is a FAIL, not
// a note. No picture at all is the only way to pass with nothing sampled.
add("Text over pictures passes WCAG AA",
    picUnread === 0 && picFail.length === 0,
    nPics === 0 ? "no picture, video or WebGL ground on this page"
      : picRows.length === 0 && picUnread === 0 ? `${nPics} picture ground(s), no text over any of them`
      : `${picRows.length} texts over ${nPics} picture ground(s)` +
        (picRows.length ? `, worst ${picRows[0].ratio}:1 needs ${picRows[0].need} ("${picRows[0].text}" in ${picRows[0].where})` : "") +
        (picFail.length ? ` — ${picFail.length} failing: ${picFail.slice(0, 4).map((r) => `"${r.text}" ${r.ratio}:1`).join("; ")}` : "") +
        (picUnread ? ` — ${picUnread} text(s) could not be read from the screenshot` : "") +
        (picMoving ? ` — ${picMoving} text(s) were moving and are NOT scored; look at those by eye` : ""),
    "text on a picture is read from the painted pixels, never judged by eye");

// --- 4c. SURFACES MUST BE VISIBLE (bone-on-bone) --------------------------
// Every check above reads whether the TEXT is legible. None asks whether the
// CARD is. A rounded box carries a fill so it reads as a distinct surface; if
// that fill is the same colour as what is behind it AND it has no border and no
// shadow, the card has no edge at all — it is invisible, and the rounding is a
// decision the eye never receives. A dry run shipped bone-on-bone cards that
// passed every contrast gate, because the words on them were perfectly readable
// (24 Dec 2026). Rounding is the deliberate signal that a box is a surface, so a
// rounded surface is where this is a defect and a plain layout div is not.
const surfaces = await page.evaluate(() => {
  const parse = (s) => (s.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  const alpha = (c) => c === "transparent" || c === "rgba(0, 0, 0, 0)" ? 0
    : (/rgba/.test(c) ? parseFloat(c.match(/([\d.]+)\s*\)$/)[1]) : 1);
  const lum = (c) => { const f = c.map((v) => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); });
                       return .2126 * f[0] + .7152 * f[1] + .0722 * f[2]; };
  const ratio = (a, b) => { const [L, D] = lum(a) > lum(b) ? [lum(a), lum(b)] : [lum(b), lum(a)]; return (L + .05) / (D + .05); };
  const bad = [];
  for (const el of document.body.querySelectorAll("*")) {
    const cs = getComputedStyle(el);
    const radius = Math.max(...["borderTopLeftRadius", "borderTopRightRadius", "borderBottomLeftRadius", "borderBottomRightRadius"]
      .map((k) => parseFloat(cs[k]) || 0));
    if (radius < 8) continue;                               // not a deliberate surface
    const r = el.getBoundingClientRect();
    if (r.width < 140 || r.height < 56) continue;           // a chip or pill is not a card
    if (!el.textContent.trim()) continue;                   // a decorative shape may blend on purpose
    if (+cs.opacity === 0 || cs.visibility === "hidden") continue;
    if (cs.boxShadow && cs.boxShadow !== "none") continue;  // a shadow is an edge
    const bw = ["borderTopWidth", "borderRightWidth", "borderBottomWidth", "borderLeftWidth"].map((k) => parseFloat(cs[k]) || 0);
    if (bw.some((w) => w >= 0.5) && alpha(cs.borderTopColor) > 0.15) continue;   // a border is an edge
    const fa = alpha(cs.backgroundColor) * +cs.opacity;
    if (fa < 0.5) continue;                                 // no real fill — not a bone-on-bone surface
    // Backdrop = the nearest ancestor that actually paints a colour, composited.
    let back = [255, 255, 255];
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const pa = alpha(getComputedStyle(p).backgroundColor);
      if (pa > 0) { const c = parse(getComputedStyle(p).backgroundColor); back = [0, 1, 2].map((k) => c[k] * pa + back[k] * (1 - pa)); if (pa >= 1) break; }
    }
    const fc = parse(cs.backgroundColor);
    const fill = [0, 1, 2].map((k) => fc[k] * fa + back[k] * (1 - fa));
    const cr = ratio(fill, back);
    if (cr < 1.035) {
      // Report the outermost offender only: a bone card full of bone chips is one bug.
      if (bad.some((b) => b.el.contains(el))) continue;
      bad.push({ el, where: el.id ? "#" + el.id : ((el.getAttribute("class") || "").trim().split(/\s+/)[0] || el.tagName.toLowerCase()),
                 fill: fill.map(Math.round), backdrop: back.map(Math.round), ratio: +cr.toFixed(3) });
    }
  }
  return bad.slice(0, 8).map(({ el, ...b }) => b);
});
out.surfaces = surfaces;
add("Surfaces visible (no bone-on-bone)", surfaces.length === 0,
    surfaces.length ? surfaces.map((s) => `${s.where} fill rgb(${s.fill}) on rgb(${s.backdrop}) ${s.ratio}:1`).join("; ")
                    : "every rounded surface has an edge (a different fill, a border, or a shadow)",
    "a rounded card the colour of its backdrop with no border or shadow is invisible — the rounding is a decision the eye never gets");

// --- 5. PIN BUDGET --------------------------------------------------------
const pins = await page.evaluate(() =>
  (typeof ScrollTrigger === "undefined" ? [] : ScrollTrigger.getAll().filter((t) => t.pin))
    .map((t) => ({ screens: +((t.end - t.start) / innerHeight).toFixed(2) })));
out.pins = pins;
add("Pin budget 2–4 screens", pins.every((p) => p.screens >= 1.5 && p.screens <= 4.5),
    pins.length ? pins.map((p) => p.screens + " screens").join(", ") : "no pinned section",
    "library: a pin under 2 screens cannot buy a held frame; over 4 it is a hostage situation");

// --- 6. REDUCED MOTION ----------------------------------------------------
// "Reduced motion separates the careful from the decorative." Two of six sites
// measured ship no handling at all. NOTE: getPage({reducedMotion}) is silently
// ignored by dev-browser — emulateMedia is the one that works.
const rm = await browser.getPage("verify-rm");
await rm.setExtraHTTPHeaders({});
rm.on("pageerror", (e) => errs.push("REDUCED " + e.message));
await rm.emulateMedia({ reducedMotion: "reduce" });
await rm.setViewportSize(DESKTOP);
await rm.goto(bust(URL), { waitUntil: "networkidle" });
await rm.waitForTimeout(SETTLE);
const reduced = await rm.evaluate(() => {
  const all = [...document.querySelectorAll("p, h1, h2, h3, dt, dd, li, span")]
    .filter((e) => e.textContent.trim() && e.getBoundingClientRect().width > 8);
  const hidden = all.filter((e) => {
    const cs = getComputedStyle(e);
    return +cs.opacity < .9 || cs.visibility === "hidden";
  });
  return { matches: matchMedia("(prefers-reduced-motion: reduce)").matches,
           total: all.length, hidden: hidden.length,
           sample: hidden.slice(0, 4).map((e) => e.textContent.trim().slice(0, 36)) };
});
out.reduced = reduced;
add("Reduced motion shows everything", reduced.matches && reduced.hidden === 0,
    `${reduced.total - reduced.hidden}/${reduced.total} visible` +
    (reduced.hidden ? ` — hidden: ${reduced.sample.join(" | ")}` : ""),
    "library: littlebird forces every reveal visible so a script failure shows a complete page");

// --- 7. MOBILE ------------------------------------------------------------
const mob = await browser.getPage("verify-m");
await mob.setExtraHTTPHeaders({});
mob.on("pageerror", (e) => errs.push("MOBILE " + e.message));
await mob.setViewportSize(MOBILE);
await mob.goto(bust(URL), { waitUntil: "networkidle" });
await mob.waitForTimeout(SETTLE);
const mobile = await mob.evaluate(() => {
  // An element reaching past the viewport is only a defect if the page can
  // actually scroll to it. Two things reach past it BY DESIGN and used to be
  // reported as bugs: anything inside an <svg>, which its root clips, and a
  // deliberate bleed inside an overflow-hidden parent. Both are still caught
  // by the h-scroll test above them, which is the thing a reader feels.
  const clipped = (e) => {
    if (e.ownerSVGElement) return true;
    for (let p = e.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (o.overflowX === "hidden" || o.overflowX === "clip" ||
          o.overflow === "hidden" || o.overflow === "clip") return true;
    }
    return false;
  };
  const over = [...document.querySelectorAll("*")].filter((e) => {
    const r = e.getBoundingClientRect();
    return r.width > 0 && r.right > innerWidth + 1 &&
           getComputedStyle(e).position !== "fixed" && !clipped(e);
  });
  const all = [...document.querySelectorAll("p, h1, h2, h3, dt, dd")]
    .filter((e) => e.textContent.trim() && e.getBoundingClientRect().width > 8);
  return { hScroll: document.documentElement.scrollWidth > innerWidth + 1,
           overflowing: over.slice(0, 3).map((e) => e.id || ((e.getAttribute("class") || "").trim().split(/\s+/)[0]) || e.tagName),
           hidden: all.filter((e) => +getComputedStyle(e).opacity < .9).length, total: all.length };
});
out.mobile = mobile;
add("Mobile: no overflow, nothing hidden",
    !mobile.hScroll && mobile.overflowing.length === 0 && mobile.hidden === 0,
    `${MOBILE.width}px — ${mobile.hScroll ? "H-SCROLL" : "no h-scroll"}, ` +
    `${mobile.total - mobile.hidden}/${mobile.total} text visible` +
    (mobile.overflowing.length ? `, overflowing: ${mobile.overflowing.join(", ")}` : ""),
    "library: littlebird treats mobile and saveData as reduced-motion");

// --- 8. NO CONSOLE ERRORS -------------------------------------------------
add("No console errors", errs.length === 0,
    errs.length ? errs.slice(0, 3).join(" | ") : "clean", "");

// ---------------------------------------------------------------- report
out.errors = errs;
out.passed = out.checks.filter((c) => c.pass).length;
out.total = out.checks.length;
await writeFile("verify-out.json", JSON.stringify(out, null, 1));

console.log("\n  " + URL + "\n");
for (const c of out.checks) {
  console.log("  " + (c.pass ? "PASS" : "FAIL") + "  " + c.name.padEnd(34) + c.detail);
  if (!c.pass && c.law) console.log("        -> " + c.law);
}
console.log("\n  " + out.passed + "/" + out.total + " passed");
console.log("  raw: ~/.dev-browser/tmp/verify-out.json");
