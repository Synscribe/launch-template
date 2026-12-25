#!/usr/bin/env bash
# The cursor gate: proves the pipeline is actually linear.
#
# WHY THIS EXISTS
# The seven stages were prose in a markdown file, and prose cannot block. On
# the earlier project build stage 3 owed two artifacts — the style guide and the
# RENDERED brand book — and only one existed. The pipeline went on to stage 5
# anyway, because nothing anywhere recorded that stage 3 was still open. The
# founder caught it from memory three stages later ("i thought you had to build
# the brand book? are we not following the harness?"). A step that cannot be
# failed is a step that gets skipped the moment something louder arrives.
#
# THE SPLIT THAT MATTERS
# What a stage OWES is baked in below, in the harness. The client's
# brand/ledger.md records only STATUS. Every other gate that derived its
# standard from the thing it judged turned out to be unfalsifiable — the rhythm
# unit read off the page it was grading, the composition thresholds calibrated
# on this pipeline's own output, a selftest fixture retuned to the client's
# spacing. A ledger that also declared its own requirements would be the same
# mistake: closing a stage would just mean deleting a line.
#
#   ./check-ledger.sh <client-dir>
#
# Exits non-zero on: a stage closed with an owed file missing, a declared file
# that is not on disk, a later stage closed while an earlier one is open, no
# open stage or more than one, or an outstanding founder comment.
set -uo pipefail
CLIENT="${1:?usage: check-ledger.sh <client-dir>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SKILL="$(cd "$HERE/.." && pwd)"
LEDGER="${LEDGER_PATH:-$CLIENT/brand/ledger.md}"

if [ ! -f "$LEDGER" ]; then
  echo "  FAIL  no ledger at $LEDGER"
  echo "        Copy templates/ledger.md there. Without it nothing records which"
  echo "        stage is open, and a skipped stage is invisible."
  echo "VERDICT: FAIL"
  exit 1
fi

python3 -I - "$LEDGER" "$CLIENT" "$SKILL" <<'PYEOF'
import os, re, sys

ledger_path, client, skill = sys.argv[1], sys.argv[2], sys.argv[3]

# What each stage owes. Baked in here on purpose — see the header. A spec with
# "|" alternates passes when ANY of them exists, because the client tree layout
# has drifted between projects (shire keeps the system sheet at
# brand/system/tokens.css, the SKILL names <client>/system/tokens.css) and a
# gate that fails on a path convention teaches nothing about the work.
OWES = {
    0: ["brand/intake.md"],
    1: [],  # the dissections are banked in the skill; the ledger declares which
    2: ["brand/decision-path.md", "brand/vocab-map.md", "brand/direction.md"],
    3: ["brand/style-guide.md",
        "system/guide.html|brand/system/guide.html",
        "system/tokens.css|brand/system/tokens.css"],
    4: [],  # components and the /dev guide route have no fixed path
    5: [],  # the routes themselves — declared
    6: [],  # green runs and the retro — declared
}
NAMES = {0: "Intake", 1: "Research", 2: "Direction", 3: "Brand guide",
         4: "Design system", 5: "Build", 6: "Verify & bank"}

text = open(ledger_path, encoding="utf-8").read()

# A declared path resolves against the client tree first, then the skill —
# references/dissections/* live in the skill and are shared between projects.
def resolve(rel):
    for base in (client, skill):
        p = os.path.join(base, rel)
        if os.path.exists(p):
            return p
    return None

def satisfied(spec):
    return any(resolve(alt) for alt in spec.split("|"))

status, declared, order = {}, {}, []
cur = None
# "## Stage 3 · Brand guide — closed 2026-12-10" / "— open" / "— not started"
head = re.compile(r"^##\s+Stage\s+(\d)\b[^\n]*?[-—]\s*(closed|open|not started)", re.I)
for line in text.splitlines():
    m = head.match(line.strip())
    if m:
        cur = int(m.group(1))
        status[cur] = m.group(2).lower()
        declared.setdefault(cur, [])
        order.append(cur)
        continue
    if cur is not None and line.strip().startswith("- "):
        item = line.strip()[2:].strip().strip("`")
        # Skip prose bullets; a declared artifact is a path.
        if "/" in item and " " not in item:
            declared[cur].append(item)

