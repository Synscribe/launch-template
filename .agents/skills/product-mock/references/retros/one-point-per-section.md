# One point per section — how we got there (24 Dec 2026)

Context for anyone who meets these rules without the conversation behind them.
It covers seven commits on `feat/launch-readiness`: `3a5623c`, `071af79`,
`1ac73eb`, `6d5da48`, `5245160`, `f60c51b`, and the one that adds this file.
The client is written as "an earlier dry run" on purpose, so a fresh dry run of
the same company does not find its homework done.

## 1. What happened on the page

The dry run reached stage 5 and built the homepage from the eleven-slot spine.
The spine listed **05 Solution** and **06 How it works** as two slots, so the
build made two sections.

- The solution section said: read by AI, checked by a person, each figure
  linked to its source.
- Step 2 of how it works said the same thing.

The founder's comments, in order:

1. "i wonder if this is not clear cause it lacks context or words to explain?
   but also will it be repetitive with the section below?"
2. "are the sections similar?" The builder answered that they were different.
   That answer was wrong, and it was given without looking.
3. After a third rebuild of the solution section (two tables, then traced
   steps, then one annotated row): "oh that looks really terrible... whats the
   difference between the 2 sections"

There was no difference. Every gate had passed through all three rebuilds. The
builder kept restyling the weaker section when the right move was to merge it.

## 2. First conclusion: one section, one point

The two sections were merged. The founder then asked for the general lesson to
go into the harness "such that there are no repetitive sections".

- `check-page-plan.sh` now needs an `adds` line per section: the one thing it
  tells the reader that no earlier section did. A row without one fails. Two
  rows with the same one fail.
- The spine says a slot is a job the page must do, not a section it must have.

The gate compares the builder's wording only. Two rows worded differently pass.
That limit is why the section read exists (part 5).

## 3. Second conclusion: the solution is a heading

The founder asked whether solution and how-it-works differ in their visuals on
real sites, and said to look. Eight homepages were opened and screenshotted the
same day:

| Site | What it runs |
|---|---|
| kuote | one section: the claim is the heading, one held stage plays six steps |
| littlebird | one section: text and a quote left, product cards right |
| telli | one section: four tabs and feature tiles |
| cal.com | one section: a before/after heading, three step tabs, one picture |
| 1password | no how-it-works: a claim heading, then product tiles |
| stripe | no how-it-works: a one-sentence claim, then product tiles |
| supabase | no solution section: the hero is the solution, tiles follow |
| folkfold | two sections: the solution is a centred statement and three figures with no product picture; the product appears only in how it works |

Seven run one section. Where two exist, the solution has no product picture.

The founder then pasted the source of the spine: the startup-website playbook
the first ten slots were copied from. Its Solution example is a paragraph of
copy and a headline (it names Supabase's "homepage headline and product
positioning"). The product is first shown in How it works. The spine had kept
the slot names and lost that detail.

The founder's decision: **"solution is just a header and how it work shows the
product"**, and "it can just be like text reveal animation".

- Spine slot 05 is now a heading and at most one sentence, no picture.
- `pick-sections.sh` prints a Solution line naming the bench's two words-only
  reveals: hero 54 (a heading lit from the middle out) by default, hero 35 (a
  sentence that lights up as it is read) when it needs two or three short
  paragraphs. Hero 32 is the layout that fits either.

## 4. Three checks that came out of the same build

Each closes a thing the founder caught by eye that no gate had measured.

- **Text over pictures** (`verify-build`). The contrast check read a 2d canvas
  only. An `<img>`, a CSS background picture, a video and a WebGL canvas were
  reported as "no readable ground — check by hand", printed as PASS. The new
  check hides the text, takes a screenshot and reads the pixels where the words
  were. Its first run failed grey text on a white card at 1.02:1 because the
  card was on a turning wheel and had moved before the screenshot; it now reads
  positions twice and reports moving text as not scored.
- **Alternating section colours** (`check-ai-tells`, hard tell). The build had
  flipped between two papers on every other section and the founder said the
  page was not cohesive. `dissect-composition` now records each section's flat
  colour. Eight good sites were measured: none has four sections in a row that
  go A, B, A, B.
- **The picture stops at the hero** (`check-ai-tells`, a look). The build named
  a painting as its ground, then put every product card below the hero on a
  flat panel. kuote carries the picture under its product into 3 sections,
  folkfold 3, littlebird 4. It is a look and not a fail, because those sites do
  not put every card on the picture either.

A check that every product card stands on the picture was considered and not
built: the measurements do not support it.

## 5. The section read, and what its first run found

`read-sections.sh` shoots each section by itself. A fresh-context reader, given
only the pictures, says what each section tells it and names any two that tell
it the same thing. `check-section-read.sh` fails a named pair.

First run: the merged 13-section page, whose plan had passed the `adds` gate.
The reader named eight pairs.

- Three were the hero paired with sections that expand it. That is a fault in
  the brief, now fixed: the first picture sums up the page and is not paired.
- Five were real, and they are four kinds of repeat:
  1. the same offer in the mid-page banner, the getting-started section and
     the closing banner (the reader said the last one adds "almost nothing new")
  2. a figures row and a customer quote both proving "it is faster"
  3. a use-case card re-explaining a product that had its own section
  4. one line ("it prepares, your people decide") closing a step and also
     heading the trust section

The founder asked for these to go into the harness, not only the page. They are
now rules in `homepage-spine.md`:

- **The action repeats; the sentence does not.** kuote's three banners carry
  three different lines, each naming what the reader has just seen.
- **With no price, getting started is the body of the final CTA, not a section.**
  Of the eight sites, only the one with plans to show has a section there.
- Three things to check when filling `adds`: two proofs for one claim, a
  use-case card that re-explains, a line said twice.

## 6. What is not done

- The section read was not re-run after the brief was fixed.
- Older clients' `page-plan.json` files have no `adds` and fail until it is
  filled in (folkfold and shire have one).
- Bench specimens still say what they need only in prose. A needs tag per
  specimen, read by the picker, is the open answer to the founder's question
  "how are you going to know which to pick from the bench".
- `verify-build` measures rhythm before any scroll, so a rise on arrival
  shifts the reading.
