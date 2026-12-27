# microsoft.ai: motion, the hero light and cards

Measured 23 Dec 2026 at 1440 × 900, headless. WordPress with hand-written custom elements, no
animation library: every scroll effect is its own small class driven by `scroll` + rAF.

## Read this first

- **The blank screenshots on the first pass were a dead tab, not the site.** A fresh tab paints
  the whole page. Nothing on the page is gated on IntersectionObserver or on WebGL.
- **The hero light was first read from source only, and read wrong.** It was later seen running
  (23 Dec, headless Chrome started with graphics on; see the catalogue). What it looks like: a
  few very large, soft bands of sand and tan lying across slate at one slant, some running
  edge to edge, with a fine grain where light meets shadow. Not many small spots.
- With motion on, the page is 11,712px tall; with reduced motion (or the site's own
  "accessibility mode") every pinned block falls back to a plain layout and the page is 7,502px.
  All scroll effects below are skipped under reduced motion. That fallback is worth copying.

## 1. Hero: dappled light that follows the pointer (source, then seen)

Layout (seen): full screen, slate blue rgb(115,139,156). Serif headline 80.3/83.5px,
letter-spacing −4px, cream rgb(250,248,243), centred; one 24/31px line under it; a cream pill
button 134 × 34. Static ground: a radial slate centre over a 33° linear gradient that runs
sand #e4d093, tan #d8ae7c, slate, slate, tan, sand: warm light in two opposite corners.

The canvas paints sunlight through leaves:

- Space is rotated −33° and stretched 4× along the light, so round spots become long streaks.
- **Canopy**: 3-octave gradient noise at scale 1.6, drifting (0.03, −0.02) per second, decides
  where light can fall. Ambient 0.31, cluster 0.6.
- **Spots**: a jittered grid at frequency 8.5 ÷ spot size 6.5 = **1.31 cells per screen
  height** on both axes (not 8.5 by 6.5). With the 4× stretch each cell is about three screen
  heights long. Each cell holds one blob, radius 0.22 to 0.42 of the cell, turned at random and
  squashed up to 45% on one axis, with an edge that fades over the whole radius (softness 1)
  and wobbles on three sine lobes (2, 3 and 5 per turn) at 0.35 / 0.27 / 0.2 rad per second.
  A second layer at 1.9× the frequency adds smaller spots at half strength. Density 0.75
  hides a quarter of the cells.
- **Light** = spots × canopy + 0.6 × canopy, so the canopy also lights the ground between
  spots; that is why the bands merge into broad fields.
- **Colour**: light 0 to 1 maps slate to tan (from 0.04) to sand (from 0.35), blend width 0.43,
  contrast 1.14, with an airbrush speckle only where light meets shadow, and a 3.5% vignette.
- **Pointer**: a trail of 12 points. The head eases to the pointer (rate 8 per second); each
  later point eases to the one before. Each adds a soft streak of light, radius 0.16 growing
  40% down the trail, strength 0.2, stretched 2.5× along the light, brighter when the pointer moves fast; later points ease at 22 per second. With no pointer for
  4s the head wanders on a slow figure (`0.5 + 0.2·sin(0.13t) + 0.07·sin(0.31t)`,
  `0.5 + 0.16·cos(0.11t)`), so it is never still.
- **Self-balancing exposure**: every 4th frame a 32 × 18 copy is read back and the exposure is
  nudged so the average brightness holds steady.
- Speed 0.8. Rendered at 75% resolution, capped at 4.5 million pixels. Fades in over 0.7s
  once the first frame is drawn. Pauses off-screen and in hidden tabs.

## 2. Hero becomes a card as you leave (seen)

The hero's coloured ground insets from the page edges as you scroll: left inset 0 / 7 / 30 /
49 / 51px at 0 / 100 / 250 / 400 / 600px of scroll, height 900 to 836px, corner radius 0 to
11.8px. It is done by about 450px. The text does not move. The header is a floating cream bar
1178 × 50, radius 11px, 20px backdrop blur, 9px from the top.

