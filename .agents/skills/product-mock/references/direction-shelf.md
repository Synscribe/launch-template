# The direction shelf — how the hero VISUAL is made (the four build routes)

A second axis to `page-shapes.md`. That file sorts whole pages by **section
structure** (what carries the page — product screens / photo / long scroll) and
every row is a measured skeleton. This file sorts the **hero visual / craft** by
**how it is physically built**, so a build knows what to actually produce and
what image, if any, to ask the user for.

The picture board (15 real sites, grouped) is `direction-board/index.html` —
open it, don't read codes (founder judges by eye). Live copy published this
session: https://claude.ai/artifact/37j4V48HKbkpAHdNmb1FGn

## The cardinal rule applies here too — classify from the IMAGE, never memory

`page-shapes.md` / `library.md`: *nothing from memory or a screenshot-from-recall.*
For this file the evidence IS the screenshot (technique is a visual read), but the
rule that bites is the same: **pull the live site and look before you categorise
or suggest. Never answer a design call from memory.** Worked failure (22 Dec
2026): categorised folkfold as "product-UI-led" and kuote as "illustration" from
notes — both wrong. One screenshot each fixed it in a single pass (folkfold's hero
is a code character field; kuote is a treated photo under product UI). A wrong
label from recall is the exact thing looking costs ten seconds to avoid. See
`[[look-dont-recall]]`.

## How a direction is SHOWN and PICKED (the artifact ladder)

Corrected after a worked failure (22 Dec 2026): directions were shown as a lo-fi
wireframe (grey boxes) and a premature mockup, and a non-designer couldn't choose —
"they look the same." The design practice separates LOOK from LAYOUT, and the
founder picks the LOOK:

- **Moodboard** — a feeling in images. Vaguest; optional.
- **Style tile** — **palette swatches + the real typefaces at real sizes + a few
  sample components** (button, card, the imagery/craft treatment). *This is the
  artifact the founder picks a direction from* — cheap, built to compare 2–3 side by
  side, BEFORE any page. Font and palette are first-class here, never generic
  defaults.
- **Lo-fi wireframe** — grey boxes, column counts, where images/cards sit (left/
  right, 2-col, grid). STRUCTURE only, no colour/type. The LAYOUT layer; more
  standardised (it follows `homepage-spine.md` + `page-shapes.md`).
- **Mockup** — the picked style tile applied to the wireframe. Finished, built
  LAST. Never build a pixel-perfect mockup before the look is agreed.

**LOOK (style tile) vs LAYOUT (wireframe) are different axes.** The founder chooses
the look from style tiles; layout is a separate, mostly-standard layer; the mockup
combines them at the end. A lo-fi wireframe has no look, so it is NOT a chooser; a
finished mockup is too expensive to make three of before the look is picked.

Known problem this solves (and why the feel-tags exist): stakeholders "lack the
vocabulary to describe typography and colour" (style-tile literature). The feel-tag
map (`direction-tags.md`) + showing exemplars hands the non-designer the words AND
the pictures — that is the fix.

Refs: A List Apart "Style Tiles and How They Work"; Atomic Object "Facilitating
Visual Design Direction with Style Tiles"; Figma/Lucid wireframe-vs-mockup.

## From bible to idea — do THIS before picking a route

The routes below are *execution*. The idea comes first, and it is a reasoning
step over the bible, not a search — the MCP cannot give it to you.

**Decision 0 — the medium, and industry is a strong prior (do this FIRST).**
Before the craft, decide what CARRIES the brand: a real **photograph**, a **made
illustration**, a **code-craft**, or **product-UI**. Industry pushes hard here:
restaurants, food, hospitality, travel, retail, physical-world and lifestyle brands
are **photo-forward** — visitors want the real room, the real food, real faces, and
an abstract code-craft reads cold and wrong on them. Data / dev / infra / abstract
products can carry a code-craft. Wellness / consumer lean photo or illustration.
B2B-SaaS-that-serves-a-physical-world (like a restaurant ops tool) inherits the
physical side's pull toward real imagery. Get this wrong and the craft work is
wasted. (Worked miss, 22 Dec 2026: built an earlier project — a *restaurant* brand — as an
abstract dot-matrix; the right lead is a real dining-room photo with the vision
overlay on it. The idea was fine, the medium was wrong.)

