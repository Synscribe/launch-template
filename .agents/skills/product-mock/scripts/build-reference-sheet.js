// Full-page crops of the reference sheet's sites, for the founder to pick from.
//
// Real sites cannot be shown in an iframe — most send X-Frame-Options — so the
// pick page shows crops. That is also what makes two rows comparable at a
// glance, which an iframe at two different scroll positions never is.
//
// Driven by build-reference-sheet.sh, which substitutes __MANIFEST__.
const MAN = __MANIFEST__;

const page = await browser.getPage("refsheet");
await page.setViewportSize({ width: 1440, height: 1000 });

const out = [];
for (const row of MAN.rows) {
  try {
    await page.goto(row.url, { waitUntil: "load", timeout: 60000 });
    await page.waitForTimeout(2500);
    // Scroll the whole page: reveal-on-scroll sections photograph as blank
    // otherwise, and a sheet of half-empty crops is worse than no sheet.
    await page.evaluate(async () => {
      const step = window.innerHeight * 0.8;
      for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 180));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(1200);
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    const file = `refsheet-${row.slug}.png`;
    await saveScreenshot(await page.screenshot({ fullPage: true }), file);
    out.push({ slug: row.slug, file, height: h, ok: true });
  } catch (e) {
    // A site that would not load is reported, never silently left out: a row
    // missing from the sheet is a reference the founder was never offered.
    out.push({ slug: row.slug, ok: false, error: String(e).slice(0, 160) });
  }
}
console.log("REFSHEET_JSON " + JSON.stringify(out));
