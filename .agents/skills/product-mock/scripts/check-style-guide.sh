#!/usr/bin/env bash
# Stage-3 EVAL — the style guide's values are all CITED, not invented.
#
#   ./check-style-guide.sh <client-dir>
#
# stage-gate's stage-3 check is "style-guide.md filled, no placeholders." This
# goes one step: every token/value row carries a Source, because a value with
# no source is one somebody made up — the thing this harness exists to stop.
#
# Floor, not verdict: it checks a source is NAMED, not that the source is real.
set -uo pipefail
DEST="${1:?usage: check-style-guide.sh <client-dir>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TPL="$HERE/../templates/style-guide.md"
G="$DEST/brand/style-guide.md"

python3 -I - "$G" "$TPL" <<'PYEOF'
import os, re, sys
g, tpl = sys.argv[1], sys.argv[2]
fails = []

if not os.path.isfile(g):
    print("FAIL  brand/style-guide.md is missing — copy templates/style-guide.md and fill it")
    print("VERDICT: FAIL"); sys.exit(1)

text = open(g).read()
if os.path.isfile(tpl) and open(tpl).read() == text:
    fails.append("brand/style-guide.md is still the untouched template")

# Required sections (best-practice coverage the guide must carry).
for h in ["Ground & palette", "Type", "Spacing", "Radius", "Shadows", "Motion", "Claims & constraints"]:
    if h not in text:
        fails.append(f"section '{h}' missing")

# Leftover placeholders = unfilled cells.
leftover = len(re.findall(r"<[^>\n]{2,40}>", text))
if leftover:
    fails.append(f"{leftover} unfilled placeholder(s) (<...>) remain")

# Token rows: any table row whose first cell names a `--token` must carry a
# non-empty Source (its last cell). A value with no citation is a made-up value.
uncited = []
for line in text.splitlines():
    s = line.strip()
    if not s.startswith("|") or "`--" not in s:
        continue
    cells = [c.strip() for c in s.strip("|").split("|")]
    if len(cells) < 2:
        continue
    if not cells[-1]:                      # Source column empty
        uncited.append(cells[0])
if uncited:
    fails.append(f"{len(uncited)} value row(s) have no Source: {', '.join(uncited[:6])}"
                 + (" …" if len(uncited) > 6 else "") + " — cite the site, the sampled ground, or the founder decision")

# Contrast floor must be stated.
if "Contrast floor" not in text or re.search(r"Contrast floor[^\n]*<", text):
    fails.append("the contrast floor (body-on-paper, smallest-label) is not stated — verify-build.sh re-checks it, but it must be declared")

for f in fails:
    print(f"FAIL  {f}")
if not fails:
    print("  every value row cited, all sections present, contrast floor stated.")
    print("  Floor only — that a cited source is REAL is the reviewer's call.")
    print("VERDICT: PASS")
    sys.exit(0)
print("\nVERDICT: FAIL — the style guide has values that are not all cited/filled")
sys.exit(1)
PYEOF
