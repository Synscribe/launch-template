#!/usr/bin/env bash
# The stage 2 pick page: real, shipped, measured sites for the founder to choose
# between — not candidates this harness invented.
#
# WHY THIS EXISTS
# Stage 2 used to ask the founder for two adjectives, invent two or three whole
# pages from them, and have the founder pick one of those. Two words are not
# enough to design a page from, so the gap got filled by association: a product
# that watches a dining room was given a restaurant menu and a newspaper. And
# three pages built in a hurry come out as one skeleton repainted, which is what
# all three an earlier project candidates were. The founder, 2026-12-10: "im still not v
# happy with our direction part it has been very bad."
#
# So the pick moved earlier and the standard moved outward. Output quality is
# now bounded by the reference rather than by what an agent invents from two
# adjectives, and references are pages real designers shipped.
#
#   ./build-reference-sheet.sh <config.json>
#
# Config:
#   { "client": "an earlier project",
#     "out": "brand/reference-sheet.html",
#     "rows": [
#       { "slug": "7shifts-com", "url": "https://www.7shifts.com",
#         "role": "peer",    "why": "the buyer has already been shown this one" },
#       { "slug": "linear-app", "url": "https://linear.app",
#         "role": "ceiling", "why": "10 sections, the craft ceiling" },
#       { "slug": "rival-com", "url": "https://rival.com",
#         "role": "anti",    "why": "category default — differ from it on purpose" },
#       { "name": "...", "url": "...", "slug": "...",
#         "role": "character", "why": "outside the category — where the character
#                              comes from. kuote's pastoral photography came from
#                              here, not from insurance." }
#     ],
#     "ruledOut": [
#       { "url": "https://x.com", "constraint": "hierarchy is carried entirely by
#         numerals; this client may publish no figure" }
#     ] }
#
# Refuses to build a sheet that is not deliberately composed: it needs at least
# one vertical peer and at least one craft exemplar, every row needs a stated
# reason, and every row needs BOTH dissectors banked. Paint-only is the
# an earlier project failure exactly — the library's note on carbonenewyork.com recorded
# cream, a serif and two weights, so the candidate inherited cream and a serif
# and nothing else.
set -uo pipefail
# --check-only grades the config and stops before any page load: useful while
# assembling the sheet, and the only part of this gate a fixture can prove
# without a browser.
CHECK_ONLY=no
if [ "${1:-}" = "--check-only" ]; then CHECK_ONLY=yes; shift; fi
CFG="${1:?usage: build-reference-sheet.sh [--check-only] <config.json>}"
HERE="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
BASE="$(cd "$(dirname "$CFG")" && pwd)"
# The banked library by default. A config may point somewhere else with
# "dissections", resolved against the CONFIG FILE's own directory — which is how
# this gate's own fixtures carry their measurements instead of depending on
# whatever the library happens to hold this week.
DISS="$(python3 -I -c "
import json,os,sys
cfg=json.load(open(sys.argv[1])); d=cfg.get('dissections')
print(os.path.normpath(os.path.join(sys.argv[2], d)) if d else sys.argv[3])
" "$CFG" "$BASE" "$HERE/../references/dissections")"

# ---- validate before spending a single page load ---------------------------
python3 -I - "$CFG" "$DISS" <<'PYEOF' || exit 1
import json, os, sys
cfg = json.load(open(sys.argv[1])); diss = sys.argv[2]
rows = cfg.get("rows") or []
fails = []

if not rows:
    fails.append("the sheet has no rows — nothing for the founder to pick between")

roles = [r.get("role") for r in rows]
for i, r in enumerate(rows, 1):
    for k in ("slug", "url", "role", "why"):
        if not r.get(k):
            fails.append(f"row {i} has no '{k}'")
    if r.get("role") not in ("peer", "ceiling", "anti", "character"):
        fails.append(f"row {i} role '{r.get('role')}' is not peer | ceiling | anti | character")
    slug = r.get("slug")
    if slug:
        # Both dissectors, or the row cannot be rebuilt from.
        comp = os.path.join(diss, f"{slug}.comp.json")
        if not os.path.exists(comp):
            fails.append(f"row {i} ({slug}) has no skeleton measured — run "
                         f"dissect-composition.sh {r.get('url')} {slug}. Paint alone "
                         f"licenses ground, face and weights; only a skeleton licenses a layout.")

