# Hero strategies — how a direction spends its character

A direction is **not "a layout."** It is a **hero STRATEGY** (how the hero
communicates) × a **vocabulary** (technique × mood) × a **ground** (image /
non-image, + any shader) × its **motion / storytelling**. Three variants are
genuinely different only when they are different STRATEGIES — not three recolours
of one skeleton. That skeleton-reskin is the folkfold failure this file exists to
stop; it is decided at Stage 2 in `vocab-map.md`, **before** any direction is built.

## Worked examples are MECHANISMS, not templates — never clone a single site

The sites named below (plek, trajectory, nudge, butter, a1mobile) are measured to
learn **how a strategy/technique works** — the mechanism — which you then rebuild in
the **client's own distinct world** (tokens, type, motif). A direction that
reproduces one reference's execution is a **clone, not a design**; the output must
look unmistakably different from any single reference.

**The client's own current or previous site is the ANTI-reference.** Measure it to
know what NOT to repeat, never to reproduce. For a rebrand this is the single most
dangerous reference: **folkfold is a rebrand of plek.ai, so plek is folkfold's
anti-reference — a "cleaned-up plek" is a reskin, not a rebrand.** Take the *insight*
plek gives (an org is a spans-and-layers tree; show the value meaningfully; lead with
the human reality) and express it in a design language that is clearly the NEW brand's
— different palette, different type, a different signature — not a polish of the old
one. When a worked example here IS the client's own site, it flips from exemplar to
anti-reference; do not let its praise here become a licence to copy it.

## The six strategies — pick one per direction, spread the 3–5 across them

| Strategy | What the hero IS | Worked example (measured) | Vocabulary (technique × mood) | Ground / shader |
|---|---|---|---|---|
| **Photo-led** | a treated or cinematic photo | plek.ai · a1mobile.com | cinematic photography / halftone-duotone × premium-institutional / bold-editorial | image (+ shader) |
| **Illustration-led** | a painted or drawn ground | trajectory.ai · getnudge.info | painterly × ethereal-pastel (Luminism) / engraving × warm-humanist (Light Academia) | image |
| **3D / object-led** | a CGI render of objects | butter.video | 3D render × playful tactile premium | image (3D) |
| **Product / UI-led** | the product's own UI | Solder instrument · twenty · antimetal | datasheet / instrument × technical | built |
| **Story-led** | a *narrated sequence* | plek.ai (photo → tag → tree) | cinematic → data-viz × premium, pinned | image + built |
| **Built-signature / abstract** | a built data signature | folkfold org-tree · Solder halftone | tenebrism / data-engraving × … | non-image, built |

## Naming the vocabulary — technique × mood

A vocabulary names a **craft (technique)** and a **register (mood)**, both traceable
to `style-vocabulary.md`. "Image / non-image" is the ground; "a bento grid" is
composition. **If you can't name a technique AND a mood, it's a reskin, not a style.**

- **trajectory.ai** — full-bleed **painterly illustration** × ethereal pastel; a
  cartographic motif (a pen charting a course) carries the concept.
- **getnudge.info** — **etched engraving** (sepia crosshatch) × warm humanist; a
  classical gesture (two hands), sitting LOW and fading into warm paper (rule 10).
- **butter.video** — **3D CGI object render** × playful tactile premium (glossy
  studio-lit charms).
- **a1mobile.com** — **halftone-dither duotone photo** × bold editorial retro-print.
- **plek.ai** — **cinematic photography → radial data-viz** × premium-institutional.

One is a Painting, one an Engraving, one a 3D render, one a halftone print. "A grid"
is none of them.

## Shaders — an image + a treatment

Halftone · dither · duotone · dot-grid · pixel · grain. These are **BUILT**
(CSS / canvas — the same halftone we built for Solder), **not generated** — so a
**shader-led hero can be shown near-real at the pick** over a placeholder image.
`a1mobile.com` = halftone-duotone. (jaz rule 5 treats an image for legibility; a
shader-led hero makes the treatment the *character*.)

## Motion / storytelling — static vs. narrated

A hero can be static, or a **narrated sequence of beats**. `plek.ai`, headline
pinned: **reality** (a cinematic photo of a real workforce) → **mapping** (targeting
reticles tag each person by lever) → **structure** (the photo morphs into the radial
spans-and-layers org tree). Reality → data, carried by one visual transforming.
If a direction is **story-led, declare its beats** in `vocab-map.md`; build the
motion from the mechanisms in `[[section-motion-catalogue]]`.

## How each strategy is SELECTED at the 3-variant pick, and BUILT for the winner

You never select a finished film — you select a cheap PROXY that still conveys the
design, then build/generate only the winner.

| Strategy | At the pick (cheap proxy) | For the winner |
|---|---|---|
| **Shader-led** | the shader **built live** over a placeholder image | swap the placeholder for the generated image |
| **Photo / illustration / 3D** | the measured **reference tile** + a labelled "generated after pick" slot + the GPT prompt (in vocab-map) | generate the image (`image-prompts.md`) and drop it in |
| **Product / signature** | the **live built prototype** | polish |
| **Story-led** | a **3-frame storyboard** of the beats + the reference tile | build the full pinned motion (`section-motion-catalogue`) |

So each direction's **strategy tells the harness how to show it at the pick** (built
shader vs. reference-proxy vs. storyboard) **and how to build the winner** (generate
vs. build). Three storyboards/proxies are cheap; the cinematic realisation happens
once, for the chosen direction.

## The three tests every hero must pass (the folkfold lessons)

1. **Meaningful to the ICP.** It shows the product's value legibly — an org as a
   spans-and-layers *tree*, not an abstract dot-field. Ask: "what does this show the
   buyer?" A visual that answers nothing is decoration.
2. **Realised.** The character is a built signature OR a reference-backed image slot —
   **never "plain ground + a layout."** If the ground is `null`, the character still
   lands on a named craft.
3. **Alive.** Ambient-animated **by default**, never hover-gated (no one knows to
   hover), and it sits in a **theme** (a world), not a flat panel.

## Stage 1 must SEE the live hero

Measure the live product site's HERO — its strategy, its motion, its storytelling —
**not just its CSS tokens.** The folkfold run chose a cold, non-image, abstract
direction because the agent was **headless-blocked from plek.ai and never saw** its
cinematic photo + reticle→tree morph; it inferred the hero from source CSS and got it
wrong. If the headless browser is blocked, say so and get the hero another way
(ordered frames, a real screenshot, the OG image) — never infer the hero from CSS alone.
