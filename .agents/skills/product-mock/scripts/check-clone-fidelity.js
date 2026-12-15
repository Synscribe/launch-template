// Prove a cloned footer is pixel-accurate against the live page, and that its
// motion came with it.
//
// A clone that "renders" and a clone that MATCHES are different claims, and
// every instrument in this house so far could only make the first one. Four
// separate failures passed every structural check and were caught only by
// someone looking at a screenshot: the inline-SVG wordmark, baseten parsing 6
// of 87 rules, the :is() comma split, and — the one that made the whole library
// look wrong — every Tailwind `lg:` variant being dropped, which left good-fella
// at `auto / span 12` instead of `1 / span 3`. This closes that gap: the live
// footer and the clone are screenshotted at the same width and diffed.
//
// The diff runs against the VERIFICATION TWIN (_verify/<slug>.html), which keeps
// the reference's own colours, images and name. The shipped clone differs from
// the live page by design, so diffing it would measure the templating, not the
// fidelity. Both are built from the same DOM and the same CSS, so a twin that
// matches proves the shipped clone's geometry.
//
// Config: { url, slug, port, widths?, threshold?, settleMs? }
const cfg = JSON.parse(await readFile("clone-fidelity-config.json"));
const WIDTHS = cfg.widths || [1440, 768];
const THRESH = cfg.threshold ?? 1.5; // percent of pixels allowed to differ
const page = await browser.getPage("fidelity");

const settle = async () => {
  await page.evaluate(async () => {
    const s = window.innerHeight * 0.8;
    for (let y = 0; y < document.documentElement.scrollHeight; y += s) {
      window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 110));
    }
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 1200));
  });
};

// Read the footer's motion vocabulary: what transitions, what animates, how long.
const MOTION = () => {
  const foot = document.querySelector("[data-fidelity-subject]");
  if (!foot) return null;
  const out = { transitions: {}, animations: {}, n: 0 };
  [foot, ...foot.querySelectorAll("*")].forEach((el) => {
    const cs = getComputedStyle(el);
    const tp = cs.transitionProperty, td = cs.transitionDuration;
    if (tp && tp !== "none" && td !== "0s") {
      const k = `${tp}|${td}|${cs.transitionTimingFunction}`;
      out.transitions[k] = (out.transitions[k] || 0) + 1;
      out.n++;
    }
    const an = cs.animationName;
    if (an && an !== "none") {
      const k = `${an}|${cs.animationDuration}|${cs.animationIterationCount}`;
      out.animations[k] = (out.animations[k] || 0) + 1;
      out.n++;
    }
  });
  return out;
};

