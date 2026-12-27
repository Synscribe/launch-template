// Section-spacing sweep: every route, at desktop and phone width, measured
// against the pulse and gutter written in the client's design book.
//
// Driven by check-section-spacing.sh, which reads brand/style-guide.md and
// writes section-spacing-config.json (with the book's numbers under `book`)
// for this to read. The numbers are never inferred from the page being graded:
// a check that reads its unit off the page it grades agrees with anything.
const CFG = JSON.parse(await readFile("section-spacing-config.json"));
const BASE = CFG.base;
const ROUTES = CFG.routes || [];
const BOOK = CFG.book;
const SEL = CFG.sectionSelector || "main > section, main > .hero, main > div[id]";
const IGNORE = CFG.ignoreSelector || "";
const SETTLE = CFG.settle ?? 1200;
// Ink extents differ by a pixel or two between blocks with different
// descenders (verify-build.js uses the same window). Wide enough for type
// metrics, far too narrow to admit a 72 on a 64 pulse.
const SLACK = 2;
const VIEWS = [
  { name: "desktop", key: "desktop", width: 1440, height: 900 },
  { name: "phone", key: "mobile", width: 390, height: 844 },
];

const page = await browser.getPage("section-spacing");
await page.setExtraHTTPHeaders({});

const measure = () => page.evaluate(({ sel, ignore }) => {
  const vw = document.documentElement.clientWidth;
  const shown = (el) => {
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden" && +cs.opacity !== 0;
  };
  // Ink is what a reader sees: a child clipped by an overflow-hidden parent is
  // not ink hanging out of its section (same rule as verify-build.js).
  const clipRect = (el) => {
    const r = el.getBoundingClientRect();
    let top = r.top, bottom = r.bottom, left = r.left, right = r.right;
    for (let p = el.parentElement; p && p !== document.documentElement; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (/hidden|clip|scroll|auto/.test(o.overflow + " " + o.overflowX + " " + o.overflowY)) {
        const pr = p.getBoundingClientRect();
        top = Math.max(top, pr.top); bottom = Math.min(bottom, pr.bottom);
        left = Math.max(left, pr.left); right = Math.min(right, pr.right);
      }
    }
    return { top, bottom, left, right, height: bottom - top, width: right - left };
  };
  const ownText = (el) => [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
  // A carousel or a ticker runs past the gutter on purpose; its text is not a breach.
  const inScroller = (el, root) => {
    for (let p = el.parentElement; p && p !== root.parentElement; p = p.parentElement) {
      const o = getComputedStyle(p);
      if (/hidden|clip|scroll|auto/.test(o.overflowX) && p.scrollWidth > p.clientWidth + 2) return true;
    }
    return false;
  };
  const ink = (s) => {
    let top = Infinity, bot = -Infinity, left = Infinity, right = -Infinity;
    for (const el of s.querySelectorAll("*")) {
      if (!el.firstChild || el.ownerSVGElement || !shown(el)) continue;
      if (getComputedStyle(el).position === "fixed") continue;
      const q = clipRect(el);
      if (q.height < 1 || q.width < 1) continue;
      top = Math.min(top, q.top); bot = Math.max(bot, q.bottom);
      if (ownText(el) && !inScroller(el, s)) { left = Math.min(left, q.left); right = Math.max(right, q.right); }
    }
    return { top: top + scrollY, bot: bot + scrollY, left, right };
  };

  // Where the section's CONTENT starts and ends, which is not where its text
  // does: a centred headline sits well inside its container, and the container
  // is the thing every section is supposed to share. Walk down through
  // full-width wrappers until something insets the content.
  const painted = (cs) =>
    (cs.backgroundColor !== "rgba(0, 0, 0, 0)" && cs.backgroundColor !== "transparent") ||
    cs.backgroundImage !== "none" || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== "none";
  const MEDIA = /^(IMG|PICTURE|VIDEO|CANVAS|SVG|IFRAME)$/i;
  const edge = (el, depth) => {
    const r = el.getBoundingClientRect();
    const cs = getComputedStyle(el);
    const inset = r.left > 1 || r.right < vw - 1;
    // an inset box that paints is content (a card), so its outside is the edge
    if (inset && painted(cs) && depth > 0) return { l: r.left, r: r.right };
    const cl = r.left + parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft);
    const cr = r.right - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingRight);
    const kids = [...el.children].filter((k) => {
      if (MEDIA.test(k.tagName) || !shown(k)) return false;
      const kc = getComputedStyle(k);
      if (kc.position === "absolute" || kc.position === "fixed") return false;
      const kr = k.getBoundingClientRect();
      return kr.height > 0 && kr.width >= 0.75 * (cr - cl);
    });
    if (depth >= 6 || ownText(el) || kids.length === 0) return { l: cl, r: cr };
    if (kids.length === 1) return edge(kids[0], depth + 1);
    // several stacked wide children: if this box is already inset it is the
    // container; if it is still full width, each child may be its own.
    if (cl > 1 || cr < vw - 1) return { l: cl, r: cr };
    const each = kids.map((k) => edge(k, depth + 1));
    return { l: Math.min(...each.map((e) => e.l)), r: Math.max(...each.map((e) => e.r)) };
  };

  const name = (s, i) => s.id || ((s.getAttribute("class") || "").trim().split(/\s+/)[0]) || `${s.tagName.toLowerCase()}[${i + 1}]`;
  const rows = [];
  [...document.querySelectorAll(sel)].forEach((s, i) => {
    if (!shown(s)) return;
    let exempt = false;
    if (ignore) { try { exempt = s.matches(ignore); } catch (e) { exempt = false; } }
    const k = ink(s);
    if (!isFinite(k.top)) return;
    const e = edge(s, 0);
    rows.push({ id: name(s, i), exempt, top: k.top, bot: k.bot,
                l: Math.round(e.l), r: Math.round(e.r),
                inkL: isFinite(k.left) ? Math.round(k.left) : null,
                inkR: isFinite(k.right) ? Math.round(k.right) : null });
  });
  return { vw, rows };
}, { sel: SEL, ignore: IGNORE });

