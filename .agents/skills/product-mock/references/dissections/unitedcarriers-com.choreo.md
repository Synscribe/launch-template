# unitedcarriers.com — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`unitedcarriers-com.choreo.json`. Build in `unitedcarriers-com.json`. Then
watched end to end at 420px steps with 15 screenshots, and every pinned wrapper
re-measured by selector across 31 scroll positions, down and up.

**30.4 screens (27329px, content 28229). 420 layers tagged, 9 move.**
Window-scrolled. The longest page in this library and the one with the fewest
tagged movers — both facts matter.

## Two measuring traps on this page

**1. The loader holds the document at 900px.** Webflow's `div.loader` (fixed,
z-index 999) is at `opacity 1` for the first ~4 seconds. Measured:

```
+3s   documentElement.scrollHeight =   900   loader opacity 1
+6s   documentElement.scrollHeight = 28229   loader opacity 0
```

A probe that reads the height at +3000ms sees ~900 and walks nothing. My first
walk produced **15 screenshots, all at y=0**, for exactly this reason. Wait ≥5s,
or re-read the height each step.

**2. The naive inner-scroller heuristic picks the wrong element.** Because the
document briefly looks 900px tall, `[...document.querySelectorAll('div')].find(d
=> d.scrollHeight > d.clientHeight + 500)` latches onto
`DIV.home-service-road-wrap` (scrollHeight 2783 / clientHeight 558). That element
has `overflow-y: visible` — it is not a scroller at all, just a tall road graphic
spilling out of a short box. Driving its `scrollTop` moves nothing.

It **is** window-scrolled. `window.lenis` exists but is only `{version}` — the
Webflow Lenis marker, not an instance, so `lenis.scrollTo` throws. Plain
`window.scrollTo` works once the height is right.

## Twelve pinned sections — the most in this library

```
div.header.on-dark                        28125px   31.3 screens   top:-37.5px
div.home-service-speed                    12125px   13.5 screens   top:70px
div.home-service-stick.second-screen       9900px   11.0 screens   top:456.667px
div.home-why-stick                         5762px    6.4 screens   top:0
div.home-service-stick.first-screen        5400px    6.0 screens   top:auto
div.home-service-new-truck-stick           3484px    3.9 screens   top:179.167px
div#w-node-d93b28c9…43e9                   2091px    2.3 screens   top:0
div.home-hero-stick                        1350px    1.5 screens   top:0
div.home-service-stick.third-screen        1125px    1.3 screens   top:auto
div#w-node-_8c2bb2a7…ae6b                  1080px    1.2 screens   top:0
div#w-node-e88a8de6…ae52                    900px    1.0 screens   top:180px
div.home-intro-stick                        536px    0.6 screens   top:auto
```

Pin runs actually held (viewport-relative `top` not moving):

```
div.home-service-stick.second-screen   9565px   10.6 screens
div.home-why-stick                     6149px    6.8 screens
div.home-service-stick.first-screen    4783px    5.3 screens
div.home-service-new-truck-stick       2733px    3.0 screens
```

Three acts blow past the 2–4 screen band by a long way; one holds for **10.6
screens**. Only the new-truck act (3.0) and the hero (1.5) sit anywhere near the
rest of the library.

## Nothing is transformed. It is all sticky and layout.

Tracked by selector at 31 depths, every one of these wrappers reports:

```
div.home-hero-stick                    opacity 1  scale 1  translate 0   (31/31)
div.home-intro-stick                   opacity 1  scale 1  translate 0   (31/31)
div.home-service-speed                 opacity 1  scale 1  translate 0   (31/31)
div.home-service-stick.first-screen    opacity 1  scale 1  translate 0   (31/31)
div.home-service-stick.second-screen   opacity 1  scale 1  translate 0   (31/31)
div.home-service-new-truck-stick       opacity 1  scale 1  translate 0   (31/31)
div.home-why-stick                     opacity 1  scale 1  translate 0   (31/31)
```

GSAP and ScrollTrigger are both loaded, and a sweep for inline-styled elements on
screen found **51 at every depth, all of them loader or page-transition parts**.
The scroll choreography of a 30-screen page is `position: sticky`, tall spacer
blocks (`home-service-empty-block.first-screen` is 5400px, `.second-screen` is
9900px) and the reader travelling. That is why a transform-sampling probe reports
9 movers here — there are only 9.

## The one thing that genuinely animates: the clouds grow

```
div.home-why-cloud-overlap-item ×7
    y ≤ 10021    all seven at height 17px
    y ≥ 10932    981 · 791 · 898 · 669 · 898 · 509 · 981
    widths        2170 · 1752 · 1652 · 1232 · 1652 · 936 · 2170
```

Seven cloud layers sit **collapsed to a 17px sliver** through the first 10,000px
of scroll, then open to full height. The instrument catches two of them mid-scrub:

```
div.home-why-cloud-overlap-item.cloud-3   resize 1652×17 → 1652×898 · moveY 440px
div.home-why-cloud-overlap-item.cloud-4   resize 1232×17 → 1232×669 · moveY 326px
img.img-df                                resize 1652×0  → 1652×898
img.img-df                                resize 1232×0  → 1232×669
```

They grow; they do not travel. Seven sizes between 936×509 and 2170×981 means no
two cloud bands read as the same asset. My sampling pitch (911px) is coarser than
the transition, so I can bracket the growth to y ∈ [10021, 10932] but cannot give
its curve — the instrument's `scroll-linked` verdict on cloud-3/4 is the better
evidence that it scrubs.

## Watched: orbit → re-entry → ground → road → ascent

The page is one continuous journey, which is the only reason 30 screens holds.