## 3. News: one big story held while three scroll (seen)

Grid 1178px: 686px + 386px, 106px gap. The left article (image 687 × 429, radius 11px, title
36/43px serif) is sticky at 22px while three cards on the right (386 × 351, image 386 × 242,
38px apart) scroll past: 496px of hold. Hover: the image scales to 1.025 in 0.4s
cubic-bezier(0.43, 0.195, 0.02, 1).

## 4. Model cards fly in around the heading (seen, every 260px)

- Track 3,942px tall with a 900px sticky stage (3 screens of scroll), `perspective: 1400px`.
- **Start**: the heading alone, centred (36/40px serif, −2.16px). The six cards wait outside the
  screen: top row at (−651, −706), (0, −642), (651, −706); bottom row at (−400, 455), (0, 405),
  (400, 455) from their final places, pushed back 160px in depth, tilted 14° (rotateX), swung
  16° (rotateY, side columns only), banked 9° (rotateZ), scale 0.9, opacity 0.3, 3px blur.
- **Flight**: each card runs its own 0→1 progress, eased `1 − (1 − p)⁴`, started in rank order
  0.06 of the scroll apart: top centre first, then bottom centre, then the corners. The path
  bows sideways by 16% of its length. Opacity reaches 1 at 55% of the flight; blur is gone at 70%.
- **Heading**: fades out, blurs to 6px and shrinks to 0.82 over roughly the first 860px of the
  pin (16% to 46% of the flight), as the two rows close over where it stood.
- **Then**: the whole grid drifts up and grows to 1.03 while the third row (2 more cards)
  arrives the same way. A scroll smoothing of 0.82 per frame sits on top.
- Measured: at 260px into the track the top-centre card is at y −340 with opacity 0.53; at
  780px the corners are at (±223, −118); by 1,300px the first six are home.
- **The card**: 363 × 354, white, radius 11px, padding 22px, no shadow. Small grey category
  line 14/17px, name 24/30px serif, a 156px watercolour picture centred, two lines 14/17px,
  "Learn more" bottom left. Columns 383px, gaps 14.6px and 13.7px. Hover: a 1px border
  rgb(183,180,175) in 0.16s, and the link underlines. Nothing loops inside the cards.

## 5. Quote cards that stack (seen)

Three cards 530 × 459 to 525, radius 11px, padding 27px, grounds blue-grey rgb(218,226,233),
pale blue rgb(222,241,255), white. Each is sticky, 33px lower than the last (tops 188 / 221 /
253px). As each new card covers one, the covered card shrinks from its top edge: 0.945 with
one card over it, 0.89 with two (5.5% per card, floor 0.8). After the last card lands the pile
holds for a quarter of a screen (225px), then leaves together. Quote 36/36px serif.

## 6. Product tiles fold into one mark (seen, every 110px)

- Eight white tiles 110 × 110, radius 5.5px, 29px apart in one row, over a heading and a button.
  Block 1,577px tall: an 812px sticky panel (top 88px) plus 765px of scroll.
- **In**: as the row enters, tiles fade and rise 22px, 4% of the entry apart, left to right.
- **Gather**: from 18% to 66% of the pinned scroll, every tile slides to the centre of the row
  (smoothstep), the outer ones travelling 485px.
- **Flip**: from 45% to 80%, the pile turns 180° about its vertical axis (`perspective: 913px`).
  Past 90° the tiles are hidden and one brand tile, which started at −180°, shows its face. It
  ends flat: eight products have become one mark.
- Measured: tiles at ±17px at 91px past the pin, ±179px at 201px, ±387px and 19° at 311px,
  120° at 421px, done at 531px.

## 7. Closing panel (seen)

Text left (label 14px, statement 36px serif, paragraph, outline pill button) and a 551px-wide
autoplaying muted film on the right. No scroll effect.

## Not measured

- The hero light by eye. Button hover beyond its 0.3s cubic-bezier(0.215, 0.61, 0.355, 1)
  ground change. The header's dropdowns. Phone layout.