// ---------------------------------------------------------------- measure
const runs = []; // one per view × route
for (const view of VIEWS) {
  await page.setViewportSize({ width: view.width, height: view.height });
  for (const route of ROUTES) {
    let status = 0;
    try {
      const resp = await page.goto(BASE + route + (route.includes("?") ? "&" : "?") + "_=" + Date.now(), { waitUntil: "load" });
      status = resp ? resp.status() : 0;
    } catch (e) { status = 0; }
    await page.waitForTimeout(SETTLE);
    // walk the page so reveals fire and lazy content mounts, then come back
    const docH = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < docH; y += 800) {
      await page.evaluate((v) => window.scrollTo(0, v), y);
      await page.waitForTimeout(120);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    const m = await measure();
    runs.push({ view, route, status, vw: m.vw, rows: m.rows });
  }
}

// ---------------------------------------------------------------- grade
const mode = (a) => {
  const n = {};
  for (const v of a) n[v] = (n[v] || 0) + 1;
  return Object.keys(n).length ? +Object.entries(n).sort((x, y) => y[1] - x[1] || x[0] - y[0])[0][0] : null;
};
const isBleed = (run, s) => s.l <= 1 && s.r >= run.vw - 1;
const detail = [];
let seamsMeasured = 0, edgesMeasured = 0, exemptSeen = new Set();
const notes = [];

