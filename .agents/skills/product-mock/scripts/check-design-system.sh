#!/usr/bin/env bash
# Design-system completeness gate — runs at the START of stage 5, before any
# route. Stage 4 produces brand/design-system.md (the component inventory,
# states, token categories); this refuses to let the build start until that
# system is actually BUILT, not just planned.
#
#   ./check-design-system.sh <client-dir>
#
# WHY THIS EXISTS
# stage-gate's stage-4 check was "tokens.css exists" — so a build could start
# with tokens present but no agreed component set, which is how one harness run
# shipped four buttons and three card grammars invented route by route. The
# brand guide was fully templatised; the design system was prose. This checks
# the fields that were missing.
#
# WHAT IT CHECKS, AND WHAT IT CANNOT
# It checks the system's OUTPUT exists and the file's own completeness claims
# are made: design-system.md written (not the template), tokens.css present,
# every component inventory row marked done, and every box in the Completeness
# section checked. It cannot tell whether a built component is GOOD — the /dev
# guide and a reviewer do that. A floor, not a verdict. Same honesty as
# stage-gate.sh, which this is the stage-4→5 companion to.
set -uo pipefail
DEST="${1:?usage: check-design-system.sh <client-dir>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TPL="$HERE/../templates/design-system.md"
DS="$DEST/brand/design-system.md"

python3 -I - "$DS" "$TPL" "$DEST" <<'PYEOF'
import os, sys, re
ds, tpl, dest = sys.argv[1], sys.argv[2], sys.argv[3]
fails = []

if not os.path.isfile(ds):
    print(f"FAIL  brand/design-system.md is missing — copy templates/design-system.md and fill it")
    print("VERDICT: FAIL"); sys.exit(1)

text = open(ds).read()

# Still the template?
if os.path.isfile(tpl) and open(tpl).read() == text:
    fails.append("brand/design-system.md is still the untouched template — fill it")

# tokens.css present (the one token home)
import glob
has_tokens = os.path.isfile(os.path.join(dest, "system/tokens.css")) or \
             bool(glob.glob(os.path.join(dest, "**/tokens.css"), recursive=True))
if not has_tokens:
    fails.append("no tokens.css — the one token home must exist before components consume it")

# Component inventory (## 2 … ## 3): every component ROW must have a non-empty
# final `done` cell. Rows are table lines that are not the header or separator.
inv = re.search(r"\n##\s*2\b.*?(?=\n##\s*3\b)", text, re.S)
missing = []
if not inv:
    fails.append("section '## 2 · Component inventory' not found — the inventory is the core of this file")
else:
    for line in inv.group(0).splitlines():
        s = line.strip()
        if not s.startswith("|"):
            continue
        cells = [c.strip() for c in s.strip("|").split("|")]
        if not cells:
            continue
        first = cells[0]
        if first in ("Component", "") or set(first) <= set("-: "):   # header / separator
            continue
        done = cells[-1]
        if not done:   # last column is `done`; empty = not built
            missing.append(first)
    if missing:
        fails.append(f"{len(missing)} component(s) have no 'done' mark: {', '.join(missing)} — "
                     f"build each on the /dev guide, then mark it")

# Completeness section: every - [ ] must be - [x].
comp = re.search(r"\n##\s*Completeness\b.*", text, re.S)
if not comp:
    fails.append("no '## Completeness' section — the gate reads its checkboxes")
else:
    unchecked = re.findall(r"-\s*\[ \]", comp.group(0))
    if unchecked:
        fails.append(f"{len(unchecked)} Completeness box(es) still unchecked — Stage 5 may not start until all are")

for f in fails:
    print(f"FAIL  {f}")
if not fails:
    print("  design-system.md written, tokens.css present, inventory complete, Completeness checked.")
    print("  Existence only — the /dev guide and a reviewer judge whether the components are good.")
    print("VERDICT: PASS")
    sys.exit(0)
print("\nVERDICT: FAIL — the design system is not built; Stage 5 may not start")
sys.exit(1)
PYEOF
