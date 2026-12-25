#!/usr/bin/env bash
# Shoot every section of a page and lay out a reading for somebody who has never
# seen it: what does each section tell you, and do any two tell you the same thing?
#
# WHY THIS EXISTS
# On 24 Dec 2026 a homepage had a "solution" section and a "how it works"
# section that made one point twice. It was rebuilt three times before the
# founder asked "what's the difference between the 2 sections". There was none,
# and every gate had passed. check-page-plan.sh now makes the builder write what
# each section adds, but it can only compare the builder's own wording: two
# rows worded differently still pass. The builder cannot see a repeat in a page
# it planned, because it knows what each section is FOR. A reader who does not
# know can only go by what each section says.
#
#   ./read-sections.sh <url | config.json | json-string> [outdir]
#
# Config (a bare URL is enough):
#   url               the page
#   sectionSelector   ["main section, body > section, [data-slot]"]
#   minSectionHeight  blocks shorter than this are not sections   [160]
#   width/height      viewport                                    [1440 x 900]
#
# Writes to <outdir> (default ./section-read):
#   shots/NN.png    one image per section, in page order, one screen at most
#   questions.txt   the brief for the reader: image paths and nothing else
#   sections.tsv    the section numbers, for the grader
#
# Then: dispatch a fresh-context agent with questions.txt, save its answer, and
# grade with check-section-read.sh. The reader gets the images and not the page
# plan, the brand guide or this transcript.
set -euo pipefail
ARG="${1:?usage: read-sections.sh <url | config.json | json-string> [outdir]}"
OUT="${2:-./section-read}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp "$OUT/shots"
if [ -f "$ARG" ]; then cp "$ARG" ~/.dev-browser/tmp/read-sections-config.json
elif [ "${ARG#\{}" != "$ARG" ]; then printf '%s' "$ARG" > ~/.dev-browser/tmp/read-sections-config.json
else python3 -I -c 'import json,sys; print(json.dumps({"url": sys.argv[1]}))' "$ARG" > ~/.dev-browser/tmp/read-sections-config.json; fi

rm -f ~/.dev-browser/tmp/rs-*.png ~/.dev-browser/tmp/read-sections-out.tsv "$OUT"/shots/*.png
dev-browser --headless --timeout 420 run "$HERE/read-sections.js"

for f in ~/.dev-browser/tmp/rs-*.png; do
  [ -e "$f" ] || continue
  cp "$f" "$OUT/shots/$(basename "$f" | sed 's/^rs-//')"
done

OUT="$OUT" python3 -I - <<'PY'
import os, pathlib, sys
out = pathlib.Path(os.environ["OUT"])
shots = sorted(p.stem for p in (out / "shots").glob("*.png"))
if len(shots) < 2:
    print(f"FAIL  {len(shots)} section(s) were shot; a page with fewer than two has nothing to compare. Check sectionSelector.")
    sys.exit(1)
(out / "sections.tsv").write_text("\n".join(shots) + "\n")
q = ["# Section read. These images are the sections of ONE web page, in order, top to bottom.",
     "# You are seeing them for the first time and that is the point. Do not look anywhere",
     "# else in the repository: if you read what a section is meant to say, the reading is",
     "# spent and has to be run again with a different reader.",
     "#",
     "# 1. For each image, one plain sentence: what does this section tell you that you did",
     "#    not already know from the sections above it? If it tells you nothing new, say so.",
     "# 2. Then name every pair of sections that tell you the same thing. A repeated button",
     "#    or a repeated call to action is not a repeat. Two sections that make the same",
     "#    point about the product are.",
     "#    The first image is the top of the page. It sums up what follows, so a later",
     "#    section that explains it in more detail does not repeat it: do not pair",
     "#    anything with the first image.",
     "#",
     "# Answer as a TSV:",
     "#   reader: <who you are, e.g. fresh agent, no context>",
     "#   <number><TAB><one sentence>          one line per image",
     "#   pair<TAB><number><TAB><number><TAB><what they both say>     one line per pair",
     "#   pair<TAB>none                        if no two sections repeat each other",
     ""]
q += [f"{s}\t{(out / 'shots' / (s + '.png')).resolve()}" for s in shots]
(out / "questions.txt").write_text("\n".join(q) + "\n")
print(f"\n  {len(shots)} section(s) shot")
print(f"  brief:  {out / 'questions.txt'}")
print(f"  grade:  check-section-read.sh {out} <answers.tsv>")
PY
