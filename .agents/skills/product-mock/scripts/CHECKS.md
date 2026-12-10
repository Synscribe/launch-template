# Conformance checks

Instruments ported from the kuote build — three dev-browser route/gallery
sweeps, two static source gates, and two dev-browser family gates. Each one
prints an explicit per-subject `ok` / `FAIL` line plus a final `VERDICT:` line,
and its `.sh` exits non-zero on FAIL — gate on the exit code. All site-specific
values live in a JSON config (a file path or the JSON itself as the first
argument); the kuote values documented in each `.sh` header are the worked
example, not defaults.

**Start from `templates/gate-configs/`** — one fillable config per gate, plus
the fill order and the path-resolution trap. Deriving JSON from the prose
below is why the Altair dry run ran none of these gates; copy the folder into
the client tree as `gates/` on day one instead. Relative paths inside a
config resolve against **the config file's own directory**, so a config in
`gates/` needs `../` to reach the tree above it. Check the scanned-subject
count in a gate's output before trusting a PASS: scanning nothing is a
misconfigured path, not a clean bill of health.

**check-conformance.sh** — route-sweep against the brand rules. Visits every
configured route, walks it so reveals fire, then measures: faux-bold weights
(above `maxWeight` on `fontFamily`), opaque paints outside the `tokens`
palette, the heading-emphasis rule (b/strong in a heading = parent weight +
`emphasisRGB`, never a weight change), horizontal overflow, dead micro-UI
token scopes (`tokenScope` elements where `scopeVar` doesn't resolve), page
JS errors, and banned copy — `bannedCopy` regexes matched case-insensitively
(the "Free plan" lesson), `bannedCopyCaseSensitive` for words like "Bound"
whose lowercase form is ordinary English. Run:
`./check-conformance.sh conf.json` with
`{ "base", "routes", "tokens", "fontFamily", "maxWeight", "emphasisRGB", "tokenScope", "scopeVar", "bannedCopy", "bannedCopyCaseSensitive" }`.

**audit-visual-family.sh** — audits a gallery of product visuals as a family.
A settled pass (reduced motion + step-scroll, since scrub timelines only
advance while scroll changes) inventories each cell: root background alpha,
every corner radius painted (must all be in `allowedRadii`), word count
(must be ≤ `wordBudget`), and the set of ground images (rotation reported,
not gated). A second, live pass proves the stage contract: all cells share
one fixed stage size, a FOUR-phase measurement (0/+700/+1300/+2100ms —
different phases of every loop) shows the stage immobile under animation,
and each cell's first PAINTED root card holds its height within 2px across
those phases (the founder's "cards must not grow as they animate" rule —
swap slots reserve their tallest state). Run: `./audit-visual-family.sh fam.json` with
`{ "url", "cellSelector", "idPrefix", "scopeSelector", "wordBudget", "allowedRadii", "liveCellSelector"? }`.

**check-floating-text.sh** — the floating-text gate: no visible text sits
directly on the photographic stage. For every text node inside each cell's
stage it requires some ancestor (inside the stage) painting an opaque
surface, with exactly one exception — frost: background alpha ≥ .6 AND a
real `backdrop-filter` blur; tint alone is not a surface. Plain computed
`rgb(...)` is treated as opaque — it carries no alpha channel, a regex that
pretends otherwise misreads the blue channel as alpha. Run:
`./check-floating-text.sh ft.json` with
`{ "url", "cellSelector", "idPrefix", "scopeSelector" }`.

**check-tokens.sh** — static token-existence gate (no browser). Every
`var(--name)` in the sources must resolve to a definition in the token
sheets or sources (CSS `--x:`, JS `"--x":`, and next/font's
`variable: "--x"` all count; comments are stripped; `var(--k-${x})` dynamic
fragments are skipped). FAIL on a reference with no definition and no
fallback — the `--k-inset` bug, which rendered every inset surface
transparent for days. Warns on fallback-only names and on raw hexes that
mirror a token-sheet value (a mirrored hex is a token that stopped being
one). On its first kuote run it found two live unresolved tokens
(`--k-muted`, `--k-seal-tint`) and ~100 mirrored hexes. Run:
`./check-tokens.sh t.json` with `{ "tokenSheets", "sources", "exts"?, "ignore"? }`.

**check-single-ground.sh** — static second-ground gate (no browser). The
stage contract says the shared frame owns the ONE photographic ground; any
use of the ground component outside the allowed kit/surface paths is the
double border waiting to ship. Comments are stripped first — a
`PhotoGround` named in a contract note is history, not a violation. Run:
`./check-single-ground.sh g.json` with `{ "dir", "component", "allowed"?, "exts"? }`.

**stage-floor.sh** — painted-extent stage floor. For every cell, the
min-top/max-bottom of PAINTED descendants (fill, border, shadow, image,
text — transparent layout wrappers stretch to the stage and lie) merged
across four animation phases (0/+700/+1300/+2100ms). FAIL when any cell's
painted content leaves its stage box at any phase; also reports the family
floor — how short the stage could run plus breath — so "can the stage be
shorter?" is a measurement, not a taste call. Falsified against a fixture
whose overflow only fires 1.2s in: single-phase measurement passes it, the
four-phase merge catches it. Run: `./stage-floor.sh s.json` with
`{ "url", "cellSelector", "stageSelector", "idPrefix"?, "phases"?, "breath"? }`.

**check-lead-visuals.sh** — first-visual uniqueness ("the twins": eight of
thirteen kuote use-case pages once led with the same hero visual, so
adjacent hub cards twinned). Reads each card's visual id (`idAttr`,
default `data-visual-id`; structural tag+class signature as fallback),
warns on adjacent cards sharing one, FAILs when a single visual carries
more than `maxShare` (default 34%) of all leads. Run:
`./check-lead-visuals.sh l.json` with `{ "url", "cardSelector", "idAttr"?, "maxShare"? }`.

