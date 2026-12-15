// GATE: every frame of a looping visual, not just the one somebody screenshotted.
//
// Driven by check-loop-frames.sh, which writes loop-frames-config.json. The four
// findings map one-to-one onto defects a founder caught by eye on 12 Dec 2026;
// the header of the shell script names them.
//
// Each cell is sampled on its own, scrolled into view first, because a scene
// revealed by an IntersectionObserver does not start until it is seen — and a
// gate that samples an unstarted animation reports a still frame as a loop.
const CFG = JSON.parse(await readFile("loop-frames-config.json"));
const CELL = CFG.cellSelector || "[id^='fv-']";
const STAGE = CFG.stageSelector || ".stage";
const LOOP = CFG.loopMs || 4000;
const SAMPLES = CFG.samples || 16;
const CLIP_TOL = CFG.clipTolerance ?? 2;
const MIN_OVERLAP = CFG.minOverlapFraction ?? 0.35;
const MIN_VISIBLE = CFG.minVisibleFraction ?? 0.25;
const FULL_AT = CFG.fullAt ?? 0.8;
const MIN_FULL = CFG.minFullFraction ?? 0.5;

const page = await browser.getPage("loopframes");
await page.setViewportSize({ width: CFG.width || 1440, height: CFG.height || 1200 });
await page.goto(CFG.url + (CFG.url.includes("?") ? "&" : "?") + "_=" + Date.now(), { waitUntil: "load" });
await page.waitForTimeout(CFG.settle || 1200);

// The measuring function, injected once per sample. Returns the labelled things
// inside one cell's stage and how they sit relative to it and to each other.
const SAMPLE_FN = (args) => {
  const { cellId, CELL, STAGE, CLIP_TOL, MIN_OVERLAP, ignoreSelector, allowOverlap } = args;
  const cell = [...document.querySelectorAll(CELL)].find((c) => c.id === cellId);
  if (!cell) return { gone: true };
  const stage = cell.querySelector(STAGE);
  if (!stage) return { noStage: true };
  const sb = stage.getBoundingClientRect();

  const matchesAny = (el, sels) => (sels || []).some((s) => { try { return el.matches(s); } catch { return false; } });
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    if (parseFloat(cs.opacity) <= 0.05) return false;
    const b = el.getBoundingClientRect();
    return b.width >= 2 && b.height >= 2;
  };
  // An ancestor faded to nothing hides its children whatever their own opacity
  // says, and a staggered reveal usually animates the wrapper — so a child
  // measured alone reads as present through a frame nobody can see.
  const shown = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      if (!visible(n)) return false;
      if (n === stage) break;
    }
    return true;
  };
  // Own text only: a panel whose children carry the words has no words of its
  // own, so it is never counted as a label and never collides as one.
  const ownText = (el) =>
    [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(" ").trim();

  const labels = [];
  for (const el of stage.querySelectorAll("*")) {
    if (matchesAny(el, ignoreSelector)) continue;
    const text = ownText(el);
    if (!text) continue;
    if (!shown(el)) continue;
    const b = el.getBoundingClientRect();
    labels.push({
      key: el.tagName.toLowerCase() + "." + String(el.className).trim().split(/\s+/)[0] + ":" + text.slice(0, 24),
      text: text.slice(0, 40),
      x: b.x, y: b.y, w: b.width, h: b.height,
      free: !matchesAny(el, allowOverlap),
    });
  }

  const clipped = [];
  for (const l of labels) {
    const over = Math.max(
      sb.left - l.x, sb.top - l.y,
      l.x + l.w - sb.right, l.y + l.h - sb.bottom,
    );
    if (over > CLIP_TOL) clipped.push({ key: l.key, text: l.text, by: Math.round(over) });
  }

  const overlaps = [];
  for (let i = 0; i < labels.length; i++) {
    for (let j = i + 1; j < labels.length; j++) {
      const a = labels[i], b = labels[j];
      if (!a.free || !b.free) continue;
      const ix = Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x);
      const iy = Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y);
      if (ix <= 0 || iy <= 0) continue;
      const frac = (ix * iy) / Math.min(a.w * a.h, b.w * b.h);
      if (frac >= MIN_OVERLAP) {
        overlaps.push({ pair: [a.key, b.key].sort().join("  ✕  "), texts: [a.text, b.text], frac: +frac.toFixed(2) });
      }
    }
  }
  return { keys: labels.map((l) => l.key), count: labels.length, clipped, overlaps };
};

const cells = await page.evaluate((s) => [...document.querySelectorAll(s)].map((c) => c.id), CELL);
const report = [];

