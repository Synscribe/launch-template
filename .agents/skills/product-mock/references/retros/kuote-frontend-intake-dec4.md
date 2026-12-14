# Kuote front-end session → harness intake (3–4 Dec 2026)

Consolidated from the kuote build sessions (homepage one-story pass through
the blog/hub/feature-page passes). Every item is something the founder hit or
an instrument caught; each carries a STATUS: **SHIPPED** (already in an
instrument or skill), **TODO-GATE** (should become a check), or **RULE**
(doctrine for the skill text, no automation yet).

---

## 1 · Gates

### 1.1 Card height under animation — SHIPPED
`audit-visual-family.js` samples every cell's first PAINTED root at FOUR loop
phases (0 / +700 / +1300 / +2100 ms) and fails on >2px height drift. Origin:
FieldRow's waiting skeleton was shorter than its filled value, so portal
windows grew as fields landed. Corollary rule: every swap slot reserves its
tallest state's box (the fix was `minHeight` on the value line).
NOTE: `scripts/CHECKS.md` still describes the old two-beat stage check —
updated alongside this intake.

### 1.2 Token existence — SHIPPED (`scripts/check-tokens.sh`, 4 Dec)
`--k-inset` was referenced by half the visual family and **defined in no
stylesheet** — every inset surface rendered transparent for days (invisible
portal inputs, pale skeletons). Two independent build agents found it the
same hour. Gate: collect every `var(--…)` in the visual components, resolve
each against the token sheet(s), fail on unresolved names. Cheap static grep;
no browser needed. (The conformance check's `scopeVar` probe only catches a
whole scope dying, not one missing token.)

### 1.3 Painted-extent stage floor — SHIPPED (`scripts/stage-floor.sh`, 4 Dec)
"How short can the stage go without clipping?" is measurable, not a taste
call: for each cell take min-top/max-bottom of PAINTED descendants (skip
transparent layout wrappers — they stretch and lie) across four phases; the
floor is the max + stage padding. Kuote family: tallest content 452px
(client-proposal) → 520px hub stage vs the 600px default. Probe:
`kuote/.recovery/stage-min.js` — promote into `scripts/` when next needed.
The painted-only filter matters: with wrappers included every cell reads
exactly the stage height.

### 1.4 Second-ground detector — SHIPPED (`scripts/check-single-ground.sh`, 4 Dec)
The double-border returned (PortalPrefill rendered its own `PhotoGround`
inside `VisualFrame`'s). The stage contract says the frame owns the ground —
so gate it: grep visuals for `PhotoGround` imports outside `_kit`/`_surface`,
fail on any hit. One-line check, catches the family's most-repeated defect.

### 1.5 First-visual uniqueness ("the twins") — SHIPPED (`scripts/check-lead-visuals.sh`, 4 Dec)
Eight of thirteen use-case pages led with the same hero visual, so any two
adjacent hub cards twinned. Gate: across a directory's items, warn when
neighbours share a `visualId`, fail when >⅓ of leads are identical.

---

## 2 · Hard rules (skill doctrine)

### 2.1 A reusable component owns its own CSS
The CTA banner's button classes lived in `kuote-page.css`; on every page that
didn't import that sheet the button rendered as bare text ("is it a different
variation?"). Rule: anything rendered on more than one page imports its own
stylesheet; a page sheet styles that page only.

### 2.2 Page-level element selectors leak into embedded components
`section { padding: 80px 0 }` + a component whose root is `<section>` =
80px of dead ground inside the map panel that no component file explains.
Rule: page sheets never style bare elements beyond the reset, OR embedded
components use neutral roots. When an unexplained gap appears, check the
computed padding of the ROOT first (`getComputedStyle(el).padding`), not the
children.
8 Dec follow-up: the leak crosses ROUTES, not just components. Next.js keeps
a visited route's CSS loaded across client-side navigation, so the homepage's
bare `section{padding:128px 0}` padded every hub section on home→/uses until
a hard refresh (the founder's "fixed after refresh" flip-flops — spacing and
font weight — were all this). Fix: prefix the page sheet's element rules with
`:where(.page-root)` — scoped, but zero specificity, so the sheet's internal
cascade is untouched (a plain `.page-root a` prefix out-ranked `.btn-p` and
turned the hero button ink-on-forest). Symptom signature: correct on hard
refresh, wrong after client nav (or vice versa) ⇒ grep the previous route's
sheet for bare element selectors.

### 2.3 Zoom-plate arithmetic, not eyeballing
A fixed-stage visual in a card well: `zoom = cardInnerWidth / stageWidth`
(e.g. 301/480 = .627), recomputed per breakpoint. Two traps:
- a flex well makes the visual's wrapper a flex ITEM that shrink-wraps to
  content → ragged widths across cards; pin `well > div { width: 100% }`.
- radius nesting: the stage's corner × zoom must sit INSIDE the card's
  corner (inner 26×.652 ≈ 17 < outer 20 ✓; the earlier 16-outer/16.4-inner
  read backwards and the founder caught it by eye).

### 2.4 Rect math lies around pinned sections and mid-reveal
Gap probes across a ScrollTrigger-pinned section report 0/32px where the eye
sees correct spacing; reveal animations mid-flight report 80px of phantom
padding. Rule: settle ≥3s before measuring; measure painted extents, not
wrapper boxes; for seams flanking a pinned section, screenshot and eyeball.

### 2.5 CSS wire drawing
`stroke-dasharray` must be ≥ the longest path or the dash pattern repeats as
floating segments mid-air ("the animation is very broken"). Use one dash that
covers the whole path (or measure per path). Geometry: a cascade (node→row,
row→row, columnar) beats a fan whenever wires would cross a row of pills.
Hero scenes: arrive-once-and-stay beats looping fade cycles (loops read as
flicker in stills); full build ≤ ~2.5s.

### 2.6 Finale hierarchy in a pinned act
When a story's final object lands, everything that fed it RECEDES (opacity
~.45, slight settle) — one foreground object. And when an overlay replaces a
layer (grid over folded portals), fade the replaced layer OUT; it will show
through the moment the overlay itself recedes.