if rows:
    if "peer" not in roles:
        fails.append("no vertical SaaS peer on the sheet — nothing establishes the "
                     "credibility floor this buyer already expects")
    if "ceiling" not in roles:
        fails.append("no best-in-class exemplar on the sheet — nothing sets the craft "
                     "ceiling, so the floor becomes the target")
    # Scan three. style-vocabulary.md calls this "the one that makes two clients
    # in the same industry look different", and until 14 Dec 2026 the role list
    # had no way to express it — so a sheet could pass with every row inside the
    # client's own sector and nothing supplying character. The earlier project sheet
    # did exactly that: six rows, all SaaS or adjacent tech, and it still
    # concluded "a treated photographic ground has no peer in your sector" —
    # a scan-three finding argued for rather than measured.
    if "character" not in roles:
        fails.append("no row from OUTSIDE the category — scan three is missing, so "
                     "nothing on this sheet supplies character and the pick can only "
                     "be a rearrangement of the category default")
    if len(set(roles)) == 1:
        fails.append(f"every row is '{roles[0]}' — a sheet of one role is not a composed sheet")

for i, r in enumerate(cfg.get("ruledOut") or [], 1):
    if not r.get("constraint"):
        fails.append(f"ruledOut entry {i} names no constraint — say which intake "
                     f"constraint killed it, or leave it off the list")

for f in fails:
    print(f"  FAIL  {f}")
if fails:
    print("VERDICT: FAIL"); sys.exit(1)
print(f"  ok    {len(rows)} rows, roles {sorted(set(roles))}, "
      f"{len(cfg.get('ruledOut') or [])} ruled out with a stated constraint")
PYEOF

# Deliberately NOT "VERDICT: PASS". A config that parses is not a sheet, and a
# gate that prints PASS for what it never looked at is the exact failure this
# harness spent 10 Dec 2026 removing from four other gates.
if [ "$CHECK_ONLY" = yes ]; then
  echo "  config ok — no crops taken, no sheet written"
  exit 0
fi

# ---- crops -----------------------------------------------------------------
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
python3 -I -c "
import json,sys
m = json.load(open(sys.argv[1]))
probe = open(sys.argv[2]).read().replace('__MANIFEST__', json.dumps(m))
open(sys.argv[3],'w').write(probe)
" "$CFG" "$HERE/build-reference-sheet.js" "$TMP/probe.js"

rm -f "$HOME/.dev-browser/tmp/"refsheet-*.png
dev-browser --headless --timeout 900 run "$TMP/probe.js" \
  | grep REFSHEET_JSON | sed 's/^REFSHEET_JSON //' > "$TMP/shots.json"

# ---- compose the sheet -----------------------------------------------------
python3 -I - "$CFG" "$DISS" "$TMP/shots.json" "$BASE" "$HOME/.dev-browser/tmp" <<'PYEOF'
import json, os, shutil, sys, html

cfg_path, diss, shots_path, base, shotdir = sys.argv[1:6]
cfg = json.load(open(cfg_path))
shots = {s["slug"]: s for s in json.load(open(shots_path))} if os.path.getsize(shots_path) else {}

out_rel = cfg.get("out", "brand/reference-sheet.html")
out_path = os.path.join(base, out_rel)
assets = os.path.join(os.path.dirname(out_path), "reference-crops")
os.makedirs(assets, exist_ok=True)

ROLE = {
    "peer":    ("vertical peer",  "the credibility floor — this buyer has been shown pages like this"),
    "ceiling": ("craft ceiling",  "best-in-class: what the structure can be when it is done well"),
    "anti":    ("anti-reference", "the category default. Measured so the build can differ on purpose — never rebuilt from."),
}

