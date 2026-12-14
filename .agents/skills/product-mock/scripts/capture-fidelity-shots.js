// Capture the pair the fidelity diff compares: the live footer, and the clone
// rendered with the REFERENCE's own values.
//
// Three things made the pixel numbers meaningless before this existed.
//
// 1. It shot the BRANDED clone — project colours, the project's name — against
//    the live page. Those differ everywhere on purpose: templating the colours
//    into variables is the feature. getmitra came out 88% different and the
//    number meant nothing. The verification twin exists for exactly this: same
//    markup and CSS, the reference's own colours and name still in place. A
//    difference against the twin is a difference in the COPYING.
//
// 2. The live shot caught whatever floats above the footer. luffu.com's sticky
//    header sat across the top of the capture — 100% of that footer's
//    difference was in the first band, and none of it was the footer.
//
// 3. The twin was shot as a PAGE and the live side as an ELEMENT: 4000px of
//    document against a 507px footer. The diff reported ~100% different for
//    every site, with each band holding a flat 3% of the difference — the
//    signature of two pictures of different things rather than a design fault.
//
// Config: { port, sites: [{url, slug}], widths: [768, 1440] }
const cfg = JSON.parse(await readFile("fidelity-shots-config.json"));
const widths = cfg.widths || [768, 1440];
const page = await browser.getPage("fidshots");

let shot = 0, failed = 0;
for (const { url, slug } of cfg.sites) {
  // The twin records where it was cut from, so the live capture frames the
  // same element rather than hunting for a <footer> tag that may not exist.
  let livePath = null, h = null;
  try {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.goto(`http://127.0.0.1:${cfg.port}/_verify/${slug}.html?v=${Date.now()}`,
                    { waitUntil: "load", timeout: 40000 });
    livePath = await page.evaluate(() => {
      const m = document.querySelector('meta[name="fl-live-path"]');
      return m ? m.getAttribute("content") : null;
    });
  } catch (e) { /* the twin is missing; the live shot can still be taken */ }

  for (const width of widths) {
    // --- the twin -----------------------------------------------------------
    try {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(`http://127.0.0.1:${cfg.port}/_verify/${slug}.html?v=${Date.now()}`,
                      { waitUntil: "load", timeout: 40000 });
      await page.waitForTimeout(1500);
      // Shoot the footer ELEMENT, matching the live side.
      const sub = await page.$("[data-fidelity-subject]");
      if (sub) {
        await sub.screenshot({ path: `fid-${slug}-${width}-clone.png` });
      } else {
        h = await page.evaluate(() => document.documentElement.scrollHeight);
        await page.setViewportSize({ width, height: Math.min(h, 4000) });
        await page.waitForTimeout(400);
        await page.screenshot({ path: `fid-${slug}-${width}-clone.png` });
        console.log(`  note  ${slug.padEnd(16)} ${String(width).padStart(4)}px  ` +
                    `no footer root marked in the twin — re-clone it; shot the whole page instead`);
      }
    } catch (e) {
      failed++;
      console.log(`  FAIL  ${slug.padEnd(16)} ${String(width).padStart(4)}px  twin: ${e.message.slice(0, 44)}`);
      continue;
    }

    // --- the live page ------------------------------------------------------
    try {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      await page.evaluate(async () => {
        const s = window.innerHeight * 0.8;
        for (let y = 0; y < document.documentElement.scrollHeight; y += s) {
          window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 90));
        }
        window.scrollTo(0, document.documentElement.scrollHeight);
        await new Promise((r) => setTimeout(r, 900));
      });
      await page.waitForTimeout(2200);
      const got = await page.evaluate((lp) => {
        const foot = (lp && document.querySelector(lp))
                  || document.querySelector("footer");
        if (!foot) return { ok: false };
        // Anything pinned to the viewport floats OVER the footer in a capture
        // and belongs to the page, not to the footer being copied.
        let hidden = 0;
        document.querySelectorAll("body *").forEach((el) => {
          if (foot.contains(el) || el.contains(foot)) return;
          const p = getComputedStyle(el).position;
          if (p === "fixed" || p === "sticky") { el.style.visibility = "hidden"; hidden++; }
        });
        foot.scrollIntoView({ block: "start" });
        return { ok: true, hidden };
      }, livePath);
      if (!got.ok) {
        failed++;
        console.log(`  FAIL  ${slug.padEnd(16)} ${String(width).padStart(4)}px  ` +
                    `could not find the footer on the live page` +
                    `${livePath ? ` (${livePath})` : " (no path recorded — re-clone it)"}`);
        continue;
      }
      await page.waitForTimeout(700);
      const el = await page.$(livePath || "footer");
      if (!el) {
        failed++;
        console.log(`  FAIL  ${slug.padEnd(16)} ${String(width).padStart(4)}px  footer vanished`);
        continue;
      }
      await el.screenshot({ path: `fid-${slug}-${width}-live.png` });
      shot++;
      console.log(`  ok    ${slug.padEnd(16)} ${String(width).padStart(4)}px  ` +
                  `pair captured${got.hidden ? `, ${got.hidden} pinned element(s) hidden` : ""}`);
    } catch (e) {
      failed++;
      console.log(`  FAIL  ${slug.padEnd(16)} ${String(width).padStart(4)}px  live: ${e.message.slice(0, 44)}`);
    }
  }
}

// The shots land in the browser's own tmp dir; the diff reads them from the
// library's _verify/shots. Nothing copies between the two automatically, so a
// run once captured 28 fresh pictures while the diff reported on the previous
// set and returned numbers identical to the run before it.
console.log(`note: shots written to ~/.dev-browser/tmp — copy fid-*-live.png and`);
console.log(`note: fid-*-clone.png into <library>/_verify/shots before diffing`);

console.log();
if (!shot) {
  console.log("VERDICT: FAIL — no pairs captured");
} else if (failed) {
  console.log(`VERDICT: FAIL — ${shot} pair(s) captured, ${failed} could not be`);
} else {
  console.log(`VERDICT: PASS — ${shot} live/twin pair(s) captured`);
}
