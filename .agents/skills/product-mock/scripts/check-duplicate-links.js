// Duplicate-destination links ("book a demo and contact is the same page"):
// within a page's chrome (header/footer/nav), two links with DIFFERENT labels
// that resolve to the SAME destination read as two offers and are one.
// Image-only anchors (the logo) are skipped; same-label repeats are fine
// (the CTA legitimately recurs).
//
// Config: { "urls": ["http://..."], "scopes"?: ["header","footer"],
//           "allow"?: [["label a","label b"]] }
// Default scopes are the page CHROME only — a pagination <nav> in the body
// legitimately points several labels at one path family.
const CFG = JSON.parse(await readFile("duplicate-links-config.json"));
const SCOPES = CFG.scopes || ["header", "footer"];
const ALLOW = (CFG.allow || []).map((pair) => pair.map((s) => s.toLowerCase()).sort().join(" | "));

const page = await browser.getPage("duplinks");
let fails = 0;

for (const url of CFG.urls) {
  await page.goto(url, { waitUntil: "load" });
  await page.waitForTimeout(1500);
  const groups = await page.evaluate((scopes) => {
    const seen = new Map(); // dest -> Map(label -> count)
    for (const scope of scopes) {
      for (const root of document.querySelectorAll(scope)) {
        for (const a of root.querySelectorAll("a[href]")) {
          const dest = new URL(a.href, location.href);
          if (dest.origin !== location.origin) continue; // external links are their own world
          // query strings distinguish destinations (?page=2 is not the index)
          const key = (dest.pathname.replace(/\/$/, "") || "/") + dest.search;
          const label = (a.textContent.trim() || a.getAttribute("aria-label") || "").trim().toLowerCase();
          if (!label) continue; // image-only logo anchors
          if (!seen.has(key)) seen.set(key, {});
          seen.get(key)[label] = (seen.get(key)[label] || 0) + 1;
        }
      }
    }
    return [...seen.entries()].map(([dest, labels]) => ({ dest, labels: Object.keys(labels) }));
  }, SCOPES);

  let pageFails = 0;
  for (const g of groups) {
    if (g.labels.length < 2) continue;
    const sig = [...g.labels].sort().join(" | ");
    if (ALLOW.includes(sig)) { console.log(`ok    ${url} ${g.dest} ← [${sig}] (allowed)`); continue; }
    pageFails++; fails++;
    console.log(`FAIL  ${url} — "${g.labels.join('" and "')}" both lead to ${g.dest}; two labels, one page reads as two offers`);
  }
  if (!pageFails) console.log(`ok    ${url} — every chrome destination has one label`);
}

console.log(`checked ${CFG.urls.length} page(s); ${fails} duplicate destination(s)`);
console.log("VERDICT: " + (fails === 0 ? "PASS" : "FAIL"));
