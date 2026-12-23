# savvia.studio/en: motion and cards

Measured 23 Dec 2026 at 1440 × 900, headless. Two sources: the live page (inline styles
sampled every 120px of wheel scroll, real pointer hovers) and the site's own scripts and
styles, which are small hand-written modules and state every formula. Where a number comes
from their code it is exact; where it comes from a sample it says "sampled". Nothing here is
their text or their pictures.

Page: 11,914px. Astro, no animation library. Everything is hand-written canvas, WebGL, SVG
and CSS. The same shader paints the hero tree, the roots and the footer landscape.

## 1. The sentence that lights up as you scroll

- Split into words (no-wrap) and characters. Characters rest at opacity .2 and end at 1.
- Each paragraph has a budget of `40 + characters + 10` units. Scroll progress runs linearly
  from "first paragraph's top at 80% of the screen height" to "last paragraph's bottom at 80%
  of the screen height", and is spread over the budgets in order.
- Inside a paragraph, the first 40 units fade the whole paragraph in (0 → 1, smootherstep
  `6t⁵ − 15t⁴ + 10t³`). After that, character `i` has opacity `.2 + .8 × clamp((d − i) / 10)`,
  where `d` is the units spent. So the lit edge is a soft band ten characters wide.
- Opacity is rounded to steps of .02. Type 28px display serif, block 14em wide, centred.
- On scrolling up, progress is held ahead by up to 3% of the screen height so it does not
  flicker. Off under reduced motion.

## 2. The wave edge between sections

- One strip sits on top of each section that has it. Height `clamp(90px, 24lvh, 240px)`
  (216px here), background = the colour of the section it belongs to, drawn only through a
  `clip-path: polygon()` of 121 points. No SVG, no canvas, no image.
- Progress `v = clamp((screenHeight − sectionTop) / (screenHeight × 0.72))`; the footer uses 0.9.
- Height of the hump, as a share of the strip: `n = 1 − (1 − v)^2.2`.
- Width of the hump, in % of the page width: `w = 12 + 310 × v⁴` (doubled under 768px).
- For point `e` of 0..120: `t = e/60 − 1`; `r = asinh(50 / max(0.6w, 1))`;
  `x = 50 + sinh(r·t) / sinh(r) × 50`; `s = (x − 50) / w`;
  `y = 100 − 100 × n / (1 + s²)^1.5`. The points are packed toward the centre.
- Read: a narrow peak rises in the middle, then spreads until the edge is almost level as the
  section arrives. It is driven by scroll only, never by time.
- Inside the hump the previous section's content is shown again in the new section's
  colours (a clone, inert), so text appears to change colour as the wave passes over it.

## 3. Hero: the tree, the roots, the zoom out of the screen

The tree and roots:
- Each is a painted still (a transparent image) shown through a fragment shader. It is not
  drawn stroke by stroke; the shader reveals it outward from one point.
- Tree origin (0.5, 1), the foot of the trunk. A coral drop falls first: 0.95s, position
  eased `t²`, radius 4.5px; on landing a line spreads along the ground to 30% of the width
  (ease-out cubic, 0.9s).
- Growth `g = 1 − (1 − clamp((t − 1.05) / 3.6))^1.6`, t in seconds. About 4.2s after the drop
  the hero is marked grown.
- A pixel shows when `g × 1.4 − d − 0.1 + noise > 0`, with `d` the distance from the origin
  (x squeezed by `aspect × 0.55`, all × 0.95) and two layers of value noise (±.08 and ±.025),
  so the front is ragged like wet ink. Behind the front, a coral tint fades out over 0.25.
  Ahead of it, the picture's outlines appear first as pale lines (edge detection on
  luminance, visible where `g × 1.75 − d > 0`).
- Always running when the wind is on: the sample point jitters by 1.3px in 3px blocks, 12
  times a second; some rows smear 4 to 12px sideways; hue drifts ±0.1 rad; soft edges
  become a 5px halftone dot grid turned 45°.