for (const cellId of cells) {
  await page.evaluate(
    (a) => { const c = [...document.querySelectorAll(a.CELL)].find((x) => x.id === a.cellId); if (c) c.scrollIntoView({ block: "center" }); },
    { CELL, cellId },
  );
  await page.waitForTimeout(CFG.cellSettle || 400);

  const r = {
    id: CFG.idPrefix ? cellId.replace(CFG.idPrefix, "") : cellId,
    noStage: false, clipped: {}, overlaps: {}, seen: {}, counts: [],
  };
  for (let i = 0; i < SAMPLES; i++) {
    const s = await page.evaluate(SAMPLE_FN, {
      cellId, CELL, STAGE, CLIP_TOL, MIN_OVERLAP,
      ignoreSelector: CFG.ignoreSelector, allowOverlap: CFG.allowOverlap,
    });
    if (s.noStage) { r.noStage = true; break; }
    if (s.gone) break;
    r.counts.push(s.count);
    for (const k of s.keys) r.seen[k] = (r.seen[k] || 0) + 1;
    for (const c of s.clipped) {
      r.clipped[c.key] = r.clipped[c.key] || { n: 0, text: c.text, by: 0 };
      r.clipped[c.key].n++;
      r.clipped[c.key].by = Math.max(r.clipped[c.key].by, c.by);
    }
    for (const o of s.overlaps) {
      r.overlaps[o.pair] = r.overlaps[o.pair] || { n: 0, texts: o.texts, frac: 0 };
      r.overlaps[o.pair].n++;
      r.overlaps[o.pair].frac = Math.max(r.overlaps[o.pair].frac, o.frac);
    }
    await page.waitForTimeout(Math.round(LOOP / SAMPLES));
  }
  report.push(r);
}

// --- verdicts --------------------------------------------------------------
// Each finding carries how many of the sampled frames showed it, because "1 of
// 16" and "9 of 16" are different conversations and a count stops the argument
// about whether a screenshot was representative.
let failed = 0;
const lines = [];
for (const r of report) {
  const flags = [];
  const detail = [];
  const n = r.counts.length;

  if (r.noStage) {
    flags.push("noStage");
    detail.push(`  no ${STAGE} inside the cell — nothing to measure content against`);
  } else if (n === 0) {
    flags.push("notSampled");
    detail.push("  the cell vanished before it could be sampled");
  } else {
    const peak = Math.max(...r.counts);
    if (Object.keys(r.clipped).length) {
      flags.push("clipped:" + Object.keys(r.clipped).length);
      for (const [k, v] of Object.entries(r.clipped))
        detail.push(`  clipped   "${v.text}" crosses the stage edge by ${v.by}px in ${v.n}/${n} frames`);
    }
    if (Object.keys(r.overlaps).length) {
      flags.push("overlap:" + Object.keys(r.overlaps).length);
      for (const [k, v] of Object.entries(r.overlaps))
        detail.push(`  overlap   "${v.texts[0]}" on "${v.texts[1]}" — ${Math.round(v.frac * 100)}% of the smaller, in ${v.n}/${n} frames`);
    }
    const ghosts = Object.entries(r.seen).filter(([, c]) => c / n < MIN_VISIBLE);
    if (ghosts.length) {
      flags.push("ghost:" + ghosts.length);
      for (const [k, c] of ghosts)
        detail.push(`  ghost     ${k} is visible in only ${c}/${n} frames (floor ${Math.round(MIN_VISIBLE * 100)}%)`);
    }
    // "Whole" is measured against the busiest frame this scene ever reaches, not
    // against a number in a config — a scene is allowed to assemble, it is not
    // allowed to spend the loop assembling.
    const full = r.counts.filter((c) => c >= FULL_AT * peak).length;
    if (peak > 0 && full / n < MIN_FULL) {
      flags.push("assembling");
      detail.push(`  assembling whole in only ${full}/${n} frames (peak ${peak} labels, floor ${Math.round(MIN_FULL * 100)}%)`);
    }
  }

  if (flags.length) failed++;
  lines.push((flags.length ? "FAIL  " : "ok    ") + r.id.padEnd(28) + (flags.join("  ") || `${n} frames`));
  if (detail.length) lines.push(...detail);
}

console.log(`\n  sampled ${SAMPLES} frames across ${LOOP}ms per visual\n`);
console.log(lines.join("\n"));

// Sampling nothing is not a clean loop. Every gate in this directory that
// reported approval over zero input turned out to be hiding a real defect.
if (cells.length === 0) {
  console.log(`\nVERDICT: FAIL — ${CELL} matched no visual, so nothing here was sampled`);
} else {
  console.log(
    failed === 0
      ? `\nVERDICT: PASS — ${cells.length} visual(s) hold every sampled frame`
      : `\nVERDICT: FAIL — ${failed} of ${cells.length} visual(s)`,
  );
}
