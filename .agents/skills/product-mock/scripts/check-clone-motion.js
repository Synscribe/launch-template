// Prove the motion RUNS in the clone, not that it was written down.
//
// The earlier check read each footer's transition and animation vocabulary —
// property names, durations, easings — and reported "all present" when the
// clone's list matched the live one. That is a claim about text in a
// stylesheet. A rule can be present and never fire: its selector may not match
// after the markup changed, its keyframes may have been dropped, the element it
// targets may have been replaced by a slot. "Declared" and "plays" are
// different claims, and the weaker one was being reported as the stronger.
//
// So this asks the browser what is actually animating — document.getAnimations()
// returns live CSSAnimation and CSSTransition objects — and it provokes the
// hover states the way a person would, then measures whether anything moved.
//
// Config: { port, sites: [{url, slug}] }
const cfg = JSON.parse(await readFile("clone-motion-config.json"));
const page = await browser.getPage("motion");
await page.setViewportSize({ width: 1440, height: 1000 });

const PROBE = async ({ livePath, allowBody }) => {
  // Measure the region the clone was actually taken from. Falling back to
  // <footer>, then the whole document, compared the live PAGE against the
  // clone's FOOTER on every site without a footer element — and reported the
  // difference as the clone's fault. 39-bc.com has no <footer> at all, and the
  // check blamed the clone for 16 spinning logos elsewhere on the page.
  let foot = null;
  if (livePath) { try { foot = document.querySelector(livePath); } catch (e) { foot = null; } }
  foot = foot || document.querySelector("[data-fidelity-subject]")
              || document.querySelector("footer");
  // In the CLONE the whole document IS the footer, so body is the right scope
  // there. On the LIVE page it never is.
  if (!foot && allowBody) foot = document.body;
  if (!foot) return { noScope: true };
  const inFoot = (el) => foot.contains(el);

  // Two different things get called "motion", and only one of them is the
  // clone's to carry.
  //
  // A CSS keyframe animation is written in the stylesheet, so a copied
  // stylesheet must reproduce it — leedlime's 60s marquee is this.
  //
  // A transition caught running at load is a scroll-reveal entrance: some
  // script added a class and the element is sliding into place. pengon.dev had
  // twelve of those mid-flight, none of them in the footer's artwork, and the
  // check called them twelve missing animations. The clone copies DOM and CSS,
  // not the script that fires them, so demanding them is demanding something
  // the method cannot give — and a gate that asks for the impossible is one
  // people learn to ignore.
  const all = (document.getAnimations ? document.getAnimations() : [])
    .filter((a) => {
      const t = a.effect && a.effect.target;
      return t && t.nodeType === 1 && inFoot(t);
    });
  const running = all.filter((a) => a.animationName).map((a) => a.animationName);
  const entrances = all.filter((a) => !a.animationName).length;

  // Declared, for comparison with what actually runs.
  let declared = 0;
  foot.querySelectorAll("*").forEach((el) => {
    const cs = getComputedStyle(el);
    if (cs.animationName && cs.animationName !== "none") declared++;
  });

  // Hover: take a link, measure it, hover it, measure again. A transition that
  // exists but changes nothing visible is not motion.
  const links = [...foot.querySelectorAll("a")].filter((a) => {
    const b = a.getBoundingClientRect();
    return b.width > 8 && b.height > 6;
  }).slice(0, 6);
  const read = (el) => {
    const cs = getComputedStyle(el);
    return [cs.color, cs.backgroundColor, cs.opacity, cs.transform,
            cs.textDecorationColor, cs.borderBottomColor, cs.letterSpacing].join("|");
  };
  const before = links.map(read);
  links.forEach((a) => {
    a.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
    a.dispatchEvent(new MouseEvent("mouseenter", { bubbles: true }));
  });
  await new Promise((r) => setTimeout(r, 420));
  const after = links.map(read);
  const changed = before.filter((b, i) => b !== after[i]).length;

  return { running: running.length, names: [...new Set(running)].sort().slice(0, 6),
           entrances, declared, links: links.length, hoverChanged: changed };
};

let bad = 0;
for (const { url, slug } of cfg.sites) {
  let live, clone;
  // The clone records where it was cut from; read it before touching the live page.
  let livePath = null;
  try {
    await page.goto(`http://127.0.0.1:${cfg.port}/clones/${slug}.html?v=${Date.now()}`,
                    { waitUntil: "load", timeout: 40000 });
    livePath = await page.evaluate(() => {
      const m = document.querySelector('meta[name="fl-live-path"]');
      return m ? m.getAttribute("content") : null;
    });
  } catch (e) { livePath = null; }

  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(3000);
    live = await page.evaluate(PROBE, { livePath, allowBody: false });
  } catch (e) { live = { err: e.message.slice(0, 40) }; }
  try {
    await page.goto(`http://127.0.0.1:${cfg.port}/clones/${slug}.html?v=${Date.now()}`,
                    { waitUntil: "load", timeout: 40000 });
    await page.waitForTimeout(1800);
    clone = await page.evaluate(PROBE, { livePath: null, allowBody: true });
  } catch (e) { clone = { err: e.message.slice(0, 40) }; }

  if (live.err || clone.err) {
    bad++;
    console.log(`  FAIL  ${slug.padEnd(16)} ${live.err || clone.err}`);
    continue;
  }
  if (live.noScope || clone.noScope) {
    bad++;
    console.log(`  FAIL  ${slug.padEnd(16)} could not find the footer` +
                `${live.noScope ? " on the live page" : " in the clone"}` +
                `${livePath ? ` (looked for ${livePath})` : " (no path recorded — re-clone it)"}`);
    continue;
  }

  const problems = [];
  // Only hold the clone to what the live page actually does.
  if (live.running > 0 && clone.running === 0) {
    problems.push(`live loops ${live.running} CSS animation(s) (${live.names.join(", ")}), clone loops none`);
  }
  if (live.hoverChanged > 0 && clone.hoverChanged === 0) {
    problems.push(`${live.hoverChanged} of ${live.links} live links change on hover, none of the clone's do`);
  }
  if (live.declared > 0 && clone.declared === 0) {
    problems.push(`${live.declared} animated element(s) live, 0 in the clone`);
  }

  const entranceNote = live.entrances
    ? `  (+${live.entrances} script-driven scroll-reveal entrance(s), not copied)` : "";
  const note = (live.running === 0 && live.hoverChanged === 0 && live.declared === 0
    ? "the live footer has no looping motion to copy"
    : `live: ${live.running} looping / ${live.hoverChanged} of ${live.links} hovers move` +
      `  clone: ${clone.running} looping / ${clone.hoverChanged} of ${clone.links} hovers move`)
    + entranceNote;

  if (problems.length) {
    bad++;
    console.log(`  FAIL  ${slug.padEnd(16)} ${problems.join("  |  ")}`);
  } else {
    console.log(`  ok    ${slug.padEnd(16)} ${note}`);
  }
}

console.log();
if (!cfg.sites.length) {
  console.log("VERDICT: FAIL — no sites given, so nothing was checked");
} else if (bad) {
  console.log(`VERDICT: FAIL — ${bad} of ${cfg.sites.length} clone(s) do not move the way the live footer does`);
} else {
  console.log(`VERDICT: PASS — ${cfg.sites.length} clone(s) move the way their live footer does`);
}