for (const view of VIEWS) {
  const mine = runs.filter((r) => r.view === view);
  const pulse = BOOK.pulse[view.key];
  const boxed = mine.flatMap((r) => r.rows.filter((s) => !s.exempt && !isBleed(r, s)));
  // The book may not carry a desktop edge. Then the sections are held to each
  // other, and the output says that is all that happened.
  let wantL = BOOK.gutter[view.key];
  const fromBook = wantL != null;
  if (!fromBook) wantL = mode(boxed.map((s) => s.l));
  const wantW = mode(boxed.map((s) => s.r - s.l));
  if (!fromBook && wantL != null)
    notes.push(`${view.name} edge is not in the design book — sections were checked against each other (most common: ${wantL}px from the left, ${wantW}px wide)`);

  for (const run of mine) {
    const flags = {};
    const flag = (kind, line) => { flags[kind] = (flags[kind] || 0) + 1; detail.push(`  ${kind.padEnd(7)} ${view.name} ${run.route}  ${line}`); };
    if (run.status !== 200) flag("http", `answered ${run.status}`);
    const live = run.rows.filter((s) => !s.exempt);
    run.rows.filter((s) => s.exempt).forEach((s) => exemptSeen.add(`${run.route} ${s.id}`));
    if (!live.length) flag("empty", `the section selector matched no section on this page (${SEL})`);

    // seam: neighbours in page order; a seam touching an exempt section is not graded
    let seams = 0;
    for (let i = 0; i < run.rows.length - 1; i++) {
      const a = run.rows[i], b = run.rows[i + 1];
      if (a.exempt || b.exempt) continue;
      const px = Math.round(b.top - a.bot);
      seams++; seamsMeasured++;
      if (Math.abs(px - pulse) > SLACK && Math.abs(px - 2 * pulse) > SLACK)
        flag("seam", `${a.id} → ${b.id} is ${px}px — the book's pulse is ${pulse} (wants ${pulse} or ${2 * pulse})`);
    }

    let edges = 0;
    for (const s of live) {
      if (isBleed(run, s)) {
        if (wantL != null && s.inkL != null && s.inkL < wantL - SLACK)
          flag("breach", `${s.id} runs edge to edge and its text starts ${s.inkL}px from the left — inside the ${wantL}px gutter`);
        continue;
      }
      edges++; edgesMeasured++;
      const left = s.l, rightInset = run.vw - s.r, w = s.r - s.l;
      if (view.key === "mobile") {
        if (Math.abs(left - wantL) > 1)
          flag("gutter", `${s.id} sits ${left}px from the left edge — the book says ${wantL}`);
        if (Math.abs(rightInset - wantL) > 1)
          flag("gutter", `${s.id} sits ${rightInset}px from the right edge — the book says ${wantL}`);
      } else {
        if (Math.abs(left - wantL) > SLACK)
          flag("edge", `${s.id} starts ${left}px from the left — ${fromBook ? "the book says " + wantL : "the other sections start at " + wantL}`);
        else if (Math.abs(w - wantW) > SLACK)
          flag("width", `${s.id} is ${w}px wide — the other sections are ${wantW}`);
      }
      if (s.inkL != null && s.inkL < left - SLACK)
        flag("breach", `${s.id} has text ${s.inkL}px from the left, outside its own ${left}px edge`);
    }
    run.flags = flags; run.seams = seams; run.edges = edges; run.pulse = pulse; run.wantL = wantL;
  }
}

// ---------------------------------------------------------------- report
let failed = 0;
for (const run of runs) {
  const f = Object.entries(run.flags).map(([k, n]) => `${k}:${n}`).join("  ");
  if (f) failed++;
  const summary = `${run.seams} seam(s) on ${run.pulse}/${2 * run.pulse} · ${run.edges} section edge(s) at ${run.wantL}px`;
  console.log((f ? "FAIL  " : "ok    ") + run.view.name.padEnd(8) + run.route.padEnd(30) + (f || summary));
}
if (detail.length) { console.log("\n--- detail on failures ---"); detail.forEach((d) => console.log(d)); }
if (notes.length || exemptSeen.size) console.log("");
notes.forEach((n) => console.log("  note: " + n));
if (exemptSeen.size) console.log(`  ${exemptSeen.size} section(s) left out by ignoreSelector: ${[...exemptSeen].join(" · ")}`);

if (!ROUTES.length) {
  console.log("\nVERDICT: FAIL — no routes in the config, so nothing here was swept");
} else if (failed) {
  console.log(`\nVERDICT: FAIL — ${failed} of ${runs.length} page views are off the design book`);
} else if (!seamsMeasured) {
  // one-section pages have no seam; a whole sweep with none graded no rhythm at all
  console.log("\nVERDICT: FAIL — no seam was measured on any route, so the pulse was never checked");
} else {
  console.log(`\nVERDICT: PASS — ${ROUTES.length} route(s) at ${VIEWS.length} widths: ${seamsMeasured} seams and ${edgesMeasured} section edges on the design book (${CFG.bookName})`);
}
