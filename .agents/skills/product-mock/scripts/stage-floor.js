// Painted-extent stage floor (intake 1.3). For every cell: the min-top /
// max-bottom of PAINTED descendants across four loop phases — transparent
// layout wrappers stretch to the stage box and lie, so only elements that
// actually paint (fill, border, shadow, image, text) count. Gate: no cell's
// painted content leaves the stage box at any phase. Report: the family
// floor — how short the stage could go without clipping anything.
//
// Driven by stage-floor.sh, which writes stage-floor-config.json:
//   url, cellSelector, stageSelector, idPrefix?, phases? [0,700,1300,2100],
//   breath? 34 (padding added when reporting the achievable floor),
//   excludeSelector? — the stage's OWN dressing (ground photo, canvas,
//   scrim), which is painted and fills the frame, so counting it makes
//   every extent read exactly the stage size (first-run lesson).
const CFG = JSON.parse(await readFile("stage-floor-config.json"));
const PHASES = CFG.phases || [0, 700, 1300, 2100];
const BREATH = CFG.breath ?? 34;

const page = await browser.getPage("stagefloor");
await page.setViewportSize({ width: 1440, height: 1100 });
await page.goto(CFG.url + (CFG.url.startsWith("file:") ? "" : "?_=" + Date.now()), {
  waitUntil: "load",
});
await page.waitForTimeout(1200);
// step-scroll so every reveal fires and every loop is running
const docH = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < docH; y += 900) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(150);
}

const measure = () =>
  page.evaluate((CFG) => {
    const painted = (el, cs) => {
      if (["IMG", "SVG", "CANVAS", "VIDEO", "PICTURE"].includes(el.tagName)) return true;
      const bg = cs.backgroundColor;
      const a = /rgba\([^)]*,\s*([\d.]+)\)/.exec(bg);
      if (bg && bg !== "rgba(0, 0, 0, 0)" && (!a || parseFloat(a[1]) > 0.02)) return true;
      if (cs.backgroundImage !== "none") return true;
      if (cs.boxShadow !== "none") return true;
      if (parseFloat(cs.borderTopWidth) > 0 || parseFloat(cs.borderLeftWidth) > 0) return true;
      for (const n of el.childNodes)
        if (n.nodeType === 3 && n.textContent.trim()) return true;
      return false;
    };
    return [...document.querySelectorAll(CFG.cellSelector)].map((cell, i) => {
      const id = CFG.idPrefix && cell.id ? cell.id.replace(CFG.idPrefix, "") : cell.id || `cell-${i}`;
      const stage = cell.querySelector(CFG.stageSelector);
      if (!stage) return { id, noStage: true };
      const s = stage.getBoundingClientRect();
      const excluded = CFG.excludeSelector
        ? new Set(stage.querySelectorAll(CFG.excludeSelector))
        : null;
      const isExcluded = (el) => {
        if (!excluded) return false;
        for (let p = el; p && p !== stage; p = p.parentElement)
          if (excluded.has(p)) return true;
        return false;
      };
      let top = Infinity, bottom = -Infinity;
      for (const el of [stage, ...stage.querySelectorAll("*")]) {
        if (el !== stage && isExcluded(el)) continue;
        const r = el.getBoundingClientRect();
        if (r.width < 2 || r.height < 2) continue;
        const cs = getComputedStyle(el);
        if (cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
        if (el !== stage && !painted(el, cs)) continue;
        if (el === stage) continue; // the stage box itself is the frame, not content
        top = Math.min(top, r.top - s.top);
        bottom = Math.max(bottom, r.bottom - s.top);
      }
      return { id, stageH: s.height, top, bottom };
    });
  }, CFG);

// merge extents across the four phases
const merged = new Map();
for (let p = 0; p < PHASES.length; p++) {
  if (p > 0) await page.waitForTimeout(PHASES[p] - PHASES[p - 1]);
  for (const m of await measure()) {
    const prev = merged.get(m.id);
    if (!prev) merged.set(m.id, { ...m });
    else if (!m.noStage) {
      prev.top = Math.min(prev.top, m.top);
      prev.bottom = Math.max(prev.bottom, m.bottom);
    }
  }
}

let fails = 0, familyExtent = 0;
for (const m of merged.values()) {
  if (m.noStage) {
    fails++;
    console.log(`FAIL  ${m.id}: no stage matched ${CFG.stageSelector}`);
    continue;
  }
  const extent = m.bottom - m.top;
  familyExtent = Math.max(familyExtent, extent);
  const clipped = m.top < -0.5 || m.bottom > m.stageH + 0.5;
  if (clipped) {
    fails++;
    console.log(
      `FAIL  ${m.id}: painted ${m.top.toFixed(1)}..${m.bottom.toFixed(1)} leaves the ` +
      `${m.stageH.toFixed(0)}px stage at some phase`,
    );
  } else {
    console.log(`ok    ${m.id}: painted extent ${extent.toFixed(0)}px inside ${m.stageH.toFixed(0)}px stage`);
  }
}
if (merged.size === 0) { fails++; console.log(`FAIL  no cells matched ${CFG.cellSelector}`); }
else
  console.log(
    `FLOOR: tallest painted content ${familyExtent.toFixed(0)}px → the stage could run ` +
    `${Math.ceil(familyExtent + BREATH)}px (+${BREATH}px breath)`,
  );
console.log("VERDICT: " + (fails === 0 ? "PASS" : "FAIL"));
