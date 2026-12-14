# savvia.studio — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`savvia-studio.choreo.json`. Build in `savvia-studio.json`. Then watched end to
end in headless Chrome at 1440×900 (10 screenshots + two long-settle probes),
because the class-tagging pass cannot see what is inside the monitor.

**12.3 screens (11060px). 423 layers tagged, 25 move. Window-scrolled.**

25 movers on 12 screens is the lowest count in the choreography set. Nearly all
of the page's motion is spent on **one** thing.

## One real held act, and one false positive

```
div.pegado      runs 1440px   1.6 screens   top:0px    <- real: 900px tall, parent 2340
div.nh-sticky   runs 2933px   3.3 screens   top:0px    <- NOT an act
```

`div.nh-sticky` has `offsetHeight 0`. It is a zero-height sticky *anchor*, so the
script's `parentHeight − elementHeight` arithmetic reports its parent's whole
3918px as a pinned run. Nothing is held there. **The page has exactly one pinned
act**, and measuring the sticky's `top` across the walk confirms it:

```
y 1100   .pegado top =  +95      not yet pinned
y 1200   .pegado top =    0      pin engages
y 2600   .pegado top =    0      still held
y 2700   .pegado top =  -65      released
```

1200 → ~2635 = **1435px, 1.6 screens**.

## The act: the camera pulls back out of the monitor

The one act is a dolly-back, and it runs *backwards* from what the mover list
suggests. At the top of the act you are inside the screen; scrolling pulls the
camera out of it.

```
                     .escena (1600×900)      .titulo-pantalla (1730×940)
y 1200               scale 4.8949            scale 0.9999
y 1300                     4.6918                  0.9584
y 1400                     4.2303                  0.8641
y 1500                     3.6678                  0.7492
y 1600                     3.1264                  0.6386
y 1700                     2.6783                  0.5471
y 1800                     2.3575                  0.4816
y 2000                     2.1320                  0.4355
y 2200                     1.7214                  0.3516
y 2400                     1.2376                  0.2528
y 2600                     1.0059                  0.2055
y 2700                     1.0000                  0.2043   parked

transform-origin  .escena          798.72px 427.32px  = 49.9% / 47.5% of 1600×900
transform-origin  .titulo-pantalla 864.92px 469.98px  = 50%   / 50%   of 1730×940
```

**The ratio of the two scales is 0.2043 at every single sample.** The screen copy
is not animated separately — it is the scene's scroll value multiplied by a fixed
constant, and that constant is where the whole illusion lives:

```
monitor glass  div.pantalla   348 × 189   (layout, never changes)
1730 × 0.2043 = 353px     940 × 0.2043 = 192px
348  × 4.8954 = 1704px    189 × 4.8954 =  925px
```

The copy layer is laid out at **1730×940 — viewport size** — and scaled down by
exactly the factor that lands it inside the monitor's glass. The zoom factor
4.8954 is not a taste decision; it is `viewport ÷ glass`, i.e. how much you must
scale the room for the monitor's screen to fill the frame. Scroll then slides
between the two ends of that one number.

So the mechanism is a **frame identity swap**: the page's own ground *is* the
monitor's screen. The reader starts reading a flat `#f5f5f7` page with `savvia`
set on it, and 1435px of scroll reveals it was a 348×189 rectangle of glass on a
desk in a snowy room. Nothing crossfades. One scalar does it.

## What is actually in the room

The scene is not a photograph. It is a stack:

```
div.escena.entrando            1600×900
  ├ div.capas                  1600×900   (the room plates)
  ├ canvas.aire                1600×900   (live particle canvas — the snowfall)
  ├ i.marco-monitor             363×203   (the bezel, an <i>)
  ├ i.halo-monitor              363×203   (screen glow)
  ├ div.pantalla                348×189   (the glass — 10 stacked layers, below)
  └ button.llamada              216× 72   (the CTA, inside the scene)
```

Page totals: **0 iframes · 40 `<video>` · 17 `<canvas>`.** The monitor is not
showing a screenshot and not showing an embedded page — every layer in it is this
page's own DOM.

## The glass degrades its own content as the camera leaves

Ten layers live inside the 348×189 glass. Which ones are lit is scroll-dependent:

```
y 1200   tras-cromo  cromo  inicio  capta  construye  visor        titulo = "savvia"
y 1500   tras-cromo  cromo  inicio  capta  construye  visor  reel-loop (op 0.985)
y 1800   tras-cromo  cromo          capta  construye  visor  reel-loop (op 1)   titulo = ""
y 2400   tras-cromo  cromo          capta  construye  visor  reel-loop (op 1)
```

`div.cromo` carries the text **`neety.treseiscero.app`** — a real URL bar.
`div.construye` carries `the agent / Andoni / Eric`. `video.reel-loop` is 350×191.
The choreo pass also caught `div.web.on fade 0→1 blur 0→10px` on the same 348×189
footprint.

