# Six ways `choreograph-site.sh` lies, and how each was caught

Collected 3 Dec 2026 while choreographing 17 reference sites. Every one of these
was a confident number in the JSON that turned out to be an artifact. **Treat the
instrument's output as a list of candidates, never as findings.** Four separate
passes independently concluded the same thing: hold the page still, drive it as a
person would, and look.

The script walks a page in 40 steps and samples every layer. That design is what
produces all six failures: it cannot tell "changed because I scrolled" from
"changed because time passed", and it cannot tell a real box from a wrapper.

---

## 1. `resize A→B` alone is not evidence
`article.bg-black.w-full` on griflan reported `40×40 → 1440×9490`. It is the page
wrapper, **identical at all 31 positions** — the reading was index drift between
samples. A row whose *only* tag is a resize should be re-measured directly before
it is believed.

## 2. Timers read as scroll-linked
voiceflow scored 11 of 20 movers at "scroll-linked 1.00". Frozen at y=3266 for 8
seconds, **41 of 420 layers still changed**, including every one the walk had
flagged. The panels were `display:none`-swapping on a timer. telli's
Build/Run/Improve/Scale hand-off is the same: a 9s/15s `stroke-dashoffset`, not
scroll. **Test: park the page and wait. Anything still moving was never yours.**

## 3. A down-then-up walk fakes scroll-linking for anything spinning
elevenlabs' 526px `promo-glow.webp` has `animation: spin 48s linear infinite`
(7.5°/s). Because the walk spends similar wall time at matching stops going down
and coming back, it scored as scroll-linked and **two runs reported 77° and 91°
for the same element**. Held at `scrollY: 0` it rotated 41° → 131° on its own.

## 4. Lazily-mounted arrivals inflate the mover count
joinvoy's "405 of 417 move" is 189 artwork tiles each firing a one-shot arrival as
it mounts. getfernand's 184 movers became **11 real** after a 10s settle; telli's
and getfernand's resize lists stay polluted by lazy-mount sizes (`600×52`,
`252×88`). **Settle first, then walk.**

## 5. Hover-state layers read as motion
biograph reported 191 movers; every `<video>` held opacity 1 / scale 1.000 /
translateY 0 / filter none at **41 positions**. The movers were Framer hover-state
layers sitting in the tree. This is the exact inverse of the skydive trap — there
the class-walk *missed* real motion (the hero's 14 tiles, transformed inline by JS
each frame); here it *invented* it.

## 6. Pins are false-positived from `parentHeight − elementHeight`
savvia's second "pin" (3.3 screens) is a **zero-height sticky anchor**. grida has a
sticky that is 500px in a 647px parent — 147px of actual run, which never pins.
Check the element has height and that the run is longer than a screen.

---

## What a real finding looked like, for contrast

The mechanisms that survived all six filters were found by watching, and they
came with derived constants rather than round numbers:

- **savvia** — `.escena` scales 4.8954 → 1.0000 while `.titulo-pantalla` goes
  1.0000 → 0.2043, and the ratio is 0.2043 at *every* sample: one scalar times a
  constant. The constant is geometry, not taste — `1730×940 viewport × 0.2043 =
  353×192`, which is the 348×189 glass on the desk, and `4.8954 = viewport ÷
  glass`. A dolly that runs backwards: you begin inside the monitor and scroll
  pulls the camera out of it.
- **vestris** — 33 words, opacity 0.22 → 1.00, a lit front exactly 3 words wide, a
  **0.260 step between adjacent words identical at all four samples**, 26.5px of
  scroll per word.
- **grida** — parallax durations 875 / 318.1818 / 155.5556 / 93.3333 / 70s are
  **one 70s base at depths 8 / 22 / 45 / 75 / 100%**.
- **biograph** — 24 tiles, radius 174.0px, angular step **exactly 15.0°**,
  diameters cycling on a 6-position period.

A number that resolves to a ratio, a base, or a piece of the page's own geometry
is almost always real. A round number that appears once is usually an artifact.
