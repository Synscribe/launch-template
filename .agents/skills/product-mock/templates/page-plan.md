# Page plan — <route>

Copy this to the client tree as `brand/page-plan.md`, one file per route, and
write it **before any section is built**. `scripts/check-page-plan.sh` reads the
JSON twin of this table (`gates/page-plan.json`) and grades the rendered page
against it.

**Why this file exists.** A founder reviewing a finished home page said the
layout "isn't intentional or doesn't make sense for a user", and was right in a
way no other gate could see. Every section on that page was a label, a heading
and a white card — whatever was inside it: four independent symptoms, a
three-step mechanism, a five-module catalogue, a two-plan comparison. One shape
doing every job. In two places the shape actively contradicted the copy: a
section headed *"Five pieces. Start with one."* rendered as 01/02/03/04/05
stacked in order, which reads as *do all five, in this sequence*.

A section's shape is a **claim about how its items relate**. A divided stack
says these follow one another. Columns side by side say compare these. Tiles of
unequal size say these are all true at once, and this one matters most. When the
shape gets picked before anyone decides what the items are to each other, the
page makes claims that are not true of its own content.

---

## The argument, before the sections

Write this first. Intake derived the offer, the ICP, the one primary action and
the top objections; this is where they become a page. If a reader cannot get
from the top of this list to the bottom and know what to do, the sections will
not save it.

| Step | What the reader needs here | From intake |
|---|---|---|
| 1 | | |
| 2 | | |
| … | | |

**Order check:** proof may not appear before the claim it proves. A logo wall,
a figure or a testimonial above the problem statement is the commonest form of
this, and it reads as being sold something before knowing what it is.

## The sections

One row per section, **in render order**. Every row needs a `why`; a shape
nobody justified is a shape nobody chose.

| # | Section | Adds | Items | Relation | Shape | Why that shape | Measured from |
|---|---|---|---|---|---|---|---|
| 0 | | | | | | | |
| 1 | | | | | | | |

**Adds** is the one thing this section tells the reader that no earlier section
did, in one plain line. Write it before the shape. If the line for a section
reads like the line for another, they are one section: merge them and record
the merge. The gate fails a row with no `adds` and two rows with the same one.
It compares wording only, so read the column top to bottom yourself as well.

Four repeats to look for while filling it, all found by the first section read
(`read-sections.sh`, stage 6) on a page whose plan had passed this gate:
the same offer in a mid-page banner, a getting-started section and the closing
banner; a figures row and a quote proving the same claim; a use-case card that
re-explains a product section; one line closing two sections. The rules are in
`references/homepage-spine.md`.

This column exists because of one page (an earlier dry run, 24 Dec 2026). The homepage spine
lists "solution" and "how it works" as two slots. The build filled both. The
solution section said *read by AI, checked by a person, linked to its source*.
Step 2 of how it works said the same. The founder asked "what's the difference
between the two sections" after three rebuilds of the first one, and there was
none. A slot in the spine is a job the page must do, not a section it must have.

**Measured from** is the dissection record the shape came from, and the gate
checks the file is really there. Citing a record that does not exist counts as
citing none. If a section genuinely had no reference, write `none` and say why
in `sourceWhy` — a stated decision, not a blank.

The gate counts items as the largest set of same-shaped siblings in the
section. That is right for a stack of tiles and wrong for a two-column
comparison whose columns each hold five rows — there it counts the rows. When
the automatic read is not the thing being related, name the items with
`itemSelector` in the JSON twin.

### The five relations

These are words about **content**, not design. They transfer between clients.
The shapes never do — those come from this project's own dissected references,
and two companies through this harness should reach different shapes for the
same relation.

- **set** — peers, no order between them, often of unequal importance.
  *Four symptoms. Five modules. Four guarantees.*
  Must NOT carry an order signal: no numbering, no arrows.
- **sequence** — each item genuinely leads to the next.
  *Connect, watch, act.*
  Must carry an order signal. Which signal is this project's choice.
- **comparison** — the reader's job here is to choose or contrast.
  *Two doors. Two plans.*
  Cannot render in one column; nothing sits beside anything otherwise.
- **dominant** — one item leads and the rest are support or evidence for it.
  *A claim with a live reading under it.*
  Needs at least two items, or there is nothing to dominate.
- **single** — one claim, nothing beside it.
  *The final ask.*
  Three or more repeated items means this is a different relation.

If none of the five fits, say so in `brand/direction.md` and name what the
content actually is. Do not force it; a sixth relation that recurs across
clients belongs in the skill, and one that does not belongs in the project.

### Where the shapes come from

A gallery with no dissections behind it is not a library. `footer.design` was
named in the skill from the start, and `references/dissections/` held 12 `nav`
records and zero `footer` records — so "use the footer library for reference"
resolved to browsing, glancing and building from memory, and the footer that
came out had a 216px wordmark, three content-width columns, a column holding
one link and a 0px gap between links: every number a browser default. **The
`source` column is what stops that.** Name the record, and the gate checks it
exists.

Not from this file, and not from the skill. Per section: search the reference
sources in `references/build-sources.md` for that section's **job** — a problem
section and a capability section are different jobs and the catalogues index by
visual type, not by job, so search accordingly — dissect the one that is picked
with `scripts/dissect-composition.sh`, and bank it in
`references/dissections/`. The catalogue grows per project; the skill stays
empty of shapes.

## The picture map — specimen, holder, seam

A second table, keyed by the same `#`, records what each section is built from
and how it carries a picture. Its JSON-twin fields are `job`, `specimen`,
`holder`, `seam`. `scripts/check-page-plan.sh` reads them and runs Jaz's bench
rules as plain comparisons.

| # | Job | Specimen | Holder | Seam |
|---|---|---|---|---|
| 0 | | | | |
| 1 | | | | |

- **job** — what the section is for: `problem`, `features`, `use-cases`, `trust`,
  `faq`, `quotes`, `stats`, `logos`, `how`, `cta`, … The rules key off this.
- **specimen** — the bench specimen the section was built from (its number).
- **holder** — how the section holds a picture: `none | ground | frame | thumb |
  banner | edge`. `ground` is a full-bleed picture behind the whole section.
- **seam** — how a ground leaves at its bottom edge: `fade`, `wash`, or a seams
  specimen (`seams-72`). Never a hard cut.

The rules the gate runs over this map:
- A specimen may not be reused by two sections — **only features and use-cases
  may share one**, so the problem never lands on the features' specimen.
- At most **three** picture grounds on a page; never **two grounds in a row**;
  never a ground behind **faq / quotes / stats / logos**; every ground names a
  **seam**.

Leave the fields off a section that uses no picture and the map rules pass it
by. `pick-sections.sh` fills them; the gate catches a hand-built page that
skipped the picker.

## Open

Anything this plan could not settle, so the build does not quietly settle it.

-
