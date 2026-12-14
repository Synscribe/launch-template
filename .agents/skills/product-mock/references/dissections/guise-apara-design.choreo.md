# guise.apara.design — choreography

Measured 1 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`guise-apara-design.choreo.json`. Build in `guise-apara-design.json`.

**14.4 screens (12948px). 186 layers tagged, 91 move.** Window-scrolled.
The modules are named in the class strings, which makes this the most readable
choreography of the four.

## Two named acts

```
div.ScrollStory-module__stickyFrame            2520px   2.8 screens
div.LivePrototypeSection-module__stickyFrame   3420px   3.8 screens
```

Both are `stickyFrame` — a tall parent with a `position: sticky` child, the same
construction as a GSAP pin but in pure CSS.

## The law this site teaches: atmosphere moves 30×, the product moves 1.1×

| Layer | Scale range | Factor |
|---|---|---|
| `bloomWave` ×3 | 0.08 → 2.50 | **31×** |
| `bloomField` | 0.10 → 1.00 | 10× |
| `bloomAtmosphere`, `bloomSmoke` ×3 | (scaling ground) | — |
| `MacbookJourney__stage` | 0.95 → 1.05 | **1.1×** |

The background opens up enormously while **the product barely changes size at
all**. That inversion is why the demo feels calm rather than showy: your eye has
a fixed reference the whole way through, and all the drama happens behind it.

The three `bloomWave` copies run at **opacity 1 / 0.72 / 0.58** — one wave, three
depths, each fading to a different ceiling. Cheaper than three assets and it
reads as volume.

## The product travels, it does not grow

```
MacbookJourney__stage   moveY 2086px   moveX 405px   scale 0.95 → 1.05
                        pinned 3.6 screens, scroll-linked both ways
```

2086px down and 405px across — a long diagonal — at near-constant size. This is
"the layers transit into one product": the thing crosses the screen while the
atmosphere blooms around it, and arrives 5% larger than it started.

## The heading reveal, used three times

```
div.SectionHeadingReveal-module__*    scale 0.96 → 1.00   one-shot
div.FaqSection-module__content        scale 0.96 → 1.00   one-shot
```

**0.96 → 1.00, plays once, does not scrub back.** A 4% arrival. Note the contrast
with everything above it: the storytelling layers are scroll-linked and
reversible, the reading content is one-shot and settles. Two different motion
policies on one page, split by whether the thing is a diagram or a paragraph.

## Micro layer (from the build dissection, for reference)

`transform 0.38s cubic-bezier(.22,1,.36,1)` ×20 · `transform 0.56s`, same curve,
×17. One curve, two durations, across the whole site.

## Worth stealing

- **Scale the ground, not the subject.** 31× behind, 1.1× in front.
- One asset at three opacities (1 / .72 / .58) buys depth without three assets.
- Scroll-linked for the diagram, one-shot for the prose.
- A 4% arrival (0.96 → 1.00) is enough for a heading. It does not need 0.8.
