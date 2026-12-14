# The landing-page template — the standard shape every build uses

Two page templates and the flow that fills them. Use on **every** harness
build so output is consistent without a designer in the loop. The homepage
spine lives in `homepage-spine.md`; this file adds the **detail-page template**
(`/uses/{slug}`, `/features/{slug}`) and the **pick → bible → sections** flow.

Benchmark for both: **trykuote.com** (the first site through this harness —
measure it, don't admire it). Its `/uses/*` pages are the worked example.

---

## The flow (stages 2 → 5)

1. **Stage 2 · Direction.** Produce **3–5 FINISHED hero directions of the
   client's own site** (not a competitor sheet, not generated skins). Each is a
   **measured rebuild** of a real reference, a genuinely different STRUCTURE
   (not the same idea reskinned), image-led, taste-gated. The founder picks one
   by gut. See `jaz-taste-and-type.md` for what "good" means and the gates.
   - Source references from **Details MCP**, anchored on the **industry
     crossover** (`relatedIndustries` = SaaS × the client's world), several
     queries spanning style hypotheses, filtered for image/video-led + distinct
     structure. (`details` MCP: `search_inspirations` is free; only
     `get_inspiration` costs a credit — discover broad, pay on the picks.)
2. **Stage 3 · Design bible.** Derive ONE source of truth from the pick:
   colour tokens · the full type scale with tracking · buttons · the client's
   product-UI component(s) · the image-treatment recipe · motion. Every section
   after this draws from the bible, so nothing drifts. Worked example:
   `shire/brand/design-bible.html`.
3. **Stage 5 · Build** the pages from the templates below, each section's
   layout + transitions sourced **per section** from Details, every value
   pulled from the bible.

---

## Template A · homepage

The ten-section spine in `homepage-spine.md` (Hero · Social-proof · Problem ·
Agitate · Solution · How-it-works · Benefits · Trust · Pricing · Final-CTA),
with the banned-device substitutions for slots 02/08/09.

**Add a Use-cases set** (measured from the kuote homepage, which the bare spine
missed): a grid of cards each linking to a `/uses/{slug}` page, placed between
Benefits (07) and Trust (08). Relation = `set` (peers, no order).

**No section-label eyebrows.** A tracked all-caps kicker that just *names* a
section — especially a numbered `"0X · SECTION NAME"` — is an AI tell; let the
heading carry it. The only acceptable eyebrow is a meaningful positioning line
(e.g. kuote's "For independent P&C insurance agencies"), never a section counter.

## Template B · detail page (`/uses/{slug}`, `/features/{slug}`)

Measured from kuote `/uses/*`. **Seven slots, product-UI-led:**

| # | Section | Content | Relation / shape |
|---|---|---|---|
| 1 | **Hero** | headline + sub + primary CTA, and a **built product-UI** visual (not a photo) | dominant |
| 2 | **Outcomes** | 3 stat tiles (the client's allowed metrics) | set |
| 3 | **Problem** | heading + a 3-col **set** of pains (peers, no order signal) | set |
| 4 | **Solution / How-it-works** | **alternating text + product-UI rows** (left/right/left…), each a capability/step with its own built screen; a **mid-section CTA band** dropped in | sequence |
| 5 | **FAQ** | the real objections from intake | set |
| 6 | **Closing CTA band** | repeat the value + primary action | single |
| 7 | **Footer** | links + oversized brand wordmark | — |

### Hard rules for the visuals

- **Product-UI-led, not photo-led.** The hero AND every solution row show a
  **built screen** (the client's own product UI). Imagery appears only as a
  soft, treated **backdrop behind** the cards. Never drop a photo into a slot
  where the reference shows product UI — it looks weird.
- **Un-built micro-UI → a labelled SQUARE placeholder** (dashed border,
  `"<thing> · micro UI — to be built"`), never a faked screen and never a photo
  substituted in. The placeholder keeps the layout correct around it. Worked
  example: `shire/brand/peekshifts-uses.html`.
- **Every photo is treated** (scrim/gradient/grain/lower-contrast) so text
  clears AA — see `jaz-taste-and-type.md`.
- **CTA law:** repeat the primary CTA mid-page (after the walkthrough earns it)
  AND at the close — not only header + footer. (kuote carried header+close only
  and that was logged as a gap.)

### What drives each section's shape

Per section, pick the **relation** (set / sequence / comparison / dominant /
single) from the content, THEN source a measured shape for it from Details /
`build-sources.md` and dissect it — never reuse one shape for every section.
See `page-plan.md` (the relation→shape discipline) — this template names the
slots; the page-plan names what each slot's items ARE to each other.
