#!/usr/bin/env bash
# Stage 2 pre-flight — the one command that must pass before a pick page is sent.
#   ./preflight-candidates.sh gates/composition.json brand/directions/pick.html
#
# Every failure this session traced to the same shape: the instrument existed
# and nothing made it run. The impeccable detector would have caught the banned
# kickers, the em-dash saturation and the overused face on all four an earlier project
# candidates — it was simply never invoked, exactly as it was never invoked on
# the four rejected Altair rounds. A gate nobody is forced to run is a gate
# that does not exist, so this runs all of them and refuses the page on any
# failure.
set -uo pipefail
CFG="${1:?usage: preflight-candidates.sh <composition-config.json> [pick.html]}"
PICK="${2:-}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
IMP="$HOME/.claude/skills/impeccable/scripts/impeccable"
FAILED=0

# Read the detector's count WITHOUT a `|| echo 0` fallback. impeccable exits
# non-zero when it finds anything, so under `pipefail` that fallback appended a
# second value, the integer test then errored, and every page reported "ok".
# A gate that fails open is worse than no gate: it certifies the thing it
# missed. Caught only by running it against four pages known to be dirty.
count_patterns() {
  local raw n
  raw="$("$IMP" detect "$1" 2>&1)" || true
  n="$(printf '%s\n' "$raw" | grep -oE '[0-9]+ anti-pattern' | grep -oE '^[0-9]+' | head -1)"
  printf '%s' "${n:-0}"
}

urls_and_files() {
  python3 -I - "$CFG" <<'PYEOF'
import json, sys
for c in json.load(open(sys.argv[1]))["candidates"]:
    print(f"{c['name']}\t{c['url']}")
PYEOF
}

echo "── 1. composition: skeletons, the set, and siblings ──────────────────"
if "$HERE/check-composition.sh" "$CFG"; then echo "composition PASS"; else FAILED=1; fi

echo
echo "── 2. impeccable: the per-page generated tells ───────────────────────"
if [ ! -x "$IMP" ]; then
  echo "FAIL  impeccable detector not found at $IMP — install it; do not skip it"
  FAILED=1
else
  while IFS="$(printf '\t')" read -r name url; do
    [ -n "${url:-}" ] || continue
    # The detector reads a local file; a served candidate maps back to its path.
    f="$url"
    case "$url" in http*) f="$(python3 -I -c "import sys,urllib.parse;print(urllib.parse.urlparse(sys.argv[1]).path.lstrip('/'))" "$url")";; esac
    [ -f "$f" ] || f="$(dirname "$CFG")/../brand/directions/$(basename "$f")"
    if [ -f "$f" ]; then
      n="$(count_patterns "$f")"
      if [ "$n" -gt 0 ]; then echo "FAIL  $name — $n anti-patterns ($f)"; FAILED=1
      else echo "ok    $name"; fi
    else
      echo "FAIL  $name — cannot locate the file for $url; the detector reads files, not URLs"
      FAILED=1
    fi
  done < <(urls_and_files)
fi

if [ -n "$PICK" ] && [ -f "$PICK" ]; then
  echo
  echo "── 3. the pick page itself ───────────────────────────────────────────"
  # The page the founder actually reads is a page too. An earlier project's shipped with
  # body text at 2.9:1.
  n="$(count_patterns "$PICK")"
  if [ "$n" -gt 0 ]; then echo "FAIL  pick page — $n anti-patterns"; FAILED=1; else echo "ok    pick page"; fi
  # Read the CONFIG. The old check grepped for class="noevi", which the
  # template itself contains — in its stylesheet and in its own fallback
  # markup — so it failed every page ever built from the template, including
  # correct ones. A gate that cannot pass teaches people to ignore it.
  if ! python3 -I - "$PICK" <<'PYEOF'
import re, sys
src = open(sys.argv[1]).read()
try:
    cfg = src[src.index("const CONFIG = {"):src.index("/* ---- end CONFIG")]
except ValueError:
    sys.exit(1)
names = len(re.findall(r"^\s*name:", cfg, re.M))
evi = len(re.findall(r"^\s*evidence:\s*\[", cfg, re.M))
imgs = len(re.findall(r"^\s*\{\s*img:", cfg, re.M))
sys.exit(0 if names and evi >= names and imgs >= names else 1)
PYEOF
  then
    echo "FAIL  pick page — a candidate has no master crops beside it; nobody can check it"
    FAILED=1
  fi
fi

echo
if [ "$FAILED" -eq 0 ]; then
  echo "PRE-FLIGHT: PASS — the pick page may go out."
else
  echo "PRE-FLIGHT: FAIL — fix or falsify every line above BEFORE the founder sees this."
  echo "Showing an ungated candidate is how four rounds got rejected on Altair and"
  echo "how four candidates shipped as one skeleton on an earlier project."
fi
exit "$FAILED"
