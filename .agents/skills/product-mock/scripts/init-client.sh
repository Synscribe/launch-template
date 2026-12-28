#!/usr/bin/env bash
# Create a client's brand/ and gates/ folders so stage 0 starts with them.
#
# WHY THIS EXISTS
# "Gate configs copied into the client tree as gates/ on day one" has been in
# the stage-6 checklist for weeks, as prose. Altair ran none of its gates for
# six days because the folder did not exist. An earlier project went all the way to a
# finished, founder-rejected home page with all 32 scripts vendored in the repo,
# no gates/ directory, and nothing that ran one: the site was built by eye in
# parallel with a harness nobody pointed at it. The last commits on that build
# read "containment pass — clean cards, tighter rows" and "footer on the savor
# pattern", which is the by-eye loop the harness exists to replace.
#
# A checklist item that creates a folder is a script. This is the script.
#
#   ./init-client.sh <client-dir> [base-url]
#
# It writes, never overwrites: anything already there is left alone and
# reported, so running it twice is safe and running it on a live tree cannot
# destroy a filled config.
#
# WHAT IT DOES NOT DO
# It does not carry kuote's values into your client. Every client-specific list
# in the worked configs — the forbid entries, the page plan, the token sheets,
# the banned copy, the candidates — is emptied on the way in. That means the
# fresh tree's gates FAIL until they are filled, which is correct: an empty
# forbid list forbids nothing and a plan with no rows grades nothing, and both
# say so. A config that passed on arrival would be kuote's rules wearing your
# client's name, the same leak as a hex carried between projects.
set -euo pipefail
DEST="${1:?usage: init-client.sh <client-dir> [base-url]}"
BASE="${2:-http://127.0.0.1:3000}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
TPL="$HERE/../templates"

mkdir -p "$DEST/brand" "$DEST/gates"
echo
echo "init-client — $DEST"
echo "base url    $BASE"
echo

# ---- brand/: the written decisions, from the templates -----------------------
echo "brand/"
for t in intake.md research.md page-plan.md direction.md style-guide.md decision-path.md vocab-map.md design-system.md ledger.md; do
  if [ -e "$DEST/brand/$t" ]; then echo "  kept     $t (already there)"
  elif [ -e "$TPL/$t" ]; then cp "$TPL/$t" "$DEST/brand/$t"; echo "  written  $t"
  else echo "  MISSING  $t — no template in the skill"; fi
done

# section-manifest starts header-only: the gate passes ("nothing recorded yet")
# through stages 0-4, then every section row the stage-5 build adds must be
# complete (check-section-manifest.sh). Seeded as a stub, not the filled template,
# so no client ships the worked example's rows.
if [ ! -e "$DEST/brand/section-manifest.md" ]; then
  cat > "$DEST/brand/section-manifest.md" <<'TXT'
# Section manifest

One row per built section (stage 5), filled by references/section-build.md and
gated by check-section-manifest.sh — every cell must be filled. Columns + a worked
example: templates/section-manifest.md.

| slot | source | scroll-kind | motion-matched | contrast | compared |
|---|---|---|---|---|---|
TXT
  echo "  written  section-manifest.md (header only)"
else
  echo "  kept     section-manifest.md (already there)"
fi

# ---- gates/: the configs, with every client-specific list emptied ------------
echo
echo "gates/"
python3 -I - "$TPL/gate-configs" "$DEST/gates" "$BASE" <<'PY'
import json, os, sys
src, dst, base = sys.argv[1], sys.argv[2], sys.argv[3]

