// Audit a whole family of product visuals at once, settled: root opacity,
// every corner radius in use, and how wordy each one is — then prove the
// stage is one fixed box: equal for all cells, immobile under animation.
//
// Driven by audit-visual-family.sh, which writes visual-family-config.json.
// Gates: words <= wordBudget, every painted radius in allowedRadii, a stage
// found per cell, one uniform stage size, and stage immobility across beats.
const CFG = JSON.parse(await readFile("visual-family-config.json"));

const page = await browser.getPage("twelve");
await page.setViewportSize({ width: 1440, height: 1100 });
// Reduced motion + step-scroll BEFORE measuring: scrub timelines only advance
// while scroll changes, and reveals only fire once scrolled past — a single
// jump to the bottom leaves mid-page cells unsettled.
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(CFG.url + "?_=" + Date.now(), { waitUntil: "load" });
await page.waitForTimeout(2600);
const h = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 900) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(200);
}

const r = await page.evaluate((CFG) => {
  const cells = [...document.querySelectorAll(CFG.cellSelector)];
  return cells.map((cell) => {
    const id = CFG.idPrefix ? cell.id.replace(CFG.idPrefix, "") : cell.id;
    const scope = cell.querySelector(CFG.scopeSelector);
    const ground = scope?.querySelector("img");
    // the stage's padded box -> its first element child is the visual's root
    const pad = ground?.closest("[style*='isolation']")?.lastElementChild;
    const root = pad?.firstElementChild;
    const rootCs = root ? getComputedStyle(root) : null;
    const alpha = (c) => {
      const m = /rgba?\([^)]*?(?:,\s*([\d.]+))?\)$/.exec(c || "");
      return m && m[1] !== undefined ? parseFloat(m[1]) : c && c !== "rgba(0, 0, 0, 0)" ? 1 : 0;
    };
    // every radius painted inside the visual, with rough element size
    const radii = {};
    for (const el of (scope ? [...scope.querySelectorAll("*")] : [])) {
      const cs = getComputedStyle(el);
      const rad = cs.borderTopLeftRadius;
      if (rad === "0px") continue;
      const b = el.getBoundingClientRect();
      if (b.width < 4 || b.height < 4) continue;
      const key = rad;
      radii[key] = (radii[key] || 0) + 1;
    }
    const text = scope ? scope.innerText : "";
    return {
      id,
      rootBgAlpha: rootCs ? alpha(rootCs.backgroundColor) : null,
      rootTag: root ? root.tagName + (root.className ? "." + String(root.className).slice(0, 16) : "") : null,
      radii,
      words: text.trim().split(/\s+/).filter(Boolean).length,
      groundSrc: ground ? ground.getAttribute("src") : null,
    };
  });
}, CFG);

let fails = 0;
for (const v of r) {
  const bad = [];
  if (v.rootBgAlpha === null) bad.push("no-stage");
  if (v.words > CFG.wordBudget) bad.push(`words>${CFG.wordBudget}`);
  const offRadii = Object.keys(v.radii).filter((k) => !CFG.allowedRadii.includes(k));
  if (offRadii.length) bad.push("radius:" + offRadii.join("/"));
  if (bad.length) fails++;
  console.log(
    (bad.length ? " FAIL " : "  ok  ") +
    v.id.padEnd(22),
    "rootA=" + String(v.rootBgAlpha).padEnd(5),
    "words=" + String(v.words).padEnd(4),
    "radii=" + JSON.stringify(v.radii),
    bad.length ? "  <- " + bad.join("  ") : "",
  );
}
// ground rotation: the family should cycle its grounds, not repeat one.
// Reported for the eye — which grounds, how many distinct — not gated.
console.log("grounds:", [...new Set(r.map((v) => v.groundSrc))]);

// ---- the stage is a fixed box: equal for all cells, immobile under motion.
// A second page WITHOUT reduced motion, so the loops actually run; then the
// two-beat immobility check: measure the stage boxes, wait a beat that lands
// on a DIFFERENT phase of every loop, measure again. Any size change means
// the animation is deforming the stage instead of the contents.
const page2 = await browser.getPage("twelve-live");
await page2.setViewportSize({ width: 1440, height: 1100 });
await page2.goto(CFG.url + "?_=" + Date.now(), { waitUntil: "load" });
await page2.waitForTimeout(2200);
const h2 = await page2.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h2; y += 900) {
  await page2.evaluate((v) => window.scrollTo(0, v), y);
  await page2.waitForTimeout(150);
}
const stageBoxes = async () =>
  page2.evaluate((sel) =>
    [...document.querySelectorAll(sel)].map((v) => {
      const g = v.querySelector("img")?.closest("[style*='isolation']");
      const b = g ? g.getBoundingClientRect() : { width: 0, height: 0 };
      // The CARDS on the stage must hold their height through the loop too
      // (founder: "the micro ui cards are growing as it animates"). Measure
      // the tallest opaque root inside the stage's content box.
      let card = 0;
      const pad = g ? g.lastElementChild : null;
      const rootWrap = pad ? pad.firstElementChild : null;
      if (rootWrap) {
        for (const el of rootWrap.querySelectorAll("*")) {
          const cs = getComputedStyle(el);
          if (cs.backgroundColor && !cs.backgroundColor.startsWith("rgba(0, 0, 0, 0")) {
            card = Math.max(card, Math.round(el.getBoundingClientRect().height));
            break; // the first painted root is the card
          }
        }
      }
      return { id: v.dataset.visualId || v.id, w: Math.round(b.width), h: Math.round(b.height), card };
    }),
  CFG.liveCellSelector || CFG.cellSelector);
const samples = [await stageBoxes()];
for (const gap of [700, 1300, 2100]) {
  await page2.waitForTimeout(gap); // land on DIFFERENT phases of every loop
  samples.push(await stageBoxes());
}
const t1 = samples[0], t2 = samples[1];
const sizes = new Set(t1.map((b) => b.w + "x" + b.h));
const moved = t1.filter((b, i) => b.w !== t2[i].w || b.h !== t2[i].h).map((b) => b.id);
const grew = t1
  .map((b, i) => {
    const hs = samples.map((s) => s[i].card);
    return { id: b.id, min: Math.min(...hs), max: Math.max(...hs) };
  })
  .filter((x) => x.max - x.min > 2)
  .map((x) => x.id + "(" + x.min + "-" + x.max + ")");
const movedAll = t1.filter((b, i) => samples.some((s) => s[i].w !== b.w || s[i].h !== b.h)).map((b) => b.id);
if (movedAll.length && !moved.length) moved.push(...movedAll);
console.log("STAGE uniform:", sizes.size === 1 ? [...sizes][0] + " ALL CELLS" : JSON.stringify(t1));
console.log("STAGE immobile under animation:", moved.length ? "MOVED: " + moved.join(",") : "yes");
console.log("CARDS hold height under animation:", grew.length ? "GREW: " + grew.join(",") : "yes");

const familyBad = fails > 0 || sizes.size !== 1 || moved.length > 0 || grew.length > 0;
console.log(
  familyBad
    ? `\nVERDICT: FAIL — ${fails} cell(s)${sizes.size !== 1 ? ", stage not uniform" : ""}${moved.length ? ", stage moved: " + moved.join(",") : ""}${grew.length ? ", cards grew: " + grew.join(",") : ""}`
    : `\nVERDICT: PASS — ${r.length} cells within budget, one fixed stage`,
);
