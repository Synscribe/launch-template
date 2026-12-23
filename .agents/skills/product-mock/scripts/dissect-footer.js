// Measure one site's footer. Seven questions, each chosen because a shipped
// footer silently accepted a browser default on it (an earlier project, 14 Dec 2026:
// a 216px wordmark larger than any heading on the page, link columns of
// 178/82/47px sized by their longest link, a column holding one link, a 0px
// gap between links, and no change of ground).
//
// It reports numbers. It does not say what is right — the thresholds come from
// the summary table once ten of these exist, the way nav-patterns.nav.md's
// "what held across the ten" was built.
const cfg = JSON.parse(await readFile("dissect-footer-config.json"));
const page = await browser.getPage("dissect-footer");
await page.setViewportSize({ width: cfg.width || 1440, height: cfg.height || 1000 });
await page.goto(cfg.url, { waitUntil: "load", timeout: 90000 });
await page.waitForTimeout(cfg.settleMs || 4000);
await page.evaluate(async () => {
  const s = window.innerHeight * 0.8;
  for (let y = 0; y < document.documentElement.scrollHeight; y += s) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 110));
  }
  // ref.digital carries a real <footer> and still measured nothing: a 741KB
  // page had not finished laying out. Land at the bottom and wait there.
  window.scrollTo(0, document.documentElement.scrollHeight);
  await new Promise((r) => setTimeout(r, 1200));
});
await page.waitForTimeout(1500);

