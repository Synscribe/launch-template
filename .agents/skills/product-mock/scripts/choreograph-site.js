// Measures a live site's CHOREOGRAPHY — what moves as you scroll, by how much,
// over what scroll distance, and whether it is scroll-linked or one-shot.
//
// This is the companion to dissect-site.js, which measures the page's BUILD.
// dissect-site.js reads an element at the top, jumps to the bottom, comes back
// and reads it again — so anything scroll-linked has reverted by the time it
// looks, and anything pinned is never seen at all. That is why titan.com came
// back "0 of 78 changed on scroll" while its whole hero is a scrubbed logo.
// This script walks the page instead, sampling every element at every step.
//
// Driven by choreograph-site.sh, which writes the target URL for it to read.

const url = (await readFile("choreo-target.txt")).trim();
const STEPS = 40;
const SETTLE = 260;

const page = await browser.getPage("choreo");
await page.setViewportSize({ width: 1440, height: 900 });
await page.goto(url, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(4500);

await page.evaluate(() => {
  document.documentElement.style.scrollBehavior = "auto";
  window.__CH = { down: [], up: [], ys: [] };
  // Not every site scrolls the window. skydive.com locks body to 100vh and
  // scrolls an inner div (900 tall / 20071 of content), so window.scrollTo is
  // a no-op and the whole walk measures nothing. Find whatever actually moves.
  const doc = document.documentElement;
  window.__SCROLLER = doc;
  if (doc.scrollHeight - innerHeight < 100) {
    let best = null, bestRun = 0;
    for (const el of document.querySelectorAll("div, main, section")) {
      const run = el.scrollHeight - el.clientHeight;
      if (el.clientHeight > 300 && run > bestRun) { best = el; bestRun = run; }
    }
    if (best) window.__SCROLLER = best;
  }
  window.__scrollTo = (y) => {
    if (window.__SCROLLER === doc) window.scrollTo(0, y);
    else window.__SCROLLER.scrollTop = y;
  };
});

const scroller = await page.evaluate(() => {
  const el = window.__SCROLLER;
  return el === document.documentElement ? "window"
       : (el.tagName + "." + [...el.classList].slice(0, 2).join(".")).slice(0, 48);
});

// Tag anything big enough to carry a section's visual, plus every pinned,
// fixed, canvas or video layer regardless of size.
const tagged = await page.evaluate(() => {
  let n = 0;
  for (const el of document.querySelectorAll("*")) {
    if (n >= 420) break;
    const b = el.getBoundingClientRect();
    const c = getComputedStyle(el);
    const big = b.width >= 90 && b.height >= 50;
    const layer = c.position === "sticky" || c.position === "fixed" ||
                  el.tagName === "CANVAS" || el.tagName === "VIDEO";
    if (!big && !layer) continue;
    el.setAttribute("data-ch", String(n++));
  }
  return n;
});

// One compact row per tagged element: the numbers a choreography is made of.
const SAMPLER = (bucket) => {
  const out = [];
  const num = (s, re) => { const m = s && s.match(re); return m ? Math.round(parseFloat(m[1]) * 10) / 10 : 0; };
  for (const el of document.querySelectorAll("[data-ch]")) {
    const c = getComputedStyle(el);
    const b = el.getBoundingClientRect();
    let tx = 0, ty = 0, sx = 1, sy = 1, rot = 0;
    if (c.transform && c.transform !== "none") {
      try {
        const m = new DOMMatrix(c.transform);
        tx = m.m41; ty = m.m42;
        sx = Math.hypot(m.m11, m.m12); sy = Math.hypot(m.m21, m.m22);
        rot = Math.atan2(m.m12, m.m11) * 180 / Math.PI;
      } catch (e) { /* unparseable transform: leave at identity */ }
    }
    out.push([
      Math.round(parseFloat(c.opacity) * 100) / 100,
      Math.round(tx), Math.round(ty),
      Math.round(sx * 1000) / 1000, Math.round(sy * 1000) / 1000,
      Math.round(rot * 10) / 10,
      num(c.filter, /blur\(([\d.]+)px\)/),
      num(c.backdropFilter || c.webkitBackdropFilter, /blur\(([\d.]+)px\)/),
      Math.round(b.top), Math.round(b.left), Math.round(b.width), Math.round(b.height),
      c.position === "sticky" ? 1 : c.position === "fixed" ? 2 : 0,
      // getBoundingClientRect is POST-transform, so an element inside a scaling
      // ancestor reports a resize it never had (skydive's 893->1440 is just its
      // parent's scale(0.62) read back). offsetWidth/Height are layout sizes.
      el.offsetWidth, el.offsetHeight,
    ]);
  }
  window.__CH[bucket].push(out);
};

const maxY = await page.evaluate(() => {
  const el = window.__SCROLLER;
  return Math.max(0, el === document.documentElement
    ? el.scrollHeight - innerHeight : el.scrollHeight - el.clientHeight);
});

// --- pass 1: walk down ---
for (let i = 0; i <= STEPS; i++) {
  const y = Math.round((maxY * i) / STEPS);
  await page.evaluate((yy) => window.__scrollTo(yy), y);
  await page.waitForTimeout(SETTLE);
  await page.evaluate(new Function("return (" + SAMPLER.toString() + ")('down')"));
  await page.evaluate((yy) => window.__CH.ys.push(yy), y);
}
// --- pass 2: walk back up, same stops. Scroll-linked motion returns to the
//     same numbers; a one-shot reveal stays where it finished. ---
for (let i = STEPS; i >= 0; i--) {
  const y = Math.round((maxY * i) / STEPS);
  await page.evaluate((yy) => window.__scrollTo(yy), y);
  await page.waitForTimeout(SETTLE);
  await page.evaluate(new Function("return (" + SAMPLER.toString() + ")('up')"));
}

const result = await page.evaluate((meta) => {
  const { maxY, steps } = meta;
  // The first scroll can trigger one global relayout (a container query, a
  // scrollbar appearing). On skydive that showed up as EVERY element resizing
  // by exactly 1.613x — a measurement artifact that reads like choreography.
  // Drop the settling frames; genuine per-element motion survives, a global
  // relayout does not.
  const SKIP = 2;
  const D = window.__CH.down.slice(SKIP), U = window.__CH.up.slice().reverse().slice(SKIP);
  const els = [...document.querySelectorAll("[data-ch]")];
  const label = (el) => {
    const id = el.id ? "#" + el.id : "";
    const cls = [...el.classList].slice(0, 2).map((c) => "." + c).join("");
    return (el.tagName.toLowerCase() + id + cls).slice(0, 56);
  };
  const O = 0, TX = 1, TY = 2, SX = 3, SY = 4, ROT = 5, BLUR = 6, BACK = 7,
        TOP = 8, W = 10, H = 11, POS = 12, OW = 13, OH = 14;
  const col = (i, k) => D.map((row) => (row[i] ? row[i][k] : null)).filter((v) => v !== null);
  const span = (a) => (a.length ? Math.max(...a) - Math.min(...a) : 0);
  const yAt = (s) => Math.round((maxY * (s + SKIP)) / steps);

  const movers = [];
  for (let i = 0; i < els.length; i++) {
    const op = col(i, O), sx = col(i, SX), ty = col(i, TY), tx = col(i, TX),
          bl = col(i, BLUR), ro = col(i, ROT), top = col(i, TOP),
          w = col(i, OW), h = col(i, OH), pos = col(i, POS),
          rw = col(i, W), rh = col(i, H);
    if (!op.length || !w.length) continue;
    // Drop zero-size and hairline layers: consent banners and hidden widgets
    // otherwise dominate the list with motion nobody can see.
    if (Math.max(...rw) < 24 || Math.max(...rh) < 16) continue;
    const isFixed = pos.some((v) => v === 2);
    const isSticky = pos.some((v) => v === 1);

    // Pinned: viewport-relative top holds still while the page scrolls under it.
    let pinRun = 0, pinBest = 0, pinStart = 0, bestStart = 0;
    for (let s = 1; s < top.length; s++) {
      if (Math.abs(top[s] - top[s - 1]) <= 8) {
        if (pinRun === 0) pinStart = s - 1;
        pinRun++;
        if (pinRun > pinBest) { pinBest = pinRun; bestStart = pinStart; }
      } else pinRun = 0;
    }
    const pinnedPx = (isSticky && !isFixed && pinBest >= 3)
      ? yAt(bestStart + pinBest) - yAt(bestStart) : 0;

    const tags = [];
    if (isFixed) tags.push("fixed layer");
    if (pinnedPx > 300) tags.push("pinned " + pinnedPx + "px (" + (pinnedPx / 900).toFixed(1) + " screens)");
    if (span(w) > 12 || span(h) > 12)
      tags.push("resize " + Math.min(...w) + "\u00d7" + Math.min(...h) +
                "\u2192" + Math.max(...w) + "\u00d7" + Math.max(...h));
    if (span(sx) > 0.03) tags.push("scale " + Math.min(...sx).toFixed(2) + "→" + Math.max(...sx).toFixed(2));
    if (span(op) > 0.08) tags.push("fade " + Math.min(...op) + "→" + Math.max(...op));
    if (span(ty) > 10) tags.push("moveY " + Math.round(span(ty)) + "px");
    if (span(tx) > 10) tags.push("moveX " + Math.round(span(tx)) + "px");
    if (span(bl) > 0.5) tags.push("blur " + Math.min(...bl) + "→" + Math.max(...bl) + "px");
    if (span(ro) > 1) tags.push("rotate " + Math.round(span(ro)) + "°");
    if (!tags.length || (tags.length === 1 && tags[0] === "fixed layer")) continue;

    // Scroll-linked if the walk back up lands on the same numbers.
    let same = 0, cmp = 0;
    for (let s = 0; s < D.length; s++) {
      if (!D[s][i] || !U[s] || !U[s][i]) continue;
      cmp++;
      const a = D[s][i], b = U[s][i];
      if (Math.abs(a[O] - b[O]) < 0.06 && Math.abs(a[SX] - b[SX]) < 0.03 &&
          Math.abs(a[TY] - b[TY]) < 12) same++;
    }
    const linked = cmp ? same / cmp : 0;

    movers.push({
      el: label(els[i]),
      size: (D[0][i] ? D[0][i][OW] + "×" + D[0][i][OH] : "?"),
      tags,
      scrollLinked: +linked.toFixed(2),
      kind: linked > 0.85 ? "scroll-linked (scrubs both ways)"
          : linked < 0.5 ? "one-shot (stays once played)" : "mixed",
      weight: span(op) * 2 + span(sx) * 6 + span(ty) / 90 + span(bl) / 6 +
              pinnedPx / 1800 + (span(w) + span(h)) / 160,
    });
  }
  movers.sort((a, b) => b.weight - a.weight);

  // Frosted glass: every distinct backdrop-filter, with the recipe around it.
  const frost = {};
  for (const el of document.querySelectorAll("*")) {
    const c = getComputedStyle(el);
    const bf = c.backdropFilter || c.webkitBackdropFilter;
    if (!bf || bf === "none") continue;
    const key = bf + " | bg " + c.backgroundColor + " | border " + c.borderTopWidth + " " + c.borderTopColor +
                " | radius " + c.borderTopLeftRadius + " | shadow " + (c.boxShadow || "none").slice(0, 80);
    frost[key] = (frost[key] || 0) + 1;
  }

  // Pinned sections, the macro rhythm: how long each scrubbed act runs.
  const pins = [];
  for (const el of document.querySelectorAll("*")) {
    const c = getComputedStyle(el);
    if (c.position !== "sticky") continue;
    const p = el.parentElement;
    if (!p) continue;
    const run = p.getBoundingClientRect().height - el.getBoundingClientRect().height;
    if (run > 200) pins.push({ el: label(el), runsPx: Math.round(run), screens: +(run / 900).toFixed(1), top: c.top });
  }

  return {
    url: location.href, maxScroll: maxY, steps, tagged: els.length,
    scroller: meta.scroller,
    moverCount: movers.length,
    movers: movers.slice(0, 36).map((m) => { delete m.weight; return m; }),
    frost: Object.entries(frost).sort((a, b) => b[1] - a[1]).slice(0, 10),
    pins: pins.slice(0, 12),
  };
}, { maxY, steps: STEPS, scroller });

await writeFile("choreo-out.json", JSON.stringify(result, null, 1));
console.log("scroller: " + scroller + " | tagged " + tagged + " layers; " +
            result.moverCount + " move on scroll");
