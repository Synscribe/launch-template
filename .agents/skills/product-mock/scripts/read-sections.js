// Shoot one image per section of a page, for a fresh reader. Driven by
// read-sections.sh.
//
// Each section is shot by itself and capped at one screen. The reader is asked
// what each one tells them, so they must not see its neighbours: two sections
// in one picture cannot be told apart by someone asked whether they repeat.
const CFG = JSON.parse(await readFile("read-sections-config.json"));
const SEL = CFG.sectionSelector || "main section, body > section, [data-slot]";
const W = CFG.width || 1440, H = CFG.height || 900;

const page = await browser.getPage("readsections");
await page.setViewportSize({ width: W, height: H });
await page.goto(CFG.url + (CFG.url.includes("?") ? "&" : "?") + "_=" + Date.now(), { waitUntil: "load" });
await page.waitForTimeout(CFG.settle || 1500);

const n = await page.evaluate((a) => {
  const all = [...document.querySelectorAll(a.SEL)].filter((e) => {
    if (/^(FOOTER|NAV|HEADER)$/.test(e.tagName) || e.closest("footer, nav")) return false;
    const r = e.getBoundingClientRect();
    return r.height >= a.minH && r.width >= innerWidth * 0.5;
  });
  // Outermost only: a section inside a section is part of it.
  const top = all.filter((e) => !all.some((o) => o !== e && o.contains(e)));
  top.forEach((e, i) => e.setAttribute("data-rs", i));
  return top.length;
}, { SEL, minH: CFG.minSectionHeight || 160 });

// A fixed or sticky header sits over the top of whatever is scrolled under it.
// The first real run of this (24 Dec 2026) had the reader report "part of the
// heading is hidden behind the nav bar". The reader is judging sections, so the
// chrome is taken out of the shots.
await page.evaluate(() => {
  for (const e of document.querySelectorAll("body *")) {
    const cs = getComputedStyle(e);
    if (cs.position !== "fixed" && cs.position !== "sticky") continue;
    if (e.closest("[data-rs]")) continue;
    e.style.setProperty("visibility", "hidden", "important");
  }
});

const rows = [];
for (let i = 0; i < n; i++) {
  await page.evaluate((i) => document.querySelector(`[data-rs="${i}"]`).scrollIntoView({ block: "start" }), i);
  await page.waitForTimeout(CFG.sectionSettle || 900);
  const r = await page.evaluate((i) => {
    const e = document.querySelector(`[data-rs="${i}"]`), b = e.getBoundingClientRect();
    const top = Math.max(0, b.top);
    return { x: 0, y: top, width: innerWidth, height: Math.max(4, Math.min(b.bottom, innerHeight) - top),
             chars: e.innerText.replace(/\s+/g, " ").trim().length };
  }, i);
  const id = String(i + 1).padStart(2, "0");
  console.log(await saveScreenshot(await page.screenshot({ clip: { x: r.x, y: r.y, width: r.width, height: r.height } }), "rs-" + id + ".png"));
  rows.push(id + "\t" + r.chars);
}
await writeFile("read-sections-out.tsv", rows.join("\n") + "\n");
console.log(`\n  shot ${rows.length} section(s)`);
