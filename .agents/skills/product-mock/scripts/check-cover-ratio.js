// Native-ratio covers (retro 2.10, "its like zoomed in or sth"): artwork
// with set type or composition must display at its own aspect. An <img>
// whose box aspect differs from its natural aspect is either cropping
// (object-fit: cover) or distorting (fill) the artwork.
//
// Config: { "urls": [...], "selector"?: "img", "tolerance"?: 0.18,
//           "minSize"?: 48, "exemptAttr"?: "data-crop-ok",
//           "exemptSrc"?: "grounds/" }   // regex over the image URL
// Ground photographs are MEANT to crop — mark them with the exempt attr,
// name their path in exemptSrc, or scope the selector to the artwork.
const CFG = JSON.parse(await readFile("cover-ratio-config.json"));
const SEL = CFG.selector || "img";
const TOL = CFG.tolerance ?? 0.18;
const MIN = CFG.minSize ?? 48;
const EXEMPT = CFG.exemptAttr || "data-crop-ok";
const EXEMPT_SRC = CFG.exemptSrc || null;

const page = await browser.getPage("coverratio");
let fails = 0;

for (const url of CFG.urls) {
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(2000);
  await page.evaluate(async () => {
    scrollTo(0, document.body.scrollHeight); // force lazy images
    await new Promise((r) => setTimeout(r, 800));
    scrollTo(0, 0);
  });
  await page.waitForTimeout(800);
  const { rows, examined } = await page.evaluate(({ SEL, TOL, MIN, EXEMPT, EXEMPT_SRC }) => {
    const out = [];
    let examined = 0;
    const srcRe = EXEMPT_SRC ? new RegExp(EXEMPT_SRC) : null;
    for (const img of document.querySelectorAll(SEL)) {
      if (img.hasAttribute(EXEMPT) || img.closest(`[${EXEMPT}]`)) continue;
      if (srcRe && srcRe.test(img.currentSrc || img.src)) continue;
      const r = img.getBoundingClientRect();
      if (r.width < MIN || r.height < MIN) continue;        // icons
      if (!img.naturalWidth || !img.naturalHeight) continue; // not loaded
      examined++;
      const natural = img.naturalWidth / img.naturalHeight;
      const shown = r.width / r.height;
      const drift = Math.abs(Math.log(shown / natural));
      if (drift <= Math.log(1 + TOL)) continue;
      const fit = getComputedStyle(img).objectFit;
      if (fit === "contain" || fit === "scale-down" || fit === "none") continue;
      out.push({
        src: (() => { const s = img.currentSrc || img.src;
          return s.startsWith("data:") ? s.slice(0, s.indexOf(";")) + " (inline)"
                                       : s.split("/").slice(-1)[0].slice(0, 60); })(),
        natural: natural.toFixed(2), shown: shown.toFixed(2),
        mode: fit === "cover" ? "cropped" : "distorted", fit,
      });
    }
    return { rows: out, examined };
  }, { SEL, TOL, MIN, EXEMPT, EXEMPT_SRC });

  // Zero images examined is a selector that matched nothing, or a page that
  // did not load — not artwork at its own aspect. Three fixtures passed this
  // gate while serving 404s, and a page with no <img> at all got a positive
  // report. Found by selftest.sh, 10 Dec 2026.
  if (examined === 0) {
    console.log(`FAIL  ${url} — no loaded image over ${MIN}px matched "${SEL}". `
      + `Nothing was measured, so this page has not been checked.`);
    fails++;
  } else if (!rows.length) {
    console.log(`ok    ${url} — ${examined} image(s) examined, every one shows at its own aspect`);
  }
  for (const x of rows) {
    fails++;
    console.log(`FAIL  ${url} — ${x.src}: natural ${x.natural}:1 shown in a ${x.shown}:1 box (${x.mode}, object-fit:${x.fit}) — artwork reads "zoomed in"`);
  }
}

console.log(`checked ${CFG.urls.length} page(s); ${fails} off-ratio artwork(s)`);
console.log("VERDICT: " + (fails === 0 ? "PASS" : "FAIL"));
