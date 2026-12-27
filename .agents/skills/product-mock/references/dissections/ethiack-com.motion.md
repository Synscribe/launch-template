# ethiack.com: motion, shaders and cards

Measured 23 Dec 2026 at 1440 × 900, headless. Page is 18,330px tall, Nuxt + three.js + GSAP
(ScrollTrigger, SplitText) + Lenis + Rive.

## Read this first: what was seen and what was only read

- **Update 23 Dec:** the shaders were later seen running (headless Chrome started with graphics
  on; see the catalogue). The hero is a dim night photo with a fine mosaic and a small bright
  cluster under the pointer. The SEE / TEST / ACT grounds are mostly dark, with big cells
  (about 45px at 900 high), a few lone lit cells, and a bright cluster with a pale core and a
  soft glow around it. Fine vertical scan lines lie over everything. Much darker and chunkier
  than the first build of specimen 45 assumed.

- **WebGL does not run in our headless browser** (`getContext('webgl')` returns null). Every
  shader on this site draws into one WebGL canvas that spans the page, so **no shader was seen
  running**. The hero, the pinned section's scan line, the SEE / TEST / ACT grounds, the
  solution-card spirals and the footer are described from the site's own shader source, which
  was read in full. Numbers there are exact; how it looks is not verified by eye.
- Everything in the DOM (text effects, frames, cards, sticky layout, hovers) was seen and measured.
- Two overlays block the page and were removed first: the Cookiebot dialog and a promo modal
  (`#exc-overlay`) that opens by itself.

## 1. The shell: a code editor around the page

