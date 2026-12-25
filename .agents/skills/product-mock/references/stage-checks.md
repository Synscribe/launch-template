# Gates & evals, per stage

Two different jobs at every stage boundary:
- **Gate** = does the stage's output *exist* (and isn't it still the template)? `stage-gate.sh` — a floor, cheap, existence only.
- **Eval** = is the work *good*? A named check run by something that isn't the builder. Floors where it can be scripted; a fresh reader + the founder where it can't.

`stage-gate.sh` is honest that it only checks existence — "the judge of done is never the writer." The eval column is where quality is actually judged.

| Stage | Gate (exists) | Eval (good) | What the eval judges |
|---|---|---|---|
| **0 Intake** | `intake.md` written, Gaps answered | — | the dump is derived + constraints recorded; reviewer reads it |
| **1 Research** | `research.md` written | `check-research.sh` | three scans recorded for THIS client, each measured with BOTH dissectors (not the bundled library) |
| **2 Direction** | decision-path → vocab-map → 3+ directions → PICKED | `check-composition.sh` + `verify-build.sh` + `detect.sh`/`check-falsifications.sh` + **AI-tell review** (below) + blind read | not one skeleton restyled; AA/clipping/motion; the AI tells; comprehension |
| **3 Brand guide** | `style-guide.md` filled, no placeholders | `check-style-guide.sh` | every value row carries a Source; required sections + contrast floor present |
| **4 Design system** | `tokens.css` + `design-system.md` written | `check-design-system.sh` | every component built on `/dev`, token categories present, boxes checked |
| **5 Build** | `page-plan.json` rows + `gates/` present | `check-page-plan.sh` · `check-forbids.sh` · `check-conformance.sh` · `verify-build.sh` · the family/ground/loop/og gates | the page makes true claims; no forbids; faux-bold/contrast/overflow; frame-by-frame |
| **6 Verify & bank** | `gates/` present (preflight runnable) | `preflight-build.sh` (runs the lot) + **blind read** + homepage-completeness + **AI-tell review** | the whole build passes every gate; a fresh reader gets it; nothing AI-looking slipped through |

## The AI-tell review — the "does it look AI-made?" eval (Stages 2 and 6)

The one eval that can't be a single pass/fail script, because "looks AI-made" is
partly visual. It has three layers, strongest first:

1. **Measured tells (scripted).** Almost every AI tell is a number, so no eye is
   needed: flat skeleton (column/section counts, `check-composition`), cream
   under everything (ground RGB), faux-bold headings (font-weight vs loaded
   weights, `check-conformance`), unreadable text (composited contrast,
   `verify-build`), pasted-sticker UI, browser-default footer numbers. These run
   as the scripts above.
2. **The tell-list, learned from measured examples, not intuition.** What counts
   as "AI-looking" is defined by the sites on `page-shapes.md`'s **"Reads as
   AI-built"** shelf (measured: near-black ground, one accent, tight default
   grotesk, almost no imagery) versus the measured good sites. The difference
   between the two piles, in numbers, IS the definition. A reviewer scores the
   build against that list and must show the measured evidence for each flag
   (the `detect` → `check-falsifications` pattern: a flag you can't falsify
   doesn't count).
3. **The residue a number can't catch** — distinctive-but-bad. Handed to the
   **blind read** (a fresh agent reads the page cold; a miss is a signal) and to
   the **founder** (final taste, on a finished page). Logged, so even the taste
   call leaves a trail. The agent's own eye is the weakest input, on purpose.

**Status:** all three layers exist. Layer 2 is `scripts/check-ai-tells.sh <url>`
— it reuses the one measurement engine (`dissect-composition.js`) and scores a
page's tells against the two measured piles, printing each flag with its measured
value and the avoid-shelf anchor. Validated by falsification: aipentestagent.com
(avoid shelf) hard-fails on the dark + type-only + ~8% media signature;
supabase.com (good) passes clean. A hard FLAG is a lead to confirm against the
page, not a verdict — beauty and distinctiveness are still the blind read's and
the founder's call. Run it alongside `verify-build` (contrast/faux-bold) and the
blind read.

## The honest weak spots (where a gate passes but the work may not be good)

- Gates are **existence-only** between stages; a present-but-thin artifact
  advances. Quality rests on the eval column, which must actually be run.
- The eval scripts check a floor (a Source is *named*, a file *exists*); whether
  the source is real or the choice was right is the reviewer's call.
