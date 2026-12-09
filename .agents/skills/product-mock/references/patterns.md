
## Feature-visual language
Twenty presentation grammars for a feature visual, read off all 17 reference
sites — see `feature-visual-language.md`. Read it before building any feature
illustration or micro UI; it is the answer to "there are many ways to present a
feature" and it names which site does each one.

## Choreography: do not trust the raw output
`references/choreography-false-readings.md` lists the six classes of false
reading `choreograph-site.sh` produces (wrapper resizes, timers scored as
scroll-linked, spinning elements faked by the down-then-up walk, lazy-mount
arrivals, hover-state layers, zero-height sticky "pins") and how each was caught.
Read it before quoting any number out of a `.choreo.json`.

## Kuote front-end intake (Dec 4)
`references/retros/kuote-frontend-intake-dec4.md` consolidates the kuote
session: shipped + still-to-build gates (token existence, painted-extent
stage floor, second-ground detector, first-visual uniqueness), the hard
rules the founder enforced (self-contained component CSS, zoom-plate
arithmetic, wire-drawing dash law, finale recession, 1.91:1 OG covers,
rhythm numbers), the mechanisms worth reusing (ground rotation without
repeats, facet-id content pipeline, cover-led index cards, measured stage
shortening) and the shader→static ground bake pipeline. Read it before the
next marketing-site build.

## Shared design system (founder rule, Dec 4)
`references/design-system.md` — binding from a site's second surface on: one
token home (no page-scoped `:root`, no mirrored hexes), one canonical parent
per recurring surface (CTA banner, cards) with slots and guide-rendered
variants, the two radius-nesting laws checked rendered, a `/dev` design-guide
route that imports the real component modules, and migrate-then-delete with a
written verification list. Every UI request starts at the guide and the
existing components. Carries the kuote duplication audit as evidence and the
pending kuote migration plan.

## What the best systems agree on (Dec 4)
`references/design-principles.md` — the consensus rules distilled from
Linear, Stripe, Apple HIG, Material 3, Polaris, Refactoring UI and Rauno
Freiberg, each marked where it converges with a law we already measured.
The four that were NEW to the harness: design in grayscale first; start
airy and low-contrast, then add back; never animate high-frequency
actions; structure felt-not-seen as named doctrine. Relationships only —
values still get measured per client.
