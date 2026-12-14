# vestris (via onepagelove.com/vestris) — choreography

## Which URL this measures

`onepagelove.com/vestris` is a **showcase page about** a site, not the site. Its
"Visit Website" button and screenshot both point at `https://vestris.ai?ref=onepagelove`,
which **redirects to `https://score.vestris.ai/`**. That real site loads fine
headless, so everything below is measured on:

```
measured      https://score.vestris.ai/        (the real site)
NOT measured  https://onepagelove.com/vestris  (the showcase page)
```

The existing build dissection `onepagelove-vestris.json` is of the **showcase
page** (`"url": "https://onepagelove.com/vestris"`) and is left untouched. The
companion `onepagelove-vestris.choreo.json` written alongside this file is of the
**real site**. The two files in this slug describe different pages — read the
`url` field before using either.

Measured 3 Dec 2026 at 1440×900 with `scripts/choreograph-site.sh` plus a
hand-driven headless pass. Framer-built.

**9.4 screens (8477px), window scroller. 168 layers tagged, 42 move.**

## Three acts, two of them held

```
div.framer-fonqcd  (nav, 1440×72)   pinned 8053px   8.9 screens   top: 0px
div                                 held    810px   0.9 screens   top: 0px
div                                 held   2520px   2.8 screens   top: 0px
```

The nav is pinned for the whole page. The two real acts are a 0.9-screen hold
around a paragraph and a 2.8-screen hold around an answer panel. Everything
between them scrolls normally.

## Act A — a paragraph that lights word by word, scroll-linked

docY ≈ 2700–3500. The block pins at viewport `top: 291` and 33 words cross-fade
from dim to full ink as you scroll. Measured at 212px intervals:

```
y=2543  top=407  pinned no   0 of 33 lit
y=2755  top=291  PINNED      2 lit   ramp: your 0.968 · home's 0.708 · public 0.448
y=2967  top=291  PINNED      9 lit   ramp: and  0.802 · tie    0.542 · every  0.282
y=3179  top=291  PINNED     21 lit   ramp: So   0.799 · the    0.539 · day    0.279
y=3391  top=291  PINNED     26 lit   ramp: or   0.916 · refinance 0.656 · you 0.396
y=3603  top=157  released   30 lit
y=4450  top=-690            33 lit
```

The numbers behind the feel:

```
word opacity      0.22  ->  1.00          (never 0 — dim words stay readable)
lit front         exactly 3 words wide, partially lit
per-word step     0.260 opacity, identical at all four samples
scroll per word   636px / 24 words = 26.5px
paragraph         33 words, 4 lines, 78px leading, 83px line box
hold              ~810px (0.9 screens) — tuned to 33 × 26.5 ≈ 875px
```

It is **scroll-linked and scrubs both ways** — walking back up un-lights the
words in reverse. The ground behind it is a full-bleed painted illustration (a
desk, an inkwell, a cup), and the 0.22 floor is what lets the unlit words read as
*part of the painting* rather than as missing text.

This is the same family as the skydive word-by-word reveal, done without clearing
a corridor: instead of pushing a visual aside, it **puts the text on top of the
visual and dims it to 22%**. No layout is disturbed at all.

## Act B — the FAQ as a held frame with a swapping payload

docY ≈ 4600–7100, 2520px, 2.8 screens. The left column lists all eight questions
at once in dim serif; the right column is a 440-wide answer frame held at
`top: 313` for the whole act. Scroll steps which question is at full ink and
swaps the answer in place.

```
frame           440 wide, top: 313, held from y≈4600 to y≈7100
payloads        7 answer panels stacked in the frame
inactive        opacity 0,  transform translateY(10px)
active          opacity 1,  transform none
transition      opacity   0.45s cubic-bezier(0.2, 0.8, 0.2, 1)
                transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1)
frame height    follows its payload: 144 / 220 / 223 / 259 / 295px measured
```

Travel is **10px**. The whole swap is a 0.45s ease-out fade with a 10px rise —
the panel does not slide in from anywhere, it surfaces where it already was.

The mechanism worth naming: **the question list doubles as the scroll index.**
All eight questions are visible the whole time, seven of them tinted back and one
in full black; the reader can see what is coming and what has passed without any
progress bar. Caught mid-swap at y=6782 with the incoming panel at `opacity
0.042` — the outgoing one had already finished, so the panels do not cross-fade
through each other, they hand off.

## The edges counter-parallax at exactly 10%

Four 416×874 painted-foliage panels sit at the page margins, two per act:

```
left  columns   x = -40   and  x = -120     translateY = +0.1000 × scrollY
right columns   x = 1064  and  x = 1240     translateY = -0.1000 × scrollY
at scrollY 8477 -> ±848px, linear, scroll-linked both ways
```

Exactly 0.1 of scroll, mirrored by side, so the left margin drifts down while the
right margin drifts up. Nothing crosses the reading column; the effect is only
visible as botanical illustration creeping past the 1440px gutters.

## Deliberately illegible

- **The unlit 78% of the paragraph.** At `opacity 0.22` over a painted ground the
  words are present but not readable — the reader is given one sentence at a time
  and the shape of the rest.
- **Seven of eight FAQ questions** sit at a reduced tint while one is in full ink.
  The list is a map, not eight things to read.
- No skeleton bars, no blur, no fake UI anywhere on this page.

## Frost

```
1×  blur(0px) saturate(1) | bg transparent | border 0 | radius 0 | shadow none
```

A no-op `backdrop-filter` — effectively none. The nav pill separates by being an
opaque cream slab with a radius, not by blur.

## Worth stealing

- **Dim-floor word reveal (0.22 → 1.00, 3-word front, 0.26 step, ~26px of scroll
  per word).** It gives a long paragraph a reading pace without pinning a visual
  or clearing space, because the dim state is part of the picture.
- **Length the hold to the content.** 33 words × 26.5px ≈ 875px, hold = 810px.
  The act ends when the sentence ends; nobody waits for scroll to catch up.
- **A visible list as the scroll index.** Showing all eight questions and tinting
  seven of them is cheaper and more informative than a progress indicator.
- **Hand off, don't cross-fade.** Letting the outgoing panel finish before the
  incoming one starts keeps a 0.45s swap from looking muddy.
- **±10% mirrored margin parallax.** Enough to feel alive, small enough that no
  reader can catch it, and it never touches the text column.

## What I could not measure

- The question-to-payload mapping is sampled at 212px, so the exact scroll offset
  at which each of the seven answers takes over is bracketed, not pinned.
- The showcase page at `onepagelove.com/vestris` was not choreographed; only its
  outbound target was.
