# hazel.ai: surfaces, cards and motion

Measured 23 Dec 2026 at 1440 × 900, headless. Webflow + GSAP (ScrollTrigger, SplitText,
CustomEase) + Lenis (`duration: 0.2`, off on Safari and under 768px). Numbers come from the
site's own scripts (`main.js`, `gl.js`), ScrollTrigger's live list, and computed styles. Nothing
here is copied code; the algorithms are described so they can be rebuilt.

**Headline finding: almost nothing on this page loops.** A 4 s frame recorder at twelve stops
found one self-running thing, the tab progress bar. The "animated" icons in the cards are still
pictures. The page feels alive because of (a) painted, grainy picture grounds, (b) one-shot
entrances with a long soft ease, (c) parallax on the picture grounds, (d) a heading reveal that
lights letters from the middle out.

## 1. The grainy colour-field surfaces: pictures, not shaders

- Every ground is a raster image (`.avif`, 1440 wide) set to cover: hero 1456 × 1252, stat block
  3000 × 1679, card grounds 1440 × 959 / 1342 / 1473. The grain, the fine horizontal ribbing and
  the colour fields are baked into the picture.
- Two overlays add texture on top: a linen-weave image at **opacity .2** (cards) or **.07**
  (testimonials), and a grain image at **opacity .1 with `mix-blend-mode: overlay`** (CTA block).
- Colours read from stills: warm amber `#c8862e`-ish to slate blue `#4a5a78`-ish, with a dark
  umber. Not measured as values; pick from the client's palette.
- No drift over time and no pointer reaction on any of these. Motion comes only from parallax:
  each ground image sits in a clipped box and moves `yPercent 0 → 14` (large ones `0 → 24`),
  linear, scrubbed from "box top hits viewport bottom" to "box bottom hits viewport top".
  The hero ground moves `y 0 → 30vh` over the hero's exit.

## 2. The one real shader (gl.js, WebGL2)

Used for the hero reveal on other pages and as `data-fluid-bg` behind the CTA block
(1300 × 418). It takes **one still gradient image as a texture** and does two things:

1. **Bloom reveal** (once): a soft front grows from the top-left corner. Field = 40% a diagonal
   ramp at 135°, 60% radial distance from that corner, plus low simplex noise (scale 2.4,
   amplitude .02). `smoothstep` of width `softness .17` around the front; ease-out cubic over
   **2.5 s**. While revealing, the image zooms **0.5 → 1** from the top-left over 3 s, and the
   unrevealed side is blurred (3 × 3 box blur, radius up to 16px, never below 12px so the whole
   thing stays soft).
2. **Liquid flow** (endless, 9 to 10 s loop): the texture coordinates are displaced by
   `warp × 0.12 − drift`, where `warp` is simplex noise of simplex noise (domain warp, scale
   0.5), and `drift` moves each pixel round a small ellipse aligned with a curl-noise direction
   field (travel 0.4 uv per cycle, phase offset by the noise so waves travel through it). The
   displacement is soft-limited (`d / (1 + 1.2|d|)`) and faded to zero within 22% of the texture
   edge. Flow speed 0.2 cycles per loop; the fold morph runs at a third of that.
3. Grain: simplex noise on pixel coordinates × 0.5, amplitude **.03**, static (not animated).
   Vignette 0. Background `#FFFDFA`.

**Unmeasured:** which texture the CTA canvas uses on the homepage, and whether it is visibly
moving there (canvas pixels were not sampled over time).

## 3. Line fields and the footer wave

- The fine wavy line field behind "We protect and respect your data" is an **image**
  (1440 × 642, shown 1872 × 633 at opacity .8). It enters with a CSS mask wipe from the bottom up:
  `mask-position 50% 100% → 50% 0%`, `cubic-bezier(0.4, 0, 0.2, 1)`, fired by an
  IntersectionObserver with a −15% bottom margin. Mask size and duration constants not read.
- The dithered black wave behind the dark footer is an **image** (`footer-bg`, 1440 × 1554).
- Footer name: an SVG word about 1300px wide. On pointer over the footer a second copy with a
  three-stop linear gradient (`#DF9A65 → #DBA878 → #EBBE93`) fades in over .35 s, masked by a
  radial gradient (`circle 50vw`, solid to 50%, then to transparent) centred on the pointer; the
  centre follows the pointer with a 0.5 s power3 ease. Fades out on leave.

## 4. Entrances

