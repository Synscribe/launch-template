# pageloop.ai — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`pageloop-ai.choreo.json`. Build in `pageloop-ai.json`. The act-by-act numbers
below come from a second pass driving the page by hand at 300px steps with the
consent dialog dismissed, reading computed transforms at 15 depths.

**21.1 screens (18985px, content 19885). 420 layers tagged, 215 move.**
Window-scrolled.

## Two acts, and the second is the product

```
div.sticky.top-0                     2268px   2.5 screens   top:0
div.sticky.top-0                     7380px   8.2 screens   top:0     <-- the feature act
div.sticky.top-[max(calc(...))]       489px   0.5 screens   top:240px
```

2.5 screens to state the problem and name the product; **8.2 screens to show the
product doing four jobs**. The ratio is the argument.

## Act 1 — scatter, converge, split

Three measured stages inside 2268px.

**Scatter.** Five panels enter at `scale 0.85`, spread across the full frame.
They are not decoration — each is a legible artifact of the problem:

```
div.invisible.absolute  335×106  x=77    "Refresh the help center  DOC-112  Due Overdue → Next sprint"
div.invisible.absolute  335×85   x=587   "Claude skill /update-docs  Manual  Last run 3 Weeks ago"
div.invisible.absolute  335×81   x=1025  "Dana Silva  #docs  Need help updating docs for the last…"
div.invisible.absolute  335×103  x=882   "Support bot  Rated 'That did not help.'  Answered from an…"
div.invisible.absolute  334×85   x=238   "Needs docs  7 features merged today  Oldest waiting 26 d…"
```

Instrument agrees: `scale 0.73–0.85 → 1.00 · fade 0→1 · moveY 1031–1168px ·
moveX 77 / 208 / 557 / 852 / 995px`. Five surfaces, one complaint — the
skydive "four panels that agree on one fact" move, used for a *problem* instead
of a proof.

**Converge.** Six release chips ride thin SVG curves down into a single point:

```
div.absolute.top-0  242×35  "v4.14  Shipped  New billing page"
                    231×35  "v4.15  Shipped  SSO for teams"
                    219×35  "v4.16  Shipped  Usage alerts"
                    213×35  "v4.17  Shipped  CSV export"
                    211×35  "v4.18  Shipped  Dark mode"
                    199×35  "v4.19  Shipped  Audit log"

path.[vector-effect:non-scaling-stroke].stroke-[1.25]
    fade 0.01→1 · 0.02→1 · 0.10→1 · 0.27→1 · 0.36→1 · 0.61→1 · 0.84→1
g   moveY 2203px   (the whole bundle)
```

Watched: a fan of hairlines from the top edge narrows into one vertical blue
stroke. `vector-effect: non-scaling-stroke` holds the line at 1.25px no matter
what the group is scaled to — that is why the fan stays hairline-fine while it
collapses. The opacity ladder (0.01 … 0.84 → 1) is what reads as the lines
arriving in sequence rather than all at once.

**Split — the clearance move.** At the convergence point the lockup assembles,
then parts to make room for the product:

```
h2 "Introducing"   x 476 → 205      −271px
h2 "Pageloop"      x 753 → 1038     +285px      → 556px of centre cleared
logo mark 42×37 at x=699   opacity 1 → 0, scale 1.00 → 0.85
div.absolute.origin-top-left  965×622 layout  scale 0.7037  transform-origin: top left
```

The two halves of the wordmark walk outward by 271px and 285px — near-symmetric,
not exactly — and the mark that was between them **dissolves as the gap opens**.
The product UI (an Inbox with 12 open / 3 assigned / 1 resolved) rises into the
cleared 556px at a flat `scale(0.7037)` from a top-left origin. Instrument reads
the wrapper as `scale 0.72 → 1.00`.

This is the cleanest "clear space for the visual" in the library: the brand name
is literally pushed aside by the thing it names.

## Act 2 — the columns travel, the visual does not

Three columns, four beats, 7380px. Measured translateY on every panel:

```
side columns   8 × div.absolute.inset-x-0   415×899
    step +908px per beat,  range +908 → −908   (1816px of travel each)

centre stack   4 × div.absolute.top-0       477×899
    stacked at a 26px pitch:  ty 0 / 26 / 52 / 78
    whole stack drifts  +78 → −78  across the entire 7380px act
    wrapper at scale 0.9932
```

**908px of reading-column travel per 26px of visual travel — a ratio of 34.9×.**
The left title and the right sentence each advance one full viewport per beat;
the product frame is effectively nailed to the screen and only swaps what is
inside it. titan's parallax was 2.2×; this is the same idea taken to its limit,
and it is why the demo never feels like it is being scrolled past.

