# Page shapes — the shelf you pick 3–5 genuinely-different directions from

At **stage 2** you owe the founder 3–5 finished directions of their own site
that are **structurally different**, not one page recoloured. This file is the
shelf: the whole-page shapes already measured in this harness, grouped so you
can grab a few that genuinely differ.

**Every row is measured.** Each cites a skeleton file in `dissections/`
(`<slug>.comp.json`, written by `dissect-composition.sh`). Nothing here is from
memory or a screenshot — that is the cardinal rule (`library.md`), and it is
why this shelf can be trusted to make the options differ.

This file names the SHAPES to build from. It does not replace Details: when no
shape here fits the client's world, measure a new site (below) and add it. The
homepage *slots* live in `homepage-spine.md`; the per-section shape discipline
in `page-plan.md`; the feature-by-feature comparison of four homepages in
`dissections/homepage-structures.md`. This is the pick-from catalog none of
those is.

---

## How to pick

1. **Pick across different carry-families** (the groups below). The single
   decision that most changes a page's shape is *what carries it* — built
   product screens, photography, or a long choreographed scroll. Three
   directions from three families start far apart. **A reference earns its place
   by taste first, a clean measured skeleton second** — two measured families
   (dark type-only, one flat loud colour) are NOT on the build-from shelf; they
   read as AI-built and live under *Reads as AI-built* below, to differ from, not
   to pick (founder, 21 Dec 2026).
2. **Never pick both halves of a sibling pair** (the list further down). Two
   sites can carry differently and still share section shapes — picking both
   gives the founder two pages that crop the same.
3. **Then run the gate.** `check-composition.sh` measures your built candidates
   and FAILs if any two share more than half their section shapes (plus: one
   shape over 35% of a page, under 8 sections, one ground family across the
   set). The shelf makes a pass likely; the gate proves it. The gate is the
   standard, not this file.

The codes in the **shapes** column are each section's family signature —
`c<columns><align><repeat-axis>` (align C/L/R, axis h/v, `-` = no repeat). They
are the exact strings the gate compares, shown so you can see two shapes diverge
before you build.

---

## The shelf — shapes to build from

### A · Built product screens carry it
The page is a sequence of the client's own UI, shot after shot. Image-heavy, but
the images are *screens*, not photos. The default for most B2B SaaS.

| Site | One-line shape | Ground | Shapes (signatures) | File |
|---|---|---|---|---|
| **owner-com** | restaurant-software page, screens wall to wall — 77 media across 9 of 10 sections, wide repeat rows (12- and 22-up logo/feature strips) | white | `c1Ch c12Rh c1Lh c22Lh c1L- c9Ch c2R- c2C- c1L- c3Lh` | `owner-com.comp.json` |
| **squareup-restaurants** | POS category page, big screen bands, 55 media; the polished default to beat, not copy | white | `c1L- c2Ch c2Lh×3 c2Ch c6Rh×2 c1Lv c1L- c2C- c2Cv` | `squareup-restaurants.comp.json` |
| **kuote-com** | insurance-SaaS, product window + how-it-works rail + feature grid, 19 media, columns swing 1→6 | warm paper `#f3f0e8` | `c3Ch c2Ch c3Ch c3Ch c2Cv c1L- c2Cv c2Cv c1Lv c2L- c2Ch` | `kuote-com.comp.json` |
| **telli-com** | voice-AI, screens + an interactive call moment, 30 media, serif display (Tiempos) over the UI | warm off-white | `c1C- c1Rv c2L- c3Ch c2L- c2Rh c1Lh c3Ch c1C- c3Cv` | `telli-com.comp.json` |
| **7shifts-com** | restaurant team-ops, fewer heavier bands (6 sections), a handwriting accent face; the only scan site that reveals on scroll | warm | `c1Lv c4Ch c2Ch c1Rv c1Cv c5Cv` | `7shifts-com.comp.json` |
| **trigger-dev** | dark dev-tool craft ceiling — 17 sections, 15 distinct shapes, hero is a video not a screenshot, screens arrive as clips through a long varied page (media only 26%); the dark long-page exemplar the warm rows above lack | near-black `rgb(18,19,23)` | `c1Cm1 c3Cr4h c1C c1Cm1 c6Rr6+hm3+ c1Cr3vm3+ c3Cr3hm3+ c3Cr6+v c3Lr6+v c2Lr5v c1Lr6+hm2 c1Cr3hm3+ c3Cr3v c2Cr4h c3C c4Rr6+v c4Rr6+v` | `trigger-dev.comp.json` |
| **replicate-com** | model-catalogue rhythm — only 5 sections but huge repeat grids (16- and 12-up model cards), big 128px display; few-sections/massive-repetition is a shape the long pages above don't have | white | `c1Lr5hm3+ c16Rr6+hm3+ c12Rr6+hm3+ c2Lr3hm3+ c2Cr6+vm1` | `replicate-com.comp.json` |
| **moderntreasury-com** | restrained fintech — screens used sparingly over an svg grid (media only 17%), 9 sections / 8 distinct, columns to 6; a *quiet* product-UI texture, not screens wall-to-wall | white over a grid svg | `c1Rm1 c1Rr6+h c2Cr4vm3+ c3Cr3h c2Cr4h c3Cr3h c6Rr3hm3+ c1Cr6+v c2Cr4v` | `moderntreasury-com.comp.json` |

