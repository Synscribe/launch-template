#!/usr/bin/env bash
# Route-sweep design-conformance check. Measures every route against the brand
# rules and exits non-zero if any route fails — gate CI or a pre-ship pass on
# the exit code, not on reading the printout.
#
#   ./check-conformance.sh <config.json | '{"base":...}'>
#
# The argument is a path to a JSON config file, or the JSON itself. Fields
# (all site-specific values live here, with the kuote values as the example):
#   base         "http://localhost:3100"
#   routes       ["/", "/uses", "/blog", "/contact", "/dev/kuote/gallery", ...]
#   tokens       { "243,240,232": "paper", "75,65,57": "ink", ... }
#                the full palette as "r,g,b" -> name; opaque paints outside it fail
#   fontFamily   "Inter"      — family whose weights are capped
#   maxWeight    500          — weights above this on that family = faux bold
#   emphasisRGB  [42, 68, 48] — the heading-emphasis colour (kuote: forest)
#   tokenScope   ".kuote-scope"  — micro-UI scope selector
#   scopeVar     "--k-ink"       — var that must resolve inside each scope
#   bannedCopy   ["\\bfree plan\\b","\\bstart free\\b","\\bfree tier\\b","\\btrial\\b",
#                 "\\bProgressive\\b","\\bGUARD\\b","\\bCover Whale\\b", ...]
#                matched CASE-INSENSITIVELY — "Free plan" slipped a cs pass once
#   bannedCopyCaseSensitive  ["\\bSubmitted\\b","\\bBound\\b"]
#                deliberate cs match: lowercase "bound" is ordinary English
#   bannedCopyFile  "banned-template-copy.txt" — patterns shared across clients,
#                merged into bannedCopy. Point it at the file beside this script
#                and every client inherits the launch template's own strings; a
#                client site shipped the template's demo band for weeks because
#                that list was per-client and nobody writes it from memory.
#   families     ["Work Sans","Instrument Serif"] — the faces the brand guide
#                names. Visible text in any OTHER family is UNSTYLED text: a
#                footer whose CSS never reached it falls back to the browser's
#                serif, which is exactly how one shipped unstyled on nine routes.
#                Omit the field to skip the rule; it then says so rather than
#                passing quietly.
#   minContrast  4.5 — WCAG floor for normal text against its real composited
#                background (3.0 is applied automatically to large text). Both
#                colours can be legal tokens and still be invisible: moving a
#                brand scope onto <body> once made every dark button's label
#                ink-on-ink, and a palette check cannot see that.
#   contrastIgnore  selectors exempt from the contrast rule
set -euo pipefail
CONFIG="${1:?usage: check-conformance.sh <config.json | json-string>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
mkdir -p ~/.dev-browser/tmp
if [ -f "$CONFIG" ]; then cp "$CONFIG" ~/.dev-browser/tmp/conformance-config.json
else printf '%s' "$CONFIG" > ~/.dev-browser/tmp/conformance-config.json; fi

# Merge bannedCopyFile into bannedCopy before the probe reads the config, so the
# probe keeps one input and the shared list cannot be silently half-applied.
# A named file that cannot be read is a failure, not an empty list — an
# unreadable banned list is the zero-input false pass in another costume.
python3 -I - "$HERE" <<'PY'
import json, os, pathlib, sys
here = pathlib.Path(sys.argv[1])
p = pathlib.Path(os.path.expanduser("~/.dev-browser/tmp/conformance-config.json"))
cfg = json.loads(p.read_text())
ref = cfg.get("bannedCopyFile")
if ref:
    f = pathlib.Path(ref)
    if not f.is_absolute():
        f = f if f.exists() else here / ref
    if not f.exists():
        sys.exit(f"FAIL  bannedCopyFile {ref} does not exist — refusing to sweep with a list that is not there")
    extra = [l.strip() for l in f.read_text().splitlines() if l.strip() and not l.lstrip().startswith("#")]
    if not extra:
        sys.exit(f"FAIL  bannedCopyFile {f} holds no patterns")
    cfg["bannedCopy"] = list(dict.fromkeys((cfg.get("bannedCopy") or []) + extra))
    cfg["bannedCopyFileCount"] = len(extra)
    p.write_text(json.dumps(cfg))
    print(f"  merged {len(extra)} shared banned pattern(s) from {f.name}")
PY

out="$(mktemp)"; trap 'rm -f "$out"' EXIT
dev-browser --headless --timeout 420 run "$HERE/check-conformance.js" | tee "$out"
# the exit code IS the gate: non-zero unless the sweep ended in PASS
grep -q '^VERDICT: PASS' "$out"
