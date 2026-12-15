// Measures a page's SKELETON, not its paint: how many columns each section
// runs, where the content's mass sits, the text measure, what repeats and on
// which axis, and — the number that matters — how many DISTINCT section
// skeletons the page uses.
//
// Why this exists: every other instrument in the harness measures colour,
// type, radius, shadow and motion. Stage 2 asks for each candidate's
// "composition grammar" and nothing could produce one, so it arrived as
// impression. Three Peekshifts candidates named three different vocabulary
// pairs and shipped one skeleton restyled three ways; each passed every gate.
// Composition was the last un-measured input, so it was where the inventing
// went.
//
// Driven by dissect-composition.sh, which writes the target URL for it to read.
const url = (await readFile("composition-target.txt")).trim();
const page = await browser.getPage("composition");
await page.setViewportSize({ width: 1440, height: 1000 });
await page.goto(url, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(3000);

// Scroll the whole page first: lazy content and reveal-on-scroll sections
// measure as empty otherwise, which reads as a simpler skeleton than the page
// actually has.
await page.evaluate(async () => {
  const step = window.innerHeight * 0.8;
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(800);

const out = await page.evaluate(() => {
  const PAGE_W = document.documentElement.clientWidth;

  // A leaf text block: carries its own text, not just its children's. These
  // are the things a reader's eye actually lands on, so they define columns.
  const leaves = [];
  document.querySelectorAll("*").forEach((el) => {
    const own = [...el.childNodes]
      .filter((n) => n.nodeType === 3)
      .map((n) => n.textContent.trim())
      .join(" ")
      .trim();
    if (!own) return;
    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 8) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return;
    leaves.push({
      x: r.left + window.scrollX,
      y: r.top + window.scrollY,
      w: r.width,
      h: r.height,
      chars: own.length,
      size: parseFloat(cs.fontSize),
      lh: parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2,
      tag: el.tagName,
    });
  });

  // Sections: prefer real landmarks, fall back to the tall direct children of
  // the main column. A page with neither is one slab, which is itself a result.
  let secEls = [...document.querySelectorAll("body section, body header, body footer")];
  let droppedShort = 0;
  if (secEls.length < 3) {
    const host = document.querySelector("main") || document.body;
    secEls = [...host.children];
  }
  const sections = secEls
    .map((el) => {
      const r = el.getBoundingClientRect();
      return { el, y: r.top + window.scrollY, h: r.height, w: r.width };
    })
    // Short blocks are usually spacers, so they are dropped — but SILENTLY
    // dropping them means a page of nine compact sections measures as two and
    // gets failed for "too few sections", which sends an agent off padding
    // sections taller for no reason. Count them and report (see `droppedShort`
    // on the output). Found by selftest.sh, 10 Dec 2026.
    .filter((s) => { if (s.h > 160) return true; droppedShort++; return false; })
    // Drop a section that merely wraps another one we already have.
    .filter((s, i, a) => !a.some((o, j) => j !== i && o.y <= s.y && o.y + o.h >= s.y + s.h && o.h > s.h));

  // Columns in a band: text blocks that share a horizontal band and do not
  // overlap each other horizontally are genuinely side by side. One column is
  // a stack; three is an editorial plate.
  const bandCols = (items, top, bottom) => {
    const BAND = 48;
    let max = 1;
    const counts = [];
    for (let y = top; y < bottom; y += BAND) {
      const row = items.filter((b) => b.y < y + BAND && b.y + b.h > y);
      if (!row.length) continue;
      const sorted = row.slice().sort((a, b) => a.x - b.x);
      const groups = [];
      sorted.forEach((b) => {
        const g = groups.find((g) => b.x < g.right - 12);
        if (g) g.right = Math.max(g.right, b.x + b.w);
        else groups.push({ left: b.x, right: b.x + b.w });
      });
      counts.push(groups.length);
      max = Math.max(max, groups.length);
    }
    counts.sort((a, b) => a - b);
    return { max, median: counts.length ? counts[Math.floor(counts.length / 2)] : 1 };
  };

  // The largest set of siblings sharing a shape — the rows of a table, the
  // cards of a grid. Axis tells a row stack from a card row.
  const repetition = (el) => {
    let best = { n: 0, axis: "-", tag: "" };
    const visit = (node, depth) => {
      if (depth > 6) return;
      const kids = [...node.children];
      if (kids.length >= 3) {
        const byShape = {};
        kids.forEach((k) => {
          const r = k.getBoundingClientRect();
          if (r.height < 8) return;
          const key = k.tagName + ":" + Math.round(r.width / 24) + ":" + Math.round(r.height / 24);
          (byShape[key] = byShape[key] || []).push(r);
        });
        Object.entries(byShape).forEach(([key, rects]) => {
          if (rects.length < 3 || rects.length <= best.n) return;
          const sameRow = rects.every((r) => Math.abs(r.top - rects[0].top) < 24);
          best = { n: rects.length, axis: sameRow ? "h" : "v", tag: key.split(":")[0] };
        });
      }
      kids.forEach((k) => visit(k, depth + 1));
    };
    visit(el, 0);
    return best;
  };

  // Ground and headline travel with the skeleton because the loudest "this was
  // generated" tells are only visible ACROSS candidates: four directions on one
  // cream, or one headline reprinted four times. No single-page gate can see
  // either — each page is individually fine.
  const h1 = document.querySelector("h1");
  const out = {
    url: location.href,
    pageWidth: PAGE_W,
    height: document.documentElement.scrollHeight,
    ground: getComputedStyle(document.body).backgroundColor,
    h1: h1 ? h1.innerText.replace(/\s+/g, " ").trim() : null,
    face: h1 ? getComputedStyle(h1).fontFamily.split(",")[0].replace(/["']/g, "") : null,
    sections: [],
    droppedShort,
  };

  sections.forEach((s, i) => {
    const items = leaves.filter((b) => b.y + b.h > s.y + 4 && b.y < s.y + s.h - 4);
    if (!items.length) return;
    const cols = bandCols(items, s.y, s.y + s.h);

    // Horizontal centre of mass, weighted by how much text each block holds:
    // 0.5 is dead centre, which is the default landing-page hero.
    const totalChars = items.reduce((a, b) => a + b.chars, 0) || 1;
    const com = items.reduce((a, b) => a + (b.x + b.w / 2) * b.chars, 0) / totalChars / PAGE_W;

    // Measure of the dominant body block, in characters per line.
    const body = items.filter((b) => b.size >= 12 && b.size <= 22 && b.chars > 80).sort((a, b) => b.chars - a.chars)[0];
    const measure = body ? Math.round(body.chars / Math.max(1, Math.round(body.h / body.lh))) : null;

    const media = [...s.el.querySelectorAll("img,svg,canvas,video,picture")].filter((m) => {
      const r = m.getBoundingClientRect();
      return r.width * r.height > 6000;
    }).length;

    const rep = repetition(s.el);
    const heads = s.el.querySelectorAll("h1,h2,h3").length;
    const display = Math.round(Math.max(...items.map((b) => b.size)));
    const align = com < 0.42 ? "L" : com > 0.58 ? "R" : "C";
    const density = Math.round((totalChars / s.h) * 100);

    out.sections.push({
      i,
      y: Math.round(s.y),
      h: Math.round(s.h),
      colsMax: cols.max,
      colsMedian: cols.median,
      align,
      com: +com.toFixed(3),
      measure,
      rep: rep.n,
      repAxis: rep.axis,
      media,
      heads,
      display,
      density,
      // The signature is what makes two sections comparable at a glance, and
      // two CANDIDATES comparable to each other. Deliberately coarse: it
      // describes the shape of the block, never its paint.
      sig: `c${cols.median}${align}` + (rep.n >= 3 ? `r${rep.n >= 6 ? "6+" : rep.n}${rep.axis}` : "") + (media ? `m${media >= 3 ? "3+" : media}` : ""),
    });
  });

  const sigs = out.sections.map((s) => s.sig);
  const tally = {};
  sigs.forEach((s) => (tally[s] = (tally[s] || 0) + 1));
  const ranked = Object.entries(tally).sort((a, b) => b[1] - a[1]);
  out.signatures = ranked;
  out.distinctSkeletons = ranked.length;
  out.dominantShare = sigs.length ? +(ranked[0][1] / sigs.length).toFixed(2) : 0;
  out.sigSequence = sigs.join(" ");
  out.columnProfile = out.sections.map((s) => s.colsMedian).join("");
  return out;
});

await writeFile("composition-out.json", JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
