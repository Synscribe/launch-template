// Shoot one image per visual for a blind reading. Driven by blind-read.sh.
//
// Each cell is scrolled into view and shot on its own, cropped to the cell, so
// the reader sees the scene and not the gallery around it — a caption two
// inches away is the answer, and a reader who can see the answer is not
// reading the picture.
const CFG = JSON.parse(await readFile("blind-read-config.json"));
const CELL = CFG.cellSelector || "[id^='fv-']";

const page = await browser.getPage("blindread");
await page.setViewportSize({ width: CFG.width || 1440, height: CFG.height || 1200 });
await page.goto(CFG.url + (CFG.url.includes("?") ? "&" : "?") + "_=" + Date.now(), { waitUntil: "load" });
await page.waitForTimeout(CFG.settle || 1500);

const ids = (CFG.visuals || []).map((v) => v.id);
const prefix = CFG.idPrefix || "";
let shot = 0;

for (const id of ids) {
  const domId = prefix + id;
  const box = await page.evaluate(
    (a) => {
      const el = document.getElementById(a.domId) || document.querySelector(`${a.CELL}[id$="${a.id}"]`);
      if (!el) return null;
      el.scrollIntoView({ block: "center" });
      return null;
    },
    { domId, id, CELL },
  );
  await page.waitForTimeout(CFG.cellSettle || 500);
  const rect = await page.evaluate(
    (a) => {
      const el = document.getElementById(a.domId) || document.querySelector(`${a.CELL}[id$="${a.id}"]`);
      if (!el) return null;
      const b = el.getBoundingClientRect();
      return { x: Math.max(0, b.x), y: Math.max(0, b.y), width: Math.min(b.width, innerWidth), height: Math.min(b.height, innerHeight) };
    },
    { domId, id, CELL },
  );
  if (!rect || rect.width < 4 || rect.height < 4) {
    console.log(`  no cell for ${id} — no shot written, so the grader fails it`);
    continue;
  }
  // The loop phase is arbitrary on purpose. A scene that only reads at one
  // moment of its loop does not read.
  console.log(await saveScreenshot(await page.screenshot({ clip: rect }), "br-" + id + ".png"));
  shot++;
}
console.log(`\n  shot ${shot} of ${ids.length} visual(s)`);
