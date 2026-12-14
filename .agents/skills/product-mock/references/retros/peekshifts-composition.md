# Peekshifts — the vocabulary that never reached the layout (10 Dec 2026)

The second company through the harness. Stage 2 produced three candidates
with three named vocabulary pairs, a cited vocab map, and masters named per
candidate. The founder opened the pick page and said: *"are you sure it
embodies the design and the vibe of the word? i dont see it."*

They were right, and the first read of the pages agreed with the agent rather
than the founder — consistency was mistaken for embodiment. Those are not the
same test, and the harness's test is the second one.

## What shipped

| | A · Utilitarian × Plan drawing | B · Modular Typography × Newspaper | C · Luxury Typography × Light Academia |
|---|---|---|---|
| Columns | 1–2 | 1–2 | 1–2 |
| Alignment | C every section | C, L | **C every section** |
| Dominant shape | 40% | 50% | 40% |
| Display | 52px | 147px | 104px |

All three share the section shapes `c1Cv` and `c2Cv` — 67% overlap pairwise.
Three vocabulary pairs, one skeleton, three palettes. The vocabulary arrived
as a typeface, a ground, a rule style and some label words (`[02]`,
`FIRST COURSE`, "the service log"). None of it touched the layout.

## Why the written law did not stop it

SKILL.md already said it, unambiguously: the vocabulary has **veto power over
the skeleton**, a themed panel on a generic layout is a skin and fails, every
crop must belong to one of the pair's two names. The Altair retro already
recorded the identical failure. It happened anyway.

**Because every instrument in the harness measured paint.** `dissect-site.js`
emits ground, type, radius, shadow, keyframes, scroll behaviour.
`homepage-structures.md`, the one file called structural, is a content
checklist — does the page carry proof, video, CTA repetition. Stage 2 asked
the agent to write each candidate's *composition grammar* and **nothing in
the harness could produce one**, so it arrived as impression. Composition was
the last un-measured input in a pipeline whose founding law is "measured,
never invented", so that is exactly where the inventing went.

The proof is in the library's own note on carbonenewyork.com, C's master:
*cream, 83% serif dominance, two weights, 18px body, four colours total, zero
surfaces.* Every word of that is paint. The candidate faithfully inherited
cream, a serif and few colours — and nothing else, because nothing else was
written down. Measured afterwards, Carbone runs **11 distinct section shapes
across 14 sections, swinging 1 → 4 → 8 columns and alternating L/C/R, with a
dominant share of 14%.** The candidate: 4 shapes, 1–2 columns, centred
throughout, 40%. It was never possible to build from that master, because the
master's skeleton did not exist in the library.

A first guess — that the library leans toward quiet single-column sites — was
wrong, and worth recording as wrong. Carbone is not single-column at all.
**The library was not biased; the measurements were incomplete.**

Same story for B. A real newspaper (theguardian.com) runs 4–5 columns at a
17–20 character measure with 20–28px headlines repeated dozens of times. B
ran 1–2 columns at 54–75 characters under one 147px line. Structurally
opposite, while wearing a mono face and folio indices.

## The fix

`scripts/dissect-composition.sh` measures the skeleton: columns per section
(text blocks sharing a band and not overlapping horizontally), horizontal
centre of mass, text measure in characters, what repeats and on which axis,
and the number of **distinct section shapes** the page uses.

`scripts/check-composition.sh gates/composition.json` gates on it, three ways:

1. **One skeleton restyled** — a single shape covering over half the page, or
   one alignment everywhere, or every section the same column count.
2. **Not its master** — the candidate reaches less than half its master's
   column count, or drops the master's asymmetry. This is the real
   embodiment test, and it is computable.
3. **Mistakable siblings** — two candidates sharing over half their section
   shapes. The mechanical form of "crops of two candidates must never be
   mistakable for each other", which was prose from the day it was written.

Run before the founder sees anything. On the three candidates above it
returns **9 failures**, naming each one with its numbers.

## Gate the class, not the instance

A master that measures as one trivial shape did not render — a consent wall,
a JS shell, a blocked bot. Comparing against it would **excuse** a flat
candidate, which is precisely the zero-input false PASS `check-tokens`
shipped with (see `altair-dry-run.md`). The gate warns and compares nothing
instead. Every instrument that compares A against B needs this guard; it was
written into this one on the first run, because the Tekla master failed to
load on that very run and silently let candidate A through.

## What this costs the next build

Two measurements per master instead of one, and one gate run before the pick
page goes out. In exchange the composition grammar stops being the one part
of the pipeline the founder has to catch by eye.

## Addendum, same day — what the new instrument cannot read

Running it on the masters round 1 claimed found a second false-PASS route, of
the same class as the first.

**Consent and region walls.** leica, tekla and normcph each measured as **one
section at 100% dominance** — the "did not render" signature above. All three
had rendered; a OneTrust banner or a *"you're visiting from <country>"* wall
sat on top. `dissect-composition.js` now dismisses them before measuring
(accept/continue/dismiss by label, then hides any fixed or sticky element
covering a third of the viewport that is not the header or nav).

**Div soup.** Sections came from `body section, header, footer`, falling back
to the host's direct children — so a page whose whole body hangs off one
wrapper measured as one slab. The fallback now descends: a block taller than
~1.6 viewports is a wrapper, not a section, and gets opened. tekla went from
1 section to 4, normcph from 1 to 2.

**The limit that remains, and it is a real one.** The probe defines columns
from **text leaves**. An image-led page therefore under-measures no matter how
the sections are found: tekla reads as 4 sections / 3 shapes and leica still
as 1, because on those pages the hierarchy is carried by photographs and the
type only labels them. That is precisely the grammar `library.md` banked them
for.

So: **a page whose hierarchy is photographic cannot currently serve as a
composition master**, and the gate must keep treating a 1–4 shape master as
unmeasured rather than as flat. Masters for a photo-led candidate have to be
chosen from pages the instrument can read, or the candidate's skeleton has to
be justified against a text-led master and its imagery argued separately.

Usable masters as of this run: carbonenewyork.com (14 sections, 11 shapes,
14%), and the four house sites — trykuote.com (11/11, 9%),
aihardwareengineer.com (10/9, 20%), remoteoperative.com (10/8, 20%),
aipentestagent.com (8/6, 25%). Anti-references measured too, and they are not
flat: squareup-restaurants (12/9, 25%) and owner.com (10/10, 10%). **owner.com
runs 9-, 12- and 22-column bands.** Those bands are the logo walls,
integration grids and tile sets — which means Peekshifts' intake bans delete
the category's own SKELETON, not merely its paint.
