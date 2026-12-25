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
whose lowercase form is ordinary English.

Three additions from the 12 Dec 2026 review, where a founder said "the whole
website sucks" about defects this sweep was already pointed at the right pages
to find:

- **contrast** — every element's own text against its real composited
  background, at the WCAG floor (`minContrast`, 4.5, automatically 3.0 for
  large text). **Both colours in an invisible control are usually legal
  tokens**, so the palette rule above cannot see it: moving a brand scope onto
  `<body>` made every dark button's label ink-on-ink, and nothing flagged it.
  `contrastIgnore` exempts selectors.
- **family** — text whose computed family is not one of `families` is text no
  stylesheet reached. A footer scoped under a class it rendered outside of fell
  back to the browser's serif on nine routes and shipped that way. Omit
  `families` and the rule is skipped, and the output says which rules did not
  run rather than passing quietly.
- **`bannedCopyFile`** — a patterns file merged into `bannedCopy`, so a list can
  be shared across clients instead of rewritten per client. Point it at
  `banned-template-copy.txt` beside this script: it holds the launch template's
  own demo copy, which two client routes still carried weeks into a build
  because the banned list was per-client and nobody writes their own template's
  strings from memory. A named file that cannot be read fails the run.

A route where no text was measured now fails as `noText`, and a config with no
routes fails outright. Run: `./check-conformance.sh conf.json` with
`{ "base", "routes", "tokens", "fontFamily", "maxWeight", "emphasisRGB", "tokenScope", "scopeVar", "bannedCopy", "bannedCopyCaseSensitive", "bannedCopyFile", "families", "minContrast", "contrastIgnore" }`.

**check-section-spacing.sh** — route-sweep against the design book's spacing.
`verify-build.sh` checks rhythm on one page and infers the unit from that same
page, so a page that is consistently wrong passes and two pages on two rhythms
both pass. This one reads the pulse and gutter out of `brand/style-guide.md`
(`Section pulse: <N>px desktop / <N>px mobile. Gutter: <N>px mobile.`) and
holds every configured route to them at 1440 and at 390:

- **seam** — the ink-to-ink gap between neighbouring sections is the pulse or
  its double. That is the library's rule ("one unit and its double"), with the
  unit taken from the book instead of inferred; no other multiple passes.
- **gutter** — at 390, each section's content sits the book's gutter from both
  screen edges.
- **edge** / **width** — at 1440, every section's content starts on one left
  edge and runs one width, across all routes. The book's template carries no
  desktop number, so these are checked against each other and the output says
  so; write `Gutter: <N>px desktop / <N>px mobile.` in the book to bind them.
- **breach** — no text sits inside the gutter.

A config may repeat `pulse` or `gutter`, but a value that disagrees with the
book fails before any page loads, so the gate cannot be cleared from the
config. A book with no numbers fails the same way. `ignoreSelector` exempts
sections (a logo strip that hugs the hero), and every exempt section is
printed. A route where the selector matches no section fails, and a sweep that
measured no seam at all fails. Not covered: header and footer, and spacing
inside a section. Run: `./check-section-spacing.sh spacing.json` with
`{ "base", "routes", "styleGuide", "sectionSelector", "ignoreSelector", "settle" }`.

**check-loop-frames.sh** — is every FRAME of a looping visual presentable, or
only the one somebody screenshotted? A founder reviewing a 26-scene gallery
caught the same class of defect six times in one night: a ticket pill parked on
another ticket, a phone thread caught nearly empty with its last line clipped,
a receipt caught mid-print with rows missing, a chip hidden for most of its
loop. Every one of those scenes animated, had been screenshotted once, and was
reported fixed. `check-components.sh` answers a different question — provoke a
component and prove it moved — which is about the trigger; an always-running
scene has no resting pose, so one screenshot certifies one frame out of
hundreds. This one scrolls each cell into view, samples it across a full loop
and reports, with a frame count on every finding so there is no argument about
whether a screenshot was representative: `clipped` (content crossing outside
its stage), `overlap` (two labelled things colliding), `ghost` (an element
visible in a sliver of the loop), `assembling` (a stage whole in fewer than
half its frames — measured against the busiest frame the scene itself reaches,
so a scene may assemble, it may not spend the loop assembling). Reduced motion
is deliberately NOT emulated; parking the animations would measure nothing and
report PASS. Matching no visual fails. Run:
`./check-loop-frames.sh loop.json` with
`{ "url", "cellSelector", "stageSelector", "idPrefix", "loopMs", "samples", "minVisibleFraction", "minFullFraction", "ignoreSelector", "allowOverlap" }`.

