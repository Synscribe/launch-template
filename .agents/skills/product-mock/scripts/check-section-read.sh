#!/usr/bin/env bash
# Grade a section read: did a reader who had never seen the page find two
# sections that tell them the same thing?
#
#   ./check-section-read.sh <section-read-dir> <answers.tsv>
#
# The directory is read-sections.sh's output (it holds sections.tsv). The
# answers are the reader's TSV: `reader: <who>`, one `<number><TAB><sentence>`
# per section, then `pair<TAB>a<TAB>b<TAB>why` per repeat or `pair<TAB>none`.
#
# What fails:
#   - any pair named                       two sections make one point: merge them
#   - a section the reader said nothing about, or said adds nothing new
#   - no `pair` line at all                the question was never answered, and
#                                          silence is not "no repeats"
#   - a pair naming a section that was not shot, or `none` beside a real pair
#   - no reader named
#
# WHAT THIS CANNOT CHECK
# That the reader was really fresh. As with check-blind-read.sh, the answers
# file must name its reader and the skill says who may be one. If the builder
# writes the answers, this passes and means nothing.
set -uo pipefail
DIR="${1:?usage: check-section-read.sh <section-read-dir> <answers.tsv>}"
ANS="${2:?an answers TSV is required}"
[ -f "$DIR/sections.tsv" ] || { echo "FAIL  no sections.tsv in $DIR — run read-sections.sh first"; echo "VERDICT: FAIL"; exit 1; }
[ -f "$ANS" ] || { echo "FAIL  no answers file at $ANS"; echo "VERDICT: FAIL"; exit 1; }

DIR="$DIR" ANS="$ANS" python3 -I - <<'PY'
import os, pathlib, re, sys
d = pathlib.Path(os.environ["DIR"])
secs = [l.strip() for l in (d / "sections.tsv").read_text().splitlines() if l.strip()]
if len(secs) < 2:
    print("FAIL  sections.tsv holds fewer than two sections — grading nothing is not a pass")
    print("VERDICT: FAIL"); sys.exit(1)

norm = lambda s: s.strip().lstrip("0") or "0"
known = {norm(s): s for s in secs}
reader, said, pairs, none, fails = None, {}, [], False, 0
for line in pathlib.Path(os.environ["ANS"]).read_text().splitlines():
    s = line.strip()
    if not s or s.startswith("#"): continue
    if s.lower().startswith("reader:"):
        reader = s.split(":", 1)[1].strip(); continue
    p = [x.strip() for x in line.split("\t")]
    if p[0].lower() == "pair":
        if len(p) >= 2 and p[1].lower() == "none": none = True
        elif len(p) >= 3: pairs.append((p[1], p[2], p[3] if len(p) > 3 else ""))
        continue
    if len(p) >= 2 and norm(p[0]) in known: said[known[norm(p[0])]] = p[1]

print(f"\n  {'section':<10}what the reader took from it")
print("  " + "-" * 78)
NOTHING = re.compile(r"\b(nothing new|adds nothing|tells me nothing|no new information)\b", re.I)
for s in secs:
    t = said.get(s)
    if not t:
        print(f"  {s:<10}NO READ — the reader said nothing about this section"); fails += 1
    elif NOTHING.search(t):
        print(f"  {s:<10}NOTHING NEW — \"{t[:60]}\""); fails += 1
    else:
        print(f"  {s:<10}\"{t[:64]}\"")

print()
if not pairs and not none:
    print("  FAIL  no `pair` line — the reader never answered whether any two sections repeat"); fails += 1
if pairs and none:
    print("  FAIL  the answers say `pair none` and also name a pair — the reading is void"); fails += 1
for a, b, why in pairs:
    if norm(a) not in known or norm(b) not in known:
        print(f"  FAIL  pair {a} / {b} names a section that was not shot — the reading is void"); fails += 1
    else:
        print(f"  FAIL  sections {known[norm(a)]} and {known[norm(b)]} tell the reader the same thing"
              + (f": {why[:70]}" if why else "") + " — one section per point; merge them"); fails += 1
if none and not pairs:
    print("  the reader found no two sections that repeat each other")

print(f"\n  reader: {reader or 'UNNAMED — the answers file never said who read these'}")
if not reader: fails += 1
print("VERDICT: " + ("PASS" if fails == 0 else "FAIL"))
sys.exit(1 if fails else 0)
PY