| What | From → to | Time, ease | Stagger |
|---|---|---|---|
| Hero sequence (load) | image "rise" at .2 s (1.2 s); title highlight at .5; text at .8; list .9; buttons 1.0; eyebrow 1.35. Fades are `y 1rem → 0`, opacity 0 → 1 | .5 to .6 s, power3.out | list .1, buttons .08 |
| Section headings (`data-highlight-text`) | split to letters; each letter starts at **opacity .2 in the highlight colour**, goes to opacity 1 in .2 s (power1.inOut), then to the text colour in .4 s (power3.out) starting .2 s later | fires when the heading's top reaches the viewport bottom, once | per letter: `line index × .1 + distance × .04`, distance counted **from the middle of each line** when centred, from the left when left-aligned |
| Card UI (`data-card-ui` inside `data-animate-cards`) | `y 6rem → 0` (no fade) | 1.1 s, power4.out | .1 each, from the centre when more than two, else from the start |
| Tab pictures | see section 5 | | |
| Stat figures | count from **80% of the value** to the value in **12 discrete ticks** over 1.5 s (`steps(12)`), then set to the exact text | fires when the group's top reaches the viewport bottom | .1 between figures, left first |

Custom eases: `hazel-ease` = `M0,0 C0.0846,-0.0003 0,1 1,1` (about cubic-bezier(.085, 0, 0, 1));
`main` = cubic-bezier(.649, 0, 0, 1); buttons `cubic-bezier(0.625, 0.05, 0, 1)`.

## 5. Card families (all sizes at 1440)

| Family | Size, radius | Layout | What moves |
|---|---|---|---|
| **Icon cards** (three across) | picture 416 × 277, r16, on a 420 × 321 ground; caption below: mono label 13px in orange, then 17/22.9 title and grey text | row of three, 24px gap, x 72 / 510 / 950 | nothing loops. The icons (sliders, dot and ring, orbit) are part of the picture |
| **Tabs with a picture** ("Never miss a detail…") | picture box 636 × 593, r24 (inner r16); list 480 wide at x ≈ 1010; closed row 32px, open row 141px | picture left, four rows right with a 4px vertical bar | **the only loop.** The active row's bar fills top to bottom in **7 s linear** (scaleY from 4px), then the next row opens: rows resize in .6 s power2.inOut, old text leaves `y −1rem` in .25 s, new text enters `y 4rem → 0` over 1 s power4.out (stagger .03); the old picture leaves 2rem toward where it came from in .5 s, the new one enters from 4rem in .8 s power4.out after .6 s. Starts when the section top passes mid-screen |
| **Testimonial pair** (slider) | each 596 × 744, r16; portrait card + quote card; quote 28/33.6 white on a painted ground; name strip at y 670 in 13px mono | Swiper, drag, 620px step | photo reveals with `clip-path: circle(0% → 50%)`; autoplay value not read |
| **Bento, two wide** | 636 × 629, r16, `#f2f0eb`, 1px `#e9e6dd` border; text at 25,21: title 17/22.9, grey body | left one has a painted ground with an orbit diagram; right one a settings panel (two toggles, a field, a button) | UI rises 6rem on entry. Hover (cards with an arrow icon only): ground to the hover tint in .32 s `cubic-bezier(.625, .05, 0, 1)`, icon moves .5rem right, press scales to .98 |
| **Bento, three across** | 416 × 453, r16, same ground and border | text top, a floating white UI card below (profile, insights, permissions table) | same as above |
| **Stat block** | full width less 2px, about 1436 × 800, r24, painted ground with parallax 24%; heading 2 lines centred; three figures; one button | figures in a row of three | the count described above |
| **Old way / Hazel way** | each 596 × 712, r16, padding 48; left has no ground, right `#f2f0eb` with a faint picture at opacity .4; label 13px mono, heading 48/48 serif, rows 17/22.9 with hairlines, right rows have orange ticks; full-width dark button at the foot | pair, 24px gap | still on desktop. Under 480px it becomes a toggle: 0.5 s `hazel-ease`, outgoing card `y −1.5rem` and fades |
| **Role cards** | picture 596 × 397, r16 on a painted ground; title 22-ish serif and grey text below | pair | still. The pill and toggle shapes are part of the picture |
| **CTA block** | 1296 × 414, r24, padding 56/48, dark, heading left, two buttons | | the fluid canvas sits behind it |

Buttons: the label is split into letters, each with a copy 1.3em below made by `text-shadow`;
on hover every letter moves up 1.3em in **.5 s**, `cubic-bezier(.625, .05, 0, 1)`, **10 ms apart**.
A small cursor follower exists (spring: velocity += distance × stiffness, × damping; tilts with
vertical speed up to ±90°); its constants were not read.

## Not measured

Painted-ground colour values; the CTA canvas's texture and visible motion; testimonial autoplay;
mask-wipe duration; cursor spring constants; anything at phone width.
