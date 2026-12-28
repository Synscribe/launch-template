# Annnimate Bench

All 21 components of the Annnimate starter pack, running. Built 3 Dec 2026.

```
mise exec -- python3 -m http.server 3063 --bind 127.0.0.1   # from this directory
open http://127.0.0.1:3063/index.html
```

Port 3063. Not 3055, and not 3062 — that one is the nav library.

## What is here

| Path | What it is |
|---|---|
| `index.html` | The bench. 21 cards, each with the component live in its own frame, its declared numbers, and what was verified. |
| `components/<name>.html` | One standalone page per component — GSAP + its plugins + the pack's CSS, fragment and JS. This is the thing to open when judging one component. |
| `pack/` | The pack's source, vendored (1.6 MB). Each `pack/<name>/` holds `.html`, `.css`, `.js`, a React `.jsx` and a Vue `.vue`. |
| `components.json` | Per component: plugins, whether it drives ScrollTrigger, declared durations, eases. Generated. |
| `verification.json` | What was actually measured, per component, and by which probe. |

Regenerate after editing `pack/`:

```
python3 gen-bench.py pack .      # the 21 component pages + components.json
python3 gen-index.py .           # index.html
```

Both generators sit in this directory.

## Reusing one component

**The `.html` on its own is not usable.** It is markup with `data-anm-*` hooks and no
behaviour — the `.js` does all the work and the `.css` carries the styling. You need all
three. That is still only about 47 KB per component.

Four things bite, in order of how much time they cost:

1. **GSAP and the right plugins, in the right order.** Every component calls
   `gsap.registerPlugin(...)` at the top level, so the plugins must already be on the page.
   `components.json` lists them per component. All of them are free on cdnjs at 3.13.0,
   including the once-premium SplitText, ScrambleText, DrawSVG, MotionPath and Inertia.
2. **The two missing fonts** (see below). Absolute `/fonts/...` paths, nothing shipped.
3. **In a React or Vue app, import the port, not the fragment.** `pack/<name>/<name>.jsx`
   and `.vue` are self-contained components; the `.html` fragment plus a global script is a
   plain-HTML pattern and will fight the framework's lifecycle.
4. **Re-time it.** The durations are the pack's own.

For a plain HTML page, the shortest working path per component is what
`gen-bench.py` already does — read it, it is 90 lines:

```html
<style>/* pack/<name>/<name>.css */</style>
<!-- pack/<name>/<name>.html -->
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/gsap.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.13.0/ScrollTrigger.min.js"></script>
<script>/* pack/<name>/<name>.js */</script>
```

Each component self-initialises on `DOMContentLoaded`, waits for GSAP, and exposes
`window.Anm.<Name>.refresh()` for re-running it after the DOM changes.

## What was verified, and how to re-verify it

Every verdict is produced by an instrument, not written by hand:

```
.agents/skills/product-mock/scripts/check-components.sh artifacts/annnimate-bench/components.manifest.json
```

It reads `components.manifest.json` — which says how to provoke each component: `scroll`,
a real `click` on a selector, a `hover`, or a pointer `drag` — then samples the tween count
in flight and pixel-diffs the frames. Verdicts land in `verification.json`, which the bench
page renders. **Currently 20 of 21 PASS**, each with the changed region as evidence.

`ascii-overlay` is the one skip: it needs WebGL, which headless Chromium here has none of.
Open it in a real browser to judge it.

Two things worth knowing if you extend the manifest:

- Provoking a component wrongly reports it dead. Four came back DEAD on the first run
  purely because they were scrolled at when they answer a hover or a drag.
- `magnetic-tag-cloud` passes only on the mid-flight frame — it springs back to rest, so
  before and after are identical. Any component that returns to its start behaves this way.

## Two findings from building it

**1. The pack references two fonts it does not ship.** 20 of 21 stylesheets declare
`/fonts/Switzer-Variable.woff2` and `/fonts/geist-serif/GeistSerif-Regular.woff2` at absolute
paths, and the pack contains no font files at all. Neither was fetchable from Fontshare or
npm in two attempts. Every component silently falls back to the next face in the stack unless
you source both and serve them at exactly those paths. **This bench renders in the fallback
stack** — the type is not what the author intended.

**2. One motion signature across all 21 components.** Two house CustomEases plus
`expo.out` / `expo.inOut` / `power2.inOut` / `back.out`. The ten navigations measured for the
nav library used eight distinct curves between them, and not one was `expo.out`. A single ease
everywhere is the tell of a kit; re-time per project.

The clearest case is **`multi-level-drawer-menu` at 400–600ms for a panel that moves only
itself.** Measured panel-only navs run 171–494ms; only navs that move the whole document
earned 552–758ms. Take the mechanism, not the clock. Its two-level drawer is the one
mechanism the nav library does not cover — and `designeer.xyz` supplies the half it is
missing, a measured covered-panel state: `opacity: .5, filter: blur(2px), scale: .975`
(see `product-mock/references/dissections/designeer-xyz.md`).

## Before shipping any of it

- Re-time it. The durations here are the pack's, not measured from anything.
- Source the two fonts, or pick your own and delete the `@font-face` blocks.
- `.jsx` and `.vue` ports are what a site build imports, not the `.html` fragments.
- The 21 `preview.mp4` files were dropped to get this from 13 MB to 2.3 MB. They are still
  in `~/Downloads/annnimate-starter-pack.zip` if a reference render is ever needed.
- The pack's README states it is free to use in any project, no attribution, no expiry.
  Verify that yourself before commercial use.
- Every component bails out under `prefers-reduced-motion: reduce`. That is correct, and it
  means this bench looks inert in a reduced-motion browser.

## Why iframes

11 of 21 drive ScrollTrigger. One page with 11 scroll contexts competing for the document
would tell you nothing about any of them. Each frame renders at the authored 1280px and is
scaled by a constant (`--frame-scale: 0.46875`, a 600px column over a 1280px page).

A note for whoever edits that: `scale(calc(100cqw / 1280))` computes to `none` — a length
over a number is a length, and `scale()` will not take one. The column is fixed so the ratio
can be a bare number.
