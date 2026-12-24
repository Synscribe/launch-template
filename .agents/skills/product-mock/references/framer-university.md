# Framer University resources

Source: [framer.university/resources](https://framer.university/resources). Read on
23 Dec 2026: **624 resources**, all free to open.

**What it is.** Each resource is a Framer project to remix or a Framer component to copy
into Framer. There is no web source to install: nothing here drops into a Next.js page.
Most are recreations of someone else's interaction, credited on the page.

**How to use it.** As a watch-list, not a library. Every resource page has a **View demo**
link to a live page on `*.learnframer.site`. Open the demo headless, measure it (layout,
timing, hover), and build our own, the same as for any reference site. Credit the original
author named on the page in the provenance row, not Framer University.

**What was and was not checked.** All 624 titles were read. Ten resource pages were opened
to read the description and find the demo link. Six demos were opened headless and seen at
rest and after the pointer crossed the middle of the page (see "Seen running" below).
**Nothing was timed.**

## What is in it, by title

| Kind | Count |
|---|---|
| 3D (cards, carousels, cubes, globes) | 88 |
| Scroll animations | 69 |
| Buttons | 57 |
| Hover interactions | 54 |
| Text effects | 49 |
| Cards | 35 |
| Carousels, tickers, sliders | 31 |
| Navigation, tabs, dropdowns | 30 |
| Whole templates and site recreations | 30 |
| Grounds (shader, dither, noise, wave, particles) | 29 |
| Heroes and intros | 24 |
| Toggles and switches | 16 |
| Cursors | 11 |
| Forms and waitlists | 8 |
| Footers | 7 |

A title can sit in more than one row. The set leans to skeuomorphic and 3D play (metal
toggles, door handles, galaxy buttons). Little of that belongs on a B2B SaaS launch page;
take the small, quiet interactions.

## For a CTA

Demo links were read from the resource pages on 23 Dec.

| Resource | What the page says it is | Demo |
|---|---|---|
| CTA button pointer | An arrow that follows the cursor and points at the button | `pointer.learnframer.site` |
| Waitlist social proof | A small proof animation to sit under a form or a buy button | `socialproof.learnframer.site` |
| Morphing waitlist input | A button that opens into an email field, on Framer's form builder | `morph-input.learnframer.site` |
| Swipe button | A button completed by a swipe | `swipe.learnframer.site` |
| Rotation button hover | The button turns in 3D on hover | `rota-buta-hova.learnframer.site` |
| Text lift on hover | The label's letters lift as the pointer passes | `text-lift.learnframer.site` |
| Shader button | A button surface drawn with layered effects | `shader-button.learnframer.site` |
| Electric border | A glowing animated outline for any layer | `electric-border.learnframer.site` |
| Scheduling interaction | A small "pick a time" animation | `sched-anim.learnframer.site` |

Fit for the house CTA banner (`references/cta.md`): the pointer arrow, the social proof
line and the text lift are the three that add life without changing the shape. The
scheduling interaction is a candidate for the "what happens next" side of a Book a demo
banner. The rest are play.

Other titles worth a look when their section comes up: `number-flow`, `animated-step-counter`,
`fluid-steps-animation`, `docking-pricing-plans-interaction`, `pricing-slider`,
`logo-hover-shine-effect`, `line-connections`, `unmask-sections-on-scroll`,
`stacking-cards-on-scroll`, `shutter-footer-reveal`, `expanding-footer-section`,
`morphing-navbar-animation`.

## Seen running (23 Dec 2026, headless, 1440 wide)

| Demo | What was on screen |
|---|---|
| Waitlist social proof | An email field and a "Join waitlist" button; under them a row of five overlapping faces, a count in a white pill and "joined already". The faces change and the count ticks up by one every few seconds (182, 183, 184 across three captures) with nobody touching it. **The one to take**: it loops by itself and fits under a banner's button. Real faces and a real count only |
| Text lift | In a headline, one word's letters are drawn as stacked outlines, lifted off the line. Seen on one word; the pointer path did not cross it, so the lift itself was not seen |
| Scheduling | A small "What's up?" post box with a calendar icon and a Post button. Nothing moved without a click |
| CTA pointer | One small button on an empty page; it dimmed under the pointer. The following arrow was not seen (it may need a real cursor) |
| Morphing waitlist | A "Notify me" pill. Nothing moved without a click |
| Swipe button | A "Download Framer" button that dimmed under the pointer. The swipe needs a drag |

## Framer Marketplace, components tagged "animated"

Source: [framer.com/marketplace/components/tags/animated](https://www.framer.com/marketplace/components/tags/animated/).
Read on 23 Dec 2026. The first page lists 29 to 32 components depending on the sort, and
there is at least a second page; the full count was not taken.

- **Framer-only**, the same as Framer University: a component is copied into a Framer
  project. Nothing installs into a Next.js page.
- **Mostly paid**, $3 to $10 each, from a handful of sellers. The free ones are marked
  "Copy". The paid rule applies to all of it: watch the preview, measure, build our own.
- **What it is made of** (first page, by title): text effects (Text Gravity, Scroll Burn
  Text, Text Scramble Pro, Morph Text Pro, Text Kinetic Flow, Rotating Arc Text, WordDrum,
  Letter Reveal, Flicker Text, Rising Heading), shader grounds (Jello Lights, Smoke Ring,
  Cosmic Bloom, Warp Stripes, Wave Lines, Simplex Noise, Spiral, Color Bends, PrismDots,
  Matrix Rain), buttons (Button Lustre, GleamButton), marquees (Wave Marquee, Chromatic
  Marquee), image effects (ImageWarp, BladeReveal, 3D Image Stream, Image Orbit).
- **Fit for us**: low. The text effects are covered by `text-animations.md` and the bench;
  the grounds by the surfaces bench (43-47). The two buttons (a sheen crossing the button)
  duplicate `shimmer-button` in `magic-ui.md`, which is MIT. No preview was played.