The handoff is the finding: while the glass is large enough to read (scene ≥ 3×),
it holds **set type** — the wordmark, at 1:1. As the camera pulls out and the
glass drops under ~100px tall, the type layer is emptied (`titulo` innerText goes
to `""`) and a **looping reel video** takes over behind a browser chrome bar. The
content is swapped for the kind of content that still reads at 20% size. Nothing
is left illegible; the payload is changed to match the size.

## Diegetic instructions

The scene's own text, read off the DOM:

```
savvia
scroll inside to see the site
click to browse
SIT DOWN TO SEE THE PROJECTS
```

`div.aviso-desliza` (95×14, "scroll inside to see the site") and
`p.pista-scroll` (72×13, "click to browse") are **inside the monitor glass**, at
14px and 13px, and they fade in only while the glass is big. The affordance copy
lives in the scene, at the scene's scale, rather than as page chrome. "SIT DOWN TO
SEE THE PROJECTS" is the transition to the next act, written as stage direction.

## After the act: three columns at three speeds, and cards that unroll

The project grid is the page's second idea and it uses no transforms at all.

```
div.mockup  507×278 → 507×319      video.vid  501×272 → 501×313
div.mockup  333×184 → 333×210      video.vid  327×178 → 327×204
div.mockup  313×173 → 313×198      video.vid  307×167 → 307×192
div.mockup  327×191 → 327×207      video.vid  321×185 → 321×201
div.mockup  333×194 → 333×210      video.vid  327×188 → 327×204
```

Every card grows in **height only** — width is constant to the pixel — and the
video inside grows by the same amount. +41px, +26px, +25px, +16px, +16px. That is
a card *unrolling*, not arriving; the aspect ratio opens as it enters frame and
nothing travels. All ten are scroll-linked (`1.00`) and scrub both ways.

Read off the captures: at `y 5040` the three columns' cards start at roughly 393 /
393 / 520 in the viewport, and by `y 7560` column 2 is several hundred px ahead of
column 1. The columns run at different offsets, so the grid reads as staggered
masonry rather than as rows. (`.mockup` elements sampled by selector all report
`transform: none`, so the stagger is layout, not a per-column scroll speed —
I did not isolate which.)

## Micro layer (from the build dissection)

```
opacity, filter, translate | 1.2s, 1.3s, 1.5s | ease, ease, cubic-bezier(.16,1,.3,1)   ×47
opacity, scale, filter     | 0.6s on cubic-bezier(.16,1,.3,1)                          ×20
transform                  | 0.08s linear                                              ×36
scale                      | 0.5s cubic-bezier(.16,1,.3,1)                             ×22
```

The 47-instance reveal is **three different durations on one element** —
1.2s opacity, 1.3s blur, 1.5s travel — so the lift lands last. The `0.08s linear`
×36 is the pointer-follow layer, not scroll.

Seven looping keyframes (`nh-pulso 2s` ×47, `m-onda 1.15s` ×36, `humo 2.6s`,
`nota 2.4s`, `punto 1.1s`, `rueda 1.6s`, `ch-cascada 1.5s`) — this page is never
still, unlike every other site in this set.

## Frost

```
blur(8px)  | bg oklab(0.1918 0.0116 0.0079 / 0.55) | radius 9999px | no shadow   ×17
blur(16px) saturate(1.2) | bg oklab(0.3030 −0.0114 −0.0296 / 0.58) | radius 16px
           | shadow inset 0 0 0 1px oklab(0.9707 … / 0.16)
blur(20px) saturate(1.6) | bg rgba(255,255,255,.20) | radius 6px
           | inset 0 0 0 1px rgba(255,255,255,.32) + 0 1px rgba(255,255,255,.5)
```

Colours are authored in **oklab**, the hairline is an `inset 0 0 0 1px` rather
than a border, and `saturate(1.2–1.6)` rides with the blur so the glass pulls
colour out of what is behind it.

## Worth stealing

- **Derive the zoom from the geometry.** 4.8954 = viewport ÷ the glass you are
  zooming into. Then drive one scalar and multiply the inner layer by its
  reciprocal-ish constant (here 0.2043) so the two stay registered for free.
- **Run the dolly backwards.** Opening *inside* the screen and pulling out to
  reveal the room is a stronger reveal than flying in, and costs the same scroll.
- **Change the payload, not the opacity, when a frame shrinks.** Set type while
  it is readable; a video loop once it is not.
- **Put the instructions in the scene** at the scene's own scale.
- **Unroll a card by height, not by scale.** Constant width + growing height
  reads as the frame opening; nothing moves, so nothing has to be tracked.
- Check a sticky's `offsetHeight` before believing a pin: a zero-height anchor
  reports its parent's entire run as an act.
