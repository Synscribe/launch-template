# biograph.com — choreography

Measured 3 Dec 2026 at 1440×900 with `scripts/choreograph-site.sh` plus a
hand-driven headless pass; numbers in `biograph-com.choreo.json`. Framer-built.
No build dissection exists for this page yet.

**14.1 screens (12702px), window scroller. 416 layers tagged, 191 reported as
moving. Zero pinned sections.**

## Scroll does not drive the feature visuals. Hover does.

The instrument's 191 movers are almost entirely a Framer artifact. I tracked
every `<video>` on the page at **41 scroll positions** across the full 12702px:

```
858×703  ×4   opacity 1  scale 1.000  translateY 0  filter none   at every stop
180×180  ×4   opacity 1  scale 1.000  translateY 0  filter none   at every stop
1440×810 ×1   opacity 1  scale 1.000  translateY 0  filter none   at every stop
```

Not one value changed anywhere. The choreo JSON's
`scale 1.00→1.10 · fade 0→1 · blur 0→15px · rotate 90°` on four 639×780 videos is
not reachable by scrolling — those are the **hover** states, and Framer renders
them into the tree where a class-walk finds them.

Layout alone changes: entries like `resize 80×80→80×1800 · moveY 900px ·
rotate 15°/30°/.../165°` are the hover layer's tiles being read while their
container collapses. The rotations, though, are the real thing — see below.

## Three steps, one card grammar, revealed on hover

`section.framer-10y6ez` (docY 1306, 649 tall) holds three 433×649 cards:
*1. Complete your health assessment · 2. Review your results · 3. Improve your
health over time*. At rest each shows a 433×533 motion-blurred photographic
video. On hover the video is replaced by a diagram.

Measured on `div.framer-lxm2ig`, the hover layer of card 1:

```
rest    opacity 0    transform  matrix(1.2, 0, 0, 1.2, -140, -150)
hover   opacity 1    transform  matrix(1,   0, 0, 1,   -140, -150)
layout box 280×300  ->  renders 336×360 at scale 1.2
window  div.framer-1dhw62x  433×533  overflow: clip
```

So the diagram **scales down from 1.2 to 1.0 as it fades in** — it settles into
place rather than growing. The `translate(-140,-150)` is constant; only scale and
opacity move. Transition property is `all` (Framer does not emit a duration here).

The three payloads escalate with the three steps, and all three are cropped by
the card's top edge so the reader sees a fragment of something larger:

```
card 1   deep blue/violet gradient ground, label "Advanced Assessments /
         completed in a single day", an ARC of 3D-rendered specimen thumbnails
card 2   near-black panel, four rows with colour dots + risk chips —
         Metabolic Disease [Lower Risk] · Heart Disease [Increased Risk] ·
         Neurocognitive Disease [Lower Risk] · Quality of Life [Lower Risk]
card 3   near-black panel, two protocol rows with green ticks —
         "Stabilize Blood Sugar / 40g protein at breakfast" ·
         "Boost your EPA/DHA / Take 2 capsules daily"
```

Breadth → diagnosis → action. One frame, three payloads, hover-gated.

## The "arc" is a cropped 24-point circle

The static read of "a vertical arc of labelled dots, fading at both ends of the
curve" is the lower half of a complete ring. The full geometry, from the rendered
positions of all 24 tiles:

```
count          24 tiles
centre         (277, 1568) in document coords at scrollY 0
radius         174.0px      (min 173.5, max 175.3 — a true circle, not an ellipse)
angular step   15.0°        (measured deltas 14.8 – 15.2; 360 / 24)
first tile     2.3° clockwise from 12 o'clock
diameter       cycles 26 → 32 → 35 → 36 → 34 → 30 and repeats
               period = 6 positions = 90°, so the cycle runs 4× per revolution
```

