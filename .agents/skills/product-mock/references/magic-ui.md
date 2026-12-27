# Magic UI — the component set

Source: [magicui.design/docs/components](https://magicui.design/docs/components), repo
`magicuidesign/magicui`, **MIT**. A shadcn registry of React + Tailwind components. Read on
23 Dec 2026: 80 components, 216 examples. Machine-readable index at
`https://magicui.design/llms.txt`; each component's source at
`https://magicui.design/r/<name>.json`.

MIT means the source may be used. It does not mean the look should be. Most of this set is
the look a reader now takes for "an AI built this page" (`jaz-taste-and-type.md`). Use it as
a parts shelf for mechanisms, and restyle every part to the client's tokens.

**What was and was not checked.** Every title and description was read. Seventeen demos were
opened in a headless browser with WebGL and seen **at rest** (the seven buttons, the two
borders, eight grounds). The pointer did not land on the demo buttons, so **no hover state
was seen**. The timings below are **declared in the source**, not measured. Before one ships
on a client page, time it on that page (`micro-ui/references/motion-contract.md`).

**Needs.** 42 of the 80 need nothing but Tailwind and CSS keyframes. 30 need `motion`
(framer-motion). One each needs `cobe` (globe), `canvas-confetti`, `rough-notation`
(highlighter), `svg-dotted-map`, `shiki` (code comparison). Do not load `motion` on a GSAP
page for one effect; take the CSS-only ones or rebuild.

## The buttons — the part the benches lack

No bench has a measured button motion beyond the button's own hover. These seven are the
shelf for a CTA button. One per page, on the primary action only.

| Component | What the reader sees at rest | Declared in source | Needs | Verdict |
|---|---|---|---|---|
| `interactive-hover-button` | White pill, a dot before the label. On hover the dot is meant to grow to fill the pill and the label swaps (not seen) | 300ms | none | Take. The fill-from-a-dot is a real mechanism and takes any colour |
| `pulsating-button` | Dark button with a ring that swells and fades around it, forever | 1.5s, `cubic-bezier(.16,1,.3,1)` | none | Take for one closing CTA. Never in the hero beside other motion |
| `shimmer-button` | Black pill, a thin light travels the edge, soft shadow under it | 3s loop; 300ms hover | none | Take, restyled. The light must be the brand accent, not white |
| `ripple-button` | Plain outlined button; a ring spreads from the click point | ease-out | none | Take. Click feedback only, costs nothing |
| `shiny-button` | Outlined button, a glare sweeps the label | spring 20/15; repeats forever | motion | Skip unless the page already runs `motion` |
| `rainbow-button` | Dark button with a rainbow glow under it | 2s loop, linear | none | Avoid. Reads as AI-made |
| `ripple-button-shader` | Dark pill with a rainbow edge drawn by a GLSL shader | — | WebGL | Avoid as shipped. The mechanism (a shader edge) is fine in one brand colour |

Two borders do the same job for a card or a form instead of a button: `border-beam` (a
light travels the border, 6s, needs `motion`) and `shine-border` (the border colour drifts,
14s, CSS only). Seen at rest on a login card; both are quiet enough to keep.

## What the bench already covers

Do not import these; the bench has a measured specimen.

| Magic UI | Bench specimen |
|---|---|
| `number-ticker` | 07 Count-up stat band, 17 Rolling figures |
| `text-reveal` | 35 A sentence that lights up as it is read |
| `hyper-text` | 52 Pinned statements that scramble into each other |
| `word-rotate`, `morphing-text` | 42 One headline line that changes |
| `blur-fade`, `text-animate` | 01 Blur-rise, 02 Line-rise, 03 Letter slide-up |
| `iphone`, `android`, `safari` | the phone and browser frames in 23, 33, 41 |
| `animated-list` | 36 A checklist that ticks itself, 49 A list that steps by itself |
| `magic-card`, `pointer` spotlight | 47 A pointer spotlight on the big name |
| `dither`, `flickering-grid` | 45 Mosaic screen with a pointer spot |
| `typing-animation`, `highlighter`, `animated-shiny-text` | `text-animations.md` (Spell UI) |
| `marquee`, `scroll-based-velocity` | no specimen; see the ticker rows in `motion-examples.md` |

The matches above were made from the specimen names and the Magic UI descriptions, not by
running the two side by side.

## New to us

Not on any bench. Candidates, none built.

| Component | What it is | Where it would go |
|---|---|---|
| `animated-beam` | A light travels a drawn path between icons | "Works with your tools" section; the standard integrations picture |
| `orbiting-circles`, `icon-cloud` | Logos on rings, or a 3D cloud of them | Integrations, beside a CTA |
| `globe`, `dotted-map` | A turning WebGL globe; a map drawn in dots | "Used in N countries" — only with a real figure |
| `bento-grid` | The layout shell for a feature bento | Features; the bench has bento content (51) but no plain shell |
| `hero-video-dialog` | A poster that opens the film in a dialog | Hero with a real product film |
| `lens` | A magnifier over a screenshot | Features, on a dense product screen |
| `code-comparison`, `terminal`, `file-tree` | Developer-product visuals | Dev-tool clients only |
| `avatar-circles`, `tweet-card` | Proof beside a CTA | Closing CTA — real people and real posts only |
| `progressive-blur` | A blur that deepens toward an edge | Under a sticky nav, or the bottom of a scrolling list |
| `scroll-progress` | A bar that fills with the page | Long pages |
| `confetti`, `cool-mode` | Particles from a click | After a real success state. Never on a marketing CTA |

## Avoid

Seen at rest and they read as template: `meteors`, `retro-grid`, `particles`,
`sparkles-text`, `aurora-text`, `animated-gradient-text`, `neon-gradient-card`,
`warp-background`, `rainbow-button`, `comic-text`, `spinning-text`. `ripple` and
`light-rays` are faint enough to pass as a ground but add nothing the surfaces bench
(43–47) does not do better.

## For a CTA section

None of the 80 free components is a CTA section. Paid blocks are said to live in Magic UI
Pro (not opened on 23 Dec; if it is used, the paid rule applies: watch, measure, build our
own). What the free set gives a CTA is parts:

- the button: `interactive-hover-button`, `shimmer-button`, or `pulsating-button`
- the frame: `border-beam` or `shine-border` on the panel
- the proof: `avatar-circles` beside the button
- the ground: take one from the surfaces bench, not from here

## Fixes before any of it ships

1. Replace every colour with the client's tokens. Nothing here ships in its demo colours.
2. Add `prefers-reduced-motion`: the forever loops (`pulsating`, `shimmer`, `border-beam`,
   `shine-border`) must stop, not slow down.
3. Loops run only while on screen.
4. One looping effect per view. A looping button inside a looping border is two.
