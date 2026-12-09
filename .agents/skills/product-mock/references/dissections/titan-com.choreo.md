# titan.com — choreography

Measured 1 Dec 2026 with `scripts/choreograph-site.sh`. Every number below is in
`titan-com.choreo.json`. The build (type, colour, surface) is in `titan-com.json`.

**19.0 screens of scroll (17068px). 218 layers tagged, 33 move.** Window-scrolled.

## The logo is a two-layer crossfade, not a morph

The thing that reads as "the huge wordmark shrinks into the corner" is built from
**two stacked copies** that resize in lockstep while fading past each other:

| Layer | Size range | Also |
|---|---|---|
| `a.nav-layer.nav-layer-below` | 230×52 → 596×135 | — |
| `a.nav-layer.nav-layer-above` | 230×52 → 596×135 | — |
| `span.nav-ink-mask.nav-logo-type` ×2 | 230×52 → 596×135 | `fade 0→1` |
| `div.nav-intro-brand` | 230×52 → 596×159 | — |
| `div.nav-intro-curtain` | 1440×183 → 1440×900 | fixed layer |

All scroll-linked — scrub up and every number returns. The growth is **2.59×**
(596/230, and 135/52 agrees to two places), and it is *layout* growth, not
`transform: scale` — nothing here carries a scale tag. That matters if you copy
it: type scaled by transform goes soft, type grown by font-size stays crisp at
both ends, which is why their 596px wordmark has no blur in it.

The `nav-intro-curtain` collapsing 900px → 183px is the handoff: a full-screen
field shrinking to a nav bar's height while the wordmark inside it shrinks to fit.

The nav itself is `position: fixed` and resizes 112 → 183px tall with
`moveY 785px`. **It is not pinned** — a fixed element only looks pinned to a
naive probe.

## Depth by differential travel

Three pinned acts, modest by the standards of the other sites here:

```
div.sticky.top-0            2250px   2.5 screens
div.bg-brand-100.relative   1800px   2.0 screens   (x2)
```

Inside them, background and content travel at visibly different rates:

```
background   div.bg-brand-100/30   moveY 678px
             div.bg-brand-70       moveY 674px
content      div.mt-12.w-full      moveY 305px   fade 0→1
             div.mx-auto.mt-8      moveY 263px   fade 0→1
             h2.text-h1            moveY 305px
```

A **2.2× ratio** between the ground and the content on it. That is the whole
parallax: no library, no canvas, two numbers.

## Worth stealing

- Grow type by **layout**, not transform, when it has to be legible at both sizes.
- A crossfade between two copies survives a scrub in both directions; a morph
  usually does not.
- 2.2× is enough separation to read as depth. Nothing here moves 3000px.
