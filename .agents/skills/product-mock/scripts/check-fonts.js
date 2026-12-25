// Fails a page that uses a typeface outside the roster, a weight over the law,
// or a display size with no tightened tracking. The roster + laws are
// type-system.md + jaz-taste-and-type.md: approved faces only, weight 300-400
// (no bold), tracking tightens with size. Built because an earlier dry run's directions
// shipped Fraunces / Space Grotesk / IBM Plex Mono at stock weights with no
// tracking — the exact ad-libbing type-system.md forbids — and nothing caught it.
const url = (await readFile("fonts-target.txt")).trim();
const page = await browser.getPage("fonts");
await page.goto(url, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(1500);
// fonts must be loaded or every computed family reads as a fallback
try { await page.evaluate(() => (document.fonts && document.fonts.ready) || null); } catch (e) {}

const out = await page.evaluate(() => {
  // The roster (type-system.md). Match on the FIRST declared family, lowercased.
  const ROSTER = ["inter","petrona","goudy bookletter","superior serif",
    "instrument sans","host grotesk","open sauce","giphurs","departure mono"];
  const DISPLAY = 30;            // px at/above which tracking must be tightened
  const MAXW = 400;             // no bold (jaz-taste-and-type.md)
  const seenFaces = {};         // face -> count
  const offRoster = {};         // bad face -> sample
  const heavy = [];             // weight > 400
  const looseDisplay = [];      // big text with no negative tracking
  let sysFallback = 0;

  document.querySelectorAll("*").forEach((el) => {
    const own = [...el.childNodes].filter(n => n.nodeType===3).map(n=>n.textContent.trim()).join("").trim();
    if (!own) return;
    const cs = getComputedStyle(el);
    if (cs.visibility==="hidden"||cs.display==="none"||+cs.opacity===0) return;
    const fam0 = cs.fontFamily.split(",")[0].replace(/["']/g,"").trim().toLowerCase();
    const size = parseFloat(cs.fontSize);
    const w = parseInt(cs.fontWeight,10)||400;
    const ls = cs.letterSpacing === "normal" ? 0 : parseFloat(cs.letterSpacing);
    const inRoster = ROSTER.some(r => fam0===r || fam0.startsWith(r) || fam0.includes(r));
    const isSys = /^(system-ui|-apple-system|blinkmacsystemfont|sans-serif|serif|monospace|ui-|arial|helvetica|georgia|times)/.test(fam0);
    if (inRoster) { seenFaces[fam0]=(seenFaces[fam0]||0)+1; }
    else if (isSys) { sysFallback++; }
    else { offRoster[fam0] = offRoster[fam0] || own.slice(0,42); }
    if (w > MAXW && inRoster) heavy.push(`${fam0} w${w} · "${own.slice(0,30)}"`);
    if (size >= DISPLAY && ls >= 0 && inRoster) looseDisplay.push(`${Math.round(size)}px ls:${ls} · "${own.slice(0,30)}"`);
  });

  const faces = Object.keys(seenFaces);
  const mono = faces.filter(f => f.includes("mono") || f.includes("departure"));
  const nonMono = faces.filter(f => !mono.includes(f));
  return { offRoster, heavy, looseDisplay, sysFallback, faces, nonMono, mono };
});

const fails = [], warns = [];
const off = Object.keys(out.offRoster);
if (off.length) fails.push(`off-roster typeface(s): ${off.map(f=>`${f} (e.g. "${out.offRoster[f]}")`).join("; ")} — type-system.md allows only the roster`);
if (out.heavy.length) fails.push(`${out.heavy.length} run(s) heavier than w400 (no bold law): ${out.heavy.slice(0,3).join(" · ")}`);
if (out.looseDisplay.length) fails.push(`${out.looseDisplay.length} display run(s) ≥30px with no tightened tracking (tracking tightens with size): ${out.looseDisplay.slice(0,3).join(" · ")}`);
if (out.nonMono.length > 2) warns.push(`${out.nonMono.length} non-mono faces (${out.nonMono.join(", ")}) — two faces per site (one serif + one sans)`);
if (out.sysFallback > 0) warns.push(`${out.sysFallback} text run(s) fell back to a system font — a roster face didn't reach them`);

console.log(`\nfont check — ${url}`);
console.log(`  roster faces in use: ${out.faces.join(", ") || "(none)"}`);
for (const w of warns) console.log(`  warn  ${w}`);
for (const f of fails) console.log(`  FAIL  ${f}`);
console.log(`\nVERDICT: ${fails.length ? "FAIL" : "PASS"} — ${fails.length} failure(s), ${warns.length} warning(s)`);
await writeFile("fonts-verdict.txt", fails.length ? "FAIL" : "PASS");
