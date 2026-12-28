#!/usr/bin/env bash
# Stage-1 research EVAL — not "a dissection exists somewhere" (stage-gate's
# floor, which the bundled library satisfies on day one) but "THIS client's
# three scans actually happened, each measured with both dissectors."
#
#   ./check-research.sh <client-dir>
#
# WHY: stage-gate's stage-1 check counts any reachable dissection, so it passes
# off the vendored library before this client has measured anything. The three
# scans (industry floor / competitor-as-anti-reference / out-of-category) are
# this client's own work; this gates that they were done and recorded.
#
# Floor, not verdict: it checks the scans are recorded and the files exist with
# BOTH dissectors. Whether the right sites were chosen is the reviewer's call.
set -uo pipefail
DEST="${1:?usage: check-research.sh <client-dir>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TPL="$HERE/../templates/research.md"
R="$DEST/brand/research.md"
# dissection files can live in the client tree or the vendored skill library
DIRS=("$DEST/references/dissections" "$HERE/../references/dissections")

python3 -I - "$R" "$TPL" "${DIRS[@]}" <<'PYEOF'
import os, re, sys
r, tpl = sys.argv[1], sys.argv[2]
diss_dirs = sys.argv[3:]
fails = []

if not os.path.isfile(r):
    print("FAIL  brand/research.md is missing — copy templates/research.md and record the three scans")
    print("VERDICT: FAIL"); sys.exit(1)

text = open(r).read()
if os.path.isfile(tpl) and open(tpl).read() == text:
    fails.append("brand/research.md is still the untouched template — fill the three scans")

# Parse the scan table: rows whose first cell is one of the three scan labels.
labels = ["Industry floor", "Direct competitor", "Out-of-category"]
rows = {}
for line in text.splitlines():
    s = line.strip()
    if not s.startswith("|"):
        continue
    cells = [c.strip() for c in s.strip("|").split("|")]
    for lab in labels:
        if cells and cells[0].startswith(lab):
            rows[lab] = cells

def ph(v):  # still a placeholder / empty?
    return (not v) or v.startswith("<") or v == "<site>" or v == "<slug>.comp.json"

for lab in labels:
    c = rows.get(lab)
    if not c:
        fails.append(f"scan '{lab}' row missing from the table")
        continue
    site = c[2] if len(c) > 2 else ""
    diss = c[3] if len(c) > 3 else ""
    if ph(site):
        fails.append(f"scan '{lab}': no site named")
    if ph(diss):
        fails.append(f"scan '{lab}': no dissection file named")
        continue
    # the skeleton file must exist, with its paint twin beside it (both dissectors)
    comp = diss if diss.endswith(".comp.json") else diss + ".comp.json"
    slug = comp[:-len(".comp.json")]
    found = None
    for d in diss_dirs:
        if os.path.isfile(os.path.join(d, comp)):
            found = d; break
    if not found:
        fails.append(f"scan '{lab}': {comp} not found in any dissections dir — measure it with dissect-composition.sh")
    elif not os.path.isfile(os.path.join(found, slug + ".json")):
        fails.append(f"scan '{lab}': {comp} has no paint twin {slug}.json — run dissect-site.sh too (paint-only is the earlier project failure)")
    else:
        # The capture itself has to be a real page. stage-gate and the
        # file-exists checks above pass on a dissection of a "This page couldn't
        # load" or bot-wall capture; this reads what was actually measured. Only
        # textual error markers and a zero-section capture are flagged — status
        # codes are left out because "$500" and "500 customers" are real h1s.
        try:
            import json as _json
            cd = _json.load(open(os.path.join(found, comp)))
        except Exception:
            cd = {}
        h1 = str(cd.get("h1") or "").lower()
        ERR = ["couldn't load", "could not load", "not found", "access denied",
               "forbidden", "are you a robot", "just a moment", "enable javascript",
               "application error", "can't be reached", "verify you are human",
               "page isn't working"]
        hit = next((p for p in ERR if p in h1), None)
        secs = cd.get("sections")
        if hit:
            fails.append(f"scan '{lab}': the capture reads like an error page (h1: \"{cd.get('h1')}\") — re-run it against the live site, not a failed load")
        elif isinstance(secs, list) and len(secs) == 0:
            fails.append(f"scan '{lab}': the capture measured zero sections — a blocked or empty page, not a real scan; re-run it")

if "<terms>" in text or "Search terms used:" not in text:
    fails.append("the search-terms line is unfilled — record what you searched (SaaS + structural part, not the customer industry)")

for f in fails:
    print(f"FAIL  {f}")
if not fails:
    print("  three scans recorded, each measured with both dissectors, search terms noted.")
    print("  Floor only — whether the right sites were chosen is the reviewer's call.")
    print("VERDICT: PASS")
    sys.exit(0)
print("\nVERDICT: FAIL — the three scans are not done/recorded for this client")
sys.exit(1)
PYEOF
