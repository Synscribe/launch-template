// First-visual uniqueness — "the twins" (intake 1.5). Eight of thirteen
// kuote use-case pages once led with the same hero visual, so any two
// adjacent hub cards twinned. Gate: across a directory's cards, warn when
// NEIGHBOURS share a visual, fail when more than maxShare of all leads are
// the same one.
//
// Driven by check-lead-visuals.sh, which writes lead-visuals-config.json:
//   url, cardSelector, idAttr? "data-visual-id" (preferred: read the id off
//   the card's visual), maxShare? 0.34. Without idAttr matches, falls back
//   to a structural signature (tag+class tree) per card.
const CFG = JSON.parse(await readFile("lead-visuals-config.json"));
const MAX_SHARE = CFG.maxShare ?? 0.34;

const page = await browser.getPage("leadvisuals");
await page.setViewportSize({ width: 1440, height: 1100 });
await page.emulateMedia({ reducedMotion: "reduce" });
await page.goto(CFG.url + (CFG.url.startsWith("file:") ? "" : "?_=" + Date.now()), {
  waitUntil: "load",
});
await page.waitForTimeout(1500);

const cards = await page.evaluate((CFG) => {
  const sig = (root) =>
    [...root.querySelectorAll("*")]
      .slice(0, 120)
      .map((e) => e.tagName + "." + String(e.className.baseVal ?? e.className ?? "").split(" ")[0])
      .join("|");
  return [...document.querySelectorAll(CFG.cardSelector)].map((card, i) => {
    const attr = CFG.idAttr || "data-visual-id";
    const carrier = card.hasAttribute?.(attr) ? card : card.querySelector(`[${attr}]`);
    return {
      n: i + 1,
      label: (card.querySelector("h2,h3,h4")?.textContent || `card ${i + 1}`).trim().slice(0, 40),
      id: carrier ? carrier.getAttribute(attr) : "sig:" + sig(card).slice(0, 400),
    };
  });
}, CFG);

if (cards.length === 0) {
  console.log(`FAIL  no cards matched ${CFG.cardSelector}`);
  console.log("VERDICT: FAIL");
} else {
  let warns = 0;
  for (let i = 1; i < cards.length; i++)
    if (cards[i].id === cards[i - 1].id) {
      warns++;
      console.log(`warn  twins: "${cards[i - 1].label}" and "${cards[i].label}" sit adjacent with the same visual`);
    }
  const freq = {};
  for (const c of cards) freq[c.id] = (freq[c.id] || 0) + 1;
  const [topId, topN] = Object.entries(freq).sort((a, b) => b[1] - a[1])[0];
  const share = topN / cards.length;
  const shown = topId.startsWith("sig:") ? "(structural match)" : topId;
  if (share > MAX_SHARE)
    console.log(
      `FAIL  ${topN}/${cards.length} cards lead with the same visual ${shown} — ` +
      `over the ${Math.round(MAX_SHARE * 100)}% budget`,
    );
  else
    console.log(
      `ok    ${cards.length} cards, ${Object.keys(freq).length} distinct visuals, ` +
      `most-used ${shown} ×${topN} (${Math.round(share * 100)}%), ${warns} adjacent twin(s)`,
    );
  console.log("VERDICT: " + (share > MAX_SHARE ? "FAIL" : "PASS"));
}
