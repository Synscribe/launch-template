#!/usr/bin/env bash
# Does each section's SHAPE match what its items are to each other?
#
# WHY THIS EXISTS
# A founder reviewing a built home page said the layout "isn't intentional or
# makes sense for a user" — and was right in a way no existing gate could see.
# Every section on that page was a label, a headline and a white card, whatever
# was inside it: four independent blind spots, a three-step mechanism, a
# five-module catalogue, a two-plan comparison. One shape doing every job.
# Worse, the shapes CONTRADICTED the copy — a section headed "Five pieces.
# Start with one." rendered as 01/02/03/04/05 stacked in order, which reads as
# "do all five, in this sequence."
#
# A section's shape is a CLAIM about how its items relate. A divided stack says
# "these follow one another." Side-by-side columns say "compare these." Tiles of
# unequal size say "these are all true at once, and this one matters most." When
# the shape is picked before anyone decides what the items are to each other,
# the page keeps making claims that are not true of its own content.
#
# WHAT THIS DOES NOT DO
# It never names a shape. No relation-to-shape table lives here, because a
# shape in the skill is a shape every client through the harness gets — the
# same leak as a hex carried between projects. The project picks its own shapes
# from its own dissected references; this only checks that the choice was made,
# recorded, and is consistent with the content.
#
#   ./check-page-plan.sh <config.json | '{"url":...}'>
#
# Config fields:
#   url                the page to grade
#   plan[]             one row per section, IN RENDER ORDER:
#                        label     what this section is, in the project's words
#                        items     how many things are inside it
#                        itemSelector
#                                  optional. The automatic count is the largest
#                                  set of same-shaped siblings, which is right
#                                  for a stack of tiles and wrong for a
#                                  two-column comparison whose columns each
#                                  hold five rows — there it counts the rows.
#                                  Name the items when the automatic read is
#                                  not the thing being related.
#                        relation  set | sequence | comparison | dominant | single
#                        shape     the shape chosen, in the project's words
#                        why       one line: why that shape for this relation
#                        adds      REQUIRED. The one thing this section tells
#                                  the reader that no earlier section did. Two
#                                  rows with the same `adds` are one section.
#                        source    REQUIRED. The dissection record this shape
#                                  was measured from — a filename in
#                                  references/dissections/, a path, or a list.
#                                  The file has to EXIST; citing one that does
#                                  not is the same as citing none.
#                                  `"none"` is allowed, and then `sourceWhy`
#                                  is required, so "built without a reference"
#                                  is a stated decision rather than a blank.
#                        sourceWhy required only when source is "none"
#                        job       optional. what the section is for: problem,
#                                  features, use-cases, trust, faq, quotes,
#                                  stats, logos, how, cta … The map rules key
#                                  off it.
#                        specimen  optional. the bench specimen this section was
#                                  built from. Only features and use-cases may
#                                  share one; any other reuse fails.
#                        holder    optional. none|ground|frame|thumb|banner|edge
#                                  — how the section carries a picture.
#                        seam      how a `ground` leaves at its foot:
#                                  fade|wash|seams-N. A ground with no seam is a
#                                  hard cut, and fails.
#   dissectionsDir     where bare filenames in `source` are looked up
#                      [<skill>/references/dissections]
#   width/height       viewport                       [1440x1000]
#   minSectionHeight   blocks shorter than this are not sections   [160]
#
# With no `plan`, it prints a SCAFFOLD measured off the page — label, item count
# and a blank relation per rendered section — so the plan is written against
# what renders rather than from memory. A scaffold is not a plan: that run
# exits non-zero on purpose.
#
# What fails:
#   - nothing measured, or a scaffold run                 (zero-input guard)
#   - section count and plan rows disagree
#   - a relation outside the five, or a row with no `why`
#   - a row with no `adds`, or two rows whose `adds` are the same words
#   - declared item count and rendered item count disagree
#   - a sequence showing no order signal (no ordinals, no arrows)
#   - a set showing one — the layout claims an order the content lacks
#   - a single claim with three or more repeated items beside it
#   - a comparison rendering in one column
#   - two sections of DIFFERENT relation rendering the same skeleton
#   - a row naming no `source`, or naming a record that is not on disk
#   - a bench specimen reused by two sections that are not both features/use-cases
#   - more than three picture grounds, two grounds in a row, a ground behind
#     faq/quotes/stats/logos, or a ground that leaves by a hard cut (no seam)
#
# That last rule is why this gate exists at all in its current form. "Use the
# footer library for reference" produced a footer whose every number was a
# browser default, because footer.design was named in prose, nothing made
# anyone measure it, and the part got built from memory —
# references/dissections/ held 12 nav records and zero footer records. The
# source field turns "measured, never invented" from a law somebody remembers
# into a law that fails.
#
# The dominant-skeleton share is REPORTED, never failed on. No ceiling for it
# has been measured, and an invented threshold is the thing this harness exists
# to stop. Measure it off the project's own composition masters at stage 2.
#
# Exits non-zero on any finding — gate on the exit code, not on reading the
# printout.
set -euo pipefail
CONFIG="${1:?usage: check-page-plan.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/page-plan-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/page-plan-config.json; fi

