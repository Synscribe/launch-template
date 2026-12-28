# Vocabulary map — <company>

Stage 2, **after `brand/decision-path.md` and before any direction is built.**
This is the DESIGN decision the directions execute — not paint. Each row cites
`decision-path.md` (the reader's three device lines) and picks from
`references/style-vocabulary.md` (the measured technique library — sourced from
the EF "visual cores" board + the 50-design-styles reference). **A direction that
is not one of these vocabularies is a reskin, not a design** — which is the exact
failure this file exists to stop (four palette/font variants of one skeleton).

Gated: `stage-gate.sh` will not let Stage 2 reach the pick until this file is
filled. The order is linear — decision-path → **this** → directions → pick.

## 1. The ground — image or non-image (decide FIRST)

- **Decision:** `<IMAGE | NON-IMAGE>` → `ground: <photo | illustration | treated-photo | canvas/interactive>`
- **There is NO null ground. Ever.** (founder, 23 Dec) "Non-image" means **no
  photo** — it does NOT mean no visual. A non-image direction still has a real,
  built ground: an **illustration**, a **treated-photo**, or a **canvas/interactive
  shader** (`interactive-grounds.md`). A plain typographic page on flat paper is
  the blandest possible output and reads as AI — that is the exact mistake that
  made an earlier dry run's directions generic (ground was collapsed to null, media 0%,
  nothing real to look at). If you catch yourself choosing "no visual", you have
  not finished the decision — pick the built ground.
- **No asset supplied? SOURCE one online first — don't default to plain.** If the
  founder hasn't supplied art/illustration/photography, find a real stylised image
  to build on *before* you build the direction: found art, an illustration, a
  stylised or treated photo (e.g. an Unsplash shot run through a wash/grain/
  duotone). A real sourced-and-treated image beats a flat field every time.
  **Never fabricate a product screenshot or pass stock off as the client's own** —
  a sourced ground is a treated *backdrop*, labelled as a stand-in until the
  founder supplies the real asset (`images-ask-user-brand-prompt`), swapped into
  the same `--ground` slot later.
- **Why, from decision-path:** `<is the image the story — a character spend worth
  the one deviation — or does the character come from type + structure, making a
  photo generic stock that wastes it? Either way the ground is BUILT, never empty.>`
- Source: `decision-path.md` §"what the devices must do" + `jaz-taste-and-type.md`
  rule 10 (art-as-ground). If IMAGE → the prompt is produced per
  `references/image-prompts.md` at Stage 3; if interactive → `interactive-grounds.md`.

## 2. The vocabulary — technique × mood (the ONE character spend)

Pick one grammar per direction (3–5 total). Each must be a **different STRUCTURE**,
not the same layout recoloured. Name it as technique × mood, trace it to the
library, and say which device line (from decision-path) it carries.

| Direction | Vocabulary (technique × mood) | from style-vocabulary.md (tier/row) | the ONE deviation (where character is spent) | which device line it carries |
|---|---|---|---|---|
| A | `<e.g. Modular/Luxury Typography × Light Academia>` | `<row>` | `<e.g. typography is the layout>` | `<decision-path device line>` |
| B | `<e.g. Utilitarian × Tenebrism>` | `<row>` | `<e.g. one lit subject on near-black>` | `<line>` |
| C | `<e.g. Bento/Modular × Utilitarian>` | `<row>` | `<e.g. compartmented density>` | `<line>` |

### What counts as a vocabulary — technique × mood (worked examples)

A vocabulary names a **visual craft (technique)** and a **register (mood)**, both
traceable to `style-vocabulary.md`. **"Image / non-image" is the ground decision,
not a style. A layout (bento, split, grid) is composition, not a style.** If you
cannot name a technique AND a mood, you have a reskin, not a design — stop and pick
a real one.

| Site | Technique (the craft) | Mood (the register) | Ground | How the character is spent |
|---|---|---|---|---|
| trajectory.ai | full-bleed **painterly illustration** (airbrushed, grain, sparkle) | ethereal pastel / romantic-celestial (Luminism) | image — a generated painting | the whole ground IS the painting; a cartographic motif (a pen charting a course) carries the concept; type sits quiet and light on it |
| getnudge.info | **etched / engraved illustration** (sepia crosshatch) | warm humanist / Light Academia (Renaissance ref) | image — illustration, restrained | a classical gesture (two hands) as an engraving, sitting LOW and fading up into warm paper (rule 10), clean grotesk in the space above |

Both are the IMAGE route — but "image" says nothing; the **technique × mood** is
what makes a dreamy *painting* unmistakable from a sepia *engraving*. One is a
Painting, the other an Engraving; "a bento grid" is neither. Name the craft and the
register, or it is not a vocabulary.

### An illustration is ART — it carries the FEELING, never the mechanism (founder, 23 Dec)

