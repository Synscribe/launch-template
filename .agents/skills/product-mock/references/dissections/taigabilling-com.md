# taigabilling.com — Taiga (Altair's closest competitor; the ANTI-reference)

Measured 2026-12-08, `dissect-site.sh`, headless. Raw: `taigabilling-com.json`.
Role in the Altair engagement: the direct competitor with the identical pitch
(YC P26, "AI-native medical billing for modern practices"). Measured so the
Altair direction can be verifiably NOT this.

## The look in one line

Standard dark-mode AI-SaaS: pure black ground, Geist, grey-on-black body,
amber accent, glowing halos and marquees.

## Type

- H1 **Geist Variable 500 at 64px / 76.8px / −2.56px (−0.040em)**, white
  (`oklch(1 0 0)`).
- Families: **Geist Variable 907 + Inter 556** (fallback rendering), Bodoni
  Moda 2, Source Serif 4 ×2. One working face.
- Weights: 400 ×806, 500 ×559, 600 ×101 — spread across 400/500 (top weight
  55%, below the 60% law — one of the "least calm" signatures).
- Sizes: **12px ×801 dominates** — the page is mostly micro-text (dashboard
  cosplay), then 14 ×300, 30 ×100.

## Colour

- Ground `oklch(0 0 0)` — **pure black**.
- Dominant text `oklch(.8274 0 0)` ×821 — flat grey. White ×243. Then a ladder
  of white alphas (.6/.8/.55/.34/.25/.4/.45…) — 10+ distinct text colours.
- One hue in the top 12: `oklch(.818 .115 71.66)` ×34 — **amber**.

## Surfaces

- Card stack: 435–530px, radius 12px, bg `oklch(.1182)` / `oklch(.049)`,
  shadow `rgba(0,0,0,.85) 0 24px 60px -30px`, border `1px oklab(1 0 0/.1–.22)`
  — the dark-surface white-rim recipe, repeated.

## Motion

- 5 infinite loops: a 6s `self-serve-sheen` (rotating gradient angle), a 24s
  logo marquee, **two payer-list scrollers at 32.3s and 58.9s**, a 2.6s
  `taiga-status-halo` ping. Plus `payer-beam-rotate` (rotating beam).
- Reveal: 2 of 447 below-fold changed; hero enters with `translateY(20px) +
  blur(10px)` (`ploy-hero-in`).
- 113× `opacity, transform .7s cubic-bezier(.22,1,.36,1)` — the Tailwind-era
  default reveal everywhere. `will-change: 24`.

## Section rhythm

256/96 · 200/200 · 160/160 · 196/196 · 248/132 · 300/300 · 200/… — big but
unquantised.

## Read (why it is the anti-reference)

Taiga sells human warmth in its copy ("the partner you want to work with")
wearing infra-SaaS clothes: black ground, 12px grey text, glow, marquee,
halo. Every AI-RCM competitor measured or skimmed orbits this same look.
For Altair the differentiation is free: a practice owner does not live in
dark mode. Concretely banned by this file: pure-black grounds, grey-ladder
text (10+ alphas), sheen/halo/beam loops, 12px-dominant body, amber-on-black.