fails, notes = [], []

print(f"\n  ledger  {ledger_path}")

# 1. A stage that claims closed must have produced what it owes.
for s in sorted(status):
    if status[s] != "closed":
        continue
    missing = [spec for spec in OWES[s] if not satisfied(spec)]
    if missing:
        for spec in missing:
            fails.append(f"stage {s} ({NAMES[s]}) is marked closed but owes a file that is not on disk: {spec}")
    else:
        print(f"  ok    stage {s} {NAMES[s]:<14} closed · {len(OWES[s])} owed file(s) present")

# 2. Every path the ledger declares must actually exist.
for s in sorted(declared):
    for rel in declared[s]:
        if not resolve(rel):
            fails.append(f"stage {s} declares {rel}, which is not on disk")

# 3. Exactly one open stage, and the header agrees.
open_stages = [s for s, v in status.items() if v == "open"]
m = re.search(r"^Open stage:\s*(\d)", text, re.M)
claimed = int(m.group(1)) if m else None
if len(open_stages) == 0:
    if claimed is None:
        fails.append("no stage is open and no 'Open stage:' line — the cursor is nowhere")
    else:
        fails.append(f"'Open stage: {claimed}' but no stage heading says open")
elif len(open_stages) > 1:
    fails.append(f"{len(open_stages)} stages are open at once ({open_stages}) — the pipeline has no cursor")
else:
    cur_stage = open_stages[0]
    if claimed is not None and claimed != cur_stage:
        fails.append(f"'Open stage: {claimed}' contradicts the stage {cur_stage} heading")
    else:
        print(f"  ok    open stage is {cur_stage} {NAMES[cur_stage]}")
    # 4. Linearity: nothing past the cursor may be closed.
    for s in sorted(status):
        if s > cur_stage and status[s] == "closed":
            fails.append(f"stage {s} ({NAMES[s]}) is closed while stage {cur_stage} is still open — work ran ahead of the cursor")
    # And everything before it must be done, or it was skipped outright.
    for s in range(0, cur_stage):
        if status.get(s) != "closed":
            fails.append(f"stage {cur_stage} is open but stage {s} ({NAMES[s]}) is '{status.get(s, 'not started')}' — a stage was skipped, not closed")

# 5. Outstanding comments. A row whose last cell is empty was never acted on.
rows = [l for l in text.splitlines() if l.strip().startswith("|")]
kinds = set()
for l in rows:
    cells = [c.strip() for c in l.strip().strip("|").split("|")]
    if len(cells) < 6:
        continue
    num, said, kind, landed = cells[0], cells[2], cells[3], cells[5]
    if not num.isdigit() or not said:
        continue           # header, separator, or the blank template row
    kinds.add(kind.lower())
    if landed.lower().startswith("deferred"):
        notes.append(f"comment {num} parked — {landed} ({said[:48]})")
        continue
    if not landed:
        fails.append(f"comment {num} has no landing — nothing records what was done with \"{said[:60]}\"")
    if kind.lower() not in ("tweak", "rejection", "pick"):
        fails.append(f"comment {num} is unclassified (kind '{kind}') — tweak carries forward, rejection reopens a stage, pick records the founder choosing an option (a direction, a layout)")

# 6. A closed Direction stage means the founder picked, and the pick is the one
# thing the ledger exists to carry forward. If stage 2 is closed but no row is a
# `pick`, the ledger was never updated when the choice happened — the dry-run
# hole, where the check passed having recorded nothing through stages 0-2.
if status.get(2) == "closed" and "pick" not in kinds:
    fails.append("stage 2 (Direction) is closed but the ledger logs no `pick` — the "
                 "founder's choice of direction has to be recorded as a pick-kind row, "
                 "or nothing distinguishes a pick that was made from one that was assumed")

for n in notes:
    print(f"  note  {n}")
for f in fails:
    print(f"  FAIL  {f}")

print()
if fails:
    print("VERDICT: FAIL")
    sys.exit(1)
print("VERDICT: PASS")
PYEOF
