# soma-health.co: pieces coming together

Measured 23 Dec 2026 at 1440 × 900, headless. Method: frame recorder on real wheel scroll, the
site's own CSS rules and custom properties, and progress values sampled against scroll.
The whole site is driven by one idea: a progress number from 0 to 1 per section, and each piece
derives its own place from it in CSS.

## Hero to film

- Intro: text arrives with `opacity 0, blur(14px), translateY(10px)` → clear (keyframes
  `intro-fade`; duration not measured).
- The film starts 1152 × 698 with radius 8px, peeking over the fold (its top at 797px).
  As it scrolls up it grows to full width: `scale(1 → 1.25)` from its top centre, radius 8 → 0,
  while the video inside counter-scales 1.13 → 1 so the picture does not zoom. Ease-out, driven
  by its own view position; it is full width when its top reaches about 80px (after about
  720px of scroll).
- The email field's canvas (`.field-swap`, 368 × 48): **not measured.**

## The dashboard that assembles (the best piece)

A dark widget cluster, 656 × 605 at this width, inside a wrapper with `perspective: 1426px`.
Progress `p` is linear in scroll: **0 when the cluster's top is 876px down the screen, 1 when
it is 33px from the top** (843px of scroll). Set by script as `--p`.

Every piece has a start offset and a window, and the same formula:

    t = clamp((p − w0) / (w1 − w0), 0, 1)
    e = t³ · (t · (6t − 15) + 10)          (smootherstep)
    k = 1 − e
    transform: translate3d(k·fx, k·fy, k·fz + z) rotateX(k·rx) rotateY(k·ry) rotateZ(k·rz)

Units are the cluster's own (1 unit = 0.92px here). Pieces marked "pop" add a small overshoot:
`e + 0.08 · t³ · sin(t · 180°)`.

| Piece | Box in the cluster | Window w0..w1 | From x, y, z | Rotation x, y, z |
|---|---|---|---|---|
| Whole stage | 656 × 605 | 0 .. 0.96 | 0, 16, −160 | 5°, 0, 0 |
| Main panel (dark) | 564 × 507 at 46,0, radius 13 | .06 .. .60 | 0, 220, −520 | 10°, 0, 0 |
| Left rail | 43 × 168 at 0,0 | .12 .. .66 | −200, 180, −260 | 6°, 10°, 0 |
| Top-right button | 43 × 40 at 613,0 | .14 .. .70 | 200, 180, −200 | 6°, −10°, 0 |
| Greeting line | 526 × 12 at 65,25 | .14 .. .66 | 0, 140, 90 | −10°, 0, 0 |
| Note text | 526 × 52 at 65,53 | .16 .. .70 | 0, 170, 90 | −10°, 0, 0 |
| Picture panel | 526 × 351 at 65,131, radius 38 | .12 .. .72 | 0, 240, 120 | 10°, 0, 0 |
| Four corner chips (pop) | 25px tall pills | .18+.02n .. .82+.035n | ∓40, 120 to 140, 110 | 0, 0, ∓5 to 6° |
| Record dot (pop) | 13px | .20 .. .80 | 0, 120, 140 | none |
| Two lower cards | 280 × 95 at 46,510 and 330,510 | .50 .. .97 | ∓280, 80, −140 | 6°, ±14°, 0 |
| Card titles | 15px text | .20+.02n .. .86+.04n | −60, 60, 40 | 0, 10°, 0 |
| Score pills (pop) | 50 × 25 | .22+.02n .. .90+.03n | 0, 140, 140 | −12°, 0, ±4° |
| Small glyphs | 14px | .16 .. .74 (+ per item) | 0, 0, 90 | none, rest at z 5 to 6 |
| Captions under cards | 81 × 7 | .86+.025n, 0.07 long | none | rotateX −90° (flip up) |

Read it as: the big panel comes up from far behind, the side pieces swing in from left and
right, the text and chips drop in from in front, and the two lower cards slide in last from
the sides. Nothing fades; depth does the work.

## Numbered list with panels

Not pinned. Each numbered row sits beside a 564px square panel (dark rgb(19,19,20) or orange).
Rows and panel text arrive with a small rise (4 to 7px) and opacity 0 to 1 as they enter.
Inside the panels, small drawn figures play once on arrival: a score that counts and widens,
a ring, a waveform row that rises 6px, and a pill that grows from 204 × 41 to 346 × 152 with
its text fading in after. **Durations and the list-to-panel coupling not measured.**
Canvas `.fig-print` (564 × 564) draws the halftone flower print; `.ss-cloud` (780 × 175) draws
a sound-cloud band. **What they draw is read from stills.**

## The Mac that becomes a phone (pinned)

A 1755px run with a sticky box 800px tall at `top: 100px`. Progress `p` runs **0 → 1 over
about 1090px of scroll** (linear; 0.19 at 204px in, 0.52 at 564px, 1.0 at 1090px). Then:

    m = p² · (3 − 2p)                       (smoothstep)
    frame clip-path: inset(top, side, lift, round r)
        side = (50% − phoneW/2) · m         (the sides close in)
        height = macH + (phoneH − macH) · m
        r = phoneR · m
    Mac screen:   scale(1 − 0.22m), opacity 1 − swap
    Phone screen: scale(0.92 + 0.08m), opacity swap
    swap = clamp((m − 0.42) / 0.2, 0, 1)    (cross-fade in the middle fifth)

At this width: Mac frame 1440 × 800, ground rgb(66,66,56); phone 257 × 558 (62% of the screen
height, ratio 402:872), radius 41px. The phone's own contents rise 28 units each between
p .5 and .9 (smootherstep). A side note with a drawn leader line writes itself in as the
section enters (line draws from 10% to 70% of the entry, words un-blur from 72%).

## Closing

`section.closing` is `position: sticky; bottom: 0`, one screen tall, ground rgb(27,27,22), with
the flower print behind the form. The page slides off it. Same curtain as joinarlo.com.
