# Retro — Stoffregen pipeline dry run (2026-12-09)

The founder asked to dry-run the "9 Claude skills" pipeline (Stoffregen PDF,
see build-sources.md) on Altair and judge it with the harness instruments.
Run as written: her starter prompt filled (loved site: berryreader.com),
frontend-design + taste-skill loaded for the plan and build, GSAP for the one
scroll moment, Impeccable detect → fix → confirm after. Output:
`artifacts/altair/stoffregen/index.html` (:3074/stoffregen/).

## What it produced

A clean, credible, sans-serif page on a sage-tinted ground: split hero with a
rounded image panel, hairline-divided failure list, card ledger, numbered
steps, quote + stats. Gated 8/9 (same rhythm-checker caveat as everything),
390px clean, zero console errors, one orchestrated GSAP moment that collapses
under reduced motion.

**Verdict: it lands exactly on the buyer floor** (SimplePractice-class —
vocab-map.md's "calm = competence"), visibly above AI slop, visibly below a
vocabulary. No document type, no composition masters, no signature device;
its taste-skill doctrine actually *bans* devices our measured masters use
(serif display, caps labels, middle dots, hairline spec tables — norm /
tekla / charles / casamomo all violate her rules while being the look the
founder wants). Negative rules produce safety, not identity.

## What it caught that the harness missed

Impeccable's mechanical detector (`impeccable detect --json <file>`) found,
statically, the `.nav a` > `.btn` specificity collision (nav CTA ink-on-accent
2.1:1, accent-on-accent on hover) — the EXACT bug that shipped invisibly in
round 1 of the Altair dry run and was only caught by eye. It also flagged the
too-light caption scrim. Cheap, local, already installed.

## Incorporation candidates (founder to pick)

1. **Add `impeccable detect --json` to the verify-build gate list** — static
   contrast/specificity catches that the screenshot gates miss. Low cost.
2. **A "floor check" framing**: this pipeline ≈ 20 minutes to the buyer
   floor. A harness candidate that doesn't visibly beat this baseline isn't
   a candidate. Keep `stoffregen/index.html` as the standing baseline.
3. **Selective slop-bans** from taste-skill's pre-flight that our evidence
   supports (duplicate-CTA-intent check, button-contrast check, no
   div-built fake screenshots, no fake-precise numbers) — as verify items,
   NOT the bans our measured masters falsify.

## What not to take

The dial system and style menus (choose-from-a-menu inverts measured-not-
chosen), the serif/caps/middle-dot bans (library outranks them), and the
drop-in section libraries (skin over skeleton).

## Addendum — three variations (same day)

The founder expected 3 variations, so the pipeline was run three times with
its own variation lever, the loved-site input: V1 berryreader.com (sage
calm), V2 casamomo.at (black-and-tan bold, Bricolage), V3 seasats.com (dark
photographic, Geist light). Side-by-side: `stoffregen/compare.html`. All
three gated 8/9; detector clean except dev badges.

What the second and third runs taught:
- **The detector earns its place again**: 26 contrast flags on V2's tan
  palette (muted and ember both ran 3.9–4.4:1) and it killed V3's 01/02/03
  labels. It does real work on every run, not just once.
- **Her stack's variation is palette + type + mood on a constant skeleton.**
  All three builds are the same page: split/stacked hero, list, card ledger,
  steps, quote+stats, CTA. The loved site changes the skin convincingly but
  never the bones — no document type, no composition grammar. Three runs of
  her pipeline ≈ our round 2 ("i dont mean just change colour"), executed
  at a higher floor.
- **Her bans fight her inputs.** casamomo IS her listed loved site, but
  taste-skill bans the beige family and the spec-table-with-hairlines that
  make casamomo what it is; the V2 run had to steer to black-and-tan cards.
  A negative-rule stack cannot reproduce its own references.

## Founder verdict (2026-12-09)

"1 and 3 is not bad but the 2 is terrible i prefered the previous round."
The previous round = the harness three-skeleton round (P3/R4/R5). So:
harness > her pipeline on the thing that matters; V2 is the cautionary
case — when the stack's bans forbid the loved site's devices, the forced
substitute palette belongs to nobody and reads terrible. Incorporations
applied on this verdict: the mechanical detector joins the gate list (every
candidate, alongside verify-build), and stoffregen/ V1+V3 stand as the floor
baseline a candidate must visibly beat. Nothing else taken.
