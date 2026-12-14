# Design-harness audit — 3 Dec 2026

Audited after the kuote build (21 founder corrections, all catalogued in
`retros/kuote-launch-site.md`). The question: if the next client started
tomorrow, what would the harness catch for them on day one, and what would
it still let through?

## What the harness is today — four layers

1. **The spec** — `docs/superpowers/specs/2026-11-30-guided-website-design-
   harness-design.md` (main checkout, still untracked): intent, evidence,
   nine checklist items DESIGN-01..09.
2. **The skills** — product-mock (method: measure never invent; craft
   constants; verify-build; now also site gates, head sweep, homepage
   completeness, intake), micro-ui (stage contract, density budget, one
   ladder, diegetic text, host scaling), animation-library (21 checked
   components + checker).
3. **The references** — 13+ dissected sites, patterns.md, library.md
   (cross-site laws), homepage-structures.md, the living retro.
4. **The instruments** — dissect-site / dissect-nav / verify-build /
   check-nav-states / check-components, plus three ported from the kuote
   session today: check-conformance, audit-visual-family,
   check-floating-text.

## Finding 1 — the spec's nine checks are still zero code

`apps/mole/docs/launch/checklist.json` has 42 items, none DESIGN-* (re-verified today);
`apps/mole/scripts/checks/` has three checks, none design. Everything the
spec promised to automate is still a hand-check. Any "passes the harness"
claim is still a person saying so.

## Finding 2 — the floor checks would have caught ~none of the 21

Walk the retro against DESIGN-01..09: the founder's corrections were
set-level (no shared stage, three radius ladders, density, mode collapse),
claims-level (free-plan copy, company names, template residue in `<head>`),
and depiction-level (editorial text in visuals, drafted things that show a
rule instead of a line). The spec's floor — font served, palette not the
template's, style file filled — kuote passed from week one. **Both layers
are needed: the floor stops template-shipping; the kuote gates stop
founder-visible craft defects. Neither substitutes for the other.**

## Finding 3 — checks born in the session were dying with it

conformance / twelve-audit / root-opacity lived in a scratchpad that
evaporates. Worse, one printed the defect (rootA=0) without failing, and the
defect shipped. Both fixed today: the three are ported into `scripts/` with
config files, per-subject ok/FAIL lines, and non-zero exits.
**Standing rule: a check written during a build is ported into the skill the
same session, as a gate, or it did not happen.**

## Finding 4 — the harness had no intake

elayadesign's repo is a menu we rejected, but its A1 intake (offer / ICP /
one action / three objections, one batch, before building) was the one part
worth keeping — in the bake-off it changed the headline, not the trim. Now
in SKILL.md. Unanswered intake is how template defaults ship.

## Finding 5 — micro-ui is two skills wearing one name

Its front half (stage contract, density, ladder, diegetic) governed the
kuote visuals, which are LIVE React/GSAP/framer components. Its back half
(Steps 3–5) documents a Satori→SVG render pipeline kuote never used, and
its renderer "does not place a photograph" — which contradicts the stage
contract's photographic ground. Next client, an agent reading it cold will
follow the Satori path and ship groundless visuals. Split the file, or mark
the Satori path as the static-export variant with the stage contract
applying to both.

## Finding 6 — claims safety is convention, not configuration

kuote's content rules live in a homepage.ts header comment and this skill's
retro. check-conformance now takes a bannedCopy config, which is the start:
**every client gets a claims config** (banned names, banned claims, supplied
figures as the ONLY figures) checked on every route, head included. The
figure-provenance rule ("never a number the founder did not supply") still
has no automated check — it needs the supplied-figures list as data, which
is exactly what the intake should capture.

## What to do next, in order

1. Wire DESIGN-01..09 plus the three ported gates into the launch checklist
   as real checks (apps/mole `scripts/checks/` pattern) — the spec names the
   auto/manual split already.
2. Make the intake's output a file (offer, ICP, action, objections,
   supplied figures, banned names) that the claims check reads.
3. Resolve micro-ui's Satori/live split (Finding 5).
4. Keep the retro loop exactly as it ran this week: founder's words → root
   cause → rule in a skill → check in scripts/, same session. It produced
   every durable improvement this audit records.
