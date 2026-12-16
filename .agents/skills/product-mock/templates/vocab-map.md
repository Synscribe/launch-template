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

- **Decision:** `<IMAGE | NON-IMAGE>` → `ground: <photo | illustration | treated-photo | canvas | null>`
- **Why, from decision-path:** `<is the image the story — a character spend worth
  the one deviation — or does the character come from type + structure, making a
  photo generic stock that wastes it?>`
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

**Non-image has the same test.** If the ground is `null`, the character still lands
on a named technique — a built signature with a craft of its own (tenebrism,
blueprint, data-engraving, a halftone) — AND it must **mean something to the buyer**:
it shows the product's value legibly (an org as a spans-and-layers tree, not an
abstract dot-field), ambient-animated by default, not hover-gated. "Non-image +
plain ground + a layout" is the reskin this file exists to stop.

## 3. What this forbids

- `<the anti-reference's look, from the competitor scan — so no direction drifts
  back into a reskin of it (e.g. "not plek's white-canvas / generic-blue /
  muted-lever analytics template")>`
