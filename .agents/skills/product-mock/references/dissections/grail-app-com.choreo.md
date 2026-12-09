# grail-app.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`grail-app-com.choreo.json`. Build in `grail-app-com.json`. Everything in the
"watched" sections below was taken by driving the page with dev-browser and
reading elements **by selector**, because the instrument's flat `[data-ch]`
index drifts on this site (see the caveat at the bottom).

**12.0 screens (10829px, content 11729). 217 layers tagged, 128 reported movers.**
Window-scrolled.

## The whole page is 17 scalars on one element

Every piece of motion on this site is a CSS `calc()` off a scroll-progress
custom property. One JS handler writes them, as an inline style, onto a single
root `div.home-root._page_jyfdu_4`:

```
--pillx  --vsheet  --forge  --vcard  --treveal  --dreveal  --ink  --dgrow
--hl  --phone  --vreveal  --afade  --s5off  --s5rot  --totemscale
--totemlag  --g8off
```

Sampled at y=3360:

```
--pillx: 0.3721  --vsheet: 0  --forge: 0  --vcard: 0  --treveal: 0
--dreveal: 0  --ink: 1  --dgrow: 1  --hl: 1  --phone: 1  --vreveal: 0
--afade: 0.3810  --s5off: 1  --s5rot: 1
```

Most are 0→1 ramps. `--s5rot` is signed, **+1 → 0 → −1**. `--pillx` is the only
one that spans the whole document, and it is exactly linear:

```
y=2520  --pillx 0.27910      slope 0.00011076 /px
y=3150         0.34888        = 1 / 9028
y=5460         0.60472
y=8820         0.97685
y=9450         1       (clamped)
```

`--pillx = clamp(scrollY / 9028, 0, 1)`. Nothing else on this page needed a
library; it needed seventeen numbers.

## The CTA is the progress bar

```
button._waitPill_jyfdu_523   position: fixed   194×58   left 24px  top 818px
    opacity 0 → 1            y 0 → 630
    translateX 0 → 1198.12px y 0 → 9028    (= --pillx × 1198.12)
    opacity 1 → 0, top 818 → 834 (drops 16px)   y ≈ 10710
```

The "Join Waitlist" pill is pinned to the bottom of the frame and **walks 1198px
across a 1440px viewport** — 83% of the width — as you read the page. It is the
only persistent element, and its horizontal position *is* how far through you
are. The site never draws a progress bar because the button is one.

Watched: at y=1260 it sits under the left column, at y=4620 under the phone, at
y=9240 under the right column. It arrives at the right edge exactly as the
footer does.

## The headline collapses in a third of a screen

```
h1._headline_jyfdu_476   1360×128   font-size 145.222px (PP Pangaia 300)
    y=0     scale 1.00   opacity 1    translateY 0
    y=301   scale 0.38   opacity 0    translateY −54px
    y=10829 scale 0.38   opacity 0    translateY −1949px
```

`RECLAIM YOUR LIFE` goes from 145px to **38% and invisible inside 301px of
scroll** — 0.33 screens. After that it is parked at 0.38 but keeps translating
at a measured **0.18× the scroll rate** (1895px of travel over 10528px) while
fully transparent. Scroll-linked: scrub up and every number returns.

The point of the 145px display line is not to be read for long. It is to be the
thing that gets out of the way.

## A held card field, and the ground changes colour under it

Watched. The hero is a scatter of ~16 quest cards in 3D (`div._scene_jyfdu_157`,
`position: fixed`, 1440×770 at top 130). Between y=0 and y=2100 **every card is
in exactly the same place** while:

- the ground crossfades **black → pink** (`--ink` 0 → 0.675 → 1 over y 1260→3360)
- the headline scrolls up off the top
- a paragraph fades into the band the cards leave empty at the top of the frame

So the mechanism is the inverse of skydive's: skydive pushes the ring outward to
open a corridor; grail **holds the field dead still and recolours the room it is
in**. The cards never move, so you read them as a surface, not as an animation.

### Deliberately illegible

```
div._clock_jyfdu_63   position: fixed   1440×900   text "47:59:55" (live, ticking)
```

A 208px countdown sits behind the cards at a few percent opacity — at y=2100 it
reads as pale shapes, `47:59:48`, that you can half-decode. Of the ~16 cards,
**three are legible**; the rest are blurred, edge-on, or turned away and read
only as colour and crest. The card you can read is the product claim; the other
thirteen are texture.

## The peel: a shear that passes through square

