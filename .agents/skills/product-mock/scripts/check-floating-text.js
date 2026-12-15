// GATE: no text floats on the photographic stage. A composition may be one
// opaque card or several opaque objects — the rule is that EVERY visible
// text node has some ancestor (inside the stage) painting an opaque or
// frosted surface under it. PASS/FAIL per visual, loudly.
//
// Driven by check-floating-text.sh, which writes floating-text-config.json.
const CFG = JSON.parse(await readFile("floating-text-config.json"));

const page = await browser.getPage("roots");
await page.setViewportSize({ width: 1440, height: 1100 });
// Reduced motion + step-scroll BEFORE measuring: scrub timelines only advance
// while scroll changes, so a settled measurement needs reveals fired and
// animations parked — otherwise mid-fade text reads as opacity 0 and escapes.
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(CFG.url + "?_=" + Date.now(), { waitUntil: "load" });
await page.waitForTimeout(2400);
const h = await page.evaluate(() => document.documentElement.scrollHeight);
for (let y = 0; y < h; y += 900) {
  await page.evaluate((v) => window.scrollTo(0, v), y);
  await page.waitForTimeout(180);
}

const r = await page.evaluate((CFG) => {
  const alpha = (c) => {
    if (!c || c === "transparent") return 0;
    // THE FIX: computed rgb(...) carries no alpha channel at all — only match
    // the 4-arg rgba() form for an alpha, and treat plain rgb() as opaque (1).
    // An rgba?-with-optional-group regex read "rgb(x, y, z)" as alpha z.
    const m = /^rgba\((?:[\d.]+,\s*){3}([\d.]+)\)$/.exec(c);
    return m ? parseFloat(m[1]) : 1; // rgb(...) = opaque
  };
  const surfaced = (el, stop) => {
    for (let n = el; n && n !== stop; n = n.parentElement) {
      const cs = getComputedStyle(n);
      const a = alpha(cs.backgroundColor);
      if (a >= 1) return true;
      // frost exception: a >= .6 translucent fill ONLY counts with a real
      // backdrop blur under it — tint alone is not a surface
      if (a >= 0.6 && /blur/.test(cs.backdropFilter || "")) return true; // frost
    }
    return false;
  };
  return [...document.querySelectorAll(CFG.cellSelector)].map((cell) => {
    const id = CFG.idPrefix ? cell.id.replace(CFG.idPrefix, "") : cell.id;
    const ground = cell.querySelector(CFG.scopeSelector + " img");
    const stagePad = ground?.closest("[style*='isolation']")?.lastElementChild;
    if (!stagePad) return { id, floating: -1, pass: false, samples: ["no stage"] };
    const walker = document.createTreeWalker(stagePad, NodeFilter.SHOW_TEXT);
    const bad = [];
    let node;
    while ((node = walker.nextNode())) {
      const text = node.textContent.trim();
      if (!text) continue;
      const el = node.parentElement;
      if (!el) continue;
      const cs = getComputedStyle(el);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) === 0) continue;
      const b = el.getBoundingClientRect();
      if (b.width < 2 || b.height < 2) continue;
      if (!surfaced(el, stagePad)) bad.push(text.slice(0, 32));
    }
    return { id, floating: bad.length, pass: bad.length === 0, samples: bad.slice(0, 3) };
  });
}, CFG);
let fails = 0;
for (const v of r) {
  if (!v.pass) fails++;
  console.log(
    (v.pass ? "  ok  " : " FAIL ") + v.id.padEnd(24) +
    (v.pass ? "" : " floating=" + v.floating + " e.g. " + JSON.stringify(v.samples)),
  );
}
// Matching no visual printed "NO FLOATING TEXT — ALL PASS". Found by
// preflight-build.sh's first run, 14 Dec 2026, against a config whose
// cellSelector had not been pointed at anything yet. "No text is floating"
// and "no visual was looked at" are not the same sentence, and only the gate
// can tell them apart.
if (r.length === 0) {
  console.log(`  FAIL  no visual matched ${JSON.stringify(CFG.cellSelector)} — nothing here was checked`);
  console.log("\nVERDICT: FAIL — matched no visual");
} else {
  console.log(fails === 0 ? `NO FLOATING TEXT — ALL PASS (${r.length} visuals)` : fails + " VISUAL(S) WITH FLOATING TEXT");
  console.log(fails === 0 ? "\nVERDICT: PASS" : `\nVERDICT: FAIL — ${fails} of ${r.length} visuals`);
}
