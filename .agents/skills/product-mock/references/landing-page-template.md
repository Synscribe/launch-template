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
   after this draws from the bible, so nothing drifts.
   **The bible must be a CONSUMABLE stylesheet/token file the build imports
   (e.g. `bible.css` every page `<link>`s), NOT only a spec page.** If each page
   redeclares its own `:root`/type inline, weight and size drift — that is the
   whole failure the bible prevents. A human-readable spec page can accompany it,
   but the linked token file is what makes the build agentic. Make that spec page
   **living** — render its specimens FROM the token file (link it), so the guide
   can't drift from the build. Worked examples: `shire/brand/an earlier project-bible.css`
   (consumable) + `design-bible.html` (living spec that links it).
3. **Stage 5 · Build** the pages from the templates below, every value pulled
   from the bible, and **each section's shape sourced per-section from Details**.
   The full per-section loop — picker rule, section→source map (nav/footer/features
   have pre-built libraries), the studied **`section-motion-catalogue.md`**, and
   **match both layout AND motion to source** — lives in **`section-build.md`**;
   this is the overview, that is the procedure. In brief:
   - For a section's job, `search_inspirations` with the section's PURPOSE + the
     **industry crossover** (restaurants = hospitality × ops-SaaS); searches are
     free, so discover broad. Pick by RELATION (set / sequence / dominant /
     comparison), `get_inspiration` only the picks, read the evidence, **measure**
     the grammar, rebuild it on the bible with the client's content.
   - **Fill product-UI slots with real product state**, not empty placeholders —
     a small live card of the actual screen (the failure, the live floor, the
     agent asking) beats a dashed square.
   - **Record a manifest** (section → grammar → source id) so the build is
     auditable. Worked example (an earlier project): Problem→editorial rows (Studio X);
     Solution+How-it-works→numbered panels (Decimals); Pricing→light/dark two-card
     (Shotbase); Hero→serif-over-photo (Red Dot).
   - **Judgment, not mechanics:** a `set`/`comparison` section already in the right
     grammar (a clean grid of N peers, two columns) can be KEPT — don't rebuild it
     just to say every section was sourced. Only replace a shape Details clearly
     beats. Decide; don't churn.

---

## Template A · homepage

The eleven-section spine in `homepage-spine.md` (Hero · Social-proof · Problem ·
Agitate · Solution · How-it-works · Benefits · Use-cases · Trust · Pricing ·
Final-CTA), with the banned-device substitutions for slots 02/09/10.

**Use-cases is slot 08** (measured from the kuote and folkfold homepages, which
the bare spine first missed): a grid of cards, one per scenario, each linking to
a `/uses/{slug}` page, placed between Benefits (07) and Trust (09). Relation =
`set` (peers, no order).

**Hero fills the viewport.** The hero section is `min-height:100vh` (accounting for
the nav) — no dead whitespace band above the fold. A hero that sits short in the
middle of a tall empty page reads unfinished (founder, 22 Dec 2026).

**The hero must COMMUNICATE the product, and ANIMATE to do it (founder, 22 Dec
2026).** A stranger should know what the product does in 5 seconds (spine slot 01).
A pretty-but-mute hero fails: a halftone of a dish and a plated-food photo both
looked good and said *nothing* about floor-intelligence. Two rules:
- The visual's **subject must carry the feature**, not just the industry (a dining
  *room being watched* communicates; a *dish* only says "food").
- Prefer a **scripted product scene** that plays the core loop — fernand's model
  (ticket → action → badge); an earlier project: a table sits → timer climbs → flagged →
  "ping Hector?" texts you. Motion that *demonstrates the feature*, not decorative
  drift. Every direction gets one, styled to its register.
- **Style the scene in the bible's colours.** The alert/status hues are brand
  tokens from the design bible, not generic amber/green placeholders (founder,
  22 Dec 2026).

**No section-label eyebrows.** A tracked all-caps kicker that just *names* a
section — especially a numbered `"0X · SECTION NAME"` — is an AI tell; let the
heading carry it. The only acceptable eyebrow is a meaningful positioning line
(e.g. kuote's "For independent P&C insurance agencies"), never a section counter.

## Template B · Landing page (call it `landing-page`)

**One template, two scopes.** A spotlight landing page for a single thing:
- `/features/{slug}` — the **vertical** cut: deep on one product module (Vision,
  Agent, Host, POS…).
- `/uses/{slug}` — the **horizontal** cut: one scenario/segment across modules
  (full-service dining, hibachi & KBBQ, multi-unit, keep-your-POS…).

Same bones, same grammars — only the framing differs, so the agentic build calls
one template (`landing-page`) with a per-page JSON. Measured from kuote `/uses/*`.
**Seven slots, product-UI-led:**

| # | Section | Content | Relation / shape |
|---|---|---|---|
| 1 | **Hero** | headline + sub + primary CTA, and a **built product-UI** visual (not a photo) | dominant |
| 2 | **Outcomes** | 3 stat tiles (the client's allowed metrics) | set |
| 3 | **Problem** | heading + a 3-col **set** of pains (peers, no order signal) | set |
| 4 | **Solution / How-it-works** | a **lead-in heading** that frames the section, then a **sequence of named capability/step rows** (kuote runs 5), each a text column (heading + ~2 bullets) beside its **own built product-UI screen**; a **mid-section CTA band** after an early row | sequence |
| 5 | **FAQ** | the real objections from intake | set |
| 6 | **Closing CTA band** | repeat the value + primary action | single |
| 7 | **Footer** | links + oversized brand wordmark | — |

> **Slot 4 is measured from kuote `/uses/*`, not generalized.** In the DOM it is
> ONE `solution` band: a lead-in heading ("Prepare applications and compare the
> results") then a fixed **sequence of named rows** — on
> `/uses/ai-comparative-rater`: prepare accounts → carrier screens →
> [Book-a-demo band] → unmapped screens → quote review → proposal — each a text
> column beside its own built product-UI screen. It is **not** a generic
> "alternating left/right" strip; that phrasing was invented and flattened the
> real structure (folkfold inherited the flat version). Name the rows and order
> them from the picked reference's measured skeleton, don't default to alternating.

### Data contract — fill every slot, 100% accurate, never fabricate

The `landing-page` template is generated from a per-page JSON (one per slot/field).
The build is agentic, so that JSON is often **partial**. Resolve every missing
field in this order, and never leave a slot empty or invent one:

1. the **page JSON** (authoritative when present);
2. the **org info** (the client's brand/product facts — name, metrics, ICP, POS
   integrations, the boundary/claims);
3. the **product bible** (the org VFS / brand bible — positioning, voice, allowed
   claims);
4. if still unknown → **flag `[DECIDE]`**; do NOT guess a value or write filler.

Design tokens, type and components always come from the **design bible**
(`bible.css`), never the JSON. Every rendered field must trace to one of these
sources — that is what "100% accurate" means: complete AND sourced, no
fabrication. A slot whose content genuinely doesn't exist yet uses the labelled
square placeholder (below), not an invented screen.

### Hard rules for the visuals

- **Product-UI-led, not photo-led.** The hero AND every solution row show a
  **built screen** (the client's own product UI). Imagery appears only as a
  soft, treated **backdrop behind** the cards. Never drop a photo into a slot
  where the reference shows product UI — it looks weird.
- **Un-built micro-UI → a labelled SQUARE placeholder** (dashed border,
  `"<thing> · micro UI — to be built"`), never a faked screen and never a photo
  substituted in. The placeholder keeps the layout correct around it. Worked
  example: `shire/brand/an earlier project-uses.html`.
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
