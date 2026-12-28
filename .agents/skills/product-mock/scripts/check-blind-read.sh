#!/usr/bin/env bash
# Grade a blind reading: did a reader who had never seen the feature list say
# what each scene shows?
#
#   ./check-blind-read.sh <blind-read-dir> <answers.tsv>
#
# The directory is blind-read.sh's output (it holds key.tsv). The answers are a
# TSV of `id<TAB>one sentence`, from an agent or a person who was given only
# questions.txt and the images.
#
# An answer passes when it contains one of that visual's accept words and none
# of its reject words. A visual with no answer FAILS: the whole failure mode
# this replaces was a gate reporting approval over something it never looked at,
# and silence from a reader is the purest form of that.
#
# WHAT THIS CANNOT CHECK
# That the reader was really blind. Nothing in a shell script can tell a fresh
# agent's answer from the builder's own. The honest boundary is stated rather
# than papered over: the answers file must name its reader, and the skill's
# dispatch rule says who may be one. If the builder writes the answers, the
# check passes and means nothing — the same as any other gate run in bad faith.
set -uo pipefail
DIR="${1:?usage: check-blind-read.sh <blind-read-dir> <answers.tsv>}"
ANS="${2:?an answers TSV is required}"

[ -f "$DIR/key.tsv" ] || { echo "FAIL  no key.tsv in $DIR — run blind-read.sh first"; echo "VERDICT: FAIL"; exit 1; }
[ -f "$ANS" ] || { echo "FAIL  no answers file at $ANS"; echo "VERDICT: FAIL"; exit 1; }

DIR="$DIR" ANS="$ANS" python3 -I - <<'PY'
import os, pathlib, sys

d = pathlib.Path(os.environ["DIR"])
key_rows = [l.split("\t") for l in (d / "key.tsv").read_text().splitlines() if l.strip()]
if key_rows and key_rows[0][0] == "id":
    key_rows = key_rows[1:]
if not key_rows:
    print("FAIL  key.tsv holds no visuals — grading nothing is not a pass")
    print("VERDICT: FAIL")
    sys.exit(1)

key = {}
for r in key_rows:
    r = (r + ["", "", ""])[:4]
    key[r[0]] = {
        "feature": r[1],
        "accept": [w.strip().lower() for w in r[2].split("|") if w.strip()],
        "reject": [w.strip().lower() for w in r[3].split("|") if w.strip()],
    }

# The key is graded before the reader is. A key can be written loose enough to
# pass anything, and then the reading certifies nothing: an accept word like
# "text" matched a reader who had said only "some text on a cream panel", which
# is the exact answer the check exists to catch. Two rules, both cheap:
#   - at least two accept words, so one word cannot be stretched to fit
#   - no accept word shared with another visual, because a word that identifies
#     two scenes identifies neither — and two scenes that cannot be told apart
#     in words are the "they all look the same" finding, early
keyfaults = 0
seen_words = {}
for vid, k in key.items():
    for w in k["accept"]:
        seen_words.setdefault(w, []).append(vid)
shared = {w: ids for w, ids in seen_words.items() if len(ids) > 1}
for w, ids in sorted(shared.items()):
    print(f"  KEY   \"{w}\" is accepted by {', '.join(ids)} — naming it identifies neither")
    keyfaults += 1
for vid, k in key.items():
    if 0 < len(k["accept"]) < 2:
        print(f"  KEY   {vid} accepts only \"{k['accept'][0]}\" — one word is a key that fits anything")
        keyfaults += 1

reader = None
answers = {}
for line in pathlib.Path(os.environ["ANS"]).read_text().splitlines():
    s = line.strip()
    if not s:
        continue
    if s.lower().startswith("reader:"):
        reader = s.split(":", 1)[1].strip()
        continue
    if s.startswith("#"):
        continue
    parts = line.split("\t", 1)
    if len(parts) == 2 and parts[0].strip():
        answers[parts[0].strip()] = parts[1].strip()

fails = keyfaults
print(f"\n  {'visual':<20}{'verdict':<10}what the reader saw")
print("  " + "-" * 86)
for vid, k in key.items():
    said = answers.get(vid)
    if not said:
        print(f"  {vid:<20}{'NO READ':<10}— nothing answered for this visual")
        fails += 1
        continue
    low = said.lower()
    hit = [w for w in k["accept"] if w in low]
    bad = [w for w in k["reject"] if w in low]
    if bad:
        print(f"  {vid:<20}{'WRONG':<10}\"{said[:52]}\" — named {', '.join(bad)}")
        fails += 1
    elif not k["accept"]:
        print(f"  {vid:<20}{'NO KEY':<10}no accept words, so no answer could be graded")
        fails += 1
    elif not hit:
        print(f"  {vid:<20}{'MISS':<10}\"{said[:52]}\" — never said {' / '.join(k['accept'])}")
        fails += 1
    else:
        print(f"  {vid:<20}{'ok':<10}\"{said[:52]}\" ({hit[0]})")

extra = [a for a in answers if a not in key]
if extra:
    print("\n  answers for visuals that are not in the key: " + ", ".join(extra))
    print("  the reader graded a different set than was shot — the reading is void")
    fails += 1

read_fails = fails - keyfaults
print(f"\n  reader: {reader or 'UNNAMED — the answers file never said who read these'}")
if not reader:
    fails += 1
print(f"  {len(key) - read_fails} of {len(key)} visual(s) read correctly"
      + (f" · {keyfaults} key fault(s)" if keyfaults else ""))
print("VERDICT: " + ("PASS" if fails == 0 else "FAIL"))
sys.exit(1 if fails else 0)
PY
