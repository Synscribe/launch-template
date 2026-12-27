// Does each section's SHAPE match what its items are to each other?
//
// Driven by check-page-plan.sh, which writes the config for it to read.
// With no `plan` rows it prints a scaffold measured off the page instead of
// grading — so the plan is written against what renders, not from memory.
const cfg = JSON.parse(await readFile("page-plan-config.json"));
const PLAN = cfg.plan || [];
const page = await browser.getPage("pageplan");
await page.setViewportSize({ width: cfg.width || 1440, height: cfg.height || 1000 });
await page.goto(cfg.url, { waitUntil: "load", timeout: 60000 });
await page.waitForTimeout(2500);

// Reveal-on-scroll sections measure as empty otherwise, which reads as a
// simpler skeleton than the page actually has.
await page.evaluate(async () => {
  const step = window.innerHeight * 0.8;
  for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
    window.scrollTo(0, y);
    await new Promise((r) => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
});
await page.waitForTimeout(800);

const measured = await page.evaluate(({ minH, plans }) => {
  const vis = (el) => {
    const cs = getComputedStyle(el);
    return cs.visibility !== "hidden" && cs.display !== "none" && +cs.opacity !== 0;
  };
  const ownText = (el) =>
    [...el.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent.trim()).join(" ").trim();

  const leaves = [];
  document.querySelectorAll("*").forEach((el) => {
    const own = ownText(el);
    if (!own) return;
    const r = el.getBoundingClientRect();
    if (r.width < 40 || r.height < 8 || !vis(el)) return;
    leaves.push({ x: r.left + scrollX, y: r.top + scrollY, w: r.width, h: r.height, t: own,
                  size: parseFloat(getComputedStyle(el).fontSize) });
  });

  let secEls = [...document.querySelectorAll("body section, body header, body footer")];
  let droppedShort = 0;
  if (secEls.length < 3) secEls = [...(document.querySelector("main") || document.body).children];
  const sections = secEls
    .map((el) => { const r = el.getBoundingClientRect(); return { el, y: r.top + scrollY, h: r.height }; })
    .filter((s) => { if (s.h > minH) return true; droppedShort++; return false; })
    .filter((s, i, a) => !a.some((o, j) => j !== i && o.y <= s.y && o.y + o.h >= s.y + s.h && o.h > s.h))
    .sort((a, b) => a.y - b.y);

  // Columns in a band: blocks sharing a horizontal band that do not overlap
  // horizontally are genuinely side by side.
  const bandCols = (items, top, bottom) => {
    const BAND = 48; let max = 1; const counts = [];
    for (let y = top; y < bottom; y += BAND) {
      const row = items.filter((b) => b.y < y + BAND && b.y + b.h > y);
      if (!row.length) continue;
      const groups = [];
      row.slice().sort((a, b) => a.x - b.x).forEach((b) => {
        const g = groups.find((g) => b.x < g.right - 12);
        if (g) g.right = Math.max(g.right, b.x + b.w); else groups.push({ left: b.x, right: b.x + b.w });
      });
      counts.push(groups.length); max = Math.max(max, groups.length);
    }
    counts.sort((a, b) => a - b);
    return { max, median: counts.length ? counts[Math.floor(counts.length / 2)] : 1 };
  };

  // The largest set of siblings sharing a shape — the rows of a list, the
  // cards of a grid. Axis tells a stack from a row.
  const repetition = (el) => {
    let best = { n: 0, axis: "-" };
    const visit = (node, depth) => {
      if (depth > 6) return;
      const kids = [...node.children];
      if (kids.length >= 2) {
        const byShape = {};
        kids.forEach((k) => {
          const r = k.getBoundingClientRect();
          if (r.height < 8) return;
          const key = k.tagName + ":" + Math.round(r.width / 24) + ":" + Math.round(r.height / 24);
          (byShape[key] = byShape[key] || []).push(r);
        });
        Object.values(byShape).forEach((rects) => {
          if (rects.length < 2 || rects.length <= best.n) return;
          const sameRow = rects.every((r) => Math.abs(r.top - rects[0].top) < 24);
          best = { n: rects.length, axis: sameRow ? "h" : "v" };
        });
      }
      kids.forEach((k) => visit(k, depth + 1));
    };
    visit(el, 0);
    return best;
  };

  // An ORDER SIGNAL is anything telling the reader these items run in sequence.
  // Detected, never assumed: a run of ordinals, or arrow glyphs between items.
  // What the signal LOOKS like is the project's business; that it is present or
  // absent is the only thing checked here.
  // A leading ordinal, whether it stands alone ("03") or opens a label
  // ("Step 2 · Watch"). Anchored to the START so a time or a count inside a
  // sentence is not mistaken for numbering — selftest, 14 Dec 2026.
  // `:` is deliberately NOT a separator here — "19:41" and "8:14 PM" are
  // clock times, and counting them as numbering put ordinals 7,8,9,11,19 in a
  // report that should have read 1,2,3. Found on the first live run.
  const ORDINAL = /^(?:step\s*)?(\d{1,2})\s*(?:[.)·—–-]|$)/i;
  const ARROW = /[→⟶➔➜⇒↓↳▶]/;
  const ARROWISH = /arrow|chevron|caret|next|step/i;
  const orderSignal = (el) => {
    const texts = [];
    el.querySelectorAll("*").forEach((n) => { if (vis(n)) { const t = ownText(n); if (t) texts.push(t); } });
    const ords = new Set();
    texts.forEach((t) => { const m = t.match(ORDINAL); if (m) ords.add(String(parseInt(m[1], 10))); });
    const arrows = texts.filter((t) => ARROW.test(t)).length;
    // An arrow drawn as an icon counts too — the reader sees it either way.
    let icons = 0;
    el.querySelectorAll("svg, i, span").forEach((n) => {
      if (!vis(n)) return;
      const hint = `${n.getAttribute("class") || ""} ${n.getAttribute("aria-label") || ""} ${n.getAttribute("data-icon") || ""}`;
      if (ARROWISH.test(hint)) icons++;
    });
    // Numbering is a run that starts at one. A stray figure that happens to
    // lead a label is not an order signal.
    const run = [...ords].map(Number).sort((a, b) => a - b);
    const numbered = run[0] === 1 && run[1] === 2;
    const why = [];
    if (numbered) why.push(`ordinals ${run.join(",")}`);
    if (arrows >= 1) why.push(`${arrows} arrow glyph${arrows > 1 ? "s" : ""}`);
    if (icons >= 1) why.push(`${icons} arrow icon${icons > 1 ? "s" : ""}`);
    return { present: why.length > 0, why: why.join(" + ") };
  };

  return {
    height: document.documentElement.scrollHeight,
    droppedShort,
    sections: sections.map((s, i) => {
      const inner = leaves.filter((b) => b.y >= s.y - 1 && b.y < s.y + s.h);
      const c = bandCols(inner, s.y, s.y + s.h);
      // The automatic count is the largest set of same-shaped siblings, which
      // is right for a stack of tiles and wrong for a two-column comparison
      // whose columns each hold five rows — there it counts the rows. A plan
      // row may name its items with `itemSelector` when the automatic read is
      // not the thing being related. Found by selftest, 14 Dec 2026.
      const rep = repetition(s.el);
      const sel = (plans[i] || {}).itemSelector;
      const itemCount = sel ? s.el.querySelectorAll(sel).length : rep.n;
      const heads = inner.slice().sort((a, b) => b.size - a.size)[0];
      const align = (() => {
        if (!inner.length) return "C";
        const mid = inner.reduce((a, b) => a + b.x + b.w / 2, 0) / inner.length;
        return Math.abs(mid - innerWidth / 2) < innerWidth * 0.08 ? "C" : "L";
      })();
      const sig = `c${c.median}${align}` + (rep.n >= 2 ? `r${rep.n}${rep.axis}` : "");
      const os = orderSignal(s.el);
      return { i, y: Math.round(s.y), h: Math.round(s.h), sig, items: itemCount,
               heading: heads ? heads.t.slice(0, 48) : "(no text)",
               order: os.present, orderWhy: os.why };
    }),
  };
}, { minH: cfg.minSectionHeight || 160, plans: PLAN });