**check-scoped-styles.sh** — static route-leak gate (no browser). Next.js
keeps a visited route's CSS loaded across client-side navigation, so a page
or component sheet styling a bare element (`section`, `h1`, `a`, `footer`)
styles every route the user reaches afterwards — right on hard refresh,
wrong after client nav. kuote's homepage sheet padded every hub section
128px this way (320px card gaps on /uses until a refresh) and earlier
flip-flopped font rendering site-wide. Only the declared `global_ok` sheets
may style bare elements; everywhere else a selector must carry a class, id
or attribute — `:where(.page-root) section` passes at zero added
specificity (a plain `.page-root` prefix out-ranks single-class component
rules and breaks the sheet's internal cascade; `:where` does not). Native
nesting under a scoped ancestor passes; `@keyframes` bodies are skipped;
page-scoped `:root` token blocks warn (one-token-home debt) without
failing. Falsified on fixtures and on the pre-fix kuote sheet, which fails
on exactly the fifteen selectors that caused the founder's flip-flop
reports. Run: `./check-scoped-styles.sh c.json` with
`{ "dir", "global_ok", "allowed_bare"?, "exts"? }`.

**check-og-renders.sh** — share cards render and their text band is legible.
Satori drops whole layers silently (a JSX fragment renders nothing — the
invisible-scrim bug shipped three byte-identical "fixes"), so the only
honest check samples pixels: per route it reads the og:image meta, draws
the card to canvas, and measures mean/stddev luminance over the band where
the copy sits — a dark or high-variance band means the scrim is missing or
the photo is raw under the words. Rewrites a production-absolute og:image
URL to the dev origin (metadataBase would taint the canvas). Warns when
every route's card hashes identical (ground rotation dead). Falsified on
dark/paper fixtures; kuote's five routes pass at band mean ≈ 0.84. Run:
`./check-og-renders.sh o.json` with
`{ "base", "routes", "band"?, "mode"?, "minMean"?, "maxStd"?, "expectRotation"? }`.

**check-cover-ratio.sh** — artwork displays at its native aspect (retro
2.10, the "zoomed in" blog covers). Flags any sized `<img>` whose box
aspect drifts >18% from its natural aspect under cover (crop) or fill
(distortion); `contain` passes. Grounds are MEANT to crop — exempt them by
`data-crop-ok`, an `exemptSrc` URL regex (kuote: `"grounds/"`), or a scoped
selector; the exemption is config, i.e. a recorded decision. Falsified on a
square-in-wide-box fixture. Run: `./check-cover-ratio.sh c.json` with
`{ "urls", "selector"?, "tolerance"?, "minSize"?, "exemptAttr"?, "exemptSrc"? }`.

**check-duplicate-links.sh** — two chrome links with different labels, one
destination ("book a demo and contact is the same page"). Groups header +
footer anchors by same-origin path **plus query** (dropping the query
collapsed blog pagination into one destination on the first live run —
hence chrome-only scopes and the query in the key), fails any destination
carrying two labels; same-label repeats pass (the CTA legitimately
recurs), image-only logo anchors are skipped. Run:
`./check-duplicate-links.sh d.json` with `{ "urls", "scopes"?, "allow"? }`.

**dissect-composition.sh** — the skeleton dissector, companion to
`dissect-site.sh`. That one measures paint (ground, type, radius, shadow,
motion); this one measures structure: columns per section (text blocks that
share a horizontal band and do not overlap each other), horizontal centre of
mass, text measure in characters, what repeats and on which axis, and the
count of **distinct section shapes**. Scrolls the whole page first, because
reveal-on-scroll sections measure as empty and read as a simpler skeleton
than the page has. Run: `./dissect-composition.sh <url> <slug> [--no-bank]`,
banks `references/dissections/<slug>.comp.json`. Bank one for every
composition master — a master whose skeleton was never measured cannot be
built from, which is the whole Peekshifts failure.

**check-composition.sh** — the stage 2 gate, run BEFORE the founder sees a
candidate. Fails three ways: (1) one section shape covering over half the
page, one alignment everywhere, or one column count everywhere — a skeleton
restyled rather than composed; (2) a candidate reaching under half its
declared master's column count, or dropping the master's asymmetry — it took
the paint, not the structure; (3) two candidates sharing over half their
section shapes — the mechanical form of "crops of two candidates must never
be mistakable". A master measuring as one trivial shape did not render, so
the gate warns and compares nothing rather than excusing the candidate
(the zero-input false PASS, gated as a class). Run:
`./check-composition.sh c.json` with `{ "candidates": [{ "name", "url",
"masters": [] }], "maxDominantShare"?, "minAlignVariety"?, "minColumnRange"?,
"maxSiblingOverlap"? }`.

---

## Process gates — added 10 Dec 2026

The gates above judge a page. These three judge the **work**, because the
10 Dec review found that every failure had the same shape: a check said "fine"
without looking, and a commit could not tell a fixed page from a moved gate.

**selftest.sh** — proves the gates work, by handing them pages whose verdict is
known in advance. Checks the REASON and not only the exit signal (failing for
the wrong reason is a coincidence), requires a reason on `pass` rows too (a
gate that prints nothing and a gate that looked and approved are otherwise the
same result), and lists gates with no fixture as **UNPROVEN** instead of
counting them as fine. Run: `./selftest.sh`. Every gate it has covered so far
turned out to be broken in some way, including the test itself twice — treat
the UNPROVEN list as "probably broken", not "probably fine".

**check-ledger.sh** — the cursor. Proves the pipeline is linear: a stage closes
only when the files it owes are on disk, nothing past the open stage may be
closed, and no founder comment is left without a landing. What a stage owes is
baked into the gate, never into the ledger it reads — a ledger that declared
its own requirements could be closed by deleting a line, which is the same
circularity as a rhythm check reading its unit off the page it grades. Run:
`./check-ledger.sh <client-dir>`, reading `brand/ledger.md`
(`templates/ledger.md`).

**detect.sh** + **check-falsifications.sh** — the detector, written down. The
first runs impeccable and records every finding to
`brand/.detect-record.txt`; the second grades that record, so filtering the
terminal buys nothing (every Peekshifts detector call ended `| grep -v crea…`).
A finding must be fixed, or falsified with the finding verbatim, a reason, and
an **artifact on disk** — a crop, a measured number. It refuses a record over
an hour old, and fails on more than three open findings at once. Run:
`./detect.sh <client-dir> <file-or-url>…` then
`./check-falsifications.sh <client-dir>`.

**install-gate-hook.sh** — installs the pre-commit gate in a client repo, so a
red check stops the work instead of printing. Runs the ledger plus anything in
`gates/precommit.txt` (static gates only — the browser gates take minutes and
belong to stage 6). Run: `./install-gate-hook.sh <client-repo>`.
