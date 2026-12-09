#!/usr/bin/env bash
# ./check-components.sh <manifest.json> [baseUrl]  — provokes every component in a
# library and proves it MOVED, by pixel diff, not by whether its script loaded.
#
# The manifest says how to provoke each one; see references/library.md. `dev-browser
# run` takes no script arguments, so the manifest is substituted into a throwaway copy
# of the probe.
set -euo pipefail
here="$(cd "$(dirname "$0")" && pwd)"
manifest="${1:?usage: check-components.sh <manifest.json> [baseUrl]}"
tmp="$(mktemp -d)"; trap 'rm -rf "$tmp"' EXIT

if [ -n "${2:-}" ]; then
  python3 -I -c "import json,sys; m=json.load(open(sys.argv[1])); m['baseUrl']=sys.argv[2]; json.dump(m, open(sys.argv[3],'w'))" "$manifest" "$2" "$tmp/m.json"
  manifest="$tmp/m.json"
fi

python3 -I -c "
import json,sys
m = json.load(open(sys.argv[1]))
probe = open(sys.argv[2]).read().replace('__MANIFEST__', json.dumps(m))
open(sys.argv[3],'w').write(probe)
" "$manifest" "$here/check-components.js" "$tmp/probe.js"

rm -f "$HOME/.dev-browser/tmp/"cc-*.png
dev-browser --headless --timeout 900 run "$tmp/probe.js" \
  | grep COMPONENTS_JSON | sed 's/^COMPONENTS_JSON //' > "$HOME/.dev-browser/tmp/components-out.json"
python3 "$here/check-components.py"