const S = measured.sections;
const pad = (s, n) => (String(s).length > n - 1 ? String(s).slice(0, n - 2) + "…" : String(s)).padEnd(n);

if (!PLAN.length) {
  console.log(`\nSCAFFOLD — ${cfg.url}  (${S.length} sections, ${measured.height}px)`);
  console.log(`Fill "relation" and "why" for each row, then run again to grade.\n`);
  console.log(JSON.stringify({ url: cfg.url, plan: S.map((s) => ({
    label: s.heading, items: s.items, relation: "set|sequence|comparison|dominant|single",
    shape: "", why: "" })) }, null, 2));
  console.log(`\nVERDICT: FAIL — no plan to grade against; the scaffold above is a starting point, not a plan`);
} else {
  console.log(`\npage-plan — ${cfg.url}`);
  console.log(`${S.length} sections rendered, ${PLAN.length} planned` +
              (measured.droppedShort ? `, ${measured.droppedShort} block(s) under the height floor not counted` : ""));
  const RELATIONS = ["set", "sequence", "comparison", "dominant", "single"];
  const fails = [];

  if (S.length === 0) {
    fails.push("no section was measured, so nothing here was checked");
  } else if (S.length !== PLAN.length) {
    fails.push(`${S.length} sections render but ${PLAN.length} are planned — a section nobody planned is decoration, a planned section that does not render is a hole`);
  }

  console.log(`\n  #  ${pad("rendered heading", 34)}${pad("relation", 11)}${pad("shape", 10)}${pad("items", 12)}order`);
  S.forEach((s, i) => {
    const p = PLAN[i] || {};
    const items = p.items === undefined ? "?" : (p.items === s.items ? `${s.items}` : `${s.items}≠${p.items}`);
    console.log(`  ${pad(i, 3)}${pad(s.heading, 34)}${pad(p.relation || "—", 11)}${pad(s.sig, 10)}${pad(items, 12)}${s.order ? s.orderWhy : "none"}`);
  });

  console.log("");
  PLAN.forEach((p, i) => {
    const s = S[i];
    const name = `${i} ${p.label || (s && s.heading) || "(unplanned)"}`;
    const bad = (msg) => { fails.push(`${name} — ${msg}`); console.log(`  FAIL  ${name} — ${msg}`); };
    if (!s) return bad("planned but nothing renders here");
    if (!RELATIONS.includes(p.relation)) return bad(`relation "${p.relation}" is not one of ${RELATIONS.join(", ")}`);
    if (!String(p.why || "").trim()) bad("no reason recorded for the shape — a shape nobody justified is a shape nobody chose");
    if (!String(p.adds || "").trim()) bad("no `adds` recorded — a section that cannot name the one thing it tells the reader that no earlier section did is a repeat; merge it into its neighbour");
    if (p.items !== undefined && p.items !== s.items)
      bad(`plan says ${p.items} items, ${s.items} render — the plan is stale or the section is not what it claims`);
    if (p.relation === "sequence" && !s.order)
      bad("declared a sequence and shows no order signal — no ordinals, no arrows, so it reads as an unordered set");
    if (p.relation === "set" && s.order)
      bad(`declared a set but shows an order signal (${s.orderWhy}) — the layout claims an order the content does not have`);
    if (p.relation === "single" && s.items >= 3)
      bad(`declared a single claim but ${s.items} repeated items render beside it — if one of them is meant to lead, the relation is "dominant", not "single"`);
    if (p.relation === "dominant" && s.items < 2)
      bad(`declared one dominant item with support, but ${s.items} item(s) render — there is nothing for it to dominate`);
    if (p.relation === "comparison" && s.sig.startsWith("c1"))
      bad("declared a comparison and renders in one column — nothing sits beside anything to compare with");
  });

  // Two sections may not tell the reader the same thing. An earlier dry run, 24 Dec 2026:
  // a "solution" section and step 2 of "how it works" both said "read by AI,
  // checked by a person", three rebuilds in a row, and every gate passed. Only
  // the wording is compared here; whether two differently worded rows are the
  // same point is the fresh reader's call, not this gate's.
  const STOP = new Set("a an the and or of to in on for with by is are it its this that as at from into".split(" "));
  const key = (t) => [...new Set(String(t || "").toLowerCase().replace(/[^a-z0-9 ]+/g, " ").split(/\s+/)
    .filter((w) => w && !STOP.has(w)))].sort().join(" ");
  const byAdds = {};
  PLAN.forEach((p, i) => { const k = key(p.adds); if (k) (byAdds[k] = byAdds[k] || []).push(`${i} ${p.label || ""}`.trim()); });
  Object.values(byAdds).filter((r) => r.length > 1).forEach((r) => {
    const msg = `${r.map((x) => `"${x}"`).join(" and ")} say the same thing to the reader — one section per point; merge them`;
    fails.push(msg);
    console.log(`  FAIL  ${msg}`);
  });

  // Two sections that are DIFFERENT things to the reader must not render as the
  // same shape. This is the "one layout doing every job" failure, measured.
  const bySig = {};
  PLAN.forEach((p, i) => {
    if (!S[i] || !RELATIONS.includes(p.relation)) return;
    (bySig[S[i].sig] = bySig[S[i].sig] || []).push({ i, rel: p.relation, label: p.label || S[i].heading });
  });
  Object.entries(bySig).forEach(([sig, rows]) => {
    const rels = new Set(rows.map((r) => r.rel));
    if (rels.size > 1) {
      const msg = `skeleton ${sig} is used for ${[...rels].join(" AND ")} — ${rows.map((r) => `"${r.label}"`).join(", ")}`;
      fails.push(msg);
      console.log(`  FAIL  ${msg}`);
    }
  });

  // ── The section → specimen map ────────────────────────────────────────────
  // A row may name its job, the bench specimen it used, how it holds a picture
  // (holder) and how that picture leaves (seam). With the map written down,
  // each of Jaz's bench rules is a one-line comparison instead of a bespoke
  // check. A row that omits these fields skips the map rules, so older plans
  // stay valid; a picture-led page fills them and the rules bite.
  const HOLDERS = ["none", "ground", "frame", "thumb", "banner", "edge"];
  const SEAM_OK = (v) => /^(fade|wash|seams?[-\s]?\d+)$/i.test(String(v || "").trim());
  const GROUND_FORBIDDEN = ["faq", "quotes", "stats", "logos"];
  const SHARE_POOL = ["features", "use-cases"];
  const jobOf = (p) => String(p.job || "").toLowerCase().trim().replace(/[\s_]+/g, "-");
  const holderOf = (p) => String(p.holder || "").toLowerCase().trim();
  const specOf = (p) => { const s = p.specimen; return (s === undefined || s === null || s === "") ? null : String(s).trim(); };
  const fail = (m) => { fails.push(m); console.log(`  FAIL  ${m}`); };

  // holder vocabulary
  PLAN.forEach((p, i) => {
    if (p.holder !== undefined && !HOLDERS.includes(holderOf(p)))
      fail(`${i} ${p.label || ""} — holder "${p.holder}" is not one of ${HOLDERS.join(" | ")}`);
  });

  // a bench specimen used by two sections, unless both are features/use-cases.
  // This is also what keeps the problem off the features' specimen.
  const bySpec = {};
  PLAN.forEach((p, i) => { const s = specOf(p); if (s) (bySpec[s] = bySpec[s] || []).push({ i, job: jobOf(p), label: p.label || "" }); });
  Object.entries(bySpec).forEach(([s, rows]) => {
    if (rows.length < 2 || rows.every((r) => SHARE_POOL.includes(r.job))) return;
    fail(`bench specimen ${s} is used by ${rows.map((r) => `"${r.i} ${r.label}"`).join(" and ")} — only features and use-cases may share a specimen`);
  });

  // picture grounds: at most three, never two in a row, never behind
  // faq/quotes/stats/logos, and never a hard cut (a ground declares its seam).
  const grounds = PLAN.map((p, i) => ({ i, p })).filter((x) => holderOf(x.p) === "ground");
  if (grounds.length > 3)
    fail(`${grounds.length} picture grounds on the page — three is the measured ceiling; more and they read as one image repeated`);
  for (let i = 1; i < PLAN.length; i++)
    if (holderOf(PLAN[i]) === "ground" && holderOf(PLAN[i - 1]) === "ground")
      fail(`sections ${i - 1} and ${i} are both picture grounds back to back — a clean section belongs between them`);
  grounds.forEach(({ i, p }) => {
    if (GROUND_FORBIDDEN.includes(jobOf(p)))
      fail(`${i} ${p.label || ""} is a "${jobOf(p)}" section on a picture ground — ${GROUND_FORBIDDEN.join("/")} read on a plain ground, not a picture`);
    if (!SEAM_OK(p.seam))
      fail(`${i} ${p.label || ""} is a picture ground with no seam — a ground must leave by fade, wash or a seams specimen, never a hard cut`);
  });

  // Resolved by the driver against the dissection records on disk. A shape with
  // no measured reference behind it is the "use the footer library" failure:
  // the source was named in prose, nothing made anyone measure it, and the part
  // got built from memory. The record has to exist, not just be cited.
  (cfg.sourceFindings || []).forEach((m) => {
    fails.push(m);
    console.log(`  FAIL  ${m}`);
  });
  (cfg.sourceNotes || []).forEach((m) => console.log(`  note   ${m}`));

  // Reported, never failed on: no measured ceiling exists for this yet, and an
  // invented threshold is the thing this harness is for stopping.
  const counts = Object.entries(bySig).map(([sig, r]) => [sig, r.length]).sort((a, b) => b[1] - a[1]);
  if (counts.length) {
    const [sig, n] = counts[0];
    console.log(`\n  note   dominant skeleton ${sig} covers ${n}/${PLAN.length} planned sections ` +
                `(${Math.round((100 * n) / PLAN.length)}%) — no measured ceiling, reported only`);
  }

  if (fails.length) console.log(`\nVERDICT: FAIL — ${fails.length} finding(s)`);
  else console.log(`\nVERDICT: PASS — every section's shape matches what its items are to each other`);
}
