// Checks a built nav bench the way a person does: it CLICKS, and it looks at the
// CLOSED state. verify-build.js never clicks and choreograph-site.js only scrolls,
// so neither can see (a) a menu that no longer opens or (b) menu ink sitting on
// top of the page while shut. Both shipped undetected on the nav library.
//
// For every element carrying [data-nav] it reports:
//   opens   — does a real click set data-open, and do the pixels actually change
//   closed  — does the stage, while closed, differ from the same stage with the
//             panel display:none'd (any difference is panel ink the user can see)
//
// Expect a nonzero closed figure only where the closed panel IS visible chrome,
// such as a collapsed pill. Its bounding box tells you which: a box the size of
// the pill is the pill; a box the size of the stage is a stacking bug.
const page = await browser.getPage("nav-states");
const url = "__URL__";   // substituted by check-nav-states.sh
const W = __WIDTH__;
await page.setViewportSize({ width: W, height: 1000 });
await page.goto(url, { waitUntil: "load", timeout: 30000 });
await page.waitForTimeout(2200);

const navs = await page.evaluate(() => [...document.querySelectorAll("[data-nav]")].map(s => s.dataset.nav));
const sel = n => '[data-nav="' + n + '"]';
const clipOf = nav => page.evaluate(s => {
  const el = document.querySelector(s + " .stage") || document.querySelector(s);
  const r = el.getBoundingClientRect();
  return { x: Math.round(Math.max(0, r.x)), y: Math.round(Math.max(0, r.y)),
           width: Math.round(r.width), height: Math.round(Math.min(r.height, 1000 - Math.max(0, r.y))) };
}, sel(nav));

for (const nav of navs) {
  const s = sel(nav);
  await page.evaluate(q => (document.querySelector(q + " .stage") || document.querySelector(q))
    .scrollIntoView({ block: "center" }), s);
  await page.waitForTimeout(320);
  const clip = await clipOf(nav);
  await saveScreenshot(await page.screenshot({ clip }), "navstate-" + nav + "-closed.png");
  await page.evaluate(q => { const p = document.querySelector(q + " .panel"); if (p) p.style.setProperty("display", "none", "important"); }, s);
  await page.waitForTimeout(240);
  await saveScreenshot(await page.screenshot({ clip }), "navstate-" + nav + "-nopanel.png");
  await page.evaluate(q => { const p = document.querySelector(q + " .panel"); if (p) p.style.removeProperty("display"); }, s);
  await page.waitForTimeout(200);
  // force:true — a sticky page header will otherwise intercept and the run dies
  await page.click(s + " [data-trigger]", { force: true, timeout: 8000 }).catch(() => {});
  await page.waitForTimeout(1200);
  await saveScreenshot(await page.screenshot({ clip }), "navstate-" + nav + "-open.png");
  const open = await page.evaluate(q => document.querySelector(q).hasAttribute("data-open"), s);
  await page.evaluate(q => document.querySelector(q).removeAttribute("data-open"), s);
  await page.waitForTimeout(600);
  console.log(nav + "\tdata-open=" + open);
}