- Pointer: x and y are eased 5% a frame. Three warm light bands (gaussians at .54, .62, .70
  across a 108° slant) slide with the pointer and screen onto the tree at 50%.
- Clicking the tree changes the season: the leaf colours remap outward over 2.2s, and a new
  canvas is wiped in through a round brush mask over 2.6s (smoothstep).
- Roots: same shader, origin (0.5, 0), growing downward, 3.6s, same curve, starting when
  the strip is in view (five times faster if already scrolled past).

The zoom out of the screen (sampled):
- Section 2340px, sticky child 900px, so 1440px of pinned scroll.
- The scene is one wide photo of a desk by a window with a monitor. It starts at scale 4.895
  about the centre of the monitor's screen (transform-origin 798.7, 427.3), so the screen
  covers the page and the hero appears to continue inside it.
- Scale against pinned scroll: 0px 4.895 · 120px 4.615 · 240px 4.009 · 360px 3.335 ·
  480px 2.758 · 600px 2.357 · 720px 2.163 · 840px 2.086 · 960px 1.827 · 1080px 1.509 ·
  1200px 1.238 · 1320px 1.061 · 1440px 1.000. Two eased stages with a rest near 2.1.
- The monitor's screen goes from 1706 × 927 to 348 × 189 on screen. A title inside it scales
  1 → 0.204 by the same curve. The background is four photos (one per season), cross-faded.
- Not measured: the snow or leaves canvas over the scene, and the "sit down" mode.

## 4. The library map

- One SVG, 1600 × 900 units, a card 236 wide in the middle, six labels on the left and ten
  on the right, joined by cubic curves.
- It is a film, not a hover piece: a 21.3s loop played at 0.62× of real time, started when
  the block is 12% into view and paused when it leaves. No pointer response.
- Lines: a coloured pulse 18% of the line long runs along a line in 0.5 to 0.55s
  (cubic-bezier(.6, 0, .4, 1)) with a dot at its head, using stroke-dasharray and
  stroke-dashoffset on a path of length 1. Starts are 0.15s apart on the way in.
- Right-hand lines are hidden, then draw in over 0.3s; their label fades and grows
  0.9 → 1 over 0.45s (cubic-bezier(.16, 1, .3, 1)). These land 0.4s apart.
- When a pulse arrives, the label and the matching row in the card glow in one of four
  colours and fade over 0.6s (25% up, 75% down).
- The camera moves through keyframes, with the zoom interpolated in log space: wide, in on
  the left labels, in on the card, a dive into the card (scale 40) where a page is built,
  then back out. Four named cursors travel with it on arcs.
- Not measured further: the page-building scene inside the dive.

## 5. The footer landscape and the big word

- Footer 900px. Landscape height `min(33.35vw, 62lvh)`. Three painted layers, each 200% wide
  and scaled 1.04: hills, trees, grass.
- Reveal: once 30% of the footer shows, a drop falls from the logo to the horizon and the
  three layers ink outward from where it lands, 2.6s, `1 − (1 − t)^1.6`.
- Scroll: `n = clamp((screenHeight − footerTop) / footerHeight)`, `p = (1 − n)²`. Each layer
  moves down by `p × d`: hills 40px, trees 90px, grass 150px. They rise into place as the
  footer arrives; the nearest layer travels furthest.
- Pointer, eased 7% a frame: x shift `−2 × mx × m`, y shift `−my × m + m/2`, with m = 6, 20,
  34px. Sampled: pointer far left moved the layers +2.2 / +7.4 / +12.6px.
- The word is fitted to the content width (1188px wide at 296px type, line-height .82), set
  19% of the landscape height above the bottom. It is two copies clipped at a measured x
  (681px, after the fifth letter): the left part sits in front of the grass, the right part
  between the trees and the grass. The word threads through the picture.