The four centre payloads, in order, are four steps of **one** job:

| beat | left (yellow isometric object + title) | centre payload | right |
|---|---|---|---|
| 1 | highlighter bar · "Tracks releases automatically and on command" | `Reading app-frontend#1012 · 9 files…` → `Pulled from Slack & Github` → `New feature release detected`, skeleton bars, a yellow wire down to an **empty** card | "Connect your codebase, tickets, Slack and Linear. Or tag @pageloop." + quote, Lauren Ford, Air |
| 2 | L-block · "Thinks like a technical writer" | `Update 3 articles   PR #812` · `Add a new article ✓` · `Add a link ✓` · an **empty dashed slot** · `Checking 21 more articles…` + spinner | "Handles text and screenshots…" + `+900%` / `~70%` |
| 3 | plus-block · "Review and publish from anywhere" | `Editor | MCP | Git` tabs · `Updated to Priya's v4. 3 kept · 1 already published · 1 nee…` · a doc with a red strikethrough line and a green replacement · a blue **Publish** split-button with the cursor on its chevron | "Publish from the WYSIWYG editor, MCP, or Git." |
| 4 | — · "Collaborate with your team and Pageloop" | `Sources +3` · `+ Assign` · `Contradicting cre…` | "Assign, comment and send docs for r…" |

Read → detect → write → publish → collaborate. The held frame is not showing
four features; it is showing one pipeline advancing.

Four beats over 7380px is **1845px (2.05 screens) per beat** — back inside the
2–4 screen band at the beat level, even though the act is 8.2 screens.

## The visual wears a selection frame

```
hairline bounding box  504,254 → 937,645
four 5×5 blue corner handles at its corners
```

Every centre payload is drawn inside a Figma-style selection frame. The product
screenshot is deliberately presented as **an object under edit**, not as a
screenshot. It is the one device on the page that tells you the thing you are
looking at is still being made — which is the product's whole pitch.

## Deliberately illegible, and deliberately unfinished

- Grey skeleton bars stand in for body copy inside every payload (3–4 bars per
  card). Only the labels read: `Keyboard shortcuts`, `New feature release
  detected`, `Add a link`.
- Every payload carries **one empty slot** — an empty card, a dashed row — and
  **one in-progress line** (`Checking 21 more articles…` with a spinner,
  `Reading app-frontend#1012 · 9 files…`). The visual is always mid-task.
- The diff is the exception and is fully legible both ways: red struck
  `Press ? anywhere to see the full list.` above green
  `Press ? anywhere to see the full list, including the new Settings shortcut.`

## The object language

Yellow extruded isometric blocks on a faint isometric grid — a highlighter bar, an
L-block, a plus — one per beat in the left column. The security section swaps
them for line-drawn **SOC 2 Type II** and **GDPR** coins (embossed, in
three-quarter view) with blue cubes dropped on the same grid. Flat UI panels for
the product; solid 3D objects for the claims about the product.

## Frost

```
blur(4px) | bg rgba(255,255,255,.01) | border 0 rgba(255,255,255,.2)
          | radius 0 | no shadow
```

One recipe, used once. Essentially a 1% veil — it separates by blur alone.

## Micro layer (from the build dissection)

`opacity, transform | 0.9s, 1.1s | cubic-bezier(.22,1,.36,1)` ×**130**. Nearly a
second, on the same curve as every other site in this library. Also
`cw-ch-in 0.6s cubic-bezier(.65,0,.35,1)` — a per-character 3D flip
(`perspective(500px) translateZ(-0.4em) rotateX(-90deg)`) on the rotating hero
word.

## Worth stealing

- **Push the brand name aside to make room for the product.** ±271/285px of
  outward travel on the two halves of a wordmark, with the logo mark dissolving
  into the gap it opens.
- **Travel the prose, hold the visual.** 908px per beat on the reading columns
  against 26px on the demo — 34.9×. Stack the payloads at a small pitch and swap
  by z/opacity, not by moving the frame.
- **One pipeline, four payloads** beats four unrelated feature shots. Read →
  detect → write → publish, in one frame.
- **Draw the product visual inside a selection frame** when the pitch is that the
  thing is still being authored.
- Leave one empty slot and one spinner in every payload. "Mid-task" is a
  stronger claim than "done".
- `vector-effect: non-scaling-stroke` keeps a converging line fan hairline at
  any scale; stagger the arrival with an opacity ladder (0.01 … 0.84 → 1), not
  with delays.
