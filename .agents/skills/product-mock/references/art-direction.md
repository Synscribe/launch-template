# Art direction — the picture shelf, the method, the rules

**The shelf is a PICTURE board, not a word list:** `references/art-board/index.html`
(open it). Real examples, grouped — Jaz's reference board + measured sites +
harness builds. This file is the method + the rules + the family index; the board
is what you actually look at and pick from. (Built from the 23 Dec session; the
word-table that used to live here — woodcut, cyanotype, engraving — was wrong,
fine-art-historical instead of the current vocabulary product sites use.)

## The rules (what art IS, and the traps)

- **An illustration/ground is ART — it carries the FEELING, never the mechanism.**
  The connection to the product is mood + at most one soft symbolic nod (Corridor:
  insurance → a calm meadow = relief). You feel it; you don't read it.
- **Never the literal noun.** A document tool → not a drawing/photo of documents.
  On-the-nose is the trap (a tint on a stock photo of the noun is still the noun).
- **Never a mechanism diagram** (threads/nodes/arrows) — that's an infographic.
- **Never a copied reference style** — derive it for THIS brand.
- **Treated ≠ a colour grade.** A duotone tint is the thinnest, weakest version. A
  real treatment changes the medium/texture (dither, halftone, grain-diffusion,
  pixel, ASCII, motion, shader).
- **No null/flat ground, ever** (vocab-map §1). If no asset is supplied, source a
  real stylised image or build a generative ground before building the direction.

## The method — how to know WHICH art (look OUTWARD, never at the product)

1. **Feeling** — the one emotional state the buyer should have (`decision-path.md`).
2. **Register** — from the brand's character, not its product (modern/precise/
   warm/premium — and what to avoid, e.g. antiquarian).
3. **Subject/metaphor** — from OUTSIDE the product's world, evoking the feeling.
4. **Style/treatment** — pick from the board below, anchored to the Stage-1
   **out-of-category scan** (that scan is where the character comes from). Then
   brief it (`image-prompts.md`) or build it (`interactive-grounds.md`).

## The routes — register rules OUT, it does NOT assign

A direction takes one route. The routes are **source × treatment**, plus two
composition routes:

- **photo (raw)** · **treated photo** · **illustration (raw)** · **treated
  illustration** · **built / generative** (code/shader) — and at the composition
  level, **product-UI-carried** and **type-carried**.

**The register and constraints only rule routes OUT — they never assign one.**
Within what's left it is broad, flexible creative freedom: a technical / dev /
fintech brand can absolutely be an illustration or a treated illustration (an
earlier dry run — a credit tool — took an illustration). Do NOT map a register to a route.

What the register/constraints eliminate:
- **Raw photo** — only for a product that acts on a real physical place (a kitchen,
  a floor, a venue). No real place to show → don't go raw photo.
- **Product-UI-only** — honest for SaaS, but only when you can build REAL
  informational visuals from the product's data (the way the reference heroes show
  a spread / dashboard). A cartoon stand-in for the product does not count.
- **Antiquarian** (engraving / sepia / woodcut) for a modern brand; and the
  **generic defaults** (aurora mesh, plain gradient, retro-grid) for anyone.

Then `check-composition`'s **differ-by-material** rule makes the three directions
take different routes/mediums. So: register narrows the field, the differ rule
spreads the three, and the specific pick is the agent's judgment — never a lookup.

## The families (index to the board)

**Grounds — the art behind/around the UI**
- **Illustration** — a painted scene carrying the feeling: landscape, classical
  painting, painterly city/village, painterly sky behind the UI.
- **Atmospheric wash** — no subject, pure painterly cloud/gradient mood.
- **Washed nature** — watercolour + grain + soft light.

**Treatments — transform a photo/render into art (medium change, not a grade)**
- **Dot-matrix family** — dither, dot-circle, point-cloud, line-scan, pixel-mosaic,
  pixel-edge dissolve, line-ribbing, stipple, pixel, ASCII, **halftone**, **misprint/
  CMYK dither**. (folkfold is the harness's dither example.)
- **Built / generative (code, animated — Magic UI)** — flickering-grid (folkfold's
  family), floating particles, warp, ripple, meteors, light-rays, backlight,
  glyph-matrix, pixel-image. Subtle static patterns too (animated-grid, dot, grid,
  hexagon, striped).
- **Shader & distortion (code — Framer)** — ASCII shader, liquid distortion, shader
  lines, pixel-wiggle, pixel-trail, water shader.
- **Riso / screenprint** — limited-ink print, grain, registration offset.
- **Motion** — directional/radial blur (kuote's treated scenic is the harness one).
- **Grain / soft** — airbrush + heavy film grain, dreamy.

**Hero directions — how a ground choice lands as a whole hero** (direction-board)
- Built in code (no image file) · a made illustration placed as a picture · a
  treatment over a real photo · product/feature sections. Plus the measured
  full-page heroes on `page-shapes.md`.

## Avoid (measured, 23 Dec)

- **Engraving / sepia / woodcut** — antiquarian register, wrong for modern infra.
- **retro-grid** — overused.
- **Generic aurora mesh gradient** and **plain blue gradient** — read as AI default.
- **Green-terminal ASCII** — hacker cliché (clean ASCII is fine).

## Sources

The out-of-category scan first. Then: `references/art-board/` (the board),
magicui.design, framer.university/resources, framer.com/marketplace,
`interactive-grounds.md`, `image-prompts.md`, `style-vocabulary.md`,
`references/direction-board/` (hero directions).