The illustration references prove what the connection to the product is, and what
it is NOT. **trajectory.ai** — a dreamy pastel sky with a pen charting a course
(aspiration). **getnudge.info** — two hands reaching, Creation-of-Adam style
(human care). **corridoradvisors.com** — a calm dusk meadow for a *stressful*
insurance product (relief: "we handle it"). Each connects to the product by
**mood** and at most **one soft symbolic nod** — none diagrams how the product
works, none draws the product's objects.

So an illustration ground is **a genuine piece of art with a point of view and a
register that fits the brand**, chosen to make the buyer *feel* what the product
gives them (calm, order, trust, confidence out of a mess). You feel it; you don't
read it. Two things that are NOT illustration and keep getting built instead:

- **The mechanism diagram** — threads / nodes / arrows showing how the product
  works. That is an infographic, not art. (An earlier dry run's "threads from chaos to a
  ledger" idea was this trap.)
- **The literal noun** — a document tool → a drawing of documents; a restaurant →
  a drawing of a dining room. On-the-nose, the earlier project trap. (Another dry run's
  "engraving of a stack of tax forms" was this trap — and a copy of getnudge's
  style on top of it.)

Derive the art for THIS brand's feeling; don't copy a reference's style, and
don't draw the product. Sourced or generated, it must read as art, not a schematic
and not a stock photo.

**WHICH art specifically → `references/art-direction.md`.** It carries the method
(feeling → register → an outward subject → a style) and a **shelf of real art
styles to pick from** — the font-roster equivalent, so you choose a style instead
of defaulting to the one you've seen most. The style is anchored to the Stage-1
**out-of-category scan** (that scan's job is where the character comes from). A
treated-photo ground is held to the same test: the SUBJECT must not be the
product's noun and the register must fit the brand — a duotone on a stock photo of
documents is still the noun (an earlier dry run, direction C).

**Non-image has the same test.** A non-image ground is still a **built ground**
(illustration, treated-photo, or canvas/shader) — never empty. The character lands
on a named technique with a craft of its own (tenebrism, blueprint, data-engraving,
a halftone, a shader field) — AND it must **mean something to the buyer**: it shows
the product's value legibly (an org as a spans-and-layers tree, or a document
resolving into a clean source-linked spread — not an abstract dot-field),
ambient-animated by default, not hover-gated. "Non-image + plain flat ground + a
layout" is exactly the reskin this file exists to stop, and it has no null escape:
there is always a built ground.

## 2b. The per-direction LOOK spec — type, palette, ground (so directions build from a spec, not defaults)

**This moved into Stage 2 (founder, 23 Dec):** the directions can't be "finished"
if their type and palette only get decided in Stage 3 — that vacuum is what makes
an agent reach for Fraunces / Space Grotesk / a flat ground (an earlier dry run's miss).
Fill this before building each direction; Stage 3 **inherits and formalizes** these
from the pick, it does not re-invent them.

| Direction | Typeface (serif + sans, from `type-system.md` ONLY) | Weights (300–400, no bold) | Tracking (tightens with size — `jaz-taste-and-type.md` curve) | Ground colour + ink + ONE accent | Ground treatment (built — illustration / treated-photo / canvas-shader, never flat) | Hero signature object |
|---|---|---|---|---|---|---|
| A | `<e.g. Petrona + Inter>` | `<300/400>` | `<display −0.04em … body −0.019em>` | `<ground / ink / accent, provisional>` | `<the built ground>` | `<the one real thing the hero shows>` |
| B | `<a DIFFERENT roster pairing — you may vary serif/sans across the 3>` | | | | | |
| C | `<a DIFFERENT roster pairing>` | | | | | |

**The three rows MUST differ by material, not just by mood label** (founder, 23
Dec — otherwise isolated builders each reach for the same default and you get one
page three times): across A/B/C the **typeface must differ**, the **ground medium
must differ** (e.g. one illustration, one treated-photo, one shader/canvas — never
three of the same, never three flat), and the **hero signature must differ**. If
two rows share face + ground medium, that is one direction twice — redo the row.

Gated at build: `check-fonts.sh <url>` fails any direction using a face off the
roster, a weight over 400, or a display size with no tightened tracking.
`check-composition.sh` fails the SET if the directions don't differ (shared face,
shared ground colour, or all-flat grounds). `check-ai-tells.sh <url>` + the eye
catch a flat ground and the cliché kit.

## 3. What this forbids

- `<the anti-reference's look, from the competitor scan — so no direction drifts
  back into a reskin of it (e.g. "not plek's white-canvas / generic-blue /
  muted-lever analytics template")>`
- **The AI starter-pack kit — forbidden on every direction** (these read as
  generated even when the gates pass; it is an earlier dry run's miss): mono-uppercase
  eyebrows over every heading; a left-headline + a little fake "product card"
  hero; the generic 3-up stat/benefit row; a bento of rounded cards on grey; a
  metronomic stack of same-height sections. A real direction has a **dominant
  hero or a full-bleed break**, a **built ground**, and a signature that is the
  **real product surface**, not a toy table.