const shoot = async (where, width, isLive, forceH) => {
  await page.setViewportSize({ width, height: 1000 });
  await page.goto(where, { waitUntil: "load", timeout: 90000 });
  await page.waitForTimeout(cfg.settleMs || 3500);
  if (isLive) await settle();
  const ok = await page.evaluate((live) => {
    let foot;
    if (live) {
      const docH = document.documentElement.scrollHeight;
      foot = [...document.querySelectorAll('footer,[role=contentinfo],[class*="footer" i],[id*="footer" i]')]
        .filter((el) => el !== document.documentElement && el !== document.body)
        .map((el) => { const b = el.getBoundingClientRect();
          return { el, links: el.querySelectorAll("a").length, h: b.height, w: b.width,
                   fb: docH - (b.bottom + window.scrollY) }; })
        .filter((x) => x.h > 40 && x.h < docH * 0.6 && x.links >= 3 && x.w > window.innerWidth * 0.6)
        .sort((a, b) => (a.fb - b.fb) || (b.links - a.links))
        .map((x) => x.el)[0];
    } else {
      foot = document.querySelector('footer,[role=contentinfo],[class*="footer" i],[id*="footer" i]')
             || document.body.firstElementChild;
    }
    if (!foot) return null;
    foot.setAttribute("data-fidelity-subject", "1");
    const b = foot.getBoundingClientRect();
    return { w: Math.round(b.width), h: Math.round(b.height) };
  }, isLive);
  if (!ok) return null;
  // Wait for reveal-on-scroll to finish. good-fella's 768px capture came back
  // entirely blank — the footer's own background with every child still at
  // opacity 0 — and the gate reported 18% divergence as a CLONE failure. Poll
  // until the count of painted descendants stops rising.
  await page.evaluate(async () => {
    const foot = document.querySelector("[data-fidelity-subject]");
    if (!foot) return;
    const painted = () => [...foot.querySelectorAll("*")]
      .filter((el) => {
        const cs = getComputedStyle(el);
        return parseFloat(cs.opacity) > 0.9 && cs.visibility !== "hidden"
               && el.getBoundingClientRect().height > 2;
      }).length;
    let last = -1, same = 0;
    for (let i = 0; i < 24 && same < 3; i++) {
      await new Promise((r) => setTimeout(r, 250));
      const n = painted();
      same = n === last ? same + 1 : 0;
      last = n;
    }
  });
  const motion = await page.evaluate(MOTION);
  const jsPainted = await page.evaluate(() => {
    const foot = document.querySelector("[data-fidelity-subject]");
    if (!foot) return { n: 0, area: 0 };
    let area = 0;
    const els = [...foot.querySelectorAll("canvas, video, iframe")];
    els.forEach((el) => { const b = el.getBoundingClientRect(); area += b.width * b.height; });
    const fb = foot.getBoundingClientRect();
    return { n: els.length, area: fb.width * fb.height ? (area / (fb.width * fb.height)) * 100 : 0 };
  });

  // Capture the VIEWPORT sized to the footer, not the element.
  // element.screenshot() scrolls its target into view first, and on a
  // scroll-driven site that re-fires the reveals: good-fella's 768px capture
  // came back as 768x1032 of bare background with all 140 of its visible
  // children missing, and the gate blamed the clone for an 18% divergence.
  // Resizing the viewport to the footer's own height and scrolling to the
  // bottom puts the whole footer on screen with no capture-time scrolling.
  // The live footer's height governs BOTH captures. Sizing each viewport to its
  // own footer made `min-h-svh` resolve against a different height on each side,
  // so the clone came out 11px shorter and every row sat 32px lower — 6.6% of
  // pixels differing for a reason that was the harness's, not the clone's.
  const h = Math.min(Math.ceil(forceH || ok.h), 2400);
  await page.setViewportSize({ width, height: h });
  await page.evaluate(async () => {
    window.scrollTo(0, document.documentElement.scrollHeight);
    await new Promise((r) => setTimeout(r, 900));
  });
  const name = `fid-${cfg.slug}-${width}-${isLive ? "live" : "clone"}.png`;
  await page.screenshot({ path: name });
  return { box: ok, motion, jsPainted, name, clipped: Math.ceil(ok.h) > 2400 };
};

// Two phases. The screenshots have to land in the served folder before a page
// can load them to diff, and racing a copy loop against the browser was the
// first design — flaky by construction.
if (cfg.phase === "shoot") {
  const results = [];
  for (const w of WIDTHS) {
    const live = await shoot(cfg.url, w, true);
    const clone = await shoot(`http://127.0.0.1:${cfg.port}/_verify/${cfg.slug}.html`, w, false,
                              live ? live.box.h : null);
    results.push({ w, live, clone });
  }
  const got = results.filter((r) => r.live && r.clone).length;
  console.log("SHOTS_JSON_START");
  console.log(JSON.stringify(results));
  console.log("SHOTS_JSON_END");
  if (got === 0) {
    console.log("  FAIL  no width produced both a live and a cloned screenshot");
    console.log("\nVERDICT: FAIL — nothing to compare");
  } else {
    console.log(`\nVERDICT: PASS — captured ${got} pair(s)`);
  }
  // Phase 1 stops here; the shell copies the PNGs and runs phase 2.
  throw { __done: true };
}