**Real photo vs full illustration — the quick test:**
- The product **watches, acts on, or depicts a real physical space/thing** → real
  photo, and the product UI goes **as an overlay on that photo** (markers on the
  real tables, not a floating dashboard). For this class the hero is often a
  **pinned photo the UI builds onto as you scroll** — the scrollytelling *is* the
  hero (see `retros/an earlier project-run-dec22.md`, `hero-transitions.md`).
- **No real subject worth showing** (abstract software, data, infra, fintech, dev
  tools) → illustration or a code-craft that *constructs* the meaning.
- **Kill test, both ways:** if a real photo would be a generic stock hero that
  says nothing → illustrate. If an illustration would **fake something genuinely
  photographable** (the "yucky" code floor-plan, 22 Dec) → use the photo.

Only after the medium is set, an idea is two choices:

- **Subject** (what the image shows) — pulled from the bible's concrete nouns.
  PE firms → buildings; workforce → people/crowds; reconciliation → a bridge;
  scale → city/scenic.
- **Craft** (the treatment) — pulled from the product's *nature*. Data / census /
  "built from records" → dot-matrix; heritage/human → illustration or a stitched
  render; calm/clinical → a quiet treated photo; developer → halftone.

**Idea = craft × subject.** folkfold = dot-matrix (data) × buildings/bridge
(organisations). kuote = treated photo × a pastoral scene.

### The two ways the imagery earns its place — and the kill rule

