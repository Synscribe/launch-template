# Retro — Accend clean-context dry run (2026-12-24)

A fresh agent ran Accend (credit-underwriting SaaS) through stages 0→2 with
**zero prior context**, to test whether the post-revision harness produces a
launch design a designer would NOT call AI. The point of the run was not the
output — it was to find the holes a hand-steered run hides.

## What it produced

Three directions, each a hero + shared body:
- **A** — halftone spread, real 1120-S lines in the hero (the one strong thing);
  below it, grey paper + rounded cards. Reads AI.
- **B** — treated scan-line photo, dark, centred serif. Least AI-looking (the
  treated photo is a real medium change) but centred-stack-on-dark is a template.
- **C** — Kensett painting + one floating white memo card. Pleasant hero, but
  "painting + floating card" sits close to Duna/Corridor (ruled out as occupied).

**Verdict: all three read generated from section 2 down — "one page in three
paints."** The look lived only in the hero; every body reverted to the shared
spine in different colours. That reversion is the headline finding.

## What the gates caught (worked)

- `check-composition` forced a true left-column section (was all balanced/centred),
  and forced the look DOWN the page (all three read "carry: type", hero-only).
- `verify-build` caught an h1 at 1.2:1 (transparent canvas read as black), a hero
  clipping its panel, and opacity-dimmed text miscounted as hidden.
- `check-fonts` / `check-ai-tells` never fired — the §2b look spec set the faces
  before build, so the font gate had nothing to catch. (Good: the upstream spec
  did its job.)

## The holes it exposed — the real output

Grouped by root cause. **Root: the gates pass on what they can't measure and on
what's absent** ("can't read it → PASS", "file exists → PASS"). That one rule let
a generated page score 10/10.

### Fixed this session (2026-12-24)
1. **Direction built as a lone hero** → `SKILL.md` Stage 2 now builds a **taller
   vertical slice** (hero + 2–3 sections incl. one AI-prone slot, motion in,
   micro-UI placeheld). Surfaces the body reversion at pick time; see hole C for
   the gate side, still open.
2. **Image grounds came out as flat fog — and worse, every generation looked the
   same** → `image-prompts.md` revised, still NOT validated against real generation.
   Two faults, one root. (a) The atmosphere stack ("soft, slightly hazy", "muted
   throughout", an overcast/no-sun Light default) flattened every frame; now loosened
   to "muted in colour, not in contrast", genuine deep-to-light tonal range, and a
   quiet-but-real light direction — the Light line now names *both* ditches (flat
   haze and dramatic god-rays), after a regenerate overcorrected into Romantic marine.
   (b) The deeper fault the founder actually named: the guide only ever described ONE
   ground and told a set of variations to stay identical, so a multi-section page read
   as the same image repeated — no variation, nothing dynamic. Added theme-and-variation
   (one painterly hand, a different scene/mood per section; bake-off variations for a
   single slot stay identical), drawn from the reference survey (littlebird / duna /
   corridor / adaline all do this). The earlier focal-event inversion stays.
   **Acceptance test still owed: generate real before/after grounds and confirm they
   read varied and alive, not fog.** The fog guidance is a genuine harness bug, present
   since kuote.
3. **"Primary action is ink" was a silent default** (`palette-derivation.md` line
   182) → replaced. The action must be the most prominent element by **weight OR
   one licensed accent**, and `--action` must clear a real gap from `--ink` or the
   build warns. Stops the "swatch says accent, eye says black" collapse.
4. **Brand book titled with the founder's pick words** (`brand-book.html` told the
   agent to make the h1 "the pick in the founder's own words") → name is now
   **"<Company> Guide"**; the agent-facing contract dropped to a footnote.
5. Binned the 9 dry-run dissections (alloy/withaccend/oldtomcapital) left untracked
   in `references/dissections/`.

### Still open — gate holes, ranked by leverage
A. **"Unmeasurable" must never be PASS → WARN/needs-human.** Image grounds report
   "no readable ground (fine)"; CSS background-image contrast is skipped; bone-on-
   bone cards passed `verify-build`. The gate rubber-stamps exactly the grounds
   that are the whole point. *(highest leverage — fixes three at once)*
B. **Measure the real rendered state — scrolled, reduced-motion, no-JS.**
   *Resolved to the tool's limit (24 Dec).* `verify-build` §6 loads the page,
   emulates `prefers-reduced-motion: reduce`, and **fails any text left at
   `opacity:0`/hidden at rest** — a careful site forces every reveal visible
   there, so a script failure (or no-JS) still shows a complete page; this is the
   working proxy for "content invisible without JS", and it catches the dry-run
   failure (sections `opacity:0` until a scroll fired). The main pass also scrolls
   each section into view before measuring, so reveal-on-scroll is triggered, not
   mistaken for empty. The *literal* JS-disabled load is not available: dev-browser
   has no `setJavaScriptEnabled` and runs inline scripts regardless (probed 24
   Dec), so a real no-JS gate would need a different browser; the reduced-motion
   pass is the closest the harness can run, and faking a JS-off pass that still ran
   JS would be a gate that lies.
C. **The look must extend below the hero AND differ across directions.**
   `check-composition` prints carry-family but passes "100% shared shapes (fine)"
   for A/C and B/C. Shared *shapes* are fine (fixed spine); shared *look* /
   hero-only look is the reskin — fail on that, not shapes.
D. **`check-ai-tells` soft notes should be hard flags.** "Type carries the page,
   media 8%" + "metronomic rhythm" passed. Live-DOM product UI doesn't count as
   media, so an all-type-and-cards page reads "media 8%" and ships. That combo IS
   the generated look.
E. **`check-research` passes on a broken scan.** It only checks files exist — it
   would pass on a "This page couldn't load" error page for a competitor scan.
   Verify real captured content.
F. **Ledger holes.** No `kind` for a pick (had to log the pick as a "tweak"). And
   its check passed having never been updated through stages 0–2 — it fails on what
   is written, not on what is missing.
G. **Bench vs taste conflict.** Bench hero 40 (headline on a framed picture)
   contradicts taste rule 10 (art sits low, fading up). Nothing flags it.
H. **Forbids citation quotes raw chat.** The book quoted "ok let's go with c"
   verbatim as a source (template says cite the founder's words). Cite the
   *decision* ("founder picked C, 2026-12-24"), not the message.

## Process notes
- The run did its job: a clean-context agent + the honest "would a designer call
  this AI?" question surfaced holes a steered run hides. Keep this as the standing
  test shape for harness changes.
- **Don't carry Accend to Stage 3.** Direction C reverts below the hero and sits
  near Duna; the value was the hole list, not finishing the client.
