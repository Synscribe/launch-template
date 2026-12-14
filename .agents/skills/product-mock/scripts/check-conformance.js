// Design-conformance sweep: every route, measured against the brand rules.
// Reports classes of defect, not pixels: faux bold, off-token colours, the
// emphasis rule, overflow, unresolved micro-UI tokens, banned copy.
//
// Driven by check-conformance.sh, which writes conformance-config.json for it
// to read. Everything site-specific (palette, routes, banned copy, scope
// selector) lives in that config — the measuring logic does not change per site.
const CFG = JSON.parse(await readFile("conformance-config.json"));
const BASE = CFG.base; // e.g. "http://localhost:3100"
const ROUTES = CFG.routes;
// The palette the guideline and globals.css define, as "r,g,b" -> name.
// Anything painted outside this set (or a transparent/alpha composite of it)
// gets reported.
const TOKENS = CFG.tokens;

const page = await browser.getPage("conf");
await page.setViewportSize({ width: 1440, height: 900 });

const report = {};
for (const route of ROUTES) {
  const errs = [];
  const onErr = (e) => errs.push(String(e).slice(0, 100));
  page.on("pageerror", onErr);
  const resp = await page.goto(BASE + route + "?_=" + Date.now(), { waitUntil: "load" });
  await page.waitForTimeout(1600);
  // walk the page so reveals fire and lazy content mounts
  const docH = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < docH; y += 800) {
    await page.evaluate((v) => window.scrollTo(0, v), y);
    await page.waitForTimeout(140);
  }

  const r = await page.evaluate((CFG) => {
    const TOKENS = CFG.tokens;
    const vis = (el) => {
      const b = el.getBoundingClientRect();
      if (b.width < 2 || b.height < 2) return false;
      const cs = getComputedStyle(el);
      return cs.visibility !== "hidden" && cs.display !== "none" && parseFloat(cs.opacity) > 0.05;
    };
    const key = (c) => {
      const m = /rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/.exec(c);
      if (!m) return null;
      if (m[4] !== undefined && parseFloat(m[4]) === 0) return null; // transparent
      return { k: `${m[1]},${m[2]},${m[3]}`, a: m[4] === undefined ? 1 : parseFloat(m[4]) };
    };

    // --- contrast -----------------------------------------------------------
    // Both colours in an invisible button are usually legal tokens, so the
    // palette rule above cannot see it. This measures the rendered pair.
    const rgba = (c) => {
      const m = /rgba?\(([\d.]+),\s*([\d.]+),\s*([\d.]+)(?:,\s*([\d.]+))?\)/.exec(c || "");
      if (!m) return null;
      return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
    };
    const over = (fg, bg) => {
      const a = fg[3];
      return [fg[0] * a + bg[0] * (1 - a), fg[1] * a + bg[1] * (1 - a), fg[2] * a + bg[2] * (1 - a), 1];
    };
    // The real background is whatever the stack composites to, so a translucent
    // fill is blended down to the first opaque layer instead of being read as
    // the paper it sits on.
    const effectiveBg = (el) => {
      const layers = [];
      for (let n = el; n; n = n.parentElement) {
        const c = rgba(getComputedStyle(n).backgroundColor);
        if (!c || c[3] === 0) continue;
        layers.push(c);
        if (c[3] >= 1) break;
      }
      if (!layers.length) return [255, 255, 255, 1];
      let out = layers[layers.length - 1];
      if (out[3] < 1) out = over(out, [255, 255, 255, 1]);
      for (let i = layers.length - 2; i >= 0; i--) out = over(layers[i], out);
      return out;
    };
    const lum = (c) => {
      const f = c.slice(0, 3).map((v) => {
        const s = v / 255;
        return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
      });
      return 0.2126 * f[0] + 0.7152 * f[1] + 0.0722 * f[2];
    };
    const ratio = (a, b) => {
      const l1 = lum(a), l2 = lum(b);
      return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    };
    const ownText = (el) =>
      [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(" ").trim();
    const MIN_CONTRAST = CFG.minContrast ?? 4.5;
    const FAMILIES = CFG.families || null;
    const exempt = (el, sels) => (sels || []).some((s) => { try { return el.matches(s); } catch { return false; } });

    const fauxBold = [];
    const offToken = {};
    const emphasisBad = [];
    const lowContrast = [];
    const offFamily = {};
    let scanned = 0;
    let textNodes = 0;

    // Family whose weights are capped (kuote: Inter ships at 400/500 only, so
    // anything >500 the browser renders as faux bold).
    const famRe = new RegExp(CFG.fontFamily);
    const maxWeight = CFG.maxWeight;
    // The heading-emphasis colour, as [r,g,b] (kuote: forest 42,68,48).
    const emRe = new RegExp(CFG.emphasisRGB.join(",\\s*"));

    for (const el of document.querySelectorAll("body *")) {
      if (!vis(el)) continue;
      scanned++;
      const cs = getComputedStyle(el);

      // 1. faux bold: weights above what the font family actually ships
      const w = parseInt(cs.fontWeight, 10);
      if (w > maxWeight && el.textContent.trim() && famRe.test(cs.fontFamily)) {
        const t = el.textContent.trim().slice(0, 40);
        if (!fauxBold.some((f) => f.text === t)) {
          fauxBold.push({ tag: el.tagName, cls: String(el.className).slice(0, 30), w, text: t });
        }
      }

      // 2. colours outside the token set (opaque paints only; alpha blends of
      //    a token are the house tint recipe and fine)
      for (const prop of ["color", "backgroundColor"]) {
        const c = key(cs[prop]);
        if (!c || c.a < 1) continue;
        if (!TOKENS[c.k]) {
          const id = `${prop}:${c.k}`;
          offToken[id] = offToken[id] || { count: 0, sample: "" };
          offToken[id].count++;
          if (!offToken[id].sample)
            offToken[id].sample = `${el.tagName}.${String(el.className).slice(0, 36)} "${el.textContent.trim().slice(0, 28)}"`;
        }
      }

      // 2b. contrast and family, on the text this element actually owns. Both
      //     rules need own text: a wrapper inherits a colour it never paints
      //     with, and counting it twice would bury the one element at fault.
      const own = ownText(el);
      if (own) {
        textNodes++;
        const fg = rgba(cs.color);
        if (fg && !exempt(el, CFG.contrastIgnore)) {
          const bg = effectiveBg(el);
          const px = parseFloat(cs.fontSize);
          const w = parseInt(cs.fontWeight, 10) || 400;
          // WCAG's large-text allowance, so a 48px display line is not failed
          // against a floor written for body copy.
          const floor = px >= 24 || (px >= 18.66 && w >= 700) ? Math.min(3, MIN_CONTRAST) : MIN_CONTRAST;
          const r = ratio(over(fg, bg), bg);
          if (r < floor) {
            lowContrast.push({
              text: own.slice(0, 34), tag: el.tagName, cls: String(el.className).slice(0, 24),
              ratio: +r.toFixed(2), floor, fg: cs.color, bg: `rgb(${bg.slice(0, 3).map(Math.round).join(",")})`,
            });
          }
        }
        // Text in a face the brand guide never named is text no stylesheet
        // reached. A footer rendering in the browser's default serif is the
        // loudest possible version of this and it shipped on nine routes.
        if (FAMILIES) {
          const first = cs.fontFamily.split(",")[0].replace(/^["']|["']$/g, "").trim();
          if (!FAMILIES.some((f) => f.toLowerCase() === first.toLowerCase())) {
            offFamily[first] = offFamily[first] || { count: 0, sample: "" };
            offFamily[first].count++;
            if (!offFamily[first].sample) offFamily[first].sample = `${el.tagName} "${own.slice(0, 30)}"`;
          }
        }
      }

      // 3. the emphasis rule: b/strong inside a heading = parent weight + the
      //    emphasis colour, never a weight change
      if ((el.tagName === "B" || el.tagName === "STRONG") && el.closest("h1,h2,h3")) {
        const p = getComputedStyle(el.closest("h1,h2,h3"));
        if (cs.fontWeight !== p.fontWeight || !emRe.test(cs.color)) {
          emphasisBad.push({ in: el.closest("h1,h2,h3").tagName, w: cs.fontWeight, c: cs.color, text: el.textContent.trim().slice(0, 30) });
        }
      }
    }

    // 4. micro-UI token resolution wherever a token scope exists: a scope
    //    whose marker variable doesn't resolve is a dead scope (the micro-UI
    //    inside it paints with unset vars).
    const scopes = [...document.querySelectorAll(CFG.tokenScope)];
    const deadScopes = scopes.filter((s) => !getComputedStyle(s).getPropertyValue(CFG.scopeVar).trim()).length;

    const text = document.body.innerText;
    // Banned copy. LESSON: match case-insensitively by default — "Free plan"
    // vs "free plan" slipped through a case-sensitive pass once. Patterns that
    // MUST stay case-sensitive (e.g. workflow states like "Bound", where the
    // lowercase word is ordinary English) go in bannedCopyCaseSensitive.
    return {
      scanned,
      textNodes,
      familiesChecked: !!FAMILIES,
      fauxBold: fauxBold.slice(0, 6),
      offToken: Object.fromEntries(Object.entries(offToken).slice(0, 8)),
      lowContrast: lowContrast.sort((a, b) => a.ratio - b.ratio).slice(0, 8),
      lowContrastTotal: lowContrast.length,
      offFamily: Object.fromEntries(Object.entries(offFamily).sort((a, b) => b[1].count - a[1].count).slice(0, 6)),
      emphasisBad,
      scopes: scopes.length,
      deadScopes,
      overflowX: document.documentElement.scrollWidth > innerWidth,
      banned: (CFG.bannedCopy || []).filter((p) => new RegExp(p, "i").test(text)),
      bannedCS: (CFG.bannedCopyCaseSensitive || []).filter((p) => new RegExp(p).test(text)),
    };
  }, CFG);
  r.status = resp.status();
  r.errors = errs.slice(0, 3);
  page.off("pageerror", onErr);
  report[route] = r;
}

let failed = 0;
for (const [route, r] of Object.entries(report)) {
  const flags = [];
  if (r.status !== 200) flags.push("HTTP " + r.status);
  // A route with no text measured nothing, and a sweep over nothing must never
  // read as conformance — that false pass is the oldest bug in this directory.
  if (!r.textNodes) flags.push("noText");
  if (r.fauxBold.length) flags.push(`fauxBold:${r.fauxBold.length}`);
  if (Object.keys(r.offToken).length) flags.push(`offToken:${Object.keys(r.offToken).length}`);
  if (r.lowContrastTotal) flags.push(`contrast:${r.lowContrastTotal}`);
  if (Object.keys(r.offFamily).length) flags.push(`offFamily:${Object.keys(r.offFamily).length}`);
  if (r.emphasisBad.length) flags.push("emphasis");
  if (r.deadScopes) flags.push(`deadScopes:${r.deadScopes}/${r.scopes}`);
  if (r.overflowX) flags.push("overflowX");
  if (r.banned.length) flags.push("banned:" + r.banned.join("|"));
  if (r.bannedCS.length) flags.push("bannedCS:" + r.bannedCS.join("|"));
  if (r.errors.length) flags.push("jsErrors");
  if (flags.length) failed++;
  console.log((flags.length ? "FAIL  " : "ok    ") + route.padEnd(36) + (flags.join("  ") || ""));
}
console.log("\n--- detail on failures ---");
for (const [route, r] of Object.entries(report)) {
  const bad = r.fauxBold.length || Object.keys(r.offToken).length || r.emphasisBad.length ||
    r.deadScopes || r.errors.length || r.lowContrastTotal || Object.keys(r.offFamily).length;
  if (!bad) continue;
  console.log("\n## " + route);
  if (r.fauxBold.length) console.log("  fauxBold:", JSON.stringify(r.fauxBold));
  if (Object.keys(r.offToken).length) console.log("  offToken:", JSON.stringify(r.offToken));
  for (const c of r.lowContrast)
    console.log(`  contrast  ${c.ratio}:1 (needs ${c.floor}) ${c.fg} on ${c.bg} — ${c.tag} "${c.text}"`);
  for (const [fam, v] of Object.entries(r.offFamily))
    console.log(`  offFamily unstyled text in "${fam}" × ${v.count} — ${v.sample}`);
  if (r.emphasisBad.length) console.log("  emphasis:", JSON.stringify(r.emphasisBad));
  if (r.deadScopes) console.log("  dead token scopes:", r.deadScopes, "of", r.scopes);
  if (r.errors.length) console.log("  js:", r.errors);
}

// Say which rules did NOT run. A sweep that silently skips the family rule and
// reports PASS is the same reassurance as one that measured nothing.
const skipped = [];
if (!Object.values(report).some((r) => r.familiesChecked)) skipped.push("family (no `families` in the config)");
if (!CFG.bannedCopy?.length && !CFG.bannedCopyCaseSensitive?.length) skipped.push("banned copy (no patterns)");
if (skipped.length) console.log("\n  rules NOT applied: " + skipped.join("; "));

if (!ROUTES.length) {
  console.log("\nVERDICT: FAIL — no routes in the config, so nothing here was swept");
} else {
  console.log(
    failed === 0
      ? `\nVERDICT: PASS — all ${ROUTES.length} routes conform` +
          ` (${Object.values(report).reduce((n, r) => n + r.textNodes, 0)} text elements measured)`
      : `\nVERDICT: FAIL — ${failed} of ${ROUTES.length} routes`,
  );
}