// Diff the PNG pairs by drawing both into canvases in the page.
const diffs = [];
for (const r of (cfg.shots || [])) {
  if (!r.live || !r.clone) { diffs.push({ w: r.w, err: !r.live ? "no live footer" : "no clone" }); continue; }
  await page.goto(`http://127.0.0.1:${cfg.port}/_verify/_diff.html`, { waitUntil: "load", timeout: 30000 });
  const d = await page.evaluate(async ([a, b]) => {
    const load = (src) => new Promise((res, rej) => {
      const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("load " + src));
      i.src = src;
    });
    let ia, ib;
    try { ia = await load(a); ib = await load(b); } catch (e) { return { err: e.message }; }
    const W = Math.max(ia.width, ib.width), H = Math.max(ia.height, ib.height);
    const mk = (img) => {
      const c = document.createElement("canvas"); c.width = W; c.height = H;
      const x = c.getContext("2d", { willReadFrequently: true });
      x.fillStyle = "#ff00ff"; x.fillRect(0, 0, W, H);   // magenta where a canvas has no image
      x.drawImage(img, 0, 0);
      return x.getImageData(0, 0, W, H).data;
    };
    const da = mk(ia), db = mk(ib);
    let diff = 0;
    for (let i = 0; i < da.length; i += 4) {
      // Per-channel tolerance of 12/255 absorbs font antialiasing and JPEG
      // artefacts in the reference's own images; anything structural is far
      // larger than that.
      if (Math.abs(da[i] - db[i]) > 12 || Math.abs(da[i + 1] - db[i + 1]) > 12
          || Math.abs(da[i + 2] - db[i + 2]) > 12) diff++;
    }
    return { pct: (diff / (W * H)) * 100, W, H,
             sizeA: `${ia.width}x${ia.height}`, sizeB: `${ib.width}x${ib.height}` };
  }, [`/_verify/shots/${r.live.name}`, `/_verify/shots/${r.clone.name}`]);
  diffs.push({ w: r.w, ...d, live: r.live, clone: r.clone });
}

let fails = 0;
console.log(`\n  ${cfg.slug}  vs  ${cfg.url}`);
for (const d of diffs) {
  if (d.err) { console.log(`  FAIL  ${d.w}px — ${d.err}`); fails++; continue; }
  const sizeMismatch = d.sizeA !== d.sizeB;
  const bad = d.pct > THRESH || sizeMismatch;
  if (bad) fails++;
  console.log(`  ${bad ? "FAIL" : "ok  "}  ${String(d.w).padStart(4)}px  ${d.pct.toFixed(2)}% of pixels differ` +
              `  live ${d.sizeA}  clone ${d.sizeB}${sizeMismatch ? "  SIZE MISMATCH" : ""}`);
  // Motion: the clone must carry the same transition and animation vocabulary.
  // Surfaces a DOM+CSS clone cannot carry, because JavaScript paints them at
  // runtime. cooldock.app's footer glow is a <canvas>: every column, link and
  // the wordmark matched exactly while the canvas stayed empty, and the gate
  // read 44.7% as a clone failure. The percentage is uninterpretable without
  // this line.
  const jp = d.live.jsPainted;
  if (jp && jp.n) {
    console.log(`  note  ${String(d.w).padStart(4)}px  ${jp.n} canvas/video/iframe covering ` +
                `${jp.area.toFixed(0)}% of the footer — painted by JavaScript, which a clone ` +
                `cannot carry. Expect roughly that share of the difference.`);
  }
  const lm = d.live.motion, cm = d.clone.motion;
  if (lm && cm) {
    const miss = Object.keys(lm.transitions).filter((k) => !cm.transitions[k]);
    const missA = Object.keys(lm.animations).filter((k) => !cm.animations[k]);
    const nLive = Object.keys(lm.transitions).length + Object.keys(lm.animations).length;
    if (nLive === 0) {
      // "0 animations — all present" is a pass that measured nothing, which is
      // this house's oldest bug and it reappeared in the gate written to catch
      // it. Say what was found instead of claiming a result.
      console.log(`  note  ${String(d.w).padStart(4)}px  the live footer declares no transitions ` +
                  `or animations — nothing for the motion check to compare`);
    } else if (miss.length || missA.length) {
      fails++;
      console.log(`  FAIL  ${d.w}px motion — ${miss.length} transition kind(s) and ` +
                  `${missA.length} animation(s) on the live footer are missing from the clone`);
      [...miss, ...missA].slice(0, 4).forEach((k) => console.log(`          missing: ${k}`));
    } else {
      console.log(`  ok    ${String(d.w).padStart(4)}px  motion: ${Object.keys(lm.transitions).length} transition kind(s), ` +
                  `${Object.keys(lm.animations).length} animation(s) — all present`);
    }
  }
}
if (diffs.length === 0) {
  console.log("  FAIL  nothing compared");
  console.log("\nVERDICT: FAIL — a fidelity check that measured nothing is not a check");
} else if (fails) {
  console.log(`\nVERDICT: FAIL — ${fails} check(s) failed for ${cfg.slug}`);
} else {
  console.log(`\nVERDICT: PASS — ${cfg.slug} matches the live footer within ${THRESH}% at ${WIDTHS.join("px, ")}px`);
}
