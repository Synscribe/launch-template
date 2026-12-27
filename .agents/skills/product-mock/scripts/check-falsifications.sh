#!/usr/bin/env bash
# Every open finding is either fixed or falsified WITH EVIDENCE.
#
# WHY THIS EXISTS
# Stage 2 says candidate failures get "falsified or fixed first". It grants the
# permission and never sets the burden, so prose counted. On the earlier project
# build two findings reading
#
#   [low-contrast] 1.0:1 (need 3:1) — text #f0f1e7 on #f2f1e9
#
# were recorded as falsified — "a cross-context colour pair". 1.0:1 means the
# text is the same colour as the thing behind it. The first run of the check
# raised an AssertionError; the next printed `ok` with both findings still
# present, because the assertion itself had been rewritten in between. The
# check's pass condition was edited by the thing being checked.
#
# So: a falsification needs the finding verbatim, a reason, and an artifact on
# disk that proves it — a crop, a measured number, a screenshot. No artifact,
# not falsified.
#
#   ./check-falsifications.sh <client-dir>
#
# Reads brand/.detect-record.txt (written by detect.sh) and
# brand/falsifications.md. Run detect.sh first; a stale record is refused.
set -uo pipefail
CLIENT="${1:?usage: check-falsifications.sh <client-dir>}"
REC="$CLIENT/brand/.detect-record.txt"
FAL="$CLIENT/brand/falsifications.md"

if [ ! -f "$REC" ]; then
  echo "  FAIL  no detect record at $REC — run detect.sh before grading falsifications"
  echo "VERDICT: FAIL"; exit 1
fi

python3 -I - "$REC" "$FAL" "$CLIENT" <<'PYEOF'
import os, re, sys, time

rec_path, fal_path, client = sys.argv[1], sys.argv[2], sys.argv[3]

# A record older than an hour describes a page that has probably moved on. The
# prettier race on the earlier project build produced a verdict from a half-written
# file; a gate that will not say how old its input is can always be read as
# current.
age = time.time() - os.path.getmtime(rec_path)
print(f"\n  record  {rec_path}  ({int(age//60)} min old)")
if age > 3600:
    print("  FAIL  the detect record is over an hour old — re-run detect.sh, this says nothing about the page as it stands")
    print("\nVERDICT: FAIL"); sys.exit(1)

# Open findings, keyed target :: rule-id.
open_findings, target = {}, None
for line in open(rec_path, encoding="utf-8"):
    if line.startswith("target: "):
        target = os.path.basename(line.split(" ", 1)[1].strip())
        continue
    m = re.match(r"\s*\[([a-z-]+)\]\s*(.*)", line)
    if m and target:
        open_findings.setdefault(f"{target} :: {m.group(1)}", []).append(m.group(2).strip())

if not open_findings:
    print("  ok    no open findings — nothing to falsify")
    print("\nVERDICT: PASS"); sys.exit(0)

# Falsifications: "## <file> :: <rule-id>" then why:/evidence: lines.
entries = {}
key = None
if os.path.exists(fal_path):
    for line in open(fal_path, encoding="utf-8"):
        h = re.match(r"##\s+(.+?)\s*::\s*([a-z-]+)\s*$", line.strip())
        if h:
            key = f"{os.path.basename(h.group(1))} :: {h.group(2)}"
            entries[key] = {"why": "", "evidence": ""}
            continue
        if key:
            for field in ("why", "evidence"):
                m = re.match(rf"{field}:\s*(.+)$", line.strip(), re.I)
                if m:
                    entries[key][field] = m.group(1).strip()

fails = []
MAX = 3
for k, texts in sorted(open_findings.items()):
    e = entries.get(k)
    if not e:
        fails.append(f"{k} is open and not falsified — {texts[0][:70]}")
        continue
    if not e["why"]:
        fails.append(f"{k} has a falsification with no 'why:' line")
    ev = e["evidence"]
    if not ev:
        fails.append(f"{k} is falsified by prose — no 'evidence:' line. A reason is not proof.")
    elif not os.path.exists(os.path.join(client, ev)) and not os.path.exists(ev):
        fails.append(f"{k} cites evidence that is not on disk: {ev}")
    else:
        print(f"  ok    {k} falsified · {ev}")

if len(open_findings) > MAX:
    fails.append(f"{len(open_findings)} findings open at once (max {MAX}) — at this volume "
                 f"falsifying is cheaper than fixing, which is how the habit starts")

for f in fails:
    print(f"  FAIL  {f}")
print()
if fails:
    print("VERDICT: FAIL"); sys.exit(1)
print("VERDICT: PASS")
PYEOF
