# griflan.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`griflan-com.choreo.json`. Build in `griflan-com.json`. Then watched end to end
at 420px steps, and every claimed mover re-measured **by selector** across 31
scroll positions, down and up.

**9.5 screens (8590px, content 9490). 419 layers tagged, 277 reported movers.**
Window-scrolled.

> **Headline finding: there is almost no scroll choreography here, and the JSON
> badly overstates it.** 277 of 419 layers are reported as moving. On
> re-measurement, essentially all of those rows are instrument artifact. Read the
> caveat before you quote any number out of `griflan-com.choreo.json`.

## No pinned sections

```
pins: none
```

Zero `position: sticky` elements with a scrubbing parent — the build dissection
agrees (`sticky: 0`). On 9.5 screens there is not one held act. Compare
littlebird-ai, the other no-pin page in this library, which at least caps travel
and grows things in place; griflan does neither.

## What the JSON claims, and what is actually there

The row the eye goes to first:

```
article.bg-black.w-full    40×40 → 1440×9490    scroll-linked (scrubs both ways)
```

Re-measured by selector, that element is:

```
article.bg-black.w-full    1440×9490 at ALL 31 scroll positions
                           opacity 1, scale 1, translate 0, clip-path none
```

It is the **page wrapper**. It never changes. The `40×40 → 1440×9490` reading is
the instrument's flat `[data-ch]` NodeList being re-indexed between samples, so
column *i* stops meaning the same element and the max/min of the column is taken
across two different nodes. The signature of the artifact is a row whose **only**
tag is `resize A→B`: nine of griflan's top ten movers look exactly like that.

The second-biggest claim:

```
article.test-slide.relative   moveX 3464px · rotate 5°   scroll-linked
article.article.group         moveY 399px · moveX 3373px  mixed
```

These are the horizontal strips (logos, stats, testimonials). At the **same**
scroll position:

```
y = 0, walking down     tx = −296, −297, −298, −296, −297, −298, −1, −1
y = 0, walking back up  tx = +3153, +2833, +2520, −1122, −1123, −1124, …
y = 2863 down           tx = +3153, +2833, −667, −665
y = 2863 up             tx = +3153, +2833, +2520, −1122
```

The numbers do not reproduce at a given scroll offset. They are **time-driven
marquees, not scroll-linked motion**, and the "scrubs both ways" verdict is an
accident of two passes landing at similar loop phases. (The build dissection's
`keyframes: []` / `animations: []` tells you they are script-driven, not CSS.)

## What is real

Three things, and only three.

```
div.home-hero.relative   1440×900
    y ≤ 1145   position: fixed    translateY 0
    y > 1145   position: relative translateY 900px
```

The hero is a **fixed backdrop for the first 1.3 screens** — the next section
slides up over a stationary hero — and is then released into normal flow. That
is the instrument's `fixed layer · moveY 900px`, and it is the one genuine
transition on the page.

```
div.flex-1.h1              scale 0.97 → 1.00   fade 0.77 → 1   moveY 310px
div.relative.s:absolute    scale 0.85 → 1.00   fade 0    → 1   moveY 337px   (fixed layer)
```

Two arrival reveals. The 0.97 → 1.00 one is the same 3–4% arrival guise uses for
headings. Nothing else on the page scales, rotates, blurs or scrubs.

## So what does the scroll do for the feature visuals? Nothing.

Watched at nine depths. The case-study visuals are **full-bleed static stills in
a 3-up grid** — Stax.ai, Mailerbot, TechSpeed, Rothfinder, TinyFish, Upshop —
each a finished image with a name and a tag list under it. They do not assemble,
scatter, crop, hand off, or clear space. They arrive in the viewport and sit
there.

The page carries its narrative with layout and type instead:

- 76px TAN serif display over 16.8px sans — two families, two weights
  (`400` ×545, `700` ×11), **five colours in total**
- very large empty black voids between sections (two full screens at y=2100 and
  y=4200 are more than half empty)
- horizontal marquee strips for client logos and for the outcome numbers
  (`$250m · $140m · 65k · 2X · 7%`), each number paired with one sentence of
  attribution
- testimonials drawn inside **huge thin circle outlines** that overflow the frame
  — "You win. We grin." sits in the gap between two arcs
- a client list as a plain 3-column table of 30 names
- a footer closed by two wireframe hemispheres, orange above and blue below, with
  a 200px red `Griflan` wordmark between them

### Deliberately illegible

None. This is the counter-example in the set: no blur, no skeletons, no low-alpha
decoy text. Everything is at full contrast on `rgb(24,22,22)` and every word is
meant to be read. The only concession to hierarchy is the 4px red squiggle
divider.

## Frost

None.

## Micro layer (from the build dissection)

One curve, `cubic-bezier(.23,1,.32,1)`, at 0.3s ×33 and 0.5s ×6. Plus
`--clip-l | 0.75s | cubic-bezier(.19,1,.22,1)` ×9 — a clip-path driven by a
custom property, which is a link/hover wipe, not scroll. `willChange: 2` on the
whole document. `revealedCount: 0`.

## Caveat for the library

`griflan-com.choreo.json` is the clearest example yet of the instrument
overstating a page. The rule it teaches:

> **A mover row whose only tag is `resize A→B` is not evidence.** Confirm it by
> selector before quoting it, and confirm "scroll-linked" by checking that the
> value reproduces at the same offset on a second pass — a marquee passes the
> down/up comparison by luck.

## Worth stealing

- Honestly, not much of the choreography. The reusable idea here is **the fixed
  hero backdrop released at 1.3 screens** — hold the opening frame, let the next
  section slide over it, then stop holding — which costs one `position` switch.
- The circle-outline testimonial frame: arcs far larger than the viewport, text
  in the gap between them, is a cheap way to make a quote feel sited.
- As a control: a 9.5-screen page with **no pins, no keyframes and two reveals**
  still reads as designed, because the type scale (76px over 16.8px) and the
  empty space are carrying it. Motion is not the only way to get rhythm, and this
  file is the measurement that proves it.