const M = await page.evaluate((sel) => {
  // Picking the FIRST selector match grabbed a testimonial card on
  // getfernand.com — a .footer class on an inner block — and the run reported
  // "0 columns, wordmark 0.39x" as a clean record. A footer is not whatever
  // matches first: it is the region at the BOTTOM of the page carrying the
  // links. So gather every candidate and choose by position and link count.
  // `.footer` matches a class TOKEN, so `class="footer_component"` (Webflow) and
  // `class="w-footer"` slip past it, and `[class*=Footer]` is case-sensitive.
  // 39-bc.com and cronicle.me both carry a footer class and reported "no footer
  // found" for exactly this reason. Case-insensitive substring on class and id.
  const DEFAULT_SEL = 'footer, [role=contentinfo], [class*="footer" i], [id*="footer" i]';
  // vansita.design puts class="footer-shutter-zone" on <html>, so broadening to
  // a case-insensitive substring match made the document root a candidate and
  // the record came back as "the footer is 100% of the page". A footer is never
  // the root, and never most of the document.
  let cands = [...document.querySelectorAll(sel || DEFAULT_SEL)]
    .filter((el) => el !== document.documentElement && el !== document.body);
  const docH = document.documentElement.scrollHeight;
  let scored = cands.map((el) => {
    const b = el.getBoundingClientRect();
    const bottom = b.bottom + window.scrollY;
    return { el, links: el.querySelectorAll("a").length,
             fromBottom: docH - bottom, height: b.height,
             native: el.tagName === "FOOTER" };
  })
    // A region with fewer than three links is not the footer however low it
    // sits. Sorting by proximity FIRST handed cronicle.me a 0-link legal strip
    // and decimals.co a 2-link one, both of which sit below the link block.
    // Links qualify a candidate; proximity only breaks ties among qualified.
    .filter((c) => c.height > 40 && c.links >= 3 && c.height < docH * 0.6)
    .sort((a, b) => (a.fromBottom - b.fromBottom) || (b.links - a.links) || (b.native - a.native));
  // allierho.com, deta.surf and useportal.net ship no footer tag and no footer
  // class at all — the region exists, it is simply not named. Falling back to
  // "the lowest block on the page carrying at least three links" finds it, and
  // the record SAYS it was a fallback so nobody reads it as a found <footer>.
  let fallback = false;
  if (!scored.length) {
    fallback = true;
    const pool = [...document.body.querySelectorAll("div, section, nav, aside")]
      .filter((el) => el.querySelectorAll("a").length >= 3 && el.getBoundingClientRect().height > 40
                      && el.getBoundingClientRect().height < docH * 0.5);
    scored = pool.map((el) => {
      const b = el.getBoundingClientRect();
      return { el, links: el.querySelectorAll("a").length,
               fromBottom: docH - (b.bottom + window.scrollY), height: b.height, native: false };
    }).filter((c) => c.fromBottom < 400)
      // the SMALLEST such block, so we get the footer and not its wrapper
      .sort((a, b) => a.height - b.height);
  }
  const foot = scored[0]?.el;
  if (!foot) return { error: "no footer found" };
  const chosen = scored[0];
  const PAGE_W = document.documentElement.clientWidth;
  const cs = (el) => getComputedStyle(el);
  const spec = (el) => {
    const c = cs(el), sz = parseFloat(c.fontSize);
    const ls = c.letterSpacing === "normal" ? 0 : parseFloat(c.letterSpacing);
    return { family: c.fontFamily.split(",")[0].replace(/["']/g, ""), px: Math.round(sz),
             weight: c.fontWeight, em: +(ls / sz).toFixed(3) };
  };
  const textOf = (el) => [...el.childNodes].filter((n) => n.nodeType === 3)
    .map((n) => n.textContent.trim()).join(" ").trim();
  const visible = (el) => {
    const c = cs(el);
    if (c.display === "none" || c.visibility === "hidden" || +c.opacity === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 1 && r.height > 1;
  };
  const alpha = (c) => {
    const m = String(c).match(/rgba?\(([^)]+)\)/); if (!m) return 0;
    const p = m[1].split(",").map(parseFloat); return p.length < 4 ? 1 : p[3];
  };

  // --- 1. the loudest thing in the footer, against the loudest on the page ---
  const biggestIn = (root) => {
    let best = null;
    root.querySelectorAll("*").forEach((el) => {
      if (!textOf(el) || !visible(el)) return;
      const px = parseFloat(cs(el).fontSize);
      if (!best || px > best.px) best = { px: Math.round(px), text: textOf(el).slice(0, 36), ...spec(el) };
    });
    return best;
  };
  const inFooter = biggestIn(foot);
  const docBody = document.body;
  let biggestOutside = null;
  docBody.querySelectorAll("h1, h2, h3, [class*=head], [class*=title]").forEach((el) => {
    if (foot.contains(el) || !textOf(el) || !visible(el)) return;
    const px = parseFloat(cs(el).fontSize);
    if (!biggestOutside || px > biggestOutside.px) biggestOutside = { px: Math.round(px), text: textOf(el).slice(0, 36) };
  });

  // --- 2+3. the link columns: what sizes them, and how many items each holds -
  // Grouping links by x position rounded to 8px looked reasonable and was not:
  // any row of links that WRAPS lands at a dozen different x values, so
  // leedlime.com reported 67 "columns of one" out of 87 links, and gaps came
  // back as -34px (two links on the same line) and 336px (two unrelated rows).
  // Three of the seven measurements were built on that. A column is structural,
  // not positional: a parent element holding two or more links that genuinely
  // stack, each one starting at or below where the last ended.
  const links = [...foot.querySelectorAll("a")].filter(visible);
  // Not the direct parent either: leedlime.com wraps every link in its own div,
  // so parent-grouping gave 19 "columns of one" on a footer that plainly has
  // three labelled columns. Climb from each link to the nearest ancestor that
  // actually holds two or more links — that element IS the column, whether the
  // site builds it as <ul><li><a>, <div><div><a> or <nav><a>.
  const columnOf = (a) => {
    let el = a.parentElement;
    while (el && el !== foot && el.querySelectorAll("a").length < 2) el = el.parentElement;
    return el && el !== foot ? el : null;
  };
  const byParent = new Map();
  links.forEach((a) => {
    const c = columnOf(a);
    if (!c) return;
    if (!byParent.has(c)) byParent.set(c, []);
    byParent.get(c).push(a);
  });
  const columns = [];
  let looseLinks = 0;
  for (const [parent, as] of byParent) {
    const rects = as.map((a) => a.getBoundingClientRect()).sort((p2, q) => p2.top - q.top);
    const stacked = rects.every((r2, i) => i === 0 || r2.top >= rects[i - 1].bottom - 2);
    if (as.length < 2 || !stacked) { looseLinks += as.length; continue; }
    const gaps = [];
    for (let i = 1; i < rects.length; i++) gaps.push(Math.round(rects[i].top - rects[i - 1].bottom));
    const sorted = [...gaps].sort((p2, q) => p2 - q);
    columns.push({
      items: as.length,
      width: Math.round(parent.getBoundingClientRect().width),
      x: Math.round(parent.getBoundingClientRect().left),
      gaps, medianGap: sorted[sorted.length >> 1],
      heading: parent.parentElement?.querySelector("h2,h3,h4,h5,strong,.title")?.textContent?.trim()?.slice(0, 24) || null,
    });
  }
  columns.sort((a, b) => a.x - b.x);
  const widths = [...new Set(columns.map((c) => c.width))];
  const trackSource = columns.length ? (() => {
    const holder = columns[0] && [...byParent.keys()].find((k) => Math.round(k.getBoundingClientRect().left) === columns[0].x)?.parentElement;
    if (!holder) return null;
    const c = cs(holder);
    return { display: c.display, cols: c.gridTemplateColumns, gap: c.columnGap };
  })() : null;
  const multi = columns;

  // --- 4. does the ground change here ----------------------------------------
  const bodyBg = cs(document.body).backgroundColor;
  let footBg = cs(foot).backgroundColor;
  if (alpha(footBg) < 0.05) {
    // transparent: walk up for the surface actually painting behind it
    let p = foot.parentElement;
    while (p && alpha(cs(p).backgroundColor) < 0.05) p = p.parentElement;
    footBg = p ? cs(p).backgroundColor : bodyBg;
  }

  // --- 5. share of the page ---------------------------------------------------
  const r = foot.getBoundingClientRect();

  // --- 6. is legal its own band ----------------------------------------------
  // Found by what it SAYS, not by position. Taking "the last child block" read
  // getfernand's nav columns as the legal row and recorded
  // "ProductPricingDocumentation..." as its text — a wrong field in a record is
  // worse than an absent one, because the summary table reads these.
  const LEGALISH = /(©|\(c\)|all rights reserved|\ball rights\b|\bltd\b|\binc\b|\bgmbh\b|\bbv\b|privacy|terms|imprint|20\d\d)/i;
  let legal = null;
  const blocks = [...foot.querySelectorAll("div, p, section, ul, small")].filter(visible);
  for (let i = blocks.length - 1; i >= 0; i--) {
    const el = blocks[i];
    const txt = (el.textContent || "").trim().replace(/\s+/g, " ");
    if (!txt || txt.length > 240 || !LEGALISH.test(txt)) continue;
    // the smallest block that still carries the notice, so we report the row
    // rather than the wrapper that contains the whole footer
    if (el.querySelector("div, p, section, ul, small")) continue;
    const c = cs(el), r2 = el.getBoundingClientRect();
    legal = { text: txt.slice(0, 80), px: Math.round(parseFloat(c.fontSize)),
              ownBorder: parseFloat(c.borderTopWidth) > 0,
              ownGround: alpha(c.backgroundColor) > 0.05,
              widthShare: +(r2.width / PAGE_W).toFixed(2) };
    break;
  }

  // --- 7. images, which a rebuild must slot rather than copy -------------------
  const imgs = [...foot.querySelectorAll("img, picture, svg, [style*='background-image']")]
    .filter(visible).map((el) => {
      const b = el.getBoundingClientRect();
      return { tag: el.tagName.toLowerCase(),
               box: `${Math.round(b.width)}×${Math.round(b.height)}`,
               ratio: +(b.width / b.height).toFixed(2),
               share: +(b.width / PAGE_W).toFixed(2),
               objectFit: cs(el).objectFit,
               role: el.closest("a") ? "link/logo" : (b.width / PAGE_W > 0.6 ? "band" : "mark") };
    });

  // every distinct type spec in the footer, by frequency
  const tally = {};
  foot.querySelectorAll("*").forEach((el) => {
    const t = textOf(el); if (!t || !visible(el)) return;
    const s = spec(el); const k = `${s.family} ${s.px}px w${s.weight} ${s.em}em`;
    (tally[k] ||= { n: 0, sample: t.slice(0, 28) }).n++;
  });

  return {
    pageHeight: docH,
    linkCount: links.length,
    chosen: { tag: foot.tagName.toLowerCase(), cls: (foot.getAttribute("class") || "").slice(0, 40),
              byFallback: fallback,
              fromBottom: Math.round(chosen.fromBottom), candidates: scored.length },
    footer: { height: Math.round(r.height), share: +((r.height / docH) * 100).toFixed(1),
              width: Math.round(r.width), widthShare: +(r.width / PAGE_W).toFixed(2) },
    wordmark: { inFooter, biggestHeadingOnPage: biggestOutside,
                ratio: inFooter && biggestOutside ? +(inFooter.px / biggestOutside.px).toFixed(2) : null },
    columns: { count: multi.length, looseLinks,
               widths, sameWidth: widths.length === 1, detail: multi, track: trackSource },
    rhythm: { medianGaps: multi.map((c) => c.medianGap) },
    ground: { body: bodyBg, footer: footBg, changes: bodyBg !== footBg },
    legal,
    images: imgs,
    types: Object.entries(tally).sort((a, b) => b[1].n - a[1].n)
      .map(([k, v]) => `${v.n}× ${k} — "${v.sample}"`),
  };
}, cfg.footerSelector);

if (M.error) {
  console.log(`\n  FAIL  ${M.error} on ${cfg.url} — pass footerSelector if it is named something else`);
  console.log("\nVERDICT: FAIL — nothing measured");
} else {
  console.log(`\nfooter — ${cfg.url}`);
  console.log(JSON.stringify(M, null, 2));
  // The gate contract: a measurement with no columns and no wordmark measured
  // nothing useful, and must not read as a clean record.
  // A region with almost no links is not a footer, whatever it is classed as,
  // and a record written from one is worse than no record. The old guard asked
  // for columns OR text and so accepted a two-line testimonial card.
  const tooFewLinks = M.linkCount < 3;
  const notAtBottom = M.chosen && M.chosen.fromBottom > 400;
  if (tooFewLinks || notAtBottom) {
    if (tooFewLinks) console.log(`\n  FAIL  the chosen region holds ${M.linkCount} link(s) — a footer has more`);
    if (notAtBottom) console.log(`\n  FAIL  it sits ${Math.round(M.chosen.fromBottom)}px above the bottom of the page`);
    console.log(`        matched <${M.chosen?.tag}${M.chosen?.cls ? " class=\"" + M.chosen.cls + "\"" : ""}>. Pass footerSelector.`);
    console.log("\nVERDICT: FAIL — that is not the footer");
  } else {
    console.log(`\nVERDICT: PASS — ${M.columns.count} column(s), ${M.images.length} image(s), ` +
                `wordmark ${M.wordmark.ratio ?? "?"}× the largest heading`);
  }
}
