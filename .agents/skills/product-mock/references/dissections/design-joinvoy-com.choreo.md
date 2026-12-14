# design.joinvoy.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`design-joinvoy-com.choreo.json`. Build in `design-joinvoy-com.json`. Then
watched end to end in headless Chrome at 1440×900 — ten screenshots plus four
targeted probes, because the headline reveal and the principles ladder both need
to be caught mid-flight to be read at all.

**11.5 screens (10311px). 417 layers tagged, 405 "move". Window-scrolled. Ground
`rgb(0,10,4)`.**

**405 of 417 is a false reading.** The hero holds 189 artwork tiles that mount
lazily as the board pans; each one plays a one-shot arrival transition, so the
walk records almost every tagged layer as having changed. Discount it. The page
has **one** pinned act and **three** mechanisms worth the name.

## Acts

```
H1                437px     (behind a preloader — y 0 shows "100%", not the hero)
about copy       1503px
OUR PRINCIPLES   2846px
TESTIMONIALS     4483px
OUR WORK AT VOY  5399px
Come join us    10285px

div.work-pin   580px tall in a 1975px parent  ->  runs 1395px / 1.6 screens
   y 5200  top = 357     not yet pinned
   y 5600  top =   0     engaged
```

One pin, 1.6 screens, and it is the only one. Everything else is reveal.

## The hero is a pannable artwork board, not a scroll animation

```
#hero-canvas          1440×1200
.canvas-tile          ×189   each 600×600
.canvas-art           ×189   each 600×600
.canvas-parallax      ×189
<canvas>              ×135
<video>               × 18

per-tile inline style:
  --pointer-depth: 0.6082;  left: calc(120px + -1 * var(--hero-grid-gap))
  --pointer-depth: 0.9759;  left: calc(720px +  0 * var(--hero-grid-gap))
  --pointer-depth: 0.6813;  left: calc(1320px + 1 * var(--hero-grid-gap))
  --pointer-depth: 0.8485;  left: calc(1920px + 2 * var(--hero-grid-gap))
transform on every tile: matrix(1, 0, 0, 1, -300, -300)   (a centring translate, constant)
```

189 tiles on a 600px grid, each with a randomised **`--pointer-depth` between
~0.61 and ~0.98**. The depth is consumed by pointer position, not by scroll — the
transform is identical at every scroll offset. A scroll probe measures nothing
here; what it measures instead is the lazy mount.

Tile arrival, from the build dissection plus a mid-flight sample:

```
from   scale 0.72   opacity 0    blur 8px
to     scale 0.90   opacity 1    blur 0
caught scale 0.7877 opacity 0.376 blur 4.99px
curve  transform, opacity, filter | 1.4s | cubic-bezier(0.22, 1, 0.36, 1)   ×20
```

Note the rest scale is **0.90, not 1.00** — the tile sits at 90% of its 600px
cell, and that is where the grid gutter comes from. Scale is the gutter.

The hero's one genuinely scroll-linked value is the whole board's fade:

```
.canvas-parallax   opacity
   y   0   1.000
   y 200   0.667
   y 400   0.333
   y 700   0.000
```

Exactly linear: `1 − y/600`, clamped. **600px — two-thirds of one screen — to
clear the entire hero.** No scale, no travel, no blur on the way out.

## The headline reveals word by word, and "unread" is blur, not absence

19 words in `h2.about-copy`, each with its own delay on the same 1.4s expo-out.
Caught at `y 1150`, the whole ladder is visible in one frame:

```
word             opacity   blur        translateY
We                0.985    0.085px      0.31px
are               0.974    0.141px      0.52px
a                 0.957    0.226px      0.86px
group             0.932    0.354px      1.36px
of                0.894    0.543px      2.11px
designers,        0.839    0.819px      3.21px
builders,         0.759    1.219px      4.82px
entrepreneurs     0.644    1.780px      7.13px
and               0.484    2.531px     10.31px
problem           0.277    3.471px     14.46px
solvers           0.025    4.000px     19.50px
that … way        0        4px         20px        (not started)

rest state   opacity 0   blur 4px   translateY 20px
landed       opacity 1   blur 0     translateY 0
```

Three properties, one curve, arriving together — the word sharpens, brightens and
settles in the same 1.4s. By `y 1550` every word is at 1 / none / none and stays
there; it is a **one-shot**, it does not scrub back.

The reusable unit: **a word's "not yet" state is 4px of blur and 20px of lift,
never a gap.** The line's shape is intact from the first frame, so the paragraph
does not reflow or jump as it reads itself in. Compare skydive, which scrubs the
same idea to scroll; voy fires it once and lets the stagger do the timing.

