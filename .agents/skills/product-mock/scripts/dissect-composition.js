// Measures a page's SKELETON: how many columns each section runs, where the
// content's mass sits, the text measure, what repeats and on which axis, and
// — the number that matters — how many DISTINCT section skeletons the page
// uses. It now also measures the LOOK axes the skeleton is blind to (per
// section and rolled up): media footprint and kind, image vs flat ground,
// full-bleed vs contained, micro-UI count and whether UI sits over media, and
// a carry-family GUESS (type / photo-or-illustration / product-UI / mixed)
// with its evidence. Photo vs illustration it refuses to guess — that needs an
// eye, so the dominant image URLs are printed for one.
//
// Why this exists: every other instrument in the harness measures colour,
// type, radius, shadow and motion. Stage 2 asks for each candidate's
// "composition grammar" and nothing could produce one, so it arrived as
// impression. Three an earlier project candidates named three different vocabulary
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
// Wait for web fonts to actually load — otherwise the measured `face` is a
// fallback and the face/type checks misfire non-deterministically (a direction
// read as Petrona one run and Fraunces the next).
try { await page.evaluate(() => (document.fonts && document.fonts.ready) || null); } catch (e) {}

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

  // Media and UI chrome: the LOOK axes the skeleton is blind to. Columns and
  // mass cannot tell four directions apart when all four are "one centred hero,
  // one big image" — what separates them is which family CARRIES the page
  // (photo/illustration vs the product's own UI vs type alone), whether a
  // ground runs full-bleed or sits contained, and where the micro-UI sits. The
  // DOM cannot tell a photograph from a painted illustration, so that one axis
  // is left to an eye — with the dominant image URLs printed, so it is judged,
  // not recalled.
  const SX = window.scrollX, SY = window.scrollY;
  const allMedia = [];
  document.querySelectorAll("img,picture,svg,canvas,video").forEach((el) => {
    const r = el.getBoundingClientRect();
    const area = r.width * r.height;
    if (area < 6000) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return;
    const t = el.tagName.toLowerCase();
    const kind = t === "svg" ? "vector" : t === "canvas" ? "canvas" : t === "video" ? "video" : "raster";
    allMedia.push({
      x: r.left + SX, y: r.top + SY, w: r.width, h: r.height, area, kind,
      radius: parseFloat(cs.borderTopLeftRadius) || 0,
      src: (el.currentSrc || el.getAttribute("src") || el.getAttribute("data-src") || "").slice(0, 140),
    });
  });
  // A large background-image is a ground (Plasma's desert, Corridor's meadow);
  // it never appears as <img>, so without this the skeleton misses the whole
  // look of a photo- or illustration-carried page.
  document.querySelectorAll("*").forEach((el) => {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundImage;
    if (!bg || bg === "none" || bg.indexOf("url(") < 0) return;
    const r = el.getBoundingClientRect();
    const area = r.width * r.height;
    if (area < 40000) return;
    const m = bg.slice(bg.indexOf("url(") + 4, bg.indexOf(")", bg.indexOf("url(")));
    allMedia.push({
      x: r.left + SX, y: r.top + SY, w: r.width, h: r.height, area, kind: "raster", bg: true,
      radius: parseFloat(cs.borderTopLeftRadius) || 0,
      src: m.replace(/^['"]|['"]$/g, "").slice(0, 140),
    });
  });
  // UI chrome: a card is a shadowed, rounded box; a control is a real form
  // element. A page carrying many of either is showing the product's own
  // interface — the carry-family the geometry can never see.
  const uiEls = [];
  document.querySelectorAll("*").forEach((el) => {
    const r = el.getBoundingClientRect();
    const area = r.width * r.height;
    if (area < 1500 || area > PAGE_W * 900) return;
    const cs = getComputedStyle(el);
    if (cs.visibility === "hidden" || cs.display === "none" || +cs.opacity === 0) return;
    const t = el.tagName.toLowerCase();
    const control = /^(button|input|select|textarea)$/.test(t) || el.getAttribute("role") === "tab";
    const card = cs.boxShadow !== "none" && (parseFloat(cs.borderTopLeftRadius) || 0) >= 6;
    if (!control && !card) return;
    uiEls.push({ x: r.left + SX, y: r.top + SY, w: r.width, h: r.height, area, control });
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

    // --- look axes (paint-aware, unlike the signature above) ---------------
    const secArea = Math.max(1, s.w * s.h);
    const secMedia = allMedia.filter((m) => m.y + m.h > s.y + 4 && m.y < s.y + s.h - 4);
    const secUi = uiEls.filter((u) => u.y + u.h > s.y + 4 && u.y < s.y + s.h - 4);
    const mArea = secMedia.reduce((a, m) => a + m.area, 0);
    const big = secMedia.slice().sort((a, b) => b.area - a.area)[0];
    const olap = (a, b) => {
      const ix = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x));
      const iy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y));
      return ix * iy;
    };
    const uiOver = secUi.some((u) => secMedia.some((m) => olap(u, m) > u.area * 0.4));
    const bleed = !big ? "none"
      : big.w >= PAGE_W * 0.9 && big.area >= secArea * 0.5 ? "full"
      : big.radius >= 8 ? "contained" : "inline";
    const ground = big && big.w >= s.w * 0.7 && big.area >= secArea * 0.55 ? "image" : "flat";
    // The section's flat colour field: its own background, or a child that
    // covers it, or the nearest ancestor's. Recorded so a page that flips
    // between two papers on every section can be seen across sections
    // (check-ai-tells reads the sequence); one section alone says nothing.
    const solid = (e) => { const c = getComputedStyle(e).backgroundColor;
                           return c && c !== "transparent" && !/,\s*0\)$/.test(c) ? c : null; };
    let fill = solid(s.el);
    if (!fill) {
      const cover = [...s.el.querySelectorAll("*")].slice(0, 40).find((e) => {
        const r = e.getBoundingClientRect();
        return r.width >= s.w * 0.95 && r.height >= s.h * 0.9 && solid(e);
      });
      if (cover) fill = solid(cover);
    }
    for (let q = s.el.parentElement; !fill && q; q = q.parentElement) fill = solid(q);
    const look = {
      mShare: +Math.min(1, mArea / secArea).toFixed(2),
      ground, bleed, ui: secUi.length, uiOver, fill: fill || "none",
    };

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
      look,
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

  // --- page-level look rollup: which family carries the page -----------------
  // A guess, not a gate. It names the single biggest layout lever (carry-family)
  // from the per-section signals, and prints the evidence beside it so the guess
  // is auditable. The one axis it refuses to guess is photo vs illustration:
  // the DOM cannot see the difference, so dominantMedia is left for an eye.
  {
    const secs = out.sections;
    const nSec = secs.length || 1;
    const mShareAvg = +(secs.reduce((a, s) => a + (s.look ? s.look.mShare : 0), 0) / nSec).toFixed(2);
    const imageGround = secs.filter((s) => s.look && s.look.ground === "image").length;
    const fullBleed = secs.filter((s) => s.look && s.look.bleed === "full").length;
    const contained = secs.filter((s) => s.look && s.look.bleed === "contained").length;
    const uiTotal = secs.reduce((a, s) => a + (s.look ? s.look.ui : 0), 0);
    const uiOverSecs = secs.filter((s) => s.look && s.look.uiOver).length;
    const kinds = {};
    allMedia.forEach((m) => (kinds[m.kind] = (kinds[m.kind] || 0) + 1));
    const displayMax = Math.max(0, ...secs.map((s) => s.display || 0));
    const dominant = allMedia.slice().sort((a, b) => b.area - a.area).slice(0, 3).map((m) => m.src).filter(Boolean);

    let carry, why;
    if (mShareAvg < 0.12 && displayMax >= 38) {
      carry = "type"; why = `media averages ${Math.round(mShareAvg * 100)}% of a section, display type to ${displayMax}px — the type carries it`;
    } else if (uiOverSecs >= 1 || uiTotal >= 8) {
      carry = "product-ui"; why = `${uiTotal} UI element(s), ${uiOverSecs} section(s) with UI sitting over media — the product's own interface carries it`;
    } else if (imageGround / nSec >= 0.35) {
      carry = "image"; why = `${imageGround}/${nSec} sections stand on an image ground (${fullBleed} full-bleed) — photo vs illustration needs an eye`;
    } else {
      carry = "mixed"; why = `no single family dominates (media ${Math.round(mShareAvg * 100)}%, ${imageGround} image grounds, ${uiTotal} UI)`;
    }

    out.look = {
      carryGuess: carry, why,
      mediaShare: mShareAvg, mediaKinds: kinds,
      imageGroundSections: imageGround, fullBleedSections: fullBleed, containedSections: contained,
      uiTotal, uiOverlaySections: uiOverSecs, displayMax,
      dominantMedia: dominant,
      note: "carryGuess is a signal-derived guess; photo-vs-illustration is not machine-decidable — judge dominantMedia by eye.",
    };
  }

  return out;
});

await writeFile("composition-out.json", JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