```
y = 0       black starfield, 1440×900. Nav, news ticker, "WORK WITH US".
y ≈ 1260    a full-frame gradient: deep indigo at the top, through cyan, to
            white at the bottom. The descent through the atmosphere.
y ≈ 2520    ground. Aerial interchange photo, 155px wide, top-left.
y ≈ 5880    a Konecranes reach stacker, cut out on white, spreader poised over
            a navy and an orange 40ft container. A diorama, not a photo.
y ≈ 9240    a deliberately empty white screen (the 5400px empty-block spacer).
y ≈ 13020   THE ROAD. A black road with dashed lane markings curves in from the
            left and runs down the full frame. Service cards dock onto it.
y ≈ 17220   a vertical column of stacked containers seen from directly above,
            rising through cloud layers. The ascent — and where the cloud
            expansion pays off.
y ≈ 22680   an aeroplane wing cutout, then a 5×3 grid of 15 airline logos on a
            dotted-corner grid.
y = 27329   footer: "One operator. Every leg of the journey.", a dotted world
            map with four blue dots, an INDUSTRIES/SERVICES toggle over a
            light-grey industry marquee.
```

Honest about the implementation: **the atmosphere descent is a tall gradient
panel that simply scrolls past**, not a scrubbed animation. Nothing is
interpolated — the gradient is painted once and the viewport moves down it. Same
for the road:

```
div.home-service-road   653×558   position: relative
    rect top  11935 → −14494 across the full scroll (26429px of travel)
    opacity 1, scale 1, translate 0 throughout

div.home-service-new-truck-stick   542×542   position: sticky   top:179px
    held at top 179 from y=11843 to y=14575   (2733px, 3.0 screens)
```

The road is a fixed-size drawn graphic; the truck is pinned at `top: 179px`
while the road passes under it. **The vehicle holds, the ground moves** — the
inverse of the usual demo-reel instinct, and the same law guise states as "scale
the ground, not the subject", here rendered as travel instead of scale.

## Deliberately illegible — as an alpha ladder, not as blur

No blur, no skeletons. The whole site grades legibility with seven steps of
alpha on two inks:

```
rgba(17,17,17,0.16)    footer service list        ×77
rgba(255,255,255,0.24) nav flyout service names   ×92
rgba(17,17,17,0.4)     "We move freight."         (the greyed headline line)
rgba(255,255,255,0.6)  body copy on dark          ×117
rgba(255,255,255,0.7)  body copy on dark          ×60
rgba(17,17,17,0.72)    body copy on light         ×152
rgba(17,17,17,0.88)                               ×15
```

The service names — `Air Freight`, `Ocean Freight`, `Freight Consolidation`,
`Freight & Marine Insurance` — are rendered at **0.16 / 0.24 alpha**: present,
countable, not really readable. They are texture that happens to be true.

### A correction I owe

The two-tone headline — `WE MOVE FREIGHT.` in grey over `WE OWN THE OUTCOME.` in
black, and `RELIABILITY` grey over `AT EVERY MILESTONE` black — looks exactly
like a scroll-scrubbed ink reveal. It is not.

```
span.cl-note   color rgba(17, 17, 17, 0.4)   at every sampled scroll position
h2             color rgb(17, 17, 17)         at every sampled scroll position
backgroundImage: none   backgroundClip: border-box
```

It is a static typographic device: a `.cl-note` span at 40% alpha. Worth
stealing, but as typography, not as choreography.

## Not measured: the hero's opening beat

```
h1 "Every leg of the journey"   558×252 at 414,443   opacity 1   visibility visible
div.home-hero-globe   900×900    opacity 0   at ALL 31 scroll positions
```

The headline is in the DOM, reports `opacity: 1` and `visibility: visible`, and
**is never painted** — it sits inside `div.home-hero-globe`, which stays at
`opacity: 0` for the whole run. The hero's intro timeline (which would fade the
globe wrapper up, and with it the CSS box-shadow globe described in
`unitedcarriers-com.json` as `home-hero-globe-shadow.orange` / `.blue`, 837×837,
`border-radius: 50%` with four stacked inset shadows) does not fire in headless
Chromium. I waited 15s and it did not change.

So: **the first beat of this page is not measured.** Everything from y ≈ 900
downward is. Do not take "black starfield with nothing on it" as the designed
hero — it is a headless artifact.

## Frost

None.

## Micro layer (from the build dissection)

`transform | 0.7s | cubic-bezier(.22,1,.36,1)` ×96 · `opacity | 0.3s |
cubic-bezier(.445,.05,.55,.95)` ×72. Three infinite loops only:
`world-wide-dot 3s` ×53 (the map pulses), `marquee 8s linear`, `wave 15s linear`.

## Worth stealing

- **One journey, not nine sections.** Orbit → re-entry → ground → road → ascent
  is the only reason 30 screens and a 10.6-screen pin are tolerable. If you are
  going to hold a frame for ten screens, the reader has to believe they are
  travelling.
- **Pin the vehicle, move the ground.** `top: 179px` on a 542×542 truck for 2733px
  while a 653×558 road graphic passes beneath it. No transform anywhere.
- **A drawn road as the section spine.** Cards dock onto a graphic that is also
  the page's continuity device; it is cheaper than a canvas and it scrubs for
  free because it is just layout.
- **Collapse a decorative band to a 17px sliver and let it open.** Seven clouds at
  seven sizes (936×509 … 2170×981) from one 17px rest state.
- **Grade legibility with alpha, not blur.** Seven steps (.16 / .24 / .4 / .6 /
  .7 / .72 / .88) on two inks does the whole hierarchy, and a 40% `.cl-note` span
  gives you a two-tone headline with no motion at all.
- **Before measuring a Webflow page, wait out the loader.** The document is 900px
  tall until it finishes, and every height-based heuristic lies until then.