Each tile is positioned by **rotating its own wrapper**, not by trigonometry in
CSS: `div.framer-j0ym07` carries `matrix(-0.5, -0.866025, 0.866025, -0.5, …)`
= rotate(-120°), and its siblings step through 15°, 30°, 45° … 165°. That is why
the choreo JSON reads like a list of rotations.

The centre of the circle sits **above** the card's 433×533 clip window, so only
roughly the bottom 12 positions render. The dots nearest the crop edge are also
the smallest in the size cycle, which is what reads as "fading at both ends".
The open middle of the arc is where the label goes.

Falsified: there is **no logo tile at the centre**, and the tiles are not avatars
— they are 3D-rendered organ/specimen thumbnails. There is no jitter: every tile
is within 1.3px of the nominal radius and within 0.2° of its nominal angle. This
is a machined ring, not a loose cluster.

Also present, unrelated: a five-item bullet column of 8px dots at
`cy 1547 / 1593 / 1638 / 1684 / 1729` → **45.5px pitch**.

## The testimonial rotates on a timer, not on scroll

Two screenshots taken at the *same* scroll offset (1500) carry different quotes —
*"I've been a Biograph user from the early days…"* and *"I've been using Biograph
for the last two years…"*. A fresh-load walk caught the crossfade mid-flight:

```
div.framer-1i3sy5u   opacity  0.07 → 0.35 → 0.75 → 0.90 → 0.97
                     over 5 samples ≈ 1.3s of wall clock
                     translateY 0, scale 1 throughout — opacity only
```

The element's viewport `top` was ‑2085 to ‑2885 across those samples: it was
already far above the fold. **Not a scroll reveal.** It is an auto-rotating quote
carousel whose crossfade a scrolling probe will mistake for an enter animation.

## One real crop mechanic: the list that fades out

"The most comprehensive health assessment" (docY 5377) lists assessment rows in
three columns. The bottom row — *Neurocognitive Testing · Grip Strength Testing ·
At-Home Sleep Testing* — renders at reduced opacity under a bottom fade, with
"See all assessments" below it. The choreo picks this up as
`section.framer-CLRi4 … fade 0.2→1`. Names stay legible; the list stops looking
like it ends.

The logo wall (docY 10584) is a horizontal marquee: the leftmost mark renders
clipped mid-glyph ("NYU" with the N cut), which is the cheapest possible signal
that the row continues.

## Frost

```
2×   blur(10px) | bg rgba(255,255,255,0.20) | border 0 | radius 60px | no shadow
1×   blur(10px) | bg transparent            | border 0 | radius 0   | no shadow
```

A 20%-white pill at a 60px radius with no border and no shadow — it separates on
blur alone.

## Worth stealing

- **Place ring items by rotating each item's own wrapper** at `n × (360/count)`
  instead of computing x/y. Changing the count is then one number, and the item
  stays upright if you counter-rotate its content.
- **Crop the ring so its centre is off-frame.** Showing an arc instead of a wheel
  implies a larger set and leaves the open middle free for the label — which is
  exactly where the label goes here.
- **Size-cycle around the ring with a short period** (6 of 24 here, 26→36→30px).
  It reads as depth without any actual perspective.
- **Fade in by scaling 1.2 → 1.0, not 0.9 → 1.0.** The diagram arrives settling
  rather than swelling.
- **Escalate the hover payloads with the step they belong to** — breadth, then
  diagnosis, then protocol — so three identical frames carry a narrative.

## What I could not measure

- No transition **duration or easing** for the hover reveal: Framer reports
  `transition: all` with no resolved timing function.
- Cards 2 and 3 use their own layer classes, which I did not enumerate; I proved
  their reveals by screenshot, not by reading their transform matrices.

## Measurement note

This page is the mirror image of the skydive trap. There, a class-walk *missed*
real motion written inline by JS. Here a class-walk **invented** motion by reading
hover-state layers that Framer leaves in the tree. Both fail the same way: the
only cure is to hold the page still, drive it as a person would, and look.