## The principles list: a reading spotlight with a 0.70 floor

Seven numbered lines, `01`–`07`, at a **187px pitch** (measured tops 154 / 341 /
527 / 714 …). Each line exists as **two stacked copies**: a dim base and a bright
fill.

The fill is the one-shot — `opacity 0 / blur 4px` → `opacity 1 / blur 0`. The
base is the scroll-linked part, and it never drops out:

```
                               y 3000                 y 3500
row  pitch-top   fill        base op       fill     base op
01     -32       1 / 0px      0.741        1 / 0px   0.700
02      154      1 / 0px      0.865        1 / 0px   0.700
03      341      1 / 0.002px  1.000        1 / 0px   0.700
04      527      1 / 0.013px  0.887        1 / 0px   0.780
05      714      0.987/0.05px 0.762        1 / 0px   0.905
06      920      0 / 4px      0.700        1 / 0.001px 1.000
07     1106      0 / 4px      0.700        1 / 0.009px 0.847

line colour  rgb(232, 237, 226)       number colour  rgb(169, 187, 166) at op 1 always
```

The peak tracks down the list as you scroll: row 03 at `y 3000`, row 06 at
`y 3500`, in both cases the row whose top sits around **390–450px** in the
viewport. So there is a focal band at roughly half-screen, and the row crossing it
goes to **1.000** while everything else falls to a **floor of 0.700** — never
lower. The numerals stay at full opacity throughout, so the list's structure is
legible even where the sentences are dimmed.

This is grida's law ("the content is never invisible") stated as a number. The
scroll is not revealing the list; it is **pointing at one line of it**.

## The work act: product UI composited onto photography

Yes, product UI appears — the page is not pure brand film, though the
mid-page impression says otherwise. The sequence inside the 1.6-screen pin and
the grid after it:

```
y 5880   full-bleed cinematic video, rounded container on the near-black ground,
         no UI at all
y 7140   a 2×2 grid. Top tile: Mon–Thu adherence chips with orange ticks,
         Fri/Sat/Sun empty, sitting as frosted cards DIRECTLY on a sunset photo.
         Bottom-right: a "Toast with Eggs / Just now / 8" notification card,
         frosted, on a breakfast photo.
y 8400   "JOHN'S VITALS" ring dial with five metric chips; a weight-compare
         phone screen (Weight / Injections / Photos / Steps, "77 KG, 9 June 2026");
         a voy web page with avatar bubbles around "100 years of healthy living"
```

The mechanism: **the UI has no device frame and no page frame.** It is composited
as frosted glass onto full-bleed lifestyle photography, so the product reads as
something that happened in that moment rather than a screenshot of software. The
phone screen is the one exception, and it appears only where the thing being shown
*is* a phone screen.

Inside the pin, five `<img>` of 1440×944 sit at identical rects. At every sampled
depth all five read `opacity 1` with no clip-path and no transform — so whatever
swaps them is not on the images. **I did not isolate that mechanism.**

## Chrome

```
nav pill (fixed, scroll-spy)
  backdrop-filter blur(16px) | bg rgba(0,0,0,0) | border 1px rgba(255,255,255,.09)
  radius 999px | inset 0 1px 0 rgba(255,255,255,.38) + inset rgba(255,255,255,.043)
```

The only frost on the page: **one recipe, used once**, with a transparent fill —
the blur and the top-edge inset highlight do all the separating. Items are
Home / About us / Principles / Work / Join us; the active item takes a small red
dot and tracks the section.

Loops: `scroll-pulse 2.4s ease-in-out infinite` ×1, `marquee 23.04s linear
infinite` ×1. Two, on a page of this length.

## Worth stealing

- **Scale is the gutter.** Tiles rest at `scale 0.90` inside a 600px cell;
  the 60px of air is the transform, not padding, and the arrival from 0.72 lands
  into the same system.
- **"Not yet read" = `opacity 0 / blur 4px / +20px`, all on one 1.4s expo-out.**
  Stagger per word; never per letter, never with a layout gap.
- **A reading spotlight with a floor.** Dim to 0.70, not to 0.2 and not to 0.
  Keep index numbers at full opacity so the structure survives the dimming.
- **Clear a hero in 600px flat.** A linear opacity ramp to zero over two-thirds of
  a screen, nothing else, beats a scrub.
- **Composite product UI onto photography as frost, with no frame**, and reserve
  the device bezel for when the device is the subject.
- Discount a mover count on any page with a lazily-mounted grid; 405 of 417 here
  is the mount, not the choreography.
