#!/usr/bin/env python3
"""Second-ground gate (intake 1.4, the recurring double border).

The stage contract: the shared frame owns the ONE photographic ground; no
visual renders its own. Any import or JSX use of the ground component outside
the allowed kit/surface paths is the double border waiting to ship.

Config (path or JSON string): {
  "dir": "src/components/visuals/kuote",   # tree to scan
  "component": "PhotoGround",              # the ground component's name
  "allowed": ["_kit", "_surface"],         # path substrings that may own it
  "exts": [".tsx", ".ts", ".jsx", ".js"]   # optional
}
Paths resolve against the config file's directory (or cwd for JSON strings).
"""
import json, os, re, sys

arg = sys.argv[1]
if os.path.isfile(arg):
    base = os.path.dirname(os.path.abspath(arg))
    cfg = json.load(open(arg))
else:
    base, cfg = os.getcwd(), json.loads(arg)

root = cfg["dir"] if os.path.isabs(cfg["dir"]) else os.path.join(base, cfg["dir"])
comp = cfg["component"]
allowed = cfg.get("allowed", ["_kit", "_surface"])
exts = set(cfg.get("exts", [".tsx", ".ts", ".jsx", ".js"]))
pat = re.compile(r"\b" + re.escape(comp) + r"\b")

def strip_comments(text):
    """Blank out /* */ and // comments (newlines kept, so line numbers hold);
    `//` not stripped when part of `://`. A PhotoGround named in a comment is
    history, not a violation — PortalPrefill's contract note taught this."""
    blank = lambda m: re.sub(r"[^\n]", " ", m.group(0))
    text = re.sub(r"/\*.*?\*/", blank, text, flags=re.S)
    return re.sub(r"(?<!:)//[^\n]*", blank, text)

fails, scanned, owners = 0, 0, 0
for dirpath, _, files in os.walk(root):
    for fn in sorted(files):
        if os.path.splitext(fn)[1] not in exts:
            continue
        path = os.path.join(dirpath, fn)
        rel = os.path.relpath(path, root)
        scanned += 1
        text = strip_comments(open(path, encoding="utf-8", errors="replace").read())
        hits = [text.count("\n", 0, m.start()) + 1 for m in pat.finditer(text)]
        if not hits:
            continue
        if any(a in rel for a in allowed):
            owners += 1
            print(f"ok    {rel} owns {comp} (allowed path)")
        else:
            fails += 1
            print(f"FAIL  {rel} uses {comp} at line(s) {hits} — the frame owns the ground; "
                  f"a second one is the double border")

# Scanning nothing is a misconfigured path, not a clean bill of health.
# CHECKS.md has said so in prose since this gate was written, and nothing
# enforced it: pointed at a directory holding no matching file, this printed
# "scanned 0" and then PASS. Found by selftest.sh, 10 Dec 2026 — the same
# zero-input false PASS as the preflight reporting ok over 19 anti-patterns
# and the token check passing on no input.
if scanned == 0:
    print(f"FAIL  scanned 0 files — 'dir' resolves to nothing. "
          f"Relative paths resolve against the CONFIG FILE's own directory, "
          f"so a config in gates/ needs ../ to reach the tree above it.")
    print("VERDICT: FAIL")
    sys.exit(1)

print(f"scanned {scanned} files; {owners} allowed owner(s), {fails} violation(s)")
if owners == 0 and fails == 0:
    print(f"warn  nothing in this tree owns {comp} — either the frame lives "
          f"outside it, or 'component' names something this code never renders")
print("VERDICT: " + ("PASS" if fails == 0 else "FAIL"))
sys.exit(0 if fails == 0 else 1)
