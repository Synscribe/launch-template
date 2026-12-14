#!/usr/bin/env python3
"""Route-leak gate (retro 2.2, the 8 Dec follow-up).

Next.js keeps a visited route's CSS loaded across client-side navigation, so
a page or component sheet that styles a bare element (`section`, `h1`, `a`,
`footer`) styles EVERY route the user reaches afterwards — right on hard
refresh, wrong after client nav. kuote's homepage sheet padded every hub
section 128px this way, and earlier flip-flopped the whole site's font
rendering. Only the declared global sheets may style bare elements; every
other sheet scopes its rules (a class anywhere in the selector, including
`:where(.page-root)`, or nesting under a scoped ancestor).

Config (path or JSON string): {
  "dir": "src",                              # tree to scan for stylesheets
  "global_ok": ["app/globals.css"],          # sheets allowed bare elements
  "allowed_bare": ["*"],                     # selectors tolerated anywhere
  "exts": [".css"]                           # optional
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
global_ok = cfg.get("global_ok", [])
allowed_bare = set(cfg.get("allowed_bare", ["*"]))
exts = set(cfg.get("exts", [".css"]))


def strip_comments(text):
    """Blank out /* */ (newlines kept, so line numbers hold)."""
    blank = lambda m: re.sub(r"[^\n]", " ", m.group(0))
    return re.sub(r"/\*.*?\*/", blank, text, flags=re.S)


def is_scoped(sel):
    """A selector is scoped when anything in it narrows beyond elements:
    a class, an id, or an attribute — `:where(.page-root) section` and
    `header[data-float]` both count; `section`, `h1 b`, `:focus-visible`
    and `html:not(.js)`-without-a-class do not."""
    return bool(re.search(r"[.#\[]", sel))


def scan(path, rel, is_global):
    text = strip_comments(open(path, encoding="utf-8", errors="replace").read())
    bad, warns = [], []  # (line, selector)
    # walk the sheet with a context stack so native nesting under a scoped
    # ancestor, @media wrappers and @keyframes bodies all read correctly
    stack = []  # entries: ("at", name) | ("sel", scoped?) | ("keyframes",)
    buf, i, n = "", 0, len(text)
    while i < n:
        ch = text[i]
        if ch == "{":
            header = buf.strip()
            buf = ""
            if header.startswith("@"):
                name = header.split(None, 1)[0].lstrip("@")
                stack.append(("keyframes",) if "keyframes" in name else ("at", name))
            else:
                line = text.count("\n", 0, i) + 1
                in_kf = any(e[0] == "keyframes" for e in stack)
                ancestor_scoped = any(e[0] == "sel" and e[1] for e in stack)
                sels = [s.strip() for s in header.split(",") if s.strip()]
                scoped_here = all(is_scoped(s) for s in sels) if sels else True
                if not (in_kf or ancestor_scoped or is_global):
                    for s in sels:
                        # `*::before` is the `*` reset wearing a pseudo-element
                        bare_base = s.split(":")[0].strip()
                        if s in allowed_bare or bare_base in allowed_bare and bare_base:
                            continue
                        if s.startswith("&"):
                            continue
                        if s in (":root", "html") or s.startswith(":root"):
                            # page-scoped token home: duplication debt, the
                            # one-token-home rule's territory — warn, don't fail
                            warns.append((line, s))
                            continue
                        if not is_scoped(s):
                            bad.append((line, s))
                stack.append(("sel", scoped_here or ancestor_scoped))
        elif ch == "}":
            if stack:
                stack.pop()
            buf = ""
        elif ch == ";":
            buf = ""
        else:
            buf += ch
        i += 1
    return bad, warns


fails, warned, scanned, globals_seen = 0, 0, 0, 0
for dirpath, _, files in os.walk(root):
    for fn in sorted(files):
        if os.path.splitext(fn)[1] not in exts:
            continue
        path = os.path.join(dirpath, fn)
        rel = os.path.relpath(path, root).replace(os.sep, "/")
        scanned += 1
        is_global = any(g in rel for g in global_ok)
        bad, warns = scan(path, rel, is_global)
        if is_global:
            globals_seen += 1
            print(f"ok    {rel} (global sheet — bare elements allowed)")
            continue
        for line, sel in warns:
            warned += 1
            print(f"warn  {rel}:{line}  `{sel}` — page-scoped token home; the one "
                  f"token home rule wants these in the global sheet")
        if bad:
            fails += len(bad)
            for line, sel in bad:
                print(f"FAIL  {rel}:{line}  `{sel}` — bare element in a non-global "
                      f"sheet; it styles every route reached by client nav")
        # silent ok for clean non-global sheets keeps the report readable

# Scanning nothing is a misconfigured path, not a clean bill of health.
# CHECKS.md has said so in prose since this gate was written, and nothing
# enforced it: pointed at a directory holding no matching file, this printed
# "scanned 0" and then PASS. Found by selftest.sh, 10 Dec 2026 — the same
# zero-input false PASS as the preflight reporting ok over 19 anti-patterns
# and the token check passing on no input.
if scanned == 0:
    print(f"FAIL  scanned 0 sheets — 'dir' resolves to nothing. "
          f"Relative paths resolve against the CONFIG FILE's own directory, "
          f"so a config in gates/ needs ../ to reach the tree above it.")
    print("VERDICT: FAIL")
    sys.exit(1)

print(f"scanned {scanned} sheets; {globals_seen} global, {fails} leaking "
      f"selector(s), {warned} warning(s)")
print("VERDICT: " + ("PASS" if fails == 0 else "FAIL"))
sys.exit(0 if fails == 0 else 1)