Siblings inside this family: **kuote ~ squareup share 67%** — pick one, not both.
Also banked from the refero pass (23 Dec), not promoted to keep the family lean —
reach for them if a build needs the exact texture: `parallel-ai` (17 sec, collage
art + very high section variety), `dope-security` (premium dark, 146px display, 6
bold sections), `fly-io` (10 sec, diagram-led). `fillout-com` measured form-control
heavy (ui 189) — a forms product. Degenerate measurements (Framer/Webflow, no
semantic sections, look unreliable): `tapbots-com`, `wearecollins-com`,
`apify-com`, `klim-co-nz`.

### B · Photography carries it
A real photograph, often full-bleed or behind oversized serif, does the work a
product screen does elsewhere. The page breathes; type is large and set in a
serif.

| Site | One-line shape | Ground | Shapes (signatures) | File |
|---|---|---|---|---|
| **pools-capital** | SaaS hero carried by photography + 104px white serif at −0.025em, then an 18-up strip and mixed rows | warm paper `#f6f5f1` | `c1C- c1Ch c3Cv c3Ch c18Rh c1Rv c2R- c2Cv c4Ch c1Rv c4Cv` | `pools-capital.comp.json` |
| **carbonenewyork-com** | restaurant that dresses itself — 83% serif, four colours, photos dotted through 14 short editorial bands, no cards | cream `#fff9f0` | `c1C- c1C- c1Lv c4Ch c1Cv c1L- c1C- c2L- c1L- c4Ch c1Lv c1C- c1R- c8Ch` | `carbonenewyork-com.comp.json` |

### C · A long choreographed scroll carries it
A tall page where motion, not block count, sets the rhythm — one scripted scene
per section. (Shape alone under-reads these; pair with the `.choreo.md` file.)

| Site | One-line shape | Ground | Shapes (signatures) | File |
|---|---|---|---|---|
| **titan-com** | 19k-tall page, mostly single-column centred with two wide breaks; a 2.59× layout-growth scene and parallax — the shape is quiet because the motion is the design | near-white `#fdfefa` | `c1Ch c1C- c1Ch c1L- c4Ch c1Cv c2R- c1C- c1Cv` | `titan-com.comp.json` + `titan-com.choreo.md` |

---

## Reads as AI-built — differ from these, don't build from them

Two measured shapes sit here, not on the shelf above. They have clean skeletons,
but the founder reads both as AI-generated (21 Dec 2026) — and a reference you
build from has to clear the taste bar first (`jaz-taste-and-type.md`). The
harness already keeps **anti-references** for exactly this (Square is
An earlier project's, Taiga is Altair's); these are the general-purpose pair.

| Shape | Sites | Why it's out | File |
|---|---|---|---|
| **Dark, type-only AI-SaaS** | aipentestagent-com, aihardwareengineer-com | near-black ground, tight grotesk, one accent, almost no imagery — the default look AI reaches for, and the exact thing the taste doc says to clear the floor and then differ from | `aipentestagent-com.comp.json`, `aihardwareengineer-com.comp.json` |
| **One flat loud colour** | remoteoperative-com | a single saturated ground (bright yellow) with bold type — reads as a template, not a brand | `remoteoperative-com.comp.json` |

Keep them measured and on disk: knowing precisely what the AI-default looks like
is how both the eye and the gate catch a direction drifting toward it.

---

## Sibling pairs — measured, don't pick both

The gate fails any two built candidates that share more than half their section
shapes. These shelf sites already do, so don't start two directions from both:

- aipentestagent **~** aihardwareengineer — 67%
- kuote **~** squareup-restaurants — 67%
- carbonenewyork **~** titan — 67% (different carry-family, still mistakable)
- pools-capital **~** titan — 67%
- pools-capital **~** telli — 57%

