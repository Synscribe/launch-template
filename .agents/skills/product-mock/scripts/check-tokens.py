#!/usr/bin/env python3
"""Token-existence gate (intake 1.2, the --k-inset bug).

Every var(--name) referenced in the sources must resolve to a definition
somewhere in the token sheets or the sources themselves.
  FAIL: referenced, never defined, and carrying no fallback — it computes to
        nothing and the surface silently loses its paint.
  warn: referenced with a fallback but never defined (deliberate in a
        self-contained component; drift anywhere else), and raw hexes in the
        sources that mirror a token sheet value (a mirrored hex is a token
        that stopped being one — design-system.md section 1).

Config (path or JSON string): {
  "tokenSheets": ["src/app/globals.css", ...],   # where tokens are expected
  "sources":     ["src/components", "src/app"],  # dirs or files to scan
  "exts":        [".css",".tsx",".ts",".jsx",".js"],   # optional
  "ignore":      ["node_modules", ".next"]             # optional substrings
}
Paths resolve against the config file's directory (or cwd for JSON strings).
"""
import json, os, re, sys

def load_cfg(arg):
    if os.path.isfile(arg):
        base = os.path.dirname(os.path.abspath(arg))
        with open(arg) as f:
            return json.load(f), base
    return json.loads(arg), os.getcwd()

def walk(paths, base, exts, ignore):
    for p in paths:
        p = p if os.path.isabs(p) else os.path.join(base, p)
        if os.path.isfile(p):
            yield p
            continue
        for root, _, files in os.walk(p):
            if any(ig in root for ig in ignore):
                continue
            for fn in files:
                if os.path.splitext(fn)[1] not in exts:
                    continue
                # Match ignore against the WHOLE path, not just the directory:
                # the entries that matter most are files (opengraph-image.tsx
                # renders through Satori, which cannot read CSS vars, so its
                # hexes must be literals and the mirrored-hex warning is a
                # false positive there).
                full = os.path.join(root, fn)
                if any(ig in full for ig in ignore):
                    continue
                yield full

CSS_DEF = re.compile(r'(?:^|[;{\s])--([A-Za-z0-9_-]+)\s*:')
JS_DEF  = re.compile(r'["\']--([A-Za-z0-9_-]+)["\']\s*:')
# next/font and friends: variable: "--font-inter" defines the var at runtime
VAR_DEF = re.compile(r'variable\s*:\s*["\']--([A-Za-z0-9_-]+)["\']')
REF     = re.compile(r'var\(\s*--([A-Za-z0-9_-]+)\s*(,)?')
HEX_DEF = re.compile(r'--([A-Za-z0-9_-]+)\s*:\s*(#[0-9a-fA-F]{3,8})\b')

def strip_comments(text, path):
    """Blank out comments (keeping newlines, so line numbers hold): /* */
    everywhere, // to end-of-line in js-like files when not part of ://."""
    blank = lambda m: re.sub(r'[^\n]', ' ', m.group(0))
    text = re.sub(r'/\*.*?\*/', blank, text, flags=re.S)
    if not path.endswith(".css"):
        text = re.sub(r'(?<!:)//[^\n]*', blank, text)
    return text

def norm_hex(h):
    h = h.lower()
    if len(h) == 4:  # #abc -> #aabbcc
        h = "#" + "".join(c * 2 for c in h[1:])
    return h

def main():
    cfg, base = load_cfg(sys.argv[1])
    exts = cfg.get("exts", [".css", ".tsx", ".ts", ".jsx", ".js"])
    ignore = cfg.get("ignore", ["node_modules", ".next", ".git"])
    sheets = [p if os.path.isabs(p) else os.path.join(base, p) for p in cfg["tokenSheets"]]
    src_files = sorted(set(walk(cfg["sources"], base, exts, ignore)) | set(sheets))

    defined, token_hexes = set(), {}
    refs = {}       # name -> list of (file, line, has_fallback)
    for path in src_files:
        try:
            text = open(path, encoding="utf-8", errors="replace").read()
        except OSError:
            continue
        text = strip_comments(text, path)
        rel = os.path.relpath(path, base)
        for m in CSS_DEF.finditer(text):
            defined.add(m.group(1))
        for m in JS_DEF.finditer(text):
            defined.add(m.group(1))
        for m in VAR_DEF.finditer(text):
            defined.add(m.group(1))
        if path in sheets:
            for m in HEX_DEF.finditer(text):
                token_hexes.setdefault(norm_hex(m.group(2)), m.group(1))
        for m in REF.finditer(text):
            name = m.group(1)
            # a dynamic fragment (`var(--k-${x})`) or wildcard prose ends mid-name
            if name.endswith("-") or text[m.end(1):m.end(1) + 1] in ("$", "*"):
                continue
            line = text.count("\n", 0, m.start()) + 1
            refs.setdefault(name, []).append((rel, line, m.group(2) is not None))

    mirrors = []
    for path in src_files:
        if path in sheets:
            continue
        rel = os.path.relpath(path, base)
        text = strip_comments(open(path, encoding="utf-8", errors="replace").read(), path)
        for m in re.finditer(r'#[0-9a-fA-F]{3}\b|#[0-9a-fA-F]{6}\b', text):
            h = norm_hex(m.group(0))
            if h in token_hexes:
                line = text.count("\n", 0, m.start()) + 1
                mirrors.append((rel, line, m.group(0), token_hexes[h]))

    fails = warns = 0
    for name in sorted(refs):
        uses = refs[name]
        if name in defined:
            print(f"ok    --{name} ({len(uses)} refs)")
        elif all(f for _, _, f in uses):
            warns += 1
            where = ", ".join(f"{f}:{l}" for f, l, _ in uses[:3])
            print(f"warn  --{name} undefined, fallback only ({where})")
        else:
            fails += 1
            where = ", ".join(f"{f}:{l}" for f, l, _ in uses[:5])
            print(f"FAIL  --{name} referenced, defined NOWHERE: {where}")
    for rel, line, lit, tok in mirrors:
        warns += 1
        print(f"warn  mirrored hex {lit} at {rel}:{line} — that is token --{tok}; point at the token")

    print(f"scanned {len(src_files)} files, {len(refs)} distinct tokens referenced, "
          f"{fails} unresolved, {warns} warnings")

    # A gate that passes on zero input is not a passing gate. Scanning nothing
    # means the config's paths are wrong (they resolve against the CONFIG
    # FILE's directory, so a config in gates/ needs ../), and a harness-built
    # site referencing no token at all breaks the one-token-home law anyway.
    if not src_files:
        print("FAIL  scanned 0 source files — 'sources' resolves to nothing; "
              "paths are relative to the config file's own directory")
        print("VERDICT: FAIL")
        sys.exit(1)
    if not refs:
        print(f"FAIL  {len(src_files)} files hold no var(--…) at all — wrong "
              "'sources'/'exts', or the page does not use the token sheet")
        print("VERDICT: FAIL")
        sys.exit(1)

    print("VERDICT: " + ("PASS" if fails == 0 else "FAIL"))
    sys.exit(0 if fails == 0 else 1)

main()