cards, missing = [], []
for i, r in enumerate(cfg["rows"], 1):
    slug, role = r["slug"], r["role"]
    shot = shots.get(slug, {})
    img = ""
    if shot.get("ok"):
        src = os.path.join(shotdir, shot["file"])
        if os.path.exists(src):
            shutil.copy(src, os.path.join(assets, shot["file"]))
            img = f'<a class="crop" href="{html.escape(r["url"])}" target="_blank" rel="noreferrer">' \
                  f'<img src="reference-crops/{shot["file"]}" alt="{html.escape(slug)} full page" loading="lazy"></a>'
    if not img:
        why = shot.get("error", "no crop was taken")
        missing.append(f"{slug}: {why}")
        img = f'<div class="crop nocrop">no crop — {html.escape(why)}</div>'

    comp = json.load(open(os.path.join(diss, f"{slug}.comp.json")))
    secs = comp.get("sections") or []
    paint_path = os.path.join(diss, f"{slug}.json")
    paint = json.load(open(paint_path)) if os.path.exists(paint_path) else {}

    # Facts only. "What carries hierarchy" is a reading, not a measurement, so
    # the sheet prints the numbers a reading would be made from.
    media = sum(1 for s in secs if s.get("media"))
    disp = max((s.get("display") or 0) for s in secs) if secs else 0
    aligns = "".join(s.get("align", "-") for s in secs)
    facts = [
        ("sections", len(secs)),
        ("distinct shapes", comp.get("distinctSkeletons", "?")),
        ("largest shape share", f'{round((comp.get("dominantShare") or 0) * 100)}%'),
        ("columns per section", comp.get("columnProfile", "?")),
        ("alignment run", aligns or "?"),
        ("sections carrying media", f"{media} of {len(secs)}"),
        ("largest type", f"{disp}px"),
        ("ground", comp.get("ground", "?")),
        ("display face", comp.get("face") or "?"),
    ]
    if paint.get("families"):
        fams = paint["families"]
        # dissect-site.sh writes families as [name, count] pairs (sorted by
        # frequency), not a list of strings or a dict — take the name from each.
        if isinstance(fams, dict):
            names = list(fams.keys())
        else:
            names = [f[0] if isinstance(f, (list, tuple)) else f for f in fams]
        facts.append(("faces rendered", ", ".join(str(n) for n in names[:3])))

    label, blurb = ROLE[role]
    pickable = role != "anti"
    cards.append(f"""
  <article class="row {role}">
    <header>
      <span class="n">{i:02d}</span>
      <div>
        <h2>{html.escape(slug.replace('-', '.'))}</h2>
        <p class="role">{html.escape(label)} — {html.escape(blurb)}</p>
      </div>
      <span class="pick">{'pick this one by saying ' + f'“{i:02d}”' if pickable else 'not pickable'}</span>
    </header>
    <div class="body">
      {img}
      <div class="facts">
        <p class="why">{html.escape(r['why'])}</p>
        <dl>{''.join(f'<dt>{html.escape(k)}</dt><dd>{html.escape(str(v))}</dd>' for k, v in facts)}</dl>
        <p class="link"><a href="{html.escape(r['url'])}" target="_blank" rel="noreferrer">open the live page →</a></p>
      </div>
    </div>
  </article>""")

ruled = cfg.get("ruledOut") or []
ruled_html = "".join(
    f'<li><span class="u">{html.escape(r["url"])}</span> — {html.escape(r["constraint"])}</li>'
    for r in ruled)