A subject is allowed in by EITHER:
1. **Meaning** — it's a metaphor for the product (folkfold's bridge).
2. **Mood** — a *committed, specific* feeling that fits the positioning, with no
   literal link (kuote's pastoral calm for an anxious insurance buyer).

**Kill rule: meaning OR a committed mood — never neither.** A default mesh
gradient fails (neither). "Risograph colours on a plain layout" fails (craft with
no subject). Both halves must trace to a line in the bible.

Reliability, stated honestly: the **meaning** route is reasoning — an agent can do
it and point at *why* it relates. The **mood** route is taste — an agent can
propose a direction but cannot judge whether "warm pastoral" lands versus goes
generic. So mood is proposer-not-decider: always confirm it by showing the
founder the exemplars, never by description. (This is where the planned
**feel-tag map** goes — the founder labels references with a small vocab, so a
future "I want calm" resolves to *their* labelled examples + the traits those
share, not an agent's guess. Not built yet.)

### One deviation — don't turn every knob

Hold every axis at the clean industry floor and spend character on **one** —
usually the craft. A design = mostly-floor + one bold move; that is why it reads
intentional, not busy. The combinatorics that matter are small:
**(which axis carries the character) × (its value) × (the bible's fixed values
on the rest** — type, ground, palette, measured from the pick).

**Coverage is the size of that deviation, and it sets the mood** (founder, 22 Dec
2026). Loudness has TWO knobs: **coverage** (how much the chosen craft fills the page) ×
**contrast/palette** (a mono, low-contrast craft reads minimal even at full
coverage; saturated reads loud). To keep a dominant craft calm, desaturate it. The founder judges **how present
the craft READS**, not its area: *contained* (reads quiet/minimal — e.g.
twenty.com, a full-bleed mono dash-matrix that reads contained only because it's
monochrome), *accent* (craft at the edges, centre clean → calm/warm, e.g.
littlebird.ai), *dominant* (reads loud — saturated full-bleed craft; runcycle,
folkfold). Presence ≠ coverage: a full-but-mono craft reads contained; a small-but-
saturated one reads loud. See `direction-tags.md` for the full model. Dial coverage to move a
direction along the minimalist↔playful spectrum without changing the craft. The
founder's feel/coverage labels on the reference set live in `direction-tags.md`.

### What stage 2 produces from this

3–5 `(subject × craft)` pairs **spread far apart** — differ on route, craft or
subject so no two are siblings — then each is executed via the routes below:
measure a real exemplar for that route, rebuild its grammar on the client's bible
with the client's subject and copy. The exemplar gives the *structure*; the bible
gives every *value*. Same bones, client flesh — never a copy.

## Ground the imagery in the product's real features (founder, 22 Dec 2026)

A hero/section image shouldn't be a generic stock shot — **treat it with the
product's actual features, or pair it with built micro-UI, sourced from the bible.**
Two moves:
- **Overlay** the real feature on a photo — e.g. a single restrained marker on the
  dining photo: "Table 7 · seated 12m · nothing rung in" (an earlier project's silent-table
  feature). One marker, in-palette, AA-legible — Vision visibly reading the floor,
  not decoration.
- **Micro-UI** — a built card of the real product state (the `micro-ui` skill)
  beside the copy, filled from the bible's feature list, not a dashed placeholder.
This makes "the product does the thing the hero promises" literal, and keeps a
photo-forward brand from reading like a generic stock hero.

## Don't fake an illustration in code (founder, 22 Dec 2026)

A route-2 "made illustration" must be a **generated or commissioned image**, handed
over as a brand-aligned prompt (`image-prompts.md` / `[[images-ask-user-brand-prompt]]`).
Do NOT fake illustration with code: a code-drawn floor plan / scene reads **AI** when
the geometry is clean (dot grids, perfect circles) and **amateur** when hand-drawn
(wobble filters) — neither is polished. Worked miss: three code attempts at a
An earlier project "illustration" hero (halftone dish → illegible; clean floor plan → AI;
sketch-filtered plan → yucky). Code crafts that DO work are the banked procedural
grounds (particle field, halftone-as-ground) — not hand-drawn pictures.

## The four routes

| Route | Vocab (style names) | What it depicts | How it's built | Image the user must find / generate | Taste |
|---|---|---|---|---|---|
| **1 · Code field** | stipple · ASCII art · dot-matrix · generative line art | a shape formed from dots/characters/lines — a wordmark, globe, crowd, spiral, radiating light | a script (canvas/WebGL) samples a target shape and draws the marks; brand colour + the shape are the only swaps | **usually none** — it forms from text, a logo or a silhouette. At most a source image to sample. Cheapest. | distinctive |
| **2 · Made illustration** | painterly · gouache · impressionist · (cross-stitch if baked) | an idyllic/meaningful scene — landscape, object | an illustration generated ONCE to a locked style, then placed. Not code, not a live filter. | a **generated illustration** — hand the user a brand-aligned prompt to make one; never stock cliché, never faked | distinctive |
| **3 · Treatment over a photo** | treated bokeh · duotone / posterised · soft-focus macro · **cross-stitch shader** · doodle-over-photo | whatever the source photo shows, transformed | a filter on a real photograph — grade/grain/blur, a two-colour threshold, a stitch shader, or an SVG sketch layer | a **real photo** (brand's own or licensed), chosen for subject. Duotone & cross-stitch need a clean, high-contrast source or it turns to mud. | distinctive (narrower) |
| **4 · Product-UI + gradient** | product screens on a gradient/sky ground | the product itself | CSS gradient behind built product screens | **real product screens** (built as micro-UI, never stock, never invented) | fine for feature/product sections; weak as the sole hero edge |

Rule across all four: **real or properly generated, never fabricated**
(`[[images-ask-user-brand-prompt]]`).

## Where each route already lives in the harness

- **Route 1** code fields → `interactive-grounds.md` (the particle field is this;
  the halftone is a cousin). Build once, bank, reuse.
- **Routes 2 & 3** image asks → `image-prompts.md` (the prompt recipes) +
  `[[images-ask-user-brand-prompt]]` (ask the user with a brand-aligned prompt).
- **Route 4** → `page-shapes.md` family A (product screens carry it) +
  `feature-visual-language.md`.

## Worked examples — our own two sites (understanding, NOT shelf entries)

Never calibrate on this pipeline's own work (`page-shapes.md`), so these are here
to show the routes, not to build from:
- **folkfold** → **Route 1**: the hero is a field of tiny blue digits — a
  code-drawn character field — on warm paper `#f4f3ef` with serif display
  (Petrona). It DOES have a real hero craft.
- **kuote** → **Route 3**: product cards float over a soft, grainy **treated
  photo** backdrop, warm paper `#f3f0e8`. The treatment reads near-painterly,
  which is why it looks "illustration-ish," but it's a graded photo, not a drawn
  illustration.

## How to use it at stage 2

Form the idea first (see *From bible to idea* above), then execute:
pick the hero route that carries the brand's own meaning (route 1 forms their
name; route 2/3 depict something true to them), then take the **section
structure** separately from `page-shapes.md`. Route + structure chosen apart is
how two directions start genuinely far apart instead of one look recoloured.
Group 4 is fine mid-page; don't let it be the only thing the hero does.