**read-sections.sh** + **check-section-read.sh** — do two sections of the page
tell a fresh reader the same thing? `read-sections.sh` shoots each section by
itself, one screen at most, and writes a brief holding the image paths and
nothing else. The reader writes one sentence per section, then `pair a b` for
every two that repeat each other, or `pair none`. The grader fails a named
pair, a section the reader said nothing about or said adds nothing new, a
missing `pair` line (silence is not "no repeats"), and an unnamed reader. It
cannot prove the reader was fresh. Run: `./read-sections.sh <url> out/` then
`./check-section-read.sh out/ answers.tsv`.

**blind-read.sh** + **check-blind-read.sh** — can somebody who has never seen
the feature list say what each scene shows? A build reported "I spot-read the
KDS, loyalty, and fraud receipts myself — each one answers 'what am I looking
at' in under a second", and the founder's next message was "i still dk what is
going on". The builder cannot assess its own scene: it knows what the scene is
for, so it can always see it there. This is the repo's own rule that the judge
of done is not the writer, applied to pictures.

`blind-read.sh` shoots each cell cropped to itself (a caption two inches away is
the answer) at an arbitrary point in its loop, and writes `shots/`,
`questions.txt` for the reader, and `key.tsv` withheld from them.
`check-blind-read.sh` grades the answers: an answer passes when it contains one
of that visual's `accept` words and none of its `reject` words. **The key is
graded before the reader**, because a loose key certifies nothing — fewer than
two accept words fails, and an accept word shared by two visuals fails, since a
word that identifies two scenes identifies neither (which is the "they all look
the same" finding, caught in the key instead of after 26 builds). A visual with
no answer fails rather than being skipped; answers for visuals outside the key
void the reading; an unnamed reader fails.

What it cannot check is that the reader was blind — no shell script can tell a
fresh agent's answer from the builder's own. The boundary is stated instead of
papered over: the answers file must name its reader, and the skill's dispatch
rule says who may be one. Run: `./blind-read.sh br.json out/` then
`./check-blind-read.sh out/ answers.tsv`.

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
built from, which is the whole an earlier project failure.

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

**check-page-plan.sh** — does each section's SHAPE match what its items are to
each other? A founder reviewing a finished home page said the layout "isn't
intentional or doesn't make sense for a user", and was right in a way no other
gate could see: every section was a label, a heading and a white card, whatever
was inside it — four independent symptoms, a three-step mechanism, a five-module
catalogue, a two-plan comparison. One shape doing every job. Measured, that page
ran nine distinct skeletons across ten sections while five of them wore an
identical costume: monotonous in treatment, incoherent in structure. Twice the
shape contradicted the copy, most plainly in a section headed *"Five pieces.
Start with one."* that rendered as 01–05 stacked in order. A section's shape is a
**claim** about how its items relate, so the plan states the relation — `set`,
`sequence`, `comparison`, `dominant`, `single` — and the gate checks the page
against it: a sequence must show an order signal (ordinals or arrows), a set must
not, a comparison may not render in one column, a single claim may not have three
repeated items beside it, declared and rendered item counts must agree, every row
needs a recorded `why`, and two sections of DIFFERENT relation may not render the
same skeleton — the "one layout doing every job" failure, measured. Every row
also names the dissection record its shape was **measured from**, and the gate
checks that file is on disk; `"none"` is allowed only with a `sourceWhy`, so
"built without a reference" is a stated decision rather than a blank. That rule
came from a footer: `footer.design` was named in SKILL.md from the start but had
no row in `build-sources.md` and no records behind it —
`references/dissections/` held 12 `*.nav.*` and **zero** `*.footer.*` — so "use
the footer library for reference" resolved to browsing and building from memory,
and the footer that shipped had a 216px wordmark (7.7× anything else in it, the
loudest element on an 11,144px page), three content-width link columns of
178/82/47px, a column holding one link, and a 0px gap between links. Every
number a browser default. A gallery with no dissections behind it is not a
library, and this field is what says so at build time. **It ships no
shapes.** The relation vocabulary transfers between clients; the shapes come from
each project's own dissected references, so two companies reach different answers
for the same relation. Run with no `plan` and it prints a scaffold measured off
the page — label, item count and a blank relation per section — so the plan is
written against what renders rather than from memory; that run fails on purpose,
a scaffold is not a plan. The dominant-skeleton share is REPORTED, never failed
on: no ceiling for it has been measured, and an invented threshold is the thing
this harness exists to stop. Run: `./check-page-plan.sh page-plan.json` with
`{ "url", "plan": [{ "label", "items", "relation", "shape", "why", "source",
"sourceWhy"?, "itemSelector"? }], "dissectionsDir"?, "width"?,
"minSectionHeight"? }`. The item count is measured
as the largest set of same-shaped siblings, which is right for a stack of tiles
and wrong for a two-column comparison whose columns each hold five rows — there
it counts the rows, so such a row names its items with `itemSelector`.
Template: `templates/page-plan.md`.

**check-forbids.sh** — does the page break anything this project already decided
never ships? Every style guide ends with a Forbids section, and it is prose, so
nothing reads it. On an earlier project the founder said the full-width hairline made the
brand look cheap; the build removed one instance and not the class, and the same
complaint had to be made three times. The same week a prototype introduced a
fourth visual device family that the guide's own surface-family law forbids, and
that was caught by eye too. A forbid is cheap to write once and free to check
forever — the founder's corrections stop evaporating into a chat log the moment
they become entries. **This gate ships three KINDS of check and not one rule.**
It does not know what a hairline, a card, a halo or a camera frame is: `absent`
(nothing matches a selector), `geometry` (nothing matches a measured SHAPE — a
width fraction and a height range, as an element's own box or as a border on one,
which is how "no full-width hairline" is expressed without the harness learning
what a hairline is), and `declared` (everything matching a selector carries an
attribute whose value is in an allowed set — how "only these three device
families" becomes checkable). `absent` deliberately ignores visibility: a
retired class left in the markup is the rule waiting to come back the next time
somebody styles it, which is exactly how that hairline returned twice. Each
entry carries the project's own `reason`,
printed on a hit, so the report reads back the decision instead of a code. A
malformed entry FAILS rather than being skipped quietly, because a rule nobody
ran is a rule nobody has; so does a `declared` selector that matched nothing, an
empty list, and a page with almost nothing on it. Run:
`./check-forbids.sh forbids.json` with `{ "url", "forbids": [{ "name", "reason",
"kind", … }] }`. Worked example: `templates/gate-configs/forbids.json`.

**init-client.sh** + **preflight-build.sh** — the two scripts that make the
other thirty do anything. "Gate configs copied into the client tree as `gates/`
on day one" sat in the stage-6 checklist as prose for weeks. Altair ran none of
its gates for six days because the folder did not exist. An earlier project went the
whole way to a finished, founder-rejected home page with all 32 scripts
vendored in its repo, no `gates/` directory, and not one gate ever run against
the page — built by eye in parallel with a harness nobody pointed at it, the
last commits reading "containment pass — clean cards, tighter rows" and "footer
on the savor pattern". A checklist item that creates a folder is a script, and
a gate nobody is forced to run is a gate that does not exist.

`init-client.sh <client-dir> [base-url]` writes `brand/` from the templates and
`gates/` from the worked configs. It never overwrites: anything already there
is kept and reported. Crucially it **empties every client-specific list on the
way in** — the forbid entries, the page plan, the token sheets, the banned
copy, the candidates — so the fresh tree's gates FAIL until filled, which is
correct: an empty forbid list forbids nothing and a plan with no rows grades
nothing, and both say so. A config that passed on arrival would be kuote's
rules wearing another client's name, the same leak as a hex carried between
projects. It also writes `gates/precommit.txt` with the static gates for
`install-gate-hook.sh`.

`preflight-build.sh <client-dir> [url ...]` is the stage-5/6 counterpart of
`preflight-candidates.sh`: it runs every gate that has a config, prints one
table, dumps the output of each failure, and exits non-zero on any. A missing
`gates/` directory fails immediately and names the fix. A gate that does not
apply to this client is removed by DELETING its config — an explicit act,
visible in the diff — never by leaving it unconfigured; a config present but
unfilled fails. Zero gates run is a FAIL, not a pass. Gates with no selftest
fixture are labelled **UNPROVEN** in the table so a PASS from one is not
mistaken for evidence. `composition.json` is skipped here because stage 2 owns
it.

**install-skill.sh** — `check-skill-sync.sh` could tell you four copies of a
skill had diverged; it could not give you a fifth. Every repo carrying this
harness got it from somebody running `cp -R` by hand, which is precisely how
micro-ui split into four different skills with the same name, each holding
rules the others lacked, reconciled by hand on 10 Dec 2026 and drifted again
within hours. A vendoring step only a human performs is a vendoring step that
drifts. `install-skill.sh <target-repo> [skill]` copies the skill, links
`.claude/skills/<name>` at it (the repo convention: that path is ALWAYS the
symlink, and a real directory there fails loudly as the inversion it is),
records provenance, then **runs check-skill-sync.sh and refuses to report
success if the copy does not verify**. The measured library travels with it —
`references/dissections/` is the point of the thing, so the next project starts
further along than the last; a copy without it is a harness with nothing to
build FROM. It never deletes in the target: files there and not here are
reported as drift and left alone, `--prune` removes them. Provenance is written
*beside* the tree, not inside it — the first version wrote
`<skill>/.vendored-from` and the sync check correctly called the fresh install
drift, and excluding it would have carved a special case into the one
instrument whose value is having none.

**stage-gate.sh** — the seven stages have been ordered since the skill was
written ("no page before the guide, no guide before a measured direction") and
the ordering lived entirely in prose, so it got skipped: an earlier project shipped
routes before a page plan existed, and Altair showed four rounds of candidates
before any had composition masters ("basic and amateur", four times). Both were
one move — starting a stage whose input had never been produced. Prose cannot
refuse. `stage-gate.sh <client-dir>` reports where a tree stands and names the
next allowed step; with a stage number it exits non-zero if that stage's inputs
are not on disk, so it can sit in front of the work. Two subtleties it earned
the hard way. **A marker cannot tell a filled file from the form it was printed
on:** the first version grepped for `PICKED`, the Gaps heading and placeholder
tokens, and called a tree of untouched templates DONE at stages 0, 2 and 3,
because the templates carry those markers as their own examples — so `written()`
now means *differs from the template it came from*, which has nothing to guess.
And **entry artifacts block their own stage:** the page plan and `gates/` are
written at the START of stage 5, so checking only stages 0..N-1 let an empty
page plan answer "yes, the build may start". It reports existence only, and says
so — that every stage is present does not mean any of it is good, and the judge
of done is never the writer.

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
terminal buys nothing (every an earlier project detector call ended `| grep -v crea…`).
A finding must be fixed, or falsified with the finding verbatim, a reason, and
an **artifact on disk** — a crop, a measured number. It refuses a record over
an hour old, and fails on more than three open findings at once. Run:
`./detect.sh <client-dir> <file-or-url>…` then
`./check-falsifications.sh <client-dir>`.

**check-skill-sync.sh** — are the vendored copies of a skill actually the same
skill? `micro-ui` had split into four copies with the same name, each holding
rules the others lacked, so "are we even using the correct skill?" could not be
answered without reading all four; reconciled by hand, they drifted again within
hours. Both sides are canonicalised through prettier with one shared config and
then diffed, because formatting cannot be normalised by hand — re-wrapping ADDS
trailing commas, semicolons and JSX parentheses, and a sed-based version of this
kept reporting formatting as content until it would have been ignored. Markdown,
where the rules live, canonicalises exactly; a deliberately expanded object
literal still reports as a difference (prettier's `objectWrap` arrived in 3.5,
this repo is on 3.4.2), which errs toward asking someone to look. Fails on a
file present in only one copy, and on comparing nothing at all. Run:
`./check-skill-sync.sh <skill> <canonical-repo> <other-repo>…`

**install-gate-hook.sh** — installs the pre-commit gate in a client repo, so a
red check stops the work instead of printing. Runs the ledger plus anything in
`gates/precommit.txt` (static gates only — the browser gates take minutes and
belong to stage 6). Run: `./install-gate-hook.sh <client-repo>`.

## Run isolation (added 2026-12-10, an earlier project)

`verify-build.sh` runs back-to-back can smear state through `~/.dev-browser/tmp`
— observed as one page reporting another page's exact gap signature, and as
phantom mobile H-SCROLL failures immediately after a prettier write. Before
acting on a surprising failure from a batch loop, re-run that page alone; the
isolated result is the real one. The fix the instrument still owes: write
per-run output files (keyed by slug) instead of the shared verify-out.json.

## The stage 2 reference sheet — added 10 Dec 2026

`build-reference-sheet.sh <config.json>` renders the pick page: a full-page crop
per site with its measured grammar beside it, and a link to the live page. Real
sites cannot be put in an iframe — most send `X-Frame-Options` — so the sheet
shows crops, which is also what makes two rows comparable at a glance.

It is a gate as much as a renderer, and it refuses a sheet that is not
deliberately composed: no rows at all, a row with no stated reason, a row whose
role is not `peer | ceiling | anti`, a sheet of one role, a `ruledOut` entry
naming no constraint, and — the earlier project failure exactly — **a row with the
paint measured and no skeleton**. Paint alone licenses ground, face and weights;
only a `.comp.json` licenses a layout decision.

`--check-only` grades the config and stops before any page load. It prints
`config ok`, never `VERDICT: PASS`: a config that parses is not a sheet, and a
gate that says PASS about what it never looked at is the failure four other
gates were carrying until this week.

**Why the sheet exists at all.** Stage 2 used to ask the founder for two
adjectives, invent two or three whole pages from them, and have the founder pick
one of those. Two words are not enough to design a page from, so the gap got
filled by association — a product that watches a dining room was given a
restaurant menu and a newspaper — and three pages built in a hurry came out as
one skeleton repainted. The pick now happens before anything is built, against
real shipped sites, so output quality is bounded by the reference rather than by
what an agent invents from a mood.

**check-section-manifest.sh** — the section-build provenance gate. `references/
section-build.md` says to dissect a measured reference per section and match BOTH
its layout AND its motion; that was prose an agent could skip. This makes the loop
leave a trace: `brand/section-manifest.md`, one row per built section (slot · source
id · scroll-kind · motion-matched · contrast). The gate FAILS on any blank / `TODO`
/ `?` cell, so a section can't ship without recording where it came from and that its
motion was matched. Header-only (nothing built yet) passes, so it doesn't block
stages 0-4. Static + fast → it's in the default `gates/precommit.txt` (init-client.sh)
and runs in the pre-commit hook. It proves provenance was recorded, not that the DOM
matches it — `check-page-plan.sh` grades the built shapes and `check-clone-motion.js`
proves the motion actually runs; this is the third leg. Run:
`./check-section-manifest.sh <client-dir>`.