# Per config, the keys that hold THIS CLIENT's answers. Emptied on copy so the
# gate fails until somebody fills it, rather than passing on kuote's values.
BLANK = {
    "blind-read.json":       ["visuals"],
    "composition.json":      ["candidates"],
    "conformance.json":      ["routes", "tokens", "families", "bannedCopy"],
    "consistency.json":      ["routes"],
    "cover-ratio.json":      [],
    "duplicate-links.json":  ["allow"],
    "forbids.json":          ["forbids"],
    "og-renders.json":       ["routes"],
    "page-plan.json":        ["plan"],
    "scoped-styles.json":    ["allowed_bare"],
    "section-spacing.json":  ["routes"],
    "single-ground.json":    ["allowed"],
    "tokens.json":           ["tokenSheets", "sources", "ignore"],
    "visual-family.json":    ["allowedRadii"],
}
# What still needs a human after the copy, printed at the end.
NEEDS = {
    "forbids.json":     "transcribe the style guide's Forbids section as entries",
    "page-plan.json":   "run check-page-plan.sh with no plan to scaffold it, then fill relation/shape/why/source per row",
    "conformance.json": "routes, the token names, the type families, the banned copy",
    "tokens.json":      "the one token sheet and the source dirs",
    "composition.json": "one candidate per direction, with its masters",
    "consistency.json": "the client's routes (every page in the template)",
    "section-spacing.json": "the routes only. The pulse and gutter are read from brand/style-guide.md",
}

for name in sorted(os.listdir(src)):
    if not name.endswith(".json"):
        continue
    out = os.path.join(dst, name)
    if os.path.exists(out):
        print(f"  kept     {name} (already there)")
        continue
    cfg = json.load(open(os.path.join(src, name)))
    cfg.pop("_", None)
    for k in BLANK.get(name, []):
        if isinstance(cfg.get(k), list):
            cfg[k] = []
        elif k in cfg:
            cfg[k] = ""
    # Point every url-ish field at this client's dev server.
    for k in ("url", "base"):
        if k in cfg:
            cfg[k] = base
    if isinstance(cfg.get("urls"), list):
        cfg["urls"] = [base]
    # Relative paths in a config resolve against the config's own directory,
    # and this one lives in gates/ — so a source dir needs the ../ hop.
    for k in ("dir", "sources", "tokenSheets"):
        v = cfg.get(k)
        if isinstance(v, str) and v and not v.startswith(("/", "..")):
            cfg[k] = "../" + v
        elif isinstance(v, list):
            cfg[k] = ["../" + s if isinstance(s, str) and s and not s.startswith(("/", "..")) else s for s in v]
    cfg["_"] = ("Emptied on copy from the skill's worked example: the lists in here are "
                "THIS client's answers, and until they are filled this gate fails on purpose. "
                "A config that passed on arrival would be another client's rules.")
    json.dump(cfg, open(out, "w"), indent=2)
    open(out, "a").write("\n")
    print(f"  written  {name}" + ("  ← needs filling: " + NEEDS[name] if name in NEEDS else ""))
PY

# ---- the pre-commit manifest: static gates only, they take milliseconds -------
if [ ! -e "$DEST/gates/precommit.txt" ]; then
  cat > "$DEST/gates/precommit.txt" <<'TXT'
# One gate per line, arguments allowed; '#' comments ignored.
# Static checks only — these run on every commit and take milliseconds.
# The browser gates take minutes and belong to preflight-build.sh.
check-tokens.sh gates/tokens.json
check-scoped-styles.sh gates/scoped-styles.json
check-single-ground.sh gates/single-ground.json
check-section-manifest.sh .
TXT
  echo "  written  precommit.txt"
else
  echo "  kept     precommit.txt (already there)"
fi

cat <<EOF

Next, in order:
  1. brand/intake.md      — the founder's dump, then DERIVE the A1 four and
                            cite the bible for each. Never build with Gaps open.
  2. gates/forbids.json   — fill it the first time the founder rejects something.
  3. brand/page-plan.md   — before any route exists. Scaffold it with:
                            scripts/check-page-plan.sh gates/page-plan.json
  4. scripts/install-gate-hook.sh $DEST
  5. scripts/preflight-build.sh $DEST $BASE   — before showing any page.

Every gate in gates/ fails right now. That is the correct starting state.
EOF
