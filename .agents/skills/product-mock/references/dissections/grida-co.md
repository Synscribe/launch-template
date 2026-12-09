# grida.co — dissection

Measured 1 Dec 2026, headless Chromium at 1440×900, plus a founder screen
recording of the canvas section. Re-run with
`scripts/dissect-site.sh https://grida.co grida-co`.

The **counter-example** in the library: the one measured site that does animate
content on scroll, and does it well. Worth understanding before treating
"don't animate on scroll" as absolute.

## Inventory

| | |
|---|---|
| Ground | white |
| Display | Inter **113.76px / w500 / -7.62px = -0.067em** |
| Body | 16px ×177 |
| Weights | 400 ×380, 500 ×32, 600 ×5 |
| Ink | `#202020`, `#181818`, `#6b6b6b` |
| Dark surface | `#1b1d1f` — exactly one, the "output" node |
| Section rhythm | 164/76 · 80/72 · 112/112 · 150/155 |
| `will-change` | 0 |
| `sticky` | 0 |
| Scroll reveal | **27 of 153** |

Note the display weight: **500**, where littlebird and mymind both run 400.
Grida is a tool for designers and is allowed to be a little louder.

## Shadows — much lighter than the warm sites

```css
/* every product window on the page, identical */
box-shadow: 0 12px 50px 0 rgba(0,0,0,.047);

/* the one dark node, which needs a rim instead of a shadow */
box-shadow: 0 14px 38px 0 rgba(0,0,0,.267),
            0 0 0 1px rgba(255,255,255,.04);
```

A single layer at **4.7% alpha** with a 50px blur and zero spread. On white,
anything heavier reads as a sticker. The dark node swaps the contact layer for
a `0 0 0 1px` white rim at 4% — the dark-surface equivalent of a hairline
border.

## The scroll reveals — all transform, none opacity

The 27 elements that respond do **not** fade in. Sampled start states:

```
node.reference    matrix(1,0,0,1, 0,24)    → 24px below rest
node.process      matrix(1,0,0,1, 0,42)    → 42px below rest
node.output       matrix(1,0,0,1, 0,60)    → 60px below rest
typeSpecimen      matrix(.9962,-.0872,…)   → rotate(-5deg)
designToolbar     matrix(1,0,0,1,-87,0)    → 87px to the left
grid              opacity .5
worldShade        opacity 0
```

Opacity is **1** on every content element. The three flow nodes start at
24 / 42 / 60px — a stagger expressed as *distance*, not delay, so they
converge as you scroll. Only the decorative layers (`grid`, `worldShade`) use
opacity at all.

**This is why grida gets away with scroll animation and most sites don't:**
the content is never invisible. Reading never waits on the observer. It is the
same principle as littlebird's `opacity .65 → 1`, applied with more ambition.

## The zoom-through — the best idea on the page

From the screen recording, over about 4 seconds:

1. A design canvas with loose artboards, selection handles, and small UI chips
   (`Aa` type specimen rotated −5°, a palette, a toolbar) around one landscape
   artwork.
2. The whole canvas **scales up and past the camera** while fading, the
   landscape artwork growing to fill the frame.
3. It lands full-bleed with `Worlds start here.` set bottom-left in white.
4. The next section, `Go with the flow.`, resolves into a dark flow diagram:
   `Your layers` → `Make it loop` → `Looping world`, connected by dotted lines.

The argument — *what you make in the tool becomes the world* — is carried
entirely by the camera move. No copy explains it.

Class names: `canvas-journey-module__*` with `designPreview`, `typeSpecimen`,
`designToolbar`, `worldLayer`, `worldShade`, `previewEnter 0.52s
cubic-bezier(.22,1,.36,1)`.

Rebuilt as a live specimen on the [Motion Bench](https://claude.ai/artifact/FwcXenf54PRD7cqAWFhDT5).

## Motion vocabulary

Entrances are all `0.65s cubic-bezier(0.22, 1, 0.36, 1)`, **one iteration**.
Hovers are `0.15s cubic-bezier(.4,0,.2,1)`; layout moves are `0.42s` and
`0.28s` on `cubic-bezier(.2,.7,.2,1)`.

### The slow pan

```
game-pan  875s  /  318s  /  156s  /  93s  /  70s   all linear, infinite
```

Five background layers panning at mismatched speeds — the slowest takes
**14½ minutes** per cycle. Too slow to read as animation, fast enough that the
page is never quite still. This is the exception to "loop only a live state":
atmosphere may loop if it is slow enough that nobody can see it repeat.

### Scroll-fade masks

`scroll-fade-reveal-t/b/s/e` animate **CSS custom properties** (`--scroll-fade-t`)
rather than any visual property, feeding a mask that softens a scroll
container's edges as it scrolls. Modern and cheap; needs `@property` to
interpolate.
