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

## 3. What this forbids

- `<the anti-reference's look, from the competitor scan — so no direction drifts
  back into a reskin of it (e.g. "not plek's white-canvas / generic-blue /
  muted-lever analytics template")>`