- A fixed bar 28px tall at the top holds one tab per section, named like files
  (`Index.page`, `Issue.section`, ...). Mono 10px, green rgb(94,255,136). The tab of the section in
  view is lit; a green line under the bar grows with scroll (scaleX mapped to each section's own
  scroll progress across that tab's width). The tab label types itself at 0.06s a letter.
- A fixed panel 334px wide on the right is a fake console: line numbers and short code lines that
  type themselves. It can be closed.
- The nav is a pill fixed at the bottom: 933 × 44 at 163px from the left,
  radius 17px, 24px from the bottom, rgb(152,254,184) at 80% with an 8px backdrop blur. The logo sits in a dark
  inner pill 129 × 40, radius 16px.
- The page is laid out in a 1260px column and the open panel overlaps its right edge. Most
  cards sit in a 1040px column at x 112.

## 2. One post-process for every shader slot (source, not seen)

Each slot (`data-shader="..."`) pairs a simple greyscale generator with one shared filter chain.
This chain is the look of the site and is the thing worth rebuilding:

1. **Pointer spot.** A soft disc is painted into the grey image at the pointer: radius 0.05 to
   0.1 of the slot height, falloff 0.04 to 0.2, white or black, opacity 0.5 to 1.
2. **Mosaic.** The image is sampled on a grid of `mosaicRes` rows (16, 20, 36 or 48; columns =
   rows × aspect) and each cell's brightness is cut to 6 grey steps at 0.1 / 0.25 / 0.45 / 0.65 / 0.85.
3. **Palette.** Brightness is mapped to a 7-stop ramp between two colours, with hard steps at
   0.15 / 0.3 / 0.5 / 0.7 / 0.875 / 0.975. Ramps: green rgb(94,255,136) to white (light
   sections), rgb(6,18,23) to rgb(81,219,119) (dark sections), rgb(17,37,41) to green (cards).
4. **Bottom fade** (some slots): mix to green over the lowest 75%.
5. **CRT.** Rows shift sideways by `0.004 × (0.05·sin(50y + 3t) + 0.5·sin(8y + 1.5t))` plus a
   slow tear of 0.025; vertical scanlines `sin(x / 0.4 − 5t)` mixed in at 10%; then the whole
   slot is dimmed by a "backlight" of 0.5 to 1.

Generators:

- **Hero (`bitmap`)**: a photo, mosaic 48 at 25% blend, pointer spot on. Where the photo is black
  a faint grid shows (lines every 1/40 of the size).
- **Pinned section (`scan`)**: one soft horizontal band on the dark ground. Its position is the
  scroll progress of the pinned section. Its height breathes ±5%, its brightness flickers ±7%
  fifteen times a second, and it is filled with blocky noise that reseeds in steps.
- **SEE**: Perlin noise, scale 0.6, drifting on a slowly turning path.
  **TEST**: one blob that grows from 0.5 to 3.5 times over a 7s cycle with a 2.5s pause.
  **ACT**: small blobs (0.08 to 0.18) that blink at random places: 0.2s in, 1s held, 0.7s out,
  one every 3s, over fine "stain" noise.
- **Solution cards (`spiralTriggered`)**: a spiral arm, `rotate(r·6π − 1.4t)`, 0.3 wide. On
  pointer enter a pulse of brightness runs down it for 2s (`sin(phase·π)` envelope).
- **Case-study image (`featuredCards`)**: a change of picture revealed cell by cell. The grid is
  `uCols` columns; each cell flips when progress passes `(column + 1) / columns × 0.8 + random ×
  0.2`, so it sweeps left to right with a ragged edge, bowed at top and bottom early on.
- **Tunnel (not placed on the home page)**: ten nested rectangle outlines growing as `p⁴ × 0.52`,
  with rays to the corners; the centre follows the pointer.

## 3. The pinned statements (seen)

- Section 5,400px tall starting at 1,480; a 900px sticky stage, so 4,500px of pinned scroll.
- Four states, switched at equal shares of the scroll: three problem statements, then the answer.
- **Text**: 86px dot-matrix display face (FK Raster, "blended" cut), line-height 1, letter-spacing
  −8.6px, uppercase, centred, pale green rgb(200,255,217). On each switch every letter is
  swapped for random characters 5 times at once, 0.04s per swap, slowing a little each time
  (÷0.9), and 80% of letters also blink off for 0.03 to 0.11s. Then the real words stand.
- **Frame**: a thin rectangle with four small corner marks hugs the text block. Padding 8% of
  the viewport width (115px). On each switch it resizes to the new text in 0.7s power2.inOut;
  on first entry its outline draws on in 0.8s (stroke-dashoffset). Two corner marks turn 180°
  per switch (0.5s, 0.3s apart) and change colour: red #de2d3b and amber #fbbf24 on the second
  statement, green #5eff88 otherwise.
- **Around it**: short code snippets type themselves at fixed scattered positions (0.02s a
  letter), are deleted letter by letter and replaced, 0.4s apart. On the second statement they
  also flicker with scattered character swaps.
- **Last state**: frame outline undraws (0.8s), a description line fades up 12px in 0.3s.
- The scan-line shader behind follows the same scroll progress (not seen).

## 4. "Meet the Hackian" (seen)

- A light section 3,056px tall. Behind it a 7-column grid of 180 × 162 cells (1px pale lines,
  12.4px inner radius) and a looping 10s film of a head, 1260 × 1291, pinned inside the section.
- The title is set as single letters spread across the full width in the grid cells.
- A sticky green-to-pale gradient (1440 × 1080, `top: −90px`) slides under the stats that follow.

## 5. Cards

**Stat bento** (5 cards, 23px gaps, radius 26.3px, in the 1040px column):

| Card | Size | Ground | Inside |
|---|---|---|---|
| Remediation | 453 × 327 | pale mint rgb(231,255,237) | a 229px green ball with a 20px-blur shadow copy; **the ball follows the pointer**: 8% of the pointer's x offset and 5% of y, eased 0.5s power3; on leave it springs back in 1.5s (elastic). Figure bottom right |
| Accuracy | 453 × 327 | dark rgb(14,31,34) | **a drum of figures**: 12 values 0.1 apart in the 156px dot-matrix face; the target sits in the middle at full size, neighbours tilt 12° each and shrink (0.93, 0.80, 0.63...) and fade. It rolls to the target once when the card is 10% into view |
| Speed | 563 × 679 (two rows tall) | Rive animation | "30x" at 158px over radar arcs |
| Savings | 453 × 334 | Rive animation | figure at 86px over stacks of coins |
| Findings | 563 × 334 | solid green rgb(94,255,136) | a grid of dots on the left, label and figure right |

The two Rive cards showed their fallback stills here (Rive needs WebGL), so **their motion was
not seen**. The drum's roll duration is not measured: it had finished before it was looked at.

**SEE / TEST / ACT** (three stacked blocks, 1040px wide):

- Each block has a header bar 1040 × 97 and a body 675 to 739px tall.
- The headers are sticky and stack: `top` 60px, 157px, 254px (97px apart), so by the third
  block all three labels are pinned in a pile at the top.
- Each header's ground is a strip of a 24s looping film (1040 × 253, blurred and darkened): a
  dark bar with a soft red or violet glow drifting through it. Icon + label, about 30px type (read from a still).
- Body: a heading in about 27px, three label + sentence pairs, then a row of three icon notes.
  The ground is the block's own shader (not seen) under a 25% black layer.

**Solution cards** (6, in a 3 × 2 grid): 344 × 270, 4px gaps, square corners, rgb(14,31,34).
Icon top left, arrow box top right, name at the bottom. On hover: the ground goes clear in 0.5s
cubic-bezier(0.23, 1, 0.32, 1) so the spiral shader behind shows and pulses, the arrow box
fills green, the name turns green and moves up to make room for a two-line description.

**Case study** (one row): tab buttons 185 × 117 at the left (3 stacked), image 225 × 350,
text card 420 × 350, two stat tiles 185 × 175. All radius 26.3px, 1px borders at 20 to 30%.
Choosing a tab runs the cell-by-cell picture change.

**Films**: the head (10s), the three header strips (24s each), a laptop film 1260 × 1272 in the
platform section. All loop, muted. They carry the "real object" moments; the shaders carry the rest.

## 6. Hovers and small things (seen)

- Buttons are two parts: a square icon tile and an outlined label, 38 to 40px tall; the tile's
  ground fills on hover.
- Card transitions use 0.3s or 0.5s cubic-bezier(0.23, 1, 0.32, 1).

## Not measured

- Anything a shader draws, by eye. The drum's duration. The Rive cards' motion. The final
  "validate" sticky stage (1,800px) beyond its layout: a centred headline with code chips typing
  over it, then a green field rising from the bottom into the footer.
