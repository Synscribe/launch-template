#!/usr/bin/env bash
# The one command that must pass before a built page is shown to the founder.
#
# WHY THIS EXISTS
# preflight-candidates.sh does this for stage 2 and nothing did it for stage 5.
# The result: an earlier project reached a finished, rejected home page with all 32
# scripts vendored in its repo, no gates/ directory, and not one gate ever run
# against the page — while the build was tuned by eye, commit by commit
# ("containment pass — clean cards, tighter rows"). Altair's four rejected
# rounds were the same story. A gate nobody is forced to run is a gate that
# does not exist, so this runs every one that has a config and refuses the page
# on any failure.
#
#   ./preflight-build.sh <client-dir> [url ...]
#
# With no urls it uses each config's own `url`/`base`. With urls given, they are
# additionally passed to the whole-page gates that take a URL directly.
#
# WHICH GATES RUN
# Every config present in <client-dir>/gates/, mapped to its script. A gate that
# does not apply to this client is removed by DELETING its config — an explicit
# act, visible in the diff — never by leaving it unconfigured. A config that is
# present but unfilled fails, which is the point: an empty forbid list forbids
# nothing and a plan with no rows grades nothing.
#
# composition.json is skipped here: it belongs to stage 2 and
# preflight-candidates.sh already owns it.
#
# Gates marked UNPROVEN have no selftest fixture — nothing yet says they catch
# what they claim. Their result is printed and counted, and the label is there
# so a PASS from one is not mistaken for evidence.
#
# Exits non-zero on any failure — gate on the exit code.
set -uo pipefail
DEST="${1:?usage: preflight-build.sh <client-dir> [url ...]}"
shift || true
URLS=("$@")
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
G="$DEST/gates"
FAILED=0; RAN=0; LOG="$(mktemp -d)"
trap 'rm -rf "$LOG"' EXIT

# config basename -> script, and whether the selftest proves it
declare -a MAP=(
  "conformance.json:check-conformance.sh:proven"
  "section-spacing.json:check-section-spacing.sh:proven"
  "tokens.json:check-tokens.sh:proven"
  "scoped-styles.json:check-scoped-styles.sh:proven"
  "single-ground.json:check-single-ground.sh:proven"
  "page-plan.json:check-page-plan.sh:proven"
  "forbids.json:check-forbids.sh:proven"
  "duplicate-links.json:check-duplicate-links.sh:proven"
  "cover-ratio.json:check-cover-ratio.sh:proven"
  "loop-frames.json:check-loop-frames.sh:proven"
  "og-renders.json:check-og-renders.sh:proven"
  "lead-visuals.json:check-lead-visuals.sh:UNPROVEN"
  "floating-text.json:check-floating-text.sh:proven"
  "stage-floor.json:stage-floor.sh:UNPROVEN"
  "visual-family.json:audit-visual-family.sh:UNPROVEN"
)

if [ ! -d "$G" ]; then
  echo
  echo "  FAIL  $G does not exist — no gate has ever run against this build."
  echo "        Create it: scripts/init-client.sh $DEST <base-url>"
  echo
  echo "VERDICT: FAIL — the folder whose absence is the whole problem is absent"
  exit 1
fi

echo
echo "preflight-build — $DEST"
printf '%-24s %-26s %-9s %s\n' "config" "gate" "proof" "result"
printf '%-24s %-26s %-9s %s\n' "------" "----" "-----" "------"

run_one() { # $1 label  $2.. command
  local label="$1"; shift
  if "$@" > "$LOG/$label.txt" 2>&1; then echo "ok"; else echo "FAIL"; fi
}

for entry in "${MAP[@]}"; do
  cfg="${entry%%:*}"; rest="${entry#*:}"; script="${rest%%:*}"; proof="${rest##*:}"
  if [ ! -f "$G/$cfg" ]; then
    printf '%-24s %-26s %-9s %s\n' "$cfg" "$script" "$proof" "not configured — deleted on purpose?"
    continue
  fi
  if [ ! -x "$HERE/$script" ] && [ ! -f "$HERE/$script" ]; then
    printf '%-24s %-26s %-9s %s\n' "$cfg" "$script" "$proof" "SCRIPT MISSING"
    FAILED=$((FAILED + 1)); continue
  fi
  res="$(run_one "$cfg" bash "$HERE/$script" "$G/$cfg")"
  printf '%-24s %-26s %-9s %s\n' "$cfg" "$script" "$proof" "$res"
  RAN=$((RAN + 1))
  [ "$res" = "FAIL" ] && FAILED=$((FAILED + 1))
done

# verify-build takes a URL, not a config, so it runs per url given.
for u in "${URLS[@]:-}"; do
  [ -z "$u" ] && continue
  res="$(run_one "verify-$(echo "$u" | tr -c 'a-zA-Z0-9' '-')" bash "$HERE/verify-build.sh" "$u")"
  printf '%-24s %-26s %-9s %s\n' "(url)" "verify-build.sh" "proven" "$res  $u"
  RAN=$((RAN + 1))
  [ "$res" = "FAIL" ] && FAILED=$((FAILED + 1))
done

echo
if [ "$RAN" -eq 0 ]; then
  echo "  FAIL  no gate ran. Configs are missing, not satisfied."
  echo
  echo "VERDICT: FAIL — a run that checked nothing is not a pass"
  exit 1
fi

if [ "$FAILED" -gt 0 ]; then
  echo "  Output of each failure:"
  for f in "$LOG"/*.txt; do
    b="$(basename "$f" .txt)"
    grep -q '^VERDICT: PASS' "$f" 2>/dev/null && continue
    echo
    echo "  ---- $b"
    tail -22 "$f" | sed 's/^/    /'
  done
  echo
  echo "VERDICT: FAIL — $FAILED of $RAN gates rejected this build"
  echo "  Clear it by fixing the page or by writing down a falsification with an"
  echo "  artifact behind it. Loosening the gate is the one move that is not a fix."
  exit 1
fi

echo "VERDICT: PASS — $RAN gates ran and none rejected this build"