doc = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(cfg.get("client", "Client"))} — reference sheet</title>
<style>
  :root {{
    --bg:#f5f4f1; --surface:#fff; --fg:#1b1f24; --fg2:#5c6470; --fg3:#8b93a0;
    --rule:#d8d5ce; --peer:#1f6f5c; --ceiling:#2f4d7a; --anti:#9c2f2a;
  }}
  @media (prefers-color-scheme: dark) {{ :root {{
    --bg:#14171a; --surface:#1c2024; --fg:#e6e8ea; --fg2:#a3abb5; --fg3:#747c87;
    --rule:#32383f; --peer:#5fbfa3; --ceiling:#7fa6dd; --anti:#e0756d;
    color-scheme: dark;
  }} }}
  * {{ box-sizing: border-box }}
  body {{ margin:0; background:var(--bg); color:var(--fg);
    font:15px/1.55 -apple-system, system-ui, "Segoe UI", sans-serif; }}
  .wrap {{ max-width:1180px; margin:0 auto; padding:40px 20px 72px }}
  h1 {{ font-size:clamp(26px,5vw,38px); line-height:1.1; margin:0 0 10px }}
  .lede {{ color:var(--fg2); max-width:62ch; margin:0 0 6px }}
  .how {{ background:var(--surface); border:1px solid var(--rule); border-radius:6px;
    padding:14px 18px; margin:24px 0 36px; color:var(--fg2); font-size:14px }}
  .how b {{ color:var(--fg) }}
  .row {{ background:var(--surface); border:1px solid var(--rule); border-radius:6px;
    margin:0 0 22px; overflow:hidden }}
  .row header {{ display:flex; gap:14px; align-items:flex-start;
    padding:14px 18px; border-bottom:1px solid var(--rule) }}
  .row header > div {{ flex:1; min-width:0 }}
  .n {{ font:600 13px/1 ui-monospace, monospace; padding:6px 8px; border-radius:3px;
    color:var(--surface); flex:none }}
  .peer .n {{ background:var(--peer) }} .ceiling .n {{ background:var(--ceiling) }}
  .anti .n {{ background:var(--anti) }}
  .row h2 {{ font-size:17px; margin:0 0 2px }}
  .role {{ margin:0; font-size:12.5px; color:var(--fg3) }}
  .pick {{ font:500 12px/1.4 ui-monospace, monospace; color:var(--fg3);
    text-align:right; flex:none; max-width:30% }}
  .anti .pick {{ color:var(--anti) }}
  .body {{ display:grid; grid-template-columns: minmax(0,1.35fr) minmax(0,1fr) }}
  .crop {{ display:block; max-height:620px; overflow:hidden; border-right:1px solid var(--rule) }}
  .crop img {{ display:block; width:100%; height:auto }}
  .nocrop {{ display:grid; place-items:center; padding:40px 20px; color:var(--anti);
    font-size:13px; text-align:center }}
  .facts {{ padding:16px 18px; min-width:0 }}
  .why {{ margin:0 0 12px; font-size:14px }}
  dl {{ display:grid; grid-template-columns:auto 1fr; gap:3px 12px; margin:0 0 12px;
    font-size:12.5px }}
  dt {{ color:var(--fg3) }}
  dd {{ margin:0; font-family:ui-monospace, monospace; word-break:break-word }}
  .link a {{ color:var(--ceiling); font-size:13px }}
  .ruled {{ margin-top:40px; padding-top:18px; border-top:1px solid var(--rule) }}
  .ruled h2 {{ font-size:13px; letter-spacing:.09em; text-transform:uppercase;
    color:var(--fg3); margin:0 0 10px }}
  .ruled ul {{ margin:0; padding-left:18px; color:var(--fg2); font-size:13.5px }}
  .ruled li {{ margin-bottom:6px }}
  .u {{ font-family:ui-monospace, monospace; color:var(--fg) }}
  .warn {{ color:var(--anti); font-size:13px }}
  @media (max-width:820px) {{
    .body {{ grid-template-columns:1fr }}
    .crop {{ border-right:none; border-bottom:1px solid var(--rule); max-height:420px }}
    .pick {{ max-width:none; text-align:left }}
    .row header {{ flex-wrap:wrap }}
  }}
</style></head><body>
<div class="wrap">
  <h1>{html.escape(cfg.get("client", "Client"))} — pick a reference</h1>
  <p class="lede">Real, shipped sites, measured. Pick one or two and say why; the
  homepage then gets rebuilt from that page's structure, carrying this client's
  content, inks and type.</p>
  <div class="how">
    <b>You are not picking a design we made.</b> Every page below exists and was
    built by someone else, and every number beside it was measured off the live
    page by the two dissectors — not read off a listing or guessed from a
    screenshot. The <b>anti-reference</b> is here to differ from on purpose and
    cannot be picked.
  </div>
  {''.join(cards)}
  <div class="ruled">
    <h2>Ruled out by the intake</h2>
    {f'<ul>{ruled_html}</ul>' if ruled else '<p class="warn">Nothing is recorded as ruled out. If no reference was rejected on a constraint, the constraints table was probably not read before searching.</p>'}
  </div>
</div></body></html>
"""

os.makedirs(os.path.dirname(out_path), exist_ok=True)
open(out_path, "w", encoding="utf-8").write(doc)
print(f"\n  sheet   {out_path}")
print(f"  crops   {assets}")
for m in missing:
    print(f"  !! no crop — {m}")
print("\nVERDICT: " + ("FAIL" if missing else "PASS"))
sys.exit(1 if missing else 0)
PYEOF
