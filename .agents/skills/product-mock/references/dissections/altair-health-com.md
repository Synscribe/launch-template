# altair-health.com — the client's own live site (Altair Health)

Measured 2026-12-08, `dissect-site.sh`, headless. Raw: `altair-health-com.json`.
Role in the Altair engagement: the incumbent design — what the founder already
ships. Part reference (the palette and type choices are theirs), part
anti-reference (the motion budget).

## Type

- H1 **Space Grotesk 600 at 68px / 73.44px line / −2.04px (−0.030em)**, ink
  `rgb(20,28,52)`. Text: "You take care of your patients. We get you paid."
- Families by text nodes: **Outfit 246** (dominant body), **Space Grotesk 91**
  (display), **JetBrains Mono 36** (data/figures), Instrument Serif 8 (accents),
  ui-sans 9, ui-mono 3. Three working faces plus a serif garnish — over the
  harness's 2-family house rule, though dominance (Outfit ~63%) is normal.
- Weights: 400 ×280, 600 ×99, 500 ×13 — 400 carries the page (71%), 600 is the
  emphasis weight.
- Sizes: 14px ×236 dominates (dense UI-ish body), then 18 ×32, 22 ×27, 21 ×15.
  Display jumps to 48 and 68.

## Colour

- Ink `rgb(20,28,52)` ×131 — a deep navy-ink, not black.
- Light text `rgb(242,244,248)` ×103 + its alphas (.92/.72/.62/.7) — large dark
  sections set in near-white. The page alternates light/dark bands.
- One tinted accent in the top 12: `rgba(168,192,240,.8)` — periwinkle blue on
  the dark sections.
- Body ground computed `rgba(0,0,0,0)` (transparent — bg lives on a wrapper).

## Surfaces

- `cf-frame` 1080px wide, **radius 22px**, bg `rgb(4,7,13)` (near-black navy),
  shadow `rgba(10,15,31,.55) 0 40px 90px -50px` — single long layer, navy-tinted.
- Repeating 543–560px cards, **radius 16px**, bg `rgb(251,250,248)` (warm paper),
  shadow `inset 0 1px 0 rgba(255,255,255,.6)` + `rgba(3,4,8,.7) 0 40px 90px -30px`
  — inner top highlight + heavy drop. Peer cards share the radius exactly
  (library law holds).
- Closing CTA stat card 461px, radius 28px, bg `rgb(250,248,245)`.

## Motion

- **51 keyframe animations loop forever** — hero emphasis colour-cycling
  (`hero-emphasis-cycle` 7s), a 16.8s receipt fade, marquees both directions,
  five pipeline-stage loops (`stg-0..3`), a whole `pain-*` family (bounce,
  reject, strike, drop, expire), `goalB-*` walk/deny scenes, `vrf-*` check
  cascades. The entire six-step product story is ambient looping vignettes.
  Against the library law ("nothing loops except a live-state indicator",
  4 of 13 good sites loop nothing) this is the single biggest deviation —
  the page never sits still.
- Scroll reveal: 8 of 114 below-fold elements change — six `home-anim` blur-in
  reveals (`blur(36px)` → none) and two marquee transforms. Content arrives
  visible otherwise.
- `will-change: 0`, sticky: 1. Transitions quiet: 29× opacity .15s, 23×
  opacity/transform .7s `cubic-bezier(.16,1,.3,1)`.

## Section rhythm

96/190 · 112/128 · 140/140 · 60/60 · 130/140 · 130/40 · 140/150 — loosely
~130–140px dominant but not quantised; no clean unit-and-double.

## Read

What to keep from the incumbent: the navy ink `#141c34`, warm paper cards
`rgb(251,250,248)` on dark `rgb(4,7,13)` frames, JetBrains Mono for figures,
the shared 16px card radius. What the rebuild must not inherit: 51 concurrent
loops, 3+ display families, the 14px-dominant body (reads as UI density, not
marketing prose), unquantised section rhythm.
