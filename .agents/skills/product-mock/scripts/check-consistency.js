// Measures one route's page-level consistency signals: the side gutter, the nav,
// and the footer. check-consistency.sh runs it per route and compares across the
// whole template, so every page shares one gutter and the same bench nav/footer.
// Centre-aligned sections are fine — the gutter is measured from LEFT-aligned
// content only (a centred column is ignored), so a page can mix alignments and
// still pass as long as its container gutter matches the others.
const url = (await readFile("consistency-target.txt")).trim();
const page = await browser.getPage("consistency");
await page.goto(url, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(1500);
try { await page.evaluate(() => (document.fonts && document.fonts.ready) || null); } catch (e) {}

const out = await page.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const lefts = [];
  document.querySelectorAll("*").forEach((el) => {
    const own = [...el.childNodes].filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim()).join("").trim();
    if (!own) return;
    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 8 || r.width > vw * 0.95) return;   // skip full-bleed
    const cs = getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden" || +cs.opacity === 0) return;
    const center = r.left + r.width / 2;
    const centred = Math.abs(center - vw / 2) < 40 && r.width < vw * 0.6;
    if (centred) return;                                                // ignore centred content
    lefts.push(Math.round(r.left));
  });
  // the gutter is the most common left edge of left-aligned content
  const mode = (a) => { const m = {}; let best = null, bc = 0; a.forEach(v => { m[v] = (m[v] || 0) + 1; if (m[v] > bc) { bc = m[v]; best = v; } }); return best; };
  const gutter = lefts.length ? mode(lefts) : null;

  const sig = (el) => el ? el.innerText.replace(/\s+/g, " ").trim().slice(0, 90) : null;
  const nav = document.querySelector("header, nav");
  const foot = document.querySelector("footer");
  return { vw, gutter, navSig: sig(nav), footSig: sig(foot) };
});

await writeFile("consistency-out.json", JSON.stringify(out));
console.log(JSON.stringify(out));