# Resolve each row's `source` against the dissection records on disk, here in
# bash rather than in the browser, and hand the result to the report so there
# is still exactly one VERDICT line. This is the step that turns "measured,
# never invented" from a law somebody remembers into a law that fails: a shape
# with no measured reference behind it cannot reach the page.
CONFIG_DIR="$(cd "$(dirname "$CONFIG")" 2>/dev/null && pwd || echo "$PWD")"
python3 -I - "$HOME/.dev-browser/tmp/page-plan-config.json" "$HERE" "$CONFIG_DIR" <<'PY'
import json, os, sys
cfg_path, here, cfg_dir = sys.argv[1], sys.argv[2], sys.argv[3]
cfg = json.load(open(cfg_path))
dirs = cfg.get("dissectionsDir") or [os.path.join(here, "..", "references", "dissections")]
if isinstance(dirs, str): dirs = [dirs]
dirs = [d if os.path.isabs(d) else os.path.join(cfg_dir, d) for d in dirs]
fails, notes = [], []
for i, row in enumerate(cfg.get("plan") or []):
    label = row.get("label") or f"row {i}"
    src = row.get("source")
    srcs = [src] if isinstance(src, str) else (src or [])
    srcs = [s for s in srcs if str(s).strip()]
    if not srcs:
        fails.append(f"{i} {label} — names no measured reference. Shapes come from "
                     f"references/dissections/, not from memory; say which record this "
                     f"one came from, or `\"source\": \"none\"` with a `sourceWhy`.")
        continue
    if len(srcs) == 1 and srcs[0].strip().lower() == "none":
        why = (row.get("sourceWhy") or "").strip()
        if why: notes.append(f"{i} {label} — built without a reference: {why}")
        else: fails.append(f"{i} {label} — `source` is \"none\" with no `sourceWhy`. "
                           f"A blank answer to \"which measured reference is this?\" is "
                           f"the failure this field exists to catch.")
        continue
    for s in srcs:
        cands = [s] if os.path.isabs(s) else (
            [os.path.join(cfg_dir, s)] if "/" in s else [os.path.join(d, s) for d in dirs])
        if not any(os.path.exists(c) for c in cands):
            looked = " · ".join(os.path.normpath(c) for c in cands)
            fails.append(f"{i} {label} — source `{s}` is not a file. Looked in: {looked}")
cfg["sourceFindings"], cfg["sourceNotes"] = fails, notes
json.dump(cfg, open(cfg_path, "w"))
PY

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 240 run "$HERE/check-page-plan.js" | tee "$out"
# the exit code IS the gate: non-zero unless the run ended in PASS
grep -q '^VERDICT: PASS' "$out"
