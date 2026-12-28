#!/usr/bin/env bash
# Build-end consistency gate — runs across EVERY route in the template.
#   ./check-consistency.sh gates/consistency.json
# Config: { "base": "http://127.0.0.1:PORT", "routes": ["/", "/features", "/uses", ...] }
#
# Fails when the template isn't one coherent site:
#   - the side gutter (left/right padding) differs between pages
#   - the nav is not identical across pages (and from the bench)
#   - the footer is not identical across pages (and from the bench)
# Centre-aligned sections are FINE — the gutter is measured from left-aligned
# content only, so a page can centre sections (folkfold does) and still pass.
# Token/font/contrast conformance is check-conformance.sh's job; this is the
# cross-page layout + shared-furniture check that nothing else did.
set -uo pipefail
CFG="${1:?usage: check-consistency.sh <config.json>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
WORK="$(mktemp -d)"; trap 'rm -rf "$WORK"' EXIT
mkdir -p ~/.dev-browser/tmp

python3 -I - "$CFG" > "$WORK/urls.txt" <<'PYEOF'
import json, sys
c = json.load(open(sys.argv[1]))
base = c["base"].rstrip("/")
for r in c["routes"]:
    print(base + ("" if r.startswith("/") else "/") + r if r != "/" else base + "/")
PYEOF

i=0
while IFS= read -r url; do
  [ -n "$url" ] || continue
  i=$((i+1))
  printf 'measuring  %s\n' "$url" >&2
  printf '%s' "$url" > ~/.dev-browser/tmp/consistency-target.txt
  if dev-browser --headless --timeout 120 run "$HERE/check-consistency.js" > /dev/null 2>&1; then
    python3 -I -c "import json,sys;d=json.load(open(sys.argv[1]));d['url']=sys.argv[2];json.dump(d,open(sys.argv[3],'w'))" \
      ~/.dev-browser/tmp/consistency-out.json "$url" "$WORK/$i.json"
  else
    echo "  unreachable — $url" >&2
  fi
done < "$WORK/urls.txt"

python3 -I - "$WORK" <<'PYEOF'
import json, os, sys
work = sys.argv[1]
runs = [json.load(open(os.path.join(work, f))) for f in sorted(os.listdir(work)) if f.endswith(".json")]
if not runs:
    print("FAIL  measured no routes — check the config's base/routes"); print("VERDICT: FAIL"); sys.exit(1)

print(f"\n{'route':<44} {'gutter':>7}  nav / footer")
for d in runs:
    print(f"{d['url']:<44} {str(d.get('gutter')):>7}  nav:{(d.get('navSig') or '-')[:22]!r}  foot:{(d.get('footSig') or '-')[:22]!r}")

fails = []
# gutter: all routes within 8px of the median
gutters = [d["gutter"] for d in runs if d.get("gutter") is not None]
if gutters:
    gutters.sort(); med = gutters[len(gutters)//2]
    for d in runs:
        g = d.get("gutter")
        if g is None:
            fails.append(f"{d['url']}: no measurable gutter (no left-aligned content) — can't confirm alignment")
        elif abs(g - med) > 8:
            fails.append(f"{d['url']}: side gutter {g}px vs the site's {med}px — pages must share one gutter")
# nav identical + present
navs = {d.get("navSig") for d in runs}
if None in navs:
    fails.append("a route has no <nav>/<header> — nav must be the shared bench component on every page")
elif len(navs) > 1:
    fails.append(f"the nav differs between pages ({len(navs)} variants) — it must be ONE shared nav from the bench")
# footer identical + present
foots = {d.get("footSig") for d in runs}
if None in foots:
    fails.append("a route has no <footer> — footer must be the shared bench component on every page")
elif len(foots) > 1:
    fails.append(f"the footer differs between pages ({len(foots)} variants) — it must be ONE shared footer from the bench")

print()
for f in fails: print(f"FAIL  {f}")
if not fails:
    print("  one gutter, one nav, one footer across all routes. (Token/font/contrast conformance is check-conformance's job.)")
print("VERDICT: " + ("PASS" if not fails else "FAIL"))
sys.exit(0 if not fails else 1)
PYEOF
