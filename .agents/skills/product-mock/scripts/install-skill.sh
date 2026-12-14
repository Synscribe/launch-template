#!/usr/bin/env bash
# Vendor this skill into a client repo, and prove the copy matches.
#
# WHY THIS EXISTS
# check-skill-sync.sh could tell you four copies of a skill had diverged. It
# could not give you a fifth copy. Every repo that carries this harness got it
# by somebody running `cp -R` by hand, which is precisely how micro-ui split
# into four different skills with the same name, each holding rules the others
# lacked — reconciled by hand on 10 Dec 2026 and drifted again within hours.
# A vendoring step that only a human performs is a vendoring step that drifts.
#
#   ./install-skill.sh <target-repo> [skill-name]
#
# It copies the skill to <target>/.agents/skills/<name>, links
# <target>/.claude/skills/<name> at it (the repo convention: the .claude path is
# ALWAYS the symlink, never the real directory, so every agent reads one copy),
# records the provenance, and then runs check-skill-sync.sh to prove the two
# trees agree. An install that cannot be verified is not reported as done.
#
# The measured library travels with it. `references/dissections/` is the point
# of the thing — 141 records, so the next project starts further along than the
# last one. A copy without it is a harness with nothing to build FROM, which is
# how "use the footer library for reference" produced a footer whose every
# number was a browser default.
#
# WHAT IT WILL NOT DO
# It never deletes in the target. Files present there and not here are REPORTED
# as drift and left alone; pass --prune to remove them, which is the one way to
# make a clean copy out of a drifted one. It never touches the client's own
# brand/ or gates/ — those come from init-client.sh and belong to the client.
set -euo pipefail
TARGET="${1:?usage: install-skill.sh <target-repo> [skill-name] [--prune]}"
SKILL="${2:-product-mock}"
PRUNE=""
for a in "$@"; do [ "$a" = "--prune" ] && PRUNE="--delete"; done
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
SRC="$(cd "$HERE/.." && pwd)"
CANON="$(cd "$SRC/../../.." && pwd)"   # the repo that owns the canonical copy

[ -d "$TARGET" ] || { echo "  FAIL  $TARGET is not a directory"; exit 1; }
[ "$(basename "$SRC")" = "$SKILL" ] || {
  echo "  FAIL  run this from the scripts/ dir of the skill you are installing."
  echo "        This one is '$(basename "$SRC")', you asked for '$SKILL'."
  exit 1; }

DST="$TARGET/.agents/skills/$SKILL"
mkdir -p "$TARGET/.agents/skills" "$TARGET/.claude/skills"

echo
echo "install-skill — $SKILL"
echo "  from   $SRC"
echo "  to     $DST"
[ -n "$PRUNE" ] && echo "  prune  on — files in the target that are not here will be removed"
echo

# Drift report before the copy, so an existing divergent tree is visible rather
# than silently flattened.
if [ -d "$DST" ]; then
  EXTRA="$(rsync -rn --out-format='%n' --ignore-existing "$DST/" "$SRC/" 2>/dev/null | grep -v '/$' || true)"
  if [ -n "$EXTRA" ]; then
    echo "  drift  the target carries files this copy does not:"
    printf '%s\n' "$EXTRA" | sed 's/^/           /'
    [ -z "$PRUNE" ] && echo "         left in place. Pass --prune to remove them."
    echo
  fi
fi

rsync -a $PRUNE \
  --exclude '.git' --exclude 'node_modules' --exclude '__pycache__' \
  --exclude '.DS_Store' \
  "$SRC/" "$DST/"

# Provenance, written BESIDE the skill rather than inside it. A first attempt
# put this at <skill>/.vendored-from and check-skill-sync.sh immediately
# reported the fresh install as drift — correctly, since the file existed in
# the copy and not in the canonical tree. Excluding it from the check would
# have meant carving a special case into the one instrument whose whole value
# is that it has none. Keeping the two trees byte-identical is the fix.
{
  echo "skill:  $SKILL"
  echo "source: $CANON"
  echo "commit: $(git -C "$CANON" rev-parse --short HEAD 2>/dev/null || echo 'not a git repo')"
  echo "date:   $(date -u '+%Y-%m-%dT%H:%M:%SZ')"
  echo
  echo "Vendored by scripts/install-skill.sh. Edit the canonical copy and"
  echo "re-install; an edit made here is drift, and check-skill-sync.sh will"
  echo "report it against every other repo carrying this skill."
} > "$TARGET/.agents/skills/$SKILL.vendored-from"

# The .claude path is always the symlink. A real directory there is the
# inversion the repo convention exists to prevent.
LINK="$TARGET/.claude/skills/$SKILL"
if [ -L "$LINK" ]; then
  echo "  ok     .claude/skills/$SKILL already a symlink -> $(readlink "$LINK")"
elif [ -e "$LINK" ]; then
  echo "  FAIL  $LINK exists and is NOT a symlink. That is the inversion the"
  echo "        convention forbids: two real copies, agents reading different"
  echo "        rules. Move or delete it, then run this again."
  exit 1
else
  ln -s "../../.agents/skills/$SKILL" "$LINK"
  echo "  ok     linked .claude/skills/$SKILL -> ../../.agents/skills/$SKILL"
fi

echo
echo "  verifying the copy..."
if "$HERE/check-skill-sync.sh" "$SKILL" "$CANON" "$TARGET" >/dev/null 2>&1; then
  echo "  ok     check-skill-sync.sh: the two trees agree"
else
  echo "  FAIL  check-skill-sync.sh reports a difference after a fresh install."
  echo "        Read it: scripts/check-skill-sync.sh $SKILL $CANON $TARGET"
  echo
  echo "VERDICT: FAIL — copied, but the copy does not verify"
  exit 1
fi

cat <<EOF

VERDICT: PASS — $SKILL installed and verified

Next in the client repo:
  .agents/skills/$SKILL/scripts/init-client.sh . <base-url>
EOF