- A light band at 108° follows the pointer across the word. Hover brightens it 88% → 100%.
- Weather: a 2D canvas over the word. Snow in winter (about 1900 flakes) and leaves in
  autumn (about 300) fall and settle on top of the letters, using a half-resolution mask of
  the word. Spring and summer have their own scenes. Read from the code, not measured.

## 6. Cards

Work cards (the mosaic):
- Grid 1200px wide, cards offset in a loose three-column stagger. Card picture 282 × 282,
  384 × 384 or 282 × 353, radius 8px. Caption 16px under it: name 24.6px display serif on
  the left, a 13px tag on the right.
- Two kinds. "Stain": a flat brand-colour ground with a browser mockup 320 × 186, radius 6px,
  tilted −2.5° or +4.5°, hanging off the card edge. "Scene": a photo of a phone or screen on
  a wooden stand, shown at 2.88× so the device fills the card, with the site's own page set
  into the device screen.
- Arrival: the picture opens through a clip-path over 1.2s (cubic-bezier(.16, 1, .3, 1)),
  the mockup slides 1.4s and scales 1.8s, the caption fades 0.9s; each card is 0.11s later
  than the one before.
- Nothing plays at rest. Videos are paused and a 32px play badge shows bottom right.
- Hover, stain card: the mockup straightens to 0°, scales to 88% of the card width and
  centres (sampled: scale 0.793, shift 2.9 / 24.4px), and its video plays. Hover, scene card:
  the photo scales to 1.06 and the video on the device plays. On both, the play badge fades
  out (0.4s), an open badge fades in, and a small pill of view switches appears top left.
- Click opens a viewer at 1.6:1 with next and previous.

Services panel:
- Left 473px: three options as large display-serif names (54px), each row 99px, radius 8px.
  The open one shows 136px of description (grid-rows 0.55s, text fades 0.5s after 0.12s).
- Right 663 × 484: a heading with the chosen name underlined, then four groups of checklist
  rows in two columns of 315px, each row a 20px ring and a label.
- Motion: when the panel is 25% in view or an option is chosen, a drawn cursor travels to
  each row that must change and ticks it. Travel `min(320, 140 + distance × 0.28)` ms to
  tick, `min(200, 90 + distance × 0.18)` ms to untick, cubic-bezier(0.22, 1, 0.36, 1). The
  cursor dips to 0.8 for 230ms on a tick. Tick: the disc scales 0 → 1 in 0.36s
  (cubic-bezier(.34, 1.5, .64, 1)), a ring pulse 0.6s, the tick stroke draws in 0.4s after
  0.14s. The cursor fades 420ms after the last row.
- Hover does nothing extra; the options are buttons with arrow keys.

Ask us anything:
- Left 486px: heading 48px, two 48px faces overlapping 12px, two lines of 16 and 14px.
- Right 588px: a thread, then six suggested questions as pills (38px tall, 14px), then an
  input 528 × 48 with a 48px round send button.
- Bubbles: the asker's is dark, radius 18px with one 4px corner, right aligned. The reply is
  white at 58%, the mirrored corner, with a 32px face beside it and a 13px name above.
- Motion: the question arrives in 0.55s (ease-out-expo). After 450ms three 6px dots pulse
  (1.1s loop, 0.15s apart) for `min(2000, 700 + 7 × characters)` ms, then the answer arrives
  the same way. The chosen pill is removed and the next hidden one takes its place.
- Pills change ground and shadow in 0.3s on hover.

## Also moving well

- Headings rise word by word from behind a clip: 112% → 0, 0.9s ease-out-expo, 45ms apart.
- Blocks come into focus: opacity 0 and blur 10px → clear, 0.9s and 1.1s, 90ms apart.
- Inside the monitor, three named cursors draw a wireframe box by box, then a round brush
  wipes the finished page over it in 1s.
- A light beam across the hero and footer leans with the pointer (30vw × pointer x).
- The site has four seasons; a click swaps every picture through the same ink wipe.

## Not measured

- The snow and leaves canvas over the window scene, and the weather physics in the footer.
- The page-building scene inside the library film.
- Anything at phone width.
