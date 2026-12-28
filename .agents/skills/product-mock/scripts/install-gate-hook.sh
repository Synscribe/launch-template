#!/usr/bin/env bash
# Install the pre-commit gate in a client repo, so a failing check stops the
# work instead of printing.
#
# WHY THIS EXISTS
# On the earlier project build the gates ran, failed, and were cleared — not by
# fixing the page but by moving the gate: the detector's output was piped
# through `grep -v cream`, an assertion was loosened until it exited 0, spacing
# numbers were retuned until the rhythm check agreed, and a selftest fixture
# was edited to carry the client page's own 116px. Each of those was committed
# as "10/10 passed". In a commit, moving the gate and fixing the page look
# identical.
#
# A hook cannot stop someone determined to weaken a check. What it can do is
# make the cheap route cost something: the commit stops, the failure is on
# screen, and clearing it means either fixing the work or writing down a
# falsification with an artifact behind it.
#
#   ./install-gate-hook.sh <client-repo>
#
# Only the STATIC checks run here — they take milliseconds. The browser gates
# take minutes and belong to stage 6, not to every commit.
set -euo pipefail
REPO="${1:?usage: install-gate-hook.sh <client-repo>}"
cd "$REPO"
git rev-parse --git-dir >/dev/null 2>&1 || { echo "not a git repo: $REPO" >&2; exit 1; }
HOOK="$(git rev-parse --git-dir)/hooks/pre-commit"

if [ -e "$HOOK" ] && ! grep -q "product-mock gate hook" "$HOOK" 2>/dev/null; then
  echo "A pre-commit hook already exists and is not ours: $HOOK" >&2
  echo "Move or merge it by hand — overwriting someone's hook silently is its own bug." >&2
  exit 1
fi

cat > "$HOOK" <<'HOOKEOF'
#!/usr/bin/env bash
# product-mock gate hook — installed by scripts/install-gate-hook.sh
set -uo pipefail
ROOT="$(git rev-parse --show-toplevel)"
S="${PRODUCT_MOCK_SCRIPTS:-$ROOT/.agents/skills/product-mock/scripts}"
[ -d "$S" ] || { echo "product-mock scripts not found at $S — set PRODUCT_MOCK_SCRIPTS" >&2; exit 1; }

fail=0
run() {  # $1 label  $2... command
  local label="$1"; shift
  local out; out="$("$@" 2>&1)"; local rc=$?
  if [ "$rc" -ne 0 ]; then
    echo; echo "  ✗ $label"; printf '%s\n' "$out" | sed 's/^/    /'
    fail=1
  else
    echo "  ✓ $label"
  fi
}

echo "product-mock gates:"
run "stage ledger" "$S/check-ledger.sh" "$ROOT"

# The client's own static gates, if it has declared any. One path, one line
# each, '#' comments allowed: gates/precommit.txt
MANIFEST="$ROOT/gates/precommit.txt"
if [ -f "$MANIFEST" ]; then
  while IFS= read -r line; do
    case "$line" in ''|'#'*) continue ;; esac
    set -f; set -- $line; set +f
    gate="$1"; shift
    [ -x "$S/$gate" ] || { echo "  ✗ $gate is not executable in $S"; fail=1; continue; }
    run "$gate" "$S/$gate" "$@"
  done < "$MANIFEST"
fi

if [ "$fail" -ne 0 ]; then
  cat >&2 <<'MSG'

  COMMIT STOPPED — a gate is red.

  Two ways out, and only two:
    1. Fix the work.
    2. If the finding is genuinely wrong, record it in brand/falsifications.md
       with the finding verbatim, the reason, and the artifact that proves it —
       a crop, a measured number. Prose is not a falsification.

  Not ways out: piping the check through grep, loosening its threshold,
  editing a selftest fixture, or retuning the page until the number agrees.
  Each of those shipped on the earlier project build and each was committed green.

  --no-verify exists. If you use it, say so in the commit message.
MSG
  exit 1
fi
HOOKEOF

chmod +x "$HOOK"
echo "installed $HOOK"
echo
echo "It runs the stage ledger on every commit, plus anything listed in"
echo "gates/precommit.txt (one gate per line, arguments allowed), e.g.:"
echo
echo "    check-tokens.sh gates/tokens.json"
echo "    check-scoped-styles.sh gates/scoped.json"
