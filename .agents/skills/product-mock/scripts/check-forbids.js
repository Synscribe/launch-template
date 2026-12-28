// Reads a project's own forbid list and checks the rendered page against it.
// The harness ships the KINDS of check; the project ships the entries. Nothing
// here knows what a hairline, a card or a camera frame is.
//
// Driven by check-forbids.sh, which writes the config for it to read.
const cfg = JSON.parse(await readFile("forbids-config.json"));
const RULES = cfg.forbids || [];
const page = await browser.getPage("forbids");
await page.setViewportSize({ width: cfg.width || 1440, height: cfg.height || 1000 });
await page.goto(cfg.url, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(cfg.settleMs || 2500);

// Reveal-on-scroll content is not exempt from a forbid.
await page.evaluate(async () => {
  const step = window.innerHeight * 0.8;
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(600);

const result = await page.evaluate((rules) => {
  const PAGE_W = document.documentElement.clientWidth;
  const all = [...document.querySelectorAll("body *")];
  const vis = (el) => {
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const opaque = (c) => {
    const m = String(c).match(/rgba?\(([^)]+)\)/);
    if (!m) return false;
    const p = m[1].split(",").map((n) => parseFloat(n));
    return p.length < 4 || p[3] > 0.05;
  };
  const name = (el) => {
    const id = el.id ? `#${el.id}` : "";
    const cl = (el.getAttribute("class") || "").trim().split(/\s+/).filter(Boolean).slice(0, 2);
    const txt = [...el.childNodes].filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim()).join(" ").trim().slice(0, 32);
    return `${el.tagName.toLowerCase()}${id}${cl.length ? "." + cl.join(".") : ""}` +
           (txt ? ` "${txt}"` : "");
  };

  const out = { pageWidth: PAGE_W, scanned: all.length, findings: [], applied: [], malformed: [] };

  rules.forEach((rule, i) => {
    const label = rule.name || `rule ${i}`;
    const hits = [];
    try {
      if (rule.kind === "absent") {
        if (!rule.selector) throw new Error("needs a `selector`");
        // Visibility is NOT the test here. A retired class left in the markup
        // is the rule waiting to come back the next time someone styles it,
        // which is exactly how the earlier project hairline returned twice. Pass
        // visibleOnly to narrow it when a selector is genuinely about paint.
        document.querySelectorAll(rule.selector).forEach((el) => {
          if (rule.visibleOnly !== true || vis(el)) hits.push(name(el));
        });

      } else if (rule.kind === "geometry") {
        // A shape, not a thing. The project says which shape it has banned.
        const scope = rule.within ? [...document.querySelectorAll(rule.within)] : [document.body];
        const pool = scope.flatMap((s) => [...s.querySelectorAll("*")]);
        const minF = rule.minWidthFraction ?? 0;
        const maxF = rule.maxWidthFraction ?? Infinity;
        const minH = rule.minHeightPx ?? 0;
        const maxH = rule.maxHeightPx ?? Infinity;
        pool.forEach((el) => {
          if (!vis(el)) return;
          if (rule.ignoreSelector && el.matches(rule.ignoreSelector)) return;
          const r = el.getBoundingClientRect();
          const frac = r.width / PAGE_W;
          const cs = getComputedStyle(el);
          if (rule.detect === "border") {
            // The rule may be drawn as a border on a tall element, not as a
            // thin element of its own — both read identically to a person.
            ["Top", "Bottom"].forEach((side) => {
              const w = parseFloat(cs[`border${side}Width`]) || 0;
              // A zero-width border, or one whose style is none, is not a
              // border. Without these two the gate reported every element on
              // a clean page — minHeightPx defaults to 0 and the default
              // border colour reads as opaque. Found by selftest, 14 Dec 2026.
              if (w <= 0) return;
              const style = cs[`border${side}Style`];
              if (style === "none" || style === "hidden") return;
              if (w < minH || w > maxH) return;
              if (!opaque(cs[`border${side}Color`])) return;
              if (frac < minF || frac > maxF) return;
              hits.push(`${name(el)} — border-${side.toLowerCase()} ${w}px across ${Math.round(frac * 100)}% of the page`);
            });
          } else {
            if (r.height < minH || r.height > maxH) return;
            if (frac < minF || frac > maxF) return;
            const painted = opaque(cs.backgroundColor) ||
              ["Top", "Right", "Bottom", "Left"].some((s) =>
                (parseFloat(cs[`border${s}Width`]) || 0) > 0 && opaque(cs[`border${s}Color`]));
            if (!painted) return;
            hits.push(`${name(el)} — ${Math.round(r.width)}×${Math.round(r.height)}px, ${Math.round(frac * 100)}% of the page`);
          }
        });

      } else if (rule.kind === "declared") {
        if (!rule.selector || !rule.attribute || !Array.isArray(rule.allowed))
          throw new Error("needs `selector`, `attribute` and `allowed`");
        const found = [...document.querySelectorAll(rule.selector)];
        if (found.length === 0 && rule.requireAny !== false) {
          out.malformed.push(`${label} — \`${rule.selector}\` matched nothing, so this rule measured nothing`);
          return;
        }
        found.forEach((el) => {
          if (!vis(el) && rule.visibleOnly !== false) return;
          const v = el.getAttribute(rule.attribute);
          if (v === null) hits.push(`${name(el)} — declares no ${rule.attribute}`);
          else if (!rule.allowed.includes(v)) hits.push(`${name(el)} — ${rule.attribute}="${v}"`);
        });

      } else {
        throw new Error(`unknown kind "${rule.kind}" — use absent, geometry or declared`);
      }
    } catch (e) {
      out.malformed.push(`${label} — ${e.message}`);
      return;
    }
    out.applied.push(label);
    if (hits.length) out.findings.push({ label, reason: rule.reason || "", hits });
  });

  return out;
}, RULES);

console.log(`\nforbids — ${cfg.url}`);
console.log(`${result.scanned} elements scanned, ${RULES.length} rule(s) in the list, ${result.applied.length} applied`);

let fails = 0;

// Zero-input guards. An empty list and an unreadable page both print PASS
// otherwise, which is this house's oldest bug.
if (RULES.length === 0) {
  console.log(`\n  FAIL  the forbid list is empty — a list with nothing in it forbids nothing`);
  fails++;
}
if (result.scanned < 5) {
  console.log(`\n  FAIL  only ${result.scanned} element(s) on the page — nothing here was really checked`);
  fails++;
}
result.malformed.forEach((m) => {
  console.log(`  FAIL  ${m}`);
  fails++;
});

result.findings.forEach((f) => {
  console.log(`\n  FAIL  ${f.label} — ${f.hits.length} on the page`);
  if (f.reason) console.log(`        ${f.reason}`);
  f.hits.slice(0, 8).forEach((h) => console.log(`          ${h}`));
  if (f.hits.length > 8) console.log(`          …and ${f.hits.length - 8} more`);
  fails++;
});

const clean = result.applied.filter((a) => !result.findings.some((f) => f.label === a));
if (clean.length) console.log(`\n  ok    ${clean.join(" · ")}`);

if (fails) console.log(`\nVERDICT: FAIL — ${fails} finding(s)`);
else console.log(`\nVERDICT: PASS — nothing on this page breaks the project's forbid list`);