The signature transition. A white sheet carrying the next chapter slides up over
the held card field. It is **not** a rotation on the sheet — `_s5inner_` reports
`transform: none` at every scroll position. The rake is built from the rows'
own horizontal offsets, driven by `--s5rot`:

```
--s5rot   row lefts (5 rows)              per-row step   row pitch   rake
 +1.00    168 · 151 · 133 · 116 ·  99        −17px         141px      6.9°
 +0.50    104 ·  94 ·  85 ·  75 ·  66        −9.5px        155px      3.5°
  0.00     40 ·  40 ·  40 ·  40 ·  40          0px         169px      0.0°  <-- square
 −0.44     73 ·  82 ·  90 ·  98 · 107        +8.5px        157px      3.1°
 −1.00    121 · 138 · 156 · 173 · 190        +17px         141px      6.9°
```

`--s5rot` ramps +1 → 0 → −1 across y ≈ 2520 → 5040 (2.8 screens). The sheet
comes in raked one way, **straightens to exactly 0° at the moment it is centred
in the frame**, then rakes the opposite way as it leaves. The row pitch opens
141 → 169px (+20%) as it squares up and closes again.

That is the whole trick: **the content is only square while you are meant to
read it.** On the way in and the way out it is explicitly a prop. Confirmed by
eye at y=3150, where `IT STARTS AS ONE 🛡 QUEST. / IT RARELY STAYS THAT WAY.`
sits on the rake, and at y=3780 where the same rows are flat.

Inside the sheet, the two text columns are pushed apart by equal and opposite
transforms:

```
p._s5left_jyfdu_783   translateX  +244.8px
p._s5desc_jyfdu_816   translateX  −244.8px      → 489.6px of clearance
```

## Acts are short, and one recedes instead of cutting

```
div._peelInner_jyfdu_836   1485px   1.6 screens   top:0
div._statsPin_jyfdu_919    1260px   1.4 screens   top:0
div._footPin_jyfdu_597      900px   1.0 screens   top:0
div._totemPin_jyfdu_880     630px   0.7 screens   top:0
```

**Not one act reaches the 2–4 screen band the rest of the library agrees on.**
The longest is 1.6 screens. The page is 12 screens long and still feels
continuous, because the transitions do the work the pins would otherwise do.

The totem act does not cut out, it **recedes**:

```
div._totemPin_jyfdu_880   transform-origin 720px 405px  (50% 45%)
    y=7219   scale 0.986   translateY  13px
    y=7520   scale 0.839   translateY 151px
    y=7821   scale 0.635   translateY 341px
    y=8122   scale 0.506   translateY 463px
    y=8423   scale 0.500   translateY 468px
```

Scale 1.00 → 0.50 with 468px of drop over 1204px of scroll, driven by
`--totemscale 1→0.5` and `--totemlag 0→1`. The armoured duck and its wordmark
shrink to half and fall away toward the bottom of the frame — a zoom-out
hand-off rather than a fade. The footer then arrives as a straight fade:

```
div._footPin_jyfdu_597   opacity 0 → 1   over y 9325 → 9626  (~300px)
```

## Frost

None. Zero `backdrop-filter` on the page.

## Caveat on the JSON — index drift

128 of the 217 tagged layers are reported as movers, and most of those rows are
wrong. Twelve of the top sixteen read `resize 175×174 → …` from the same
starting size with `scrollLinked: 0.51`. grail mounts and unmounts sections as
you scroll, so the instrument's flat `[data-ch]` NodeList is re-indexed between
samples and column *i* stops meaning the same element. Treat any grail row whose
only tag is `resize A→B` as noise. Everything quoted above was re-measured by
selector across 36 scroll positions, down and up.

## Worth stealing

- **Drive the page from a handful of named 0→1 scalars on one root element.**
  Seventeen inline custom properties and `calc()` replaced a scroll library, and
  it is trivially inspectable — you can read the whole choreography out of one
  `style` attribute.
- **Make the CTA the progress indicator.** 1198px of travel across a 1440px
  frame, linear in `scrollY / 9028`. One element, two jobs, no chrome.
- **A shear that passes through 0°.** Rake the panel in, square it for the read,
  rake it out. Build the rake from per-row offsets (−17px per 141px row) rather
  than a transform on the parent, and the type never goes soft.
- **Recede, don't cut.** scale 1.00 → 0.50 with translateY 0 → 468px over 1.3
  screens reads as a hand-off; a fade reads as an edit.
- A 145px display line can earn its size by shrinking to 0.38 in 0.33 screens.
- Hold the field still and recolour the room, when the field is the product.
