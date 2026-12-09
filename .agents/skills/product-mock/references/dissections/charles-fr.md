# charles.fr — La maison Charles (siteinspire pick, 2026-12-08)

Measured 2026-12-08, `dissect-site.sh`. Raw: `charles-fr.json`.
Found via siteinspire front page (founder-sent source). NOTE: this is the
Paris bronze-luminaire maison (est. 1908), not the telehealth Charles — it
earns its place as the most extreme measured example of editorial type-only
restraint from a company selling trust and heritage.

## Type — the radical measurement

- **One face: EB Garamond ×198** text nodes (plus 6 -apple-system fallbacks).
- **One weight: 400 ×204 — 100% of the page.** No 500, no 600, no 300.
  Hierarchy comes from size, caps and space alone. The only other site in the
  library at one face + one weight is titan (neueMontreal 400 ×283).
- Sizes: 16px ×189 carries nearly everything; 25 ×6, 13 ×5, 15 ×4. The site
  is almost monosize — hierarchy is spatial, not typographic scale.

## Colour

- Ground **`rgb(251,247,242)`** warm paper. Ink `rgb(31,28,19)` ×161 (warm
  near-black), reversed `rgb(255,252,248)` ×21, one secondary
  `rgb(103,94,73)` ×13 (olive-brown). **Five colours total.**

## Motion

- Zero infinite loops (the two keyframe loops present are a preloader dot and
  swiper spinner — load states). Link underlines animate scaleX in/out with
  transform-origin swap (`link-underline-in/out`) — the one interactive
  flourish. An intro sequence (`intro-zoom` from scale 1.2, `intro-fade`,
  content translateY(100dvh)) runs once on load.
- 0 of 22 below-fold elements change on scroll.

## Read for Altair

The maison treatment: one serif, one weight, warm paper, five colours,
hierarchy from space. It proves a trust-and-heritage business can run display
and body on the SAME face and weight and still read as expensive — the
opposite construction of every AI-template site. Transfers: the one-face
one-weight bet, spatial hierarchy, caps-and-tracking labels, the scaleX link
underline. Does not transfer: EB Garamond's exact use, the hexes, the
preloader intro.
