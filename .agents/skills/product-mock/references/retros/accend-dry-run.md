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
   micro-UI placeheld). Surfaces the body reversion at pick time; the gate side
   is hole C below, now closed.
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
   **Acceptance test — validated 25 Dec.** Four grounds generated: the old prompt
   verbatim (before) and three per-section prompts on the revised template (after).
   `check-ground` on the two meadow scenes, same ink/paper: the BEFORE scored
   detail 1.6 — the numeric signature of fog, flat light, text sits at 0% scrim
   because nothing is there — while the AFTER hero scored detail 4.4 with real
   brushwork and depth, taking text at a 27% scrim. The other two after grounds (a
   sunlit ledger table, a dusk path to a lit window) read as two more distinct,
   alive scenes in one painterly hand. Before = flat fog; after = three varied,
   alive grounds. The fog guidance was a genuine harness bug, present since kuote;
   the revised template fixes it. Hole closed.
3. **"Primary action is ink" was a silent default** (`palette-derivation.md` line
   182) → replaced. The action must be the most prominent element by **weight OR
   one licensed accent**, and `--action` must clear a real gap from `--ink` or the
   build warns. Stops the "swatch says accent, eye says black" collapse.
4. **Brand book titled with the founder's pick words** (`brand-book.html` told the
   agent to make the h1 "the pick in the founder's own words") → name is now
   **"<Company> Guide"**; the agent-facing contract dropped to a footnote.
5. Binned the 9 dry-run dissections (alloy/withaccend/oldtomcapital) left untracked
   in `references/dissections/`.

### Resolved — gate holes (all closed by 2026-12-25)
This list was the real output of the run. Each hole is now closed in the harness;
where it lives is named so the "why" behind each gate stays findable. Holes with
a `selftest:` line are fixture-backed — a page known to be bad is handed to the
gate on every run, and the gate's reason is checked, not just its exit code.

A. **"Unmeasurable" is no longer a silent PASS.** Two halves, both closed. The
   grounds half (`verify-build` §4b "text over pictures", 24 Dec): the page is
   screenshotted with the text hidden and the painted pixels under every `<img>`,
   CSS-background, video and WebGL ground are read and failed closed — the ground
   that used to print "no readable ground (fine)" now fails. The card half
   (§4c "surfaces visible", 25 Dec): each rounded surface's fill is measured
   against its backdrop, and a bone-on-bone card (fill = backdrop, no border, no
   shadow) fails though every text check passed it, because the words on it read
   fine. selftest: `pic-clean/pic-pale`, `bone-dirty/bone-clean`.
B. **Measure the real rendered state.** *Resolved to the tool's limit (24 Dec).*
   `verify-build` §6 loads the page, emulates `prefers-reduced-motion: reduce`,
   and fails any text left at `opacity:0`/hidden at rest — the working proxy for
   "content invisible without JS" (it caught the dry-run sections that were
   `opacity:0` until a scroll fired). The *literal* JS-disabled load is not
   available: dev-browser has no `setJavaScriptEnabled` and runs inline scripts
   regardless (probed 24 Dec). Faking a JS-off pass that still ran JS would be a
   gate that lies, so the reduced-motion pass is as far as the harness honestly goes.
C. **The look extends below the hero AND differs across directions.** Closed by
   the "set" block in `check-composition` plus one `check-ai-tells` note, not a
   new gate. The set fails two directions that share a ground colour, a headline
   or a typeface, or that are all flat-ground — directions must differ by paint,
   not only by shape (shared *shapes* are the intended fixed spine, founder 23 Dec,
   so that overlap is reported, not failed). And `check-ai-tells` flags "the
   ground stopped at the hero" when the picture carries one section and flat
   panels carry the rest. selftest: `ground-carry`.
D. **All-type + metronomic is now a hard flag, not two soft notes** (25 Dec).
   `check-ai-tells`: type-only + low media + metronomic rhythm on a pale ground,
   together, is the generated SaaS look — the pale twin of the dark type-only
   signature — and now fails; each half stays a soft note when it stands alone.
   selftest: `alltype-dirty` fails, `alltype-hero` (same page, towering hero) passes.
E. **`check-research` fails a broken scan** (commit 5589af2, 24 Dec). It reads
   each capture's measured content and fails a scan whose h1 is an error marker,
   or that captured zero sections, instead of passing on file-exists alone.
F. **Ledger holes closed** (commits 0b3c563, 1f3baa2, 24 Dec). A pick is its own
   `kind`, and a closed Direction stage that logs no `pick` fails — the founder's
   choice can no longer be assumed rather than recorded.
G. **Bench vs taste conflict dissolved** by the rule-10 rewrite (24 Dec). Rule 10
   now admits two ground routes, and full-bleed art is route 2 (littlebird / duna
   / corridor / adaline), so bench hero 40 ("a still picture kept alive") is a
   route-2 specimen, not a contradiction. Nothing to flag.
H. **Cite the decision, not the raw chat** (25 Dec). The direction table, the
   style-guide and the brand-book slots told the agent to record "<founder's
   words>" verbatim as a reason and law source, which is why a book quoted
   "ok let's go with c". They now ask for the decision — what won, dated — not a
   pasted chat line.

## Process notes
- The run did its job: a clean-context agent + the honest "would a designer call
  this AI?" question surfaced holes a steered run hides. Keep this as the standing
  test shape for harness changes.
- **Don't carry Accend to Stage 3.** Direction C reverts below the hero and sits
  near Duna; the value was the hole list, not finishing the client.