(100%-overlap pairs involving leica/normcph are not listed — those are partial
reads, see below, not real structural matches.)

A safe trio from the build-from shelf: one product-screen page (A) such as
owner, one photography page (B) such as pools, and the long-scroll page (C,
titan) — three families, and owner~titan / pools stay under the 50% line.

**Spanning families gets you most of the way, but is not enough on its own for a
four- or five-pick.** carbonenewyork (B) and titan (C) are different families and
still 67% alike. So for every pick beyond a trio, check each pair against the list
above, not just that the families differ — the sibling check, not the family
grouping, is what guarantees it.

**Honest limit: with the two AI-looking families struck off, the build-from
shelf is thin** — product screens, two photography pages, one long-scroll — and
one of the product-screen pages (Square) is itself a glossy-default anti-reference.
A genuinely-different 3–5 is hard from this shelf alone right now. The fix is in
*Gaps* below: the high-taste sites the founder actually likes
(editorial / quiet-luxury) are the four whose skeletons didn't segment, so they
can't be picked yet. Getting them measurable is the real next job.

---

## Not usable as whole-page shapes yet

Four sites in `dissections/` returned too few sections to trust as skeletons —
the measurement read the page as 1–4 giant blocks, usually because the layout is
one long editorial/photographic flow the section-splitter can't segment:

- **leica-camera-com** (1 section) — hierarchy from photographic scale alone; a
  real page, but the skeleton read is degenerate.
- **normcph-com** (2), **verkada-com** (3), **teklafabrics-com** (4) — luxury /
  photo-band / commerce layouts; same problem.

Their **type and colour** reads are good and live in their `.md` files and
`library.md` — use those. Do **not** use their shapes to seed a direction or
cite them to the gate; a 1-section master makes the gate excuse a flat
candidate (`check-composition.sh` warns on exactly this). If you want one of
these as a structural start, re-measure it by hand first.

**These four are the priority, not a footnote.** They are the editorial /
quiet-luxury pages whose taste the founder actually wants — the opposite of the
AI-looking pair struck off above. The build-from shelf is thin precisely because
the shapes with the best taste are the ones that didn't segment. Turning Leica /
Norm / Tekla (and Noma, from `library.md`) into usable, hand-measured shapes is
the highest-value way to make the 3–5 directions come out both different *and*
non-generic.

---

## Gaps — shapes the shelf doesn't have

When the client's world needs one of these, measure a new site via Details and
add it here — don't force-fit a shape above:

- A **comparison / pricing-table** page built around a wide side-by-side grid.
- A **docs / changelog** shape (dense left rail + long body).
- A genuine **e-commerce / catalogue** grid (many equal product tiles).
- A **consumer** page carried by screenshots + review cards (app-store register).
- **Type-carries / imageless** (a page where type does the talking, almost no
  imagery). Still a gap, and the refero pass (23 Dec) explains why it's hard to
  fill *on-type*: the clean type-carries exemplars out there are type foundries
  (Klim, Pangram), editorial (Kinfolk, The New Yorker) and brand studios — none
  of them a SaaS product site. Among real SaaS, type-carries is rare because the
  product wants to show its screens. So this stays a deliberate gap: if a client
  genuinely warrants it, measure a foundry/editorial page for the *look* only and
  carry it onto the SaaS spine — don't expect a SaaS exemplar to exist.

---

## Maintenance

Add a site here the same session you measure its skeleton — run
`dissect-composition.sh <url> <slug>`, write the `<slug>.md`, then add one row
above in the family it belongs to, with its signatures and file. The shelf is
only as good as it is current, and a shape cited but not on disk is the exact
"measured not invented" failure the harness exists to prevent.

**23 Dec — refero pass.** Measured 12 on-type SaaS sites surfaced from
refero.design/styles (`klim`, `pangrampangram`, `wearecollins`, `tapbots`,
`trigger-dev`, `replicate-com`, `fillout-com`, `parallel-ai`, `apify-com`,
`moderntreasury-com`, `fly-io`, `dope-security` — all banked as `.comp.json`).
Promoted three to family A (trigger-dev, replicate-com, moderntreasury-com); the
rest noted under A as banked-not-promoted. Finding: nearly every on-type SaaS
site reads as **product-UI carries** — the carry-family where the shelf is
already deep — which is why only family A grew. The thin families (photography,
type-carries, long-scroll) were NOT filled, because SaaS sites rarely do them;
their exemplars are off-type (foundries, editorial, agencies). Don't keep mining
SaaS galleries for those looks — measure an off-type page for the look only.
