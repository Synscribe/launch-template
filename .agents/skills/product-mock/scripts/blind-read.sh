#!/usr/bin/env bash
# Shoot every visual in a set and lay out a blind reading, so somebody who has
# never seen the feature list can say what each scene shows.
#
# WHY THIS EXISTS
# On 12 Dec 2026 a build reported: "I spot-read the KDS, loyalty, and fraud
# receipts myself — each one answers 'what am I looking at' in under a second."
# The founder's next message was "i still dk what is going on". The builder
# cannot assess its own scene: it knows what the scene is for, so it can always
# see it there. This is the repo's own rule that the judge of done is not the
# writer, applied to pictures.
#
#   ./blind-read.sh <config.json | json-string> [outdir]
#
# Config:
#   url            the page holding the visuals
#   cellSelector   one element per visual        ["[id^='fv-']"]
#   idPrefix       stripped from cell ids
#   width/height   viewport                     [1440 x 1200]
#   settle         ms before the first shot     [1500]
#   visuals        [{ id, feature, accept:[...], reject:[...] }]
#                  accept: words that mean the reader saw the right thing — at
#                  least two, so a single word cannot be stretched to fit
#                  anything. reject: words that mean they saw the wrong thing.
#
# Writes to <outdir> (default ./blind-read):
#   shots/<id>.png   one image per visual
#   questions.txt    the brief for the reader — image paths and NOTHING else
#   key.tsv          id, feature, accept, reject — withheld from the reader
#
# Then: dispatch a fresh-context agent with questions.txt, collect its answers
# as a TSV of `id<TAB>what it shows`, and grade with check-blind-read.sh. The
# agent must get the images and not the key, the feature list, the brand guide
# or this transcript — a reader who has been told the answer is not a reader.
set -euo pipefail
CONFIG="${1:?usage: blind-read.sh <config.json | json-string> [outdir]}"
OUT="${2:-./blind-read}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp "$OUT/shots"
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/blind-read-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/blind-read-config.json; fi

rm -f ~/.dev-browser/tmp/br-*.png
dev-browser --headless --timeout 420 run "$HERE/blind-read.js"

shots=0
for f in ~/.dev-browser/tmp/br-*.png; do
  [ -e "$f" ] || continue
  cp "$f" "$OUT/shots/$(basename "$f" | sed 's/^br-//')"
  shots=$((shots + 1))
done

OUT="$OUT" python3 -I - <<'PY'
import json, os, pathlib
out = pathlib.Path(os.environ["OUT"])
cfg = json.loads(pathlib.Path(os.path.expanduser("~/.dev-browser/tmp/blind-read-config.json")).read_text())
vis = cfg.get("visuals") or []
missing = [v["id"] for v in vis if not (out / "shots" / f"{v['id']}.png").exists()]
thin = [v["id"] for v in vis if len(v.get("accept") or []) < 2]

rows = ["id\tfeature\taccept\treject"]
for v in vis:
    rows.append("\t".join([v["id"], v.get("feature", ""),
                           "|".join(v.get("accept") or []), "|".join(v.get("reject") or [])]))
(out / "key.tsv").write_text("\n".join(rows) + "\n")

q = ["# Blind read. You are seeing these images for the first time and that is the point.",
     "# For each one, answer in one plain sentence: what does this picture show?",
     "# Say what you actually see. Do not guess at a product name, and do not look",
     "# anywhere else in the repository for the answer — if you go and read what the",
     "# scene is meant to be, the reading is spent and has to be run again with a",
     "# different reader.",
     "#",
     "# Answer as a TSV, one line per image: <id><TAB><one sentence>.",
     ""]
for v in vis:
    q.append(f"{v['id']}\t{(out / 'shots' / (v['id'] + '.png')).resolve()}")
(out / "questions.txt").write_text("\n".join(q) + "\n")

print(f"\n  {len(vis)} visual(s) in the config · {len(list((out / 'shots').glob('*.png')))} shot(s) on disk")
print(f"  brief:  {out / 'questions.txt'}")
print(f"  key:    {out / 'key.tsv'}  (do not show this to the reader)")
if missing:
    print("  NO SHOT for: " + ", ".join(missing) + " — the grader will fail these, not skip them")
if thin:
    print("  THIN KEY for: " + ", ".join(thin) + " — fewer than two accept words is a key that fits anything")
PY
echo "  shots captured: $shots"
