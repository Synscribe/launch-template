// Prove each clone's boxes are its own, not another element's.
//
// joinarlo.com's two 32x32 social icons rendered as two 761x304 slabs that
// pushed the footer off the right edge. The cause was an index lookup done
// while the same list was being mutated, so every element after the first
// replacement read the previous one's measurements. Nothing caught it: the
// leak gate passed (no live links, no name), the templating passed (every
// colour a variable), and the clone looked plausible until someone opened it
// and asked what they were looking at.
//
// Horizontal overflow is the cheap, general signal that a box came out wrong.
// A footer is a full-width band; it has no reason to scroll sideways. A slot
// wider than the page is the same failure stated a second way.
//
// Config: { port, slugs: [...] }
const cfg = JSON.parse(await readFile("clone-layout-config.json"));
const page = await browser.getPage("layout");
const W = cfg.width || 1440;
await page.setViewportSize({ width: W, height: 1000 });

let bad = 0;
let checked = 0;
for (const slug of cfg.slugs) {
  let r;
  try {
    await page.goto(`http://127.0.0.1:${cfg.port}/clones/${slug}.html?v=${Date.now()}`,
                    { waitUntil: "load", timeout: 40000 });
    await page.waitForTimeout(1200);
    r = await page.evaluate((W) => {
      const slotEls = [...document.querySelectorAll('[role="img"]')];
      const slots = slotEls.map((e) => {
        const b = e.getBoundingClientRect();
        return { w: Math.round(b.width), h: Math.round(b.height), x: Math.round(b.x),
                 label: e.getAttribute("aria-label") || "image" };
      });
      // A slot that starts beyond the viewport, or is wider than it, is a box
      // that took someone else's measurements — UNLESS a scrolling ancestor
      // puts it there on purpose. leedlime.com runs its 22 directory badges as
      // a marquee inside an overflow-hidden strip, and flagging those was the
      // gate crying wolf, which is how a gate teaches people to ignore it.
      const clipped = (el) => {
        for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
          const o = getComputedStyle(a);
          if (/hidden|auto|scroll|clip/.test(o.overflowX + o.overflow)) return true;
        }
        return false;
      };
      const offscreen = slots.filter((s, i) =>
        (s.x >= W - 4 || s.w > W) && !clipped(slotEls[i]));
      // A zero-sized slot is wrong only when the reference gave it a box. A
      // hidden element, or one the live site itself renders at 0x0 — getnudge's
      // "Tree line decoration" is exactly that — is being reproduced faithfully,
      // and flagging it means reporting the reference's page as our bug.
      const hidden = (el) => {
        for (let a = el; a && a !== document.body; a = a.parentElement) {
          const o = getComputedStyle(a);
          if (o.display === "none" || o.visibility === "hidden") return true;
        }
        return false;
      };
      const collapsed = slots.filter((s, i) =>
        (s.w < 2 || s.h < 2) && !hidden(slotEls[i]) && !s.wasZeroLive);
      // Several slots sharing one exact size is how the index bug looked: the
      // wordmark's box copied onto every element after it.
      // Only flag repeats whose labels DIFFER: the index shift stamped one box
      // onto unrelated elements, so "wordmark" and two social icons shared a
      // size. Four images that are all the same decoration, as getnudge's tree
      // line is, repeat on purpose and are the reference's own composition.
      const bySize = {};
      slots.forEach((s) => {
        const k = `${s.w}x${s.h}`;
        (bySize[k] = bySize[k] || new Set()).add(s.label);
      });
      const cloned = Object.entries(bySize)
        .filter(([k, labels]) => labels.size > 2 && Number(k.split("x")[0]) > W * 0.4)
        .map(([k, labels]) => `${labels.size} differently-labelled slots all ${k}`);
      return { scrollW: document.documentElement.scrollWidth, slots: slots.length,
               offscreen, cloned, collapsed };
    }, W);
  } catch (e) { r = { err: e.message.slice(0, 50) }; }

  checked++;
  if (r.err) { bad++; console.log(`  FAIL  ${slug.padEnd(18)} ${r.err}`); continue; }

  const over = r.scrollW - W;
  const problems = [];
  if (over > 4) problems.push(`scrolls ${over}px sideways`);
  if (r.offscreen.length) {
    problems.push(`${r.offscreen.length} slot(s) off the right edge or wider than the page` +
                  ` (${r.offscreen.map((s) => `${s.label} ${s.w}x${s.h} at x=${s.x}`).join("; ")})`);
  }
  if (r.cloned.length) problems.push(r.cloned.join("; ") + " — one box copied onto several elements");
  if (r.collapsed.length) {
    problems.push(`${r.collapsed.length} slot(s) collapsed to nothing ` +
                  `(${r.collapsed.slice(0, 3).map((s) => `${s.label} ${s.w}x${s.h}`).join("; ")})`);
  }

  if (problems.length) {
    bad++;
    console.log(`  FAIL  ${slug.padEnd(18)} ${problems.join("  |  ")}`);
  } else {
    console.log(`  ok    ${slug.padEnd(18)} ${String(r.slots).padStart(3)} slot(s), ` +
                `all within the page, no sideways scroll`);
  }
}

console.log();
if (!checked) {
  console.log("VERDICT: FAIL — no clones were loaded, so nothing was checked");
} else if (bad) {
  console.log(`VERDICT: FAIL — ${bad} of ${checked} clone(s) have a box that is not their own`);
} else {
  console.log(`VERDICT: PASS — ${checked} clone(s) lay out within the page`);
}