### 2.7 Optional sub-elements reserve their slot
A stat whose meter is absent must keep the meter's box (`visibility:
hidden`, never `display: none`) or the labels across the row misalign.

### 2.8 No global ch-clamps on headings
A global `h2 { max-width: 24ch }` wrapped five-word headings absurdly
("so unnecessary"). Clamp per instance where a given heading needs it.

### 2.9 Rhythm numbers that survived the founder
Section pulse 128px (seams read 176–256). Hairline dividers between sections:
rejected outright. Hairline-per-column (border-top over each item): rejected
twice — numbered `01/02/03` eyebrows or drawn marks carry the device instead.
In-section: h2 margin-bottom 24px; banner never hugs content (64px+).

### 2.10 OG-artwork covers display at 1.91:1
1200×630 covers cropped into 16:9 read as "zoomed in". Show CMS/OG covers at
their native ratio; never crop artwork that contains set type.

---

## 3 · Mechanisms for the pattern library

- **Ground rotation without repeats**: `pickCtaGround(page, slot)` — hash the
  page key for the start index, `1 + hash % (n-1)` as a coprime step; same
  design, rotating photograph, no repeat within a page. (kuote
  `src/content/cta-banners.ts`.)
- **Facet-id content pipeline**: content JSON names a facet id per feature
  block; a static map resolves facet → visual component; hubs, routes,
  sitemaps and galleries then populate with zero wiring per page. Import
  scripts normalise brand casing and the supplied-figure set on the way in
  (`kuote/.recovery/import-features.py`).
- **Cover-led index card** (reglyr.com/blog): the image IS the card (radius
  18, family cast); chip + title + 2-line clamped description sit below on
  the paper. Text tabs with an underline, not pill buttons; search as a
  quiet rule, not a box.
- **Hub hero scene**: two-column hero (copy left, scene right on a ground
  panel) where the scene is a purpose-built CSS cascade, not a reused
  micro-UI; wires draw once, pills arrive once.
- **Measured stage shortening**: per-surface `--kuote-stage-h` from the
  painted-extent floor (§1.3) — the stage stays one fixed box per page,
  shorter where the surface demands it.

---

## 4 · Pipelines

### 4.1 Ground baking (shader → static files)
The ICM treatment now bakes for static surfaces: load the shader source
(strip `import`/`export`, inline the cpu fallback), indirect-eval it in a
page, `mountGround` onto a canvas per raw at ≤1920w, `toDataURL(jpeg, .9)`.
dev-browser's QuickJS sandbox has **no `require` and no module imports** —
pass the shader source as a string from a wrapper, and ship the bytes out as
base64 on stdout for a python step to decode. Scripts:
`kuote/.recovery/bake-grounds.js` (template) + `bake-run.js` (generated) +
the decode step in the session log. Re-run whenever a raw ground changes.

### 4.2 Content import discipline
Imported copy gets the same sweeps as authored copy: brand casing
(`\bkuote\b` → `Kuote`, prose only — never identifiers/paths), figure set
("30+"/"over 30" → "roughly 30"), and a numeric-token scan whose output a
human reads (the one survivor, "a 1% wind and hail deductible", was a
sanctioned illustrative value, not a metric).

---

## 5 · Process traps (for the next agent, any repo)

- **Guarded CSS appends lie.** `if selector not in file: append` silently
  no-ops when the selector exists for another purpose (`.results { padding:
  0 }` ate two spacing fixes). Grep the selector FIRST and patch the real
  rule.
- **Unconditional success prints lie.** A patch script that prints "done"
  whether or not `str.replace` matched has not told you anything — assert
  the anchor, or print the match count.
- **The favicon and `siteConfig.name` are brand surfaces too** — both
  carried the pre-rebrand palette/casing long after the pages were swept.
- Brand casing REVERSED 4 Dec: **Kuote** capital-K in all prose, everywhere;
  identifiers/paths/classes stay lowercase; the drawn wordmark is the
  logotype and is exempt. (Reverses the earlier all-lowercase rule; see
  kuote AGENTS.md.)

---

Follow-up, same day: the founder instituted the **shared design system**
doctrine — one token home, canonical CTA/card parents, the radius-nesting
laws, a guide route that imports the real components, migrate-then-delete.
It generalises §1.2, §2.1, §2.3 and §2.7 above; the binding text and the
kuote duplication audit live in `../design-system.md`.
