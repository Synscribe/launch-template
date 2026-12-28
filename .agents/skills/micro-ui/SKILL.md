---
name: micro-ui
description: >
  Build the small product visuals that sit beside feature copy in this Next.js project — live,
  looping React components by default, and generated images when the output has to be a file.
  Use for a whole feature set turned into one unique visual per feature, feature
  illustrations, micro UI cards, capability visuals, product mockups, use-case
  graphics, Open Graph images, route-local animation, reveal sequences, micro-interactions, and
  motion audits. Triggers on: micro ui, feature visual, feature card, marketing card, product
  shot, feature illustration, illustrate this feature, animated feature graphic, animated hero,
  OG image, social image, launch asset, launch image, visual inventory. Preserve the project's
  design tokens, server-rendering boundary, visual-ID mapping, reduced-motion fallback,
  accessibility, and launch checks.
---

# Micro UI

Build a small piece of product UI that demonstrates one feature. The default output is a **live
React component that loops**: motion is usually the point, because a static picture of a
dashboard says "we have a dashboard", while a number climbing and a feed streaming says "this
thing is running right now".

That default is not the only output. Some briefs need a file — a share card, a social preview, an
asset for a surface that cannot run JavaScript — and those paths are first-class here.

Keep the result in the route or image implementation that consumes it. This project has one
intentional environment-gated inventory at `/dev/visuals`; register reusable work through its
existing bounded source map instead of starting a public catalog or a second registry.

## Use this skill, or `product-mock`?

Read this before anything else.

| You need | Skill |
|---|---|
| What a feature visual is MADE of — panel density, hierarchy, radius, the measured depth, shadow and frost recipes, which ground it sits on | `product-mock` |
| What each scene in a set DEPICTS, and how it is composed | `product-mock` |
| The page's **visual language** — palette, type scale, ground, paper | `product-mock` |
| A photographic ground, treated with a shader | `product-mock` |
| Scroll-linked choreography — a pinned act, a scrubbed timeline across sections | `product-mock` |
| A pattern measured off a real site | `product-mock` + `scripts/dissect-site.sh` |
| Turning an **approved** design into a component in the app — the shared `_kit`, the stage wrapper, its loop | `micro-ui` |
| The visual-id registry, so one feature resolves to one visual everywhere it appears | `micro-ui` |
| Reduced-motion fallback, OG images, launch-asset output | `micro-ui` |

**The split is design, then build — not object versus page.** It used to say
object versus page, and that is exactly what failed: a 26-visual set was
designed entirely inside `micro-ui`, which carries no measured depth material,
and the founder's verdict was that the scenes were diagram-grade — "chips and
dots where there should be product" (2026-12-11). `micro-ui` can build any
visual well and cannot tell you what it should look like. The measured recipes
live in `product-mock`, so the grammar is decided there first.

The stacks differ accordingly, and that is the real tell:

- **`micro-ui` → framer-motion + `_kit`.** Self-contained components, each on its
  own 7–9s loop, independent of where the page is scrolled.
- **`product-mock` → GSAP ScrollTrigger (+ WebGL grounds).** Motion driven by
  scroll position, pinned sections, one scrubbed timeline owning several screens.

If a visual needs to know the scroll position, it belongs to `product-mock`. If
it loops happily in a 400px box regardless of the page, `micro-ui` builds it —
once `product-mock` has settled what it is made of.

## Choose the output first

Use the smallest durable format:

1. **Looping React component** for a feature visual that sits beside marketing copy. This is the
   default. Build it on the motion kit described below.
2. **Route-native React/CSS** for a visible page feature that does not need a loop, and for
   page-level motion — reveals, ambient background, micro-interactions. Start in that route's
   `_components` folder.
3. **Next.js `ImageResponse`** for Open Graph or other generated social images.
4. **Browser-exported React frame** for launch, marketplace, deck, or campaign assets that
   should reuse the real site visuals. Follow `references/launch-assets.md`.
5. **Project-owned SVG** only when a reusable static asset is genuinely needed outside React.
6. **Raster generation** only when the brief needs photographic, painterly, or textured artwork
   that code cannot express well.

Do not create a standalone HTML demo, add Satori directly, or install a graphics dependency when
the existing Next.js stack can render the result.

## The stage contract

A set reads as a family because every visual shares ONE stage, and the stage is owned in ONE place.

- **The stage** is the backdrop and frame every visual sits on: the ground (photo, wash, or plain surface), its corner radius, its surround padding, its shadow. It comes from the client's brand guideline (its ground/photography section), not from taste. Decide it once per client, build it into the shared frame/wrapper that every visual renders through, and never anywhere else.
- **A visual never draws its own stage.** A mode varies what sits ON the stage — a window, a document, a grid — never the stage itself.
- **A host never wraps the framed visual in a tray of its own** (card, padded well, painted box). The staged visual arrives as a finished card; a second frame around it is a defect, not a presentation choice.
- **The stage is a fixed box.** One width and one height for the whole set, decided up front; shorter content centres, and no animation beat may change the box. Twelve stages that each hug their content are twelve different objects again — and a stage that breathes with its loop fails the same way. Enforce it with a measured check (equal rects across the set, sampled at two beats), not by eye.
- **Whatever sits on the stage is an opaque, lifted surface.** A flat borderless composition that read as "editorial" on a paper page has no surface on a photographic ground — its text floats on the image. If the stage carries photography, every root is a solid card.
- **A host that scales the stage must fill its column with it.** Pick the scale factor from the host's column width (zoom ≈ columnWidth / stageWidth), keep columnWidth/zoom at or under the stage's width cap (over the cap the stage centres short of the host's text edge, which the founder reads as thick ugly padding), give the scaling wrapper an explicit width:100% (shrink-to-fit renders each visual a different width), and add no host padding. The check is measured: the stage's inset from the host's edge equals the text's inset, per side.

**If the stage carries a photographic ground, it comes from the product's own
`Ground` component** — the same component, and the same image, the live page
uses. A set has two honest options and no third: the real ground, or the flat
inset with no ground at all.

**Never approximate a ground with a gradient and noise.** That is the defect
behind the `ams-connectors` visual: a soft vertical wash standing in for a
landscape. kuote's `Ground.tsx` names the failure in its own guard —

> below the minimum a landscape stops reading as a place and becomes a coloured smear,
> which is worse than no ground at all. Falling back to the flat inset is the correct
> outcome, not a failure.

So there is a **minimum size** below which the ground is dropped
(`BRAND.ground.minPx`). Dropping it is correct. Faking it is not, and a faked
wash is what makes an otherwise sound visual read as unpolished beside the real
page.

Why this section exists: a 12-visual set shipped where one visual composed its own photo ground (so eleven were flat and one floated — no family), and every host wrapped visuals in its own padded tray (so the one that floated had a double border). Both defects were this contract missing, not bad taste. **Before building any set, look at the before/after pair in `references/stage-contract.md`** — every one of those twelve decisions was defensible alone; the failure is only visible at set level, so judge the set.

## Before you build

### 1. Find the house style — do not invent one

The point of this skill is that a whole set feels like one system, and that the
system looks native to _this_ brand. Two things to establish before writing code:

**Is there already a kit here?** If so, extend it rather than starting over.

```bash
ls src/components/visuals/visuals/_kit.tsx \
   src/components/visuals/visuals/brand.ts 2>/dev/null
```

**What is this brand's CHARACTER?** It is not only the palette. `brand.ts` is
the one file the kit reads, and it must carry every variable that makes a
client look like itself:

| Field | Why it is brand-coupled, not universal |
|---|---|
| `accents`, `ink`, `line`… | the palette — necessary, never sufficient |
| `type` | an editorial brand runs 60→12px; an interface-only scale reads as a different company |
| `plate.radius` | 7px and 16px are different products |
| `plate.shadow` | warm-black vs neutral grey is a whole temperature |
| `ground` | **does this client put treated photography inside its frames?** |
| `density` | the padding rhythm the page already uses |

> **The mistake this table exists to stop.** An earlier version of this skill
> said "colour is the only brand-coupled part of the kit". Following it produced
> visuals that shared a client's hexes and nothing else: the page carried six
> photographic layers and ran 60→12px, the visuals carried zero and ran 15→9px.
> Same palette, different company. A brand is not a palette.

**Client build with no `brand/style-guide.md` or no `brand/visual-families.md`:
stop.** Tell the user to run the design harness (`product-mock`) through stage 3
first, and build nothing until both files exist. The template's own demo visuals
are exempt.

**If `product-mock` has produced a page for this client, open it before you
build anything** and name its grammar out loud — the type range, the radius, the
shadow temperature, and above all whether photographs sit inside its frames.
Carry that into `brand.ts`. An object that does not belong to its page is worse
than a plain one, because it looks like it was bought in.

Never pick a hex, a radius or a type size the project does not already use.

```bash
grep -n "^\s*--" src/app/globals.css | head -60   # semantic tokens
ls src/components/visuals/                          # shared visual sources
```

Then look at the actual homepage — the token block lists what exists, the pages
show what is _used_, and the visuals have to sit next to it.

Read as well:

- the consuming route and its content source;
- the closest existing visual component;
- **`references/motion-contract.md` FIRST for anything that moves** — the four
  timing laws and why the kit's parked numbers are not a client's numbers;
- **`references/examples/_surface.tsx` for composition** — copy it beside
  `_kit.tsx`. `_kit.tsx` alone can only express a bordered plate with stacked
  rows; `_surface.tsx` adds the window, the floating card, the photographic
  ground, the field row and the connector;
- `references/motion-system.md` for the kit's API and its default timings;
- `references/motion-patterns.md` to pick a motion pattern;
- `references/visual-modes.md` to name the visual's **job** (choose this first);
- `references/illustration-modes.md` for the 24 **techniques** that render that
  job — pick the job, then the technique, never the other way round;
- `references/project-boundaries.md` for this template's file and verification rules;
- **at least one** example in `references/examples/` before writing code.

For launch or marketplace images, also read `references/launch-assets.md` before changing the
gallery or exporter.

Built libraries in this repo. Open the one that fits before writing a visual from scratch:

| You need | Open |
|---|---|
| A composition to start from | `artifacts/micro-ui-library/index.html` (the `.mjs` examples, rendered side by side) |
| The measured geometry behind a composition | `references/composition-vocabulary.md` |
| An interaction mechanic as a loop (card swap, gauge, rolling counter, toast stack) | `artifacts/bencho-bench/` (six loops, running from `references/examples/`) |
| An interactive block to adapt (checklist, slide to confirm, 22 in all) | `artifacts/bencho-clones/` (token contract in `CLONES.md`) |
| A measured feature grammar as a reusable part (ring, held frame, accretion) | `artifacts/feature-visual-kit/` |
| A header, footer or scroll animation | not this skill: `product-mock` owns `artifacts/nav-library`, `artifacts/footer-library` and `artifacts/annnimate-bench` |

**Porting to a new company or repo: read `references/brand-adoption.md` first.**

## Choosing the composition

`_kit.tsx` has one shape: a plate with rows. Every visual built on it alone
comes out as a box with rows whatever the feature does — and every attempt to
fix that looks like it should be colour, type or chrome, because those are the
only knobs on offer. Four rebuild rounds went that way before anyone noticed
the composition was out of reach.

**Pick the composition from where the work actually happens**, not from what
looks good:

| If the work happens… | Use | Because |
|---|---|---|
| in someone else's web page (a portal, a third-party tool) | `WindowChrome` | chrome is a factual claim about where the user is |
| on the client's own product surface | `Card` | it is their app, not someone else's window |
| in a document — a PDF, a form, a generated file | a page edge, no chrome | browser chrome would be a lie |
| across a list of items with per-item state | rows in a `Card` | an inventory, not a diagram |
| genuinely one thing reaching many | `Connectors` | and ONLY then — see below |

**`Connectors` is not a default.** It was nearly applied to three unrelated
features because two reference visuals happened to use it. Measuring one
example and generalising it into the whole grammar is the failure mode this
table exists to stop — the same reference set's other pages use no connectors
at all.

**Adjacent visuals must differ structurally**, not just in content: container
shape, element count and motion signature. Three features rendered as three
variants of one shape read as one visual repeated, however carefully each is
coloured.

**A device family is a FAITHFUL frame, never an invented silhouette.** When the
object is a phone or tablet, draw the real device. For iPhone: aspect **1 : 2.16**,
screen radius ≈ **0.14 × width**, a thin uniform bezel, the Dynamic Island, a
status row, the home indicator — content top-anchored like a real app screen
(empty screen space below is realistic and fine). A squashed rounded rectangle
reads as bought-in; it was rejected by name on the Peekshifts phone family
(2026-12). Build the frame as live DOM to those proportions, or use a real device
asset.

### Three levels, and only one of them must vary

Three mode vocabularies have accumulated here, from three lineages, and
conflating them is how a set of 26 visuals came out as 26 of the same picture.
They are not rivals — they sit at different grains:

- **Job** — `references/visual-modes.md`, 8 entries. What the visual must
  communicate: a decision flow, an inventory, a release gate, a metric snapshot.
  Universal, and two features sharing a job is normal and fine.
- **Family** — **per client, 4–6 of them, chosen once and written down.** The
  handful of registers this product's own visuals are allowed to occupy, each
  named as **the object the visual physically is** — a real phone, a dark
  kitchen screen, a printed receipt, the room itself, a dashboard panel. Naming
  the object rather than a mood is what makes the level testable: two scenes in
  different families cannot be mistaken for each other, because they are not the
  same kind of thing. Families are derived from what the product actually is, so
  they do not transfer: a product whose cameras watch a dining room earned a
  camera's-eye family that means nothing to a payroll tool. They are agreed with
  the founder at `product-mock` stage 3 and recorded in the client's own
  `brand/visual-families.md` — read that file, do not invent a set here. Two
  batches invented their own mid-build (six "modes", then five "surface
  families") and the taxonomy had to be reconciled twice.
  **The relevance law:** the surface must be the object the feature actually
  lives on. A receipt only for what prints, a phone only for what arrives on a
  phone, a dashboard only for a view somebody opens. A feature wearing a family
  it does not belong to is a costume and reads as one.
- **Structure** — `references/illustration-modes.md`, 24 entries. How a single
  visual is depicted: stacked layers, a device frame, a node tree, scattered
  documents. Universal. **This is the axis that must never repeat inside a
  set**, because it is the one the eye reads as "these are different pictures".

Pick the job, place the feature in a family, then pick a structure no sibling in
the set is using.

**Why a family level exists at all.** Without it, every visual in a set is drawn
from the same 24 structures with no sense of register, and the set converges on
whichever structure is most generally useful — a panel with rows. The family is
what makes a camera-fed feature refuse a panel outright. It is also the level
the founder actually reacts to, so it is the level worth agreeing before a batch
is built rather than after.

### The selection process

1. Read all features in the set first
2. For each feature, brainstorm **3 candidate structures** (not 1). Most features can be illustrated multiple ways.
3. Assign structures across the full set to maximize structural variety:
   - Mix card structures, floating structures, device frames, and standalone structures
   - Avoid clustering similar container types (e.g., don't make 4 out of 5 all card-based)
   - If two features could use the same structure, pick the one where it fits best and find a different structure for the other
4. Never repeat the same structure twice in a feature set

### Mode diversity rules

- **Mini Product UI (structure 1) is the fallback, not the default.** Only use it when no other mode fits. Max 1 per set of 5.
- **Prefer structures that have a worked example.** The `.mjs` files in `references/examples/` are composition references, not build targets — this skill builds React now — but a structure with no example (Bar Chart, Line Graph, Physical Object, Avatar Stack, Table, 3D Abstract) has no reference for what good looks like and tends to come out generic.
- **Prefer specific structures over generic ones.** A feature about "document parsing" could be Mini Product UI with a table, OR Scattered Documents with floating chips, OR Text with Inline Highlights showing extracted entities. Pick the one that's most visually distinctive from the rest of the set.
- **Think about container variety.** A good set of 5 might have: 1 floating, 1 card, 1 device frame, 1 floating, 1 card — not 5 cards.
- **Every feature can work with multiple structures.** "Filing with CBP" could be Node Tree (flow), Numbered Steps (process), Device Frame (product shot), or Physical Object (government form). Don't take the first match.

### Matching hints (use as starting points, not rigid rules)

| Feature concept            | Strong candidates                                       | Also consider                       |
| -------------------------- | ------------------------------------------------------- | ----------------------------------- |
| Document processing        | Scattered Documents, Stacked Layers, Prism / Refraction | Text with Inline Highlights, Table  |
| Integrations / connections | Icon Grid, Node Tree, Honeycomb Grid                    | Device Frame (showing connected UI) |
| Team / users / roles       | Avatar Stack, Profile Card                              | Table, Chat Bubble                  |
| Metrics / analytics        | Bar Chart, KPI Stat Boxes, Line Graph, Funnel Cone      | Mini Product UI (dashboard)         |
| Step-by-step process       | Numbered Steps, Node Tree                               | Stacked Layers (layered stages)     |
| AI / smart features        | Text with Inline Highlights, Scattered Documents, Prism | Device Frame, Node Tree             |
| Speed / scale / abstract   | 3D Abstract, Dot Map, Venn Overlap                      | Bar Chart (showing growth)          |
| Messaging / support        | Chat Bubble                                             | Profile Card (support agent)        |
| Data management            | Table, KPI Stat Boxes                                   | Stacked Layers, Device Frame        |
| Filing / compliance        | Node Tree, Numbered Steps                               | Physical Object (form/receipt)      |
| Financial / payments       | Physical Object, Bar Chart, Funnel Cone                 | KPI Stat Boxes, Stacked Layers      |
| Global / geographic        | Dot Map                                                 | Icon Grid (regional flags)          |
| Platform / modularity      | Honeycomb Grid, Constellation with Labels               | Icon Grid, Venn Overlap             |
| Conversion / growth        | Funnel Cone, Bar Chart                                  | KPI Stat Boxes, Line Graph          |
| Architecture / infra       | Constellation with Labels, Node Tree                    | Honeycomb Grid, Prism / Refraction  |
| Parsing / transformation   | Prism / Refraction, Scattered Documents                 | Text with Inline Highlights         |
| CI/CD / automation         | Terminal / Console Output, Numbered Steps               | Node Tree, Device Frame             |

## Diegetic text only

Every word in a visual must belong to the DEPICTED OBJECT — a window's tab
label, a form's field label, a folder tab, a file-name chip, a ledger entry,
a chat bubble. The editorial voice (an eyebrow, a heading, an explainer
sentence) belongs to the page AROUND the visual, which already carries it.
A visual is a depicted object (window, paper form, checklist, thread, tile
grid, receipt), never a titled card ABOUT the feature.

Why: in a 12-visual set, 9 opened with the identical EYEBROW/Title/meta/rows
block, and the founder's verdict was "they all just look like cards with
words". The one visual the founder kept calling clean was the one whose
every word was diegetic (a carrier-portal window). The countable check: a
visual that opens with an editorial title block is a card about the feature,
not a depiction of it.

Two corollaries the same founder taught in three corrections in one day:

- **A drafted thing says its drafted line.** A skeleton bar plus a
  compliance caption shows the rule instead of the product. The one line the
  draft would actually contain (dated, compliant) IS the feature made
  visible; the compliance rule prints as the object's footer, under a
  hairline, never as its body.
- **An object that answers another object is visibly attached to it** — a
  tail into the gap it fills, a slip tucked under the folder it chases, a
  paper sliding out of the rail at Today. A finished-looking card floating
  near its referent reads as "I don't understand what I'm looking at".
- **A read on a photographic ground must be TRUE of what is visibly there.** A
  label drawn on a photo binds to the real object under it: an empty, set table
  cannot read "Ordering"; an occupied one can. If the ground does not actually
  show the states the feature claims, the GROUND is wrong, not the labels — get
  one that does (see the photographic-ground rule under Content) rather than
  forcing a read onto a table that contradicts it. (Peekshifts, 2026-12-14.)

## The density budget

A visual is a drawing, not a paragraph. Before building, count the words in the set's cleanest visual and treat that as the family budget — in the kuote set the exemplar held 60 words and every visual the founder called "cluttered and messy, everything just looks like words" measured 90–119. Count words with a DOM TreeWalker in the settled (reduced-motion) state, because that is what the eye meets.

- **One focal moment per visual** — the single thing the feature claims, carried by the accent colour. Everything else is quiet.
- Rows of identical anatomy read as a drawing; rows of different shapes read as a document.
- Skeleton/structure bars suggest content without spending words. Prefer them over real text anywhere the text is not the point.

## One ladder, defined once

Radii, type sizes, shadows: each scale is defined in exactly ONE module and imported everywhere. The kuote set shipped with the radius ladder defined in three files — one citing the page scale for visual-scale objects, one inventing an extra rung — and the founder's reaction was "your corners are all over the place." A second definition is not a convenience, it is drift with a head start. If the client guideline defines separate page and visual scales, cite the right one.

## Before you call a visual done

Run both, in this order:

```
dev-browser --headless run scripts/dissect-motion.js   # the CLIENT's numbers
node scripts/check-all.js                              # does the build obey them
```

`check-all.js` is the runner — **it is the thing you run.** It runs all five
checks, each in its own `dev-browser` process, and prints one verdict: total
failures, total warnings, and which check each came from. A failing check never
stops the others, so one pass gives you the whole picture. A check whose target
is unreachable is reported **SKIPPED** and named — never counted as a pass.
While iterating, narrow it: `node scripts/check-all.js motion paint`.

It is a Node script rather than a dev-browser script, and its header says why:
the QuickJS sandbox has no `process`, no `require` and no argument channel, so a
script inside it can neither start the other checks nor be told which to run.
Nor could it finish — the sandbox hard-terminates a script at 30s of elapsed
time, and the five checks ask for roughly 20s of deliberate waiting between
them before a single page is navigated. Each gets its own process, so each gets
its own 30s.

**The five, and the defect each one catches:**

| Check | Catches |
|---|---|
| `check-motion.js` | A loop that jitters, grows or hydrates wrong: a phase shorter than the transition inside it (the direct cause of the jittery version), a loading state too brief to read as a state, a height that changes through the loop and relayouts the page under the reader, a server/client first-frame mismatch (fired twice in one session, both from branching on `useReducedMotion()`, which is `null` during SSR), and a property that only ever shows its endpoints — snapping, not animating. |
| `check-choreography.js` | Reading content that is hidden and never arrives. The page everyone was happiest with ran `.reveal { opacity: 0 }` with no guard: 58 text elements unpainted with JS off against 28 with JS on, while the DOM carried the same 6,143 characters both times. With JS on it looks perfect, so nobody caught it by looking — only the JS-on/JS-off comparison finds it. |
| `check-siblings.js` | Two visuals that are one template twice. This shipped three separate times past checks that could not see it: each visual animated, logged no errors, and used the palette correctly. Fails a pair matching on 5 of 7 structural dimensions — recolouring will not separate them, so rebuild one on a different illustration mode. |
| `check-paint.js` | A colour that exists only as an SVG stroke, a gradient stop or a shadow. The audit this replaced read `color` and `backgroundColor` alone, reported a brand colour at 0.00% while it was doing real work in SVG connector strokes, and the colour was **deleted from the design on that false evidence**. A measurement that misses a paint surface is worse than none, because it is believed. |
| `check-guideline-sync.js` | A guideline that no longer describes the page it governs. Nothing breaks and nothing logs, so the document keeps being quoted in review after the design moved out from under it — a section has already stated a range the built page measured an order of magnitude outside. Every assertion names a guideline section *and* a measured value, so a mismatch forces someone to decide which of the two is wrong. |

`dissect-motion.js` is **not** a check and is not in the runner — it measures a
client's page to produce the numbers you design against. That is why it runs
first.

**Two questions these five do not answer, both of which a founder answered by
hand on 12 Dec 2026.** They live in `product-mock/scripts/` because they are
set-level, and a looping set is not done until both have run:

- **Is every frame presentable?** `check-motion.js` watches the loop's geometry
  — phase lengths, height, endpoints. It does not ask whether the picture makes
  sense at an arbitrary moment. `check-loop-frames.sh` samples across the loop
  and fails on content crossing outside its stage, two labelled things
  colliding, an element visible in only a sliver of the loop, and a stage still
  assembling through most of it. All four were found by screenshot, repeatedly,
  on scenes that passed every check they had.
- **Can a stranger tell what it shows?** `blind-read.sh` +
  `check-blind-read.sh`. The builder knows what the scene is for, so it can
  always see it there; three rounds were spent on "i still dk what is going on"
  about scenes the build had certified as instantly legible. The dispatch rule
  is in `product-mock/SKILL.md`.

**Point the checks at this build before you trust a verdict.** Nothing in a
check names a client. Every per-client value lives in one file,
**`design-target.json`** beside `scripts/`:

| field | what it points at |
|---|---|
| `benchUrl` | the visual bench — used by motion, siblings, paint, guideline-sync |
| `pageUrl` | the full client page — used by choreography |
| `sections` | the DOM ids of the visuals to measure, without `#` |
| `guidelineDoc` | the written guideline the assertions quote (path or URL) |
| `tokenPrefix` | a regex source matching this client's CSS custom properties |

For a second client, copy the file and pass it:

```
node scripts/check-all.js --config design-target.<client>.json
```

The runner validates it, confirms every target is actually there, and publishes
it to `~/.dev-browser/tmp/micro-ui-target.json` — the only channel the sandboxed
checks have. To run one check on its own, publish the target first:

```
node scripts/check-all.js --sync            # or --config <file> --sync
dev-browser --headless run scripts/check-motion.js
```

**No check has a default client**, by design: a default is how a check measures
the last client it was pointed at and reports a pass. A missing or malformed
config refuses, names the field, and withdraws any previously published target
so a later standalone run cannot quietly measure the old client. Every check
prints the client name and the config it came from above its report.

With one section in `sections`, `check-siblings.js` reports **NOT CHECKED** — it
compares pairs, so list the whole set or it measures nothing. Do not invent a
second section to make it pass; one visual genuinely means nothing to compare.

Note `check-motion.js` fits about **two sections** inside the sandbox's 30s kill
(it spends ~10s per section on geometry and tween sampling). A bench with three
or more is reported **TIMEOUT**, not a pass.

**These exist because each one shipped past the old checks**, which only asked
"does it animate / are there console errors". Neither can fail for a visual that
jitters, grows, hydrates wrong, repeats its neighbour, loses its prose without
JS, or contradicts its own guideline.
It is the whole procedure — prerequisites, what to fill into `brand.ts`, how to
handle a repo with no tokens or a dark-first brand, and what must stay
identical across brands.

### 2. Read the whole set before designing any one visual

You are choosing motion patterns for a _set_. Read every feature first, then assign patterns so
that **no two visuals in the set move the same way**. A set where three cards all fade a list in
from the left reads as one lazy template applied three times, which is exactly the failure this
skill exists to avoid.

**Find the list; do not assume where it lives.** Every project keeps its
feature content somewhere slightly different, and a path written into this file
is the reason copies of this skill drift apart. Discover it instead:

```bash
# the content files, wherever they are
find src/content src/data content -name '*.json' 2>/dev/null | head -20

# the id field this project uses to bind content to a visual
grep -rloE '"(visualId|visual_id|id)"\s*:' src/content src/data 2>/dev/null | head -5
```

Then pull only what you need, substituting the shape you just found:

```bash
jq '[.. | objects | select(has("title") and has("highlights"))
     | {id: (.visualId // .id), title, highlights, description}]' \
  <the files you found>
```

If the project has no such content source, the features live in the route —
read the page component instead, and bind on whatever stable id it already has.

### 3. Extract the visual claim

Write one sentence describing what the visual must prove. Map each visible label, state, or
metric to real route content. Do not invent customer names, results, integrations, dates, or
performance numbers.

## The rule that makes the set work

Each feature carries a **stable id** — not the page, not the heading. That id
selects the visual through the project's **one** bounded typed resolver. The site, gated
inventory, and launch assets all consume that resolver. Same feature, same visual, everywhere
it appears.

Find this project's resolver before adding to it — the names below are this
template's, and a fork of this skill will have renamed them:

```bash
grep -rln 'VISUAL_IDS\|VisualSource\|visualId' src/lib src/components 2>/dev/null
```

In this template that is `src/lib/visuals.ts` (the id union) and
`src/components/visuals/project-visual.tsx` (the exhaustive
`Record<VisualId, VisualSource>`). Adding one means:

- add the id to the id union;
- populate the exhaustive record so TypeScript catches a missing source;
- use a `kind: "component"` source for route-local React and a `kind: "image"` source for an
  approved local file;
- keep copy in the content file or route, not inside a generic registry.

Do not add a second registry, a `FEATURE_VISUALS` map, or component names, paths, classes, or
props in JSON. There is exactly one intentional ID-to-visual map per project; anything named
`*Visual` beside a route is only a placement wrapper for it.

## Motion rules

Non-negotiable, because consistency is what makes a set feel designed:

- **One loop per visual**, 7–9s. Phases advance on a single interval; a `cycle` counter bumps on
  wrap and is used as a React `key` to replay entry animations declaratively.
- **One entry gesture: blur-rise.** `opacity 0→1`, `y 10→0`, `blur(6px)→0`, expo-out
  `cubic-bezier(0.22, 1, 0.36, 1)`, staggered ~140ms.
- **Spring overshoot is reserved for state changes** — a badge landing, a tick stamping, a row
  re-ranking. Never for plain entrances. Overshoot everywhere reads as bouncy, not precise.
- **Nothing animates off-screen.** Gate on `useInView`.
- **Reduced motion holds the resolved state.** Not the empty state — the finished one. A user
  with the preference set should see the payoff, just not the movement. The no-motion state must
  be intentionally composed, not merely a one-frame animation.
- **Numbers count, they don't cut.** Write to the DOM through a motion value so a 60fps count
  never re-renders the tree.
- **No hover states, no click targets.** These are illustrations; they are not operable.

### Composing the reduced-motion state

- render the final state immediately;
- remove looping transforms;
- retain borders, labels, icons, and other non-motion state cues;
- avoid replacing an animation with a flash or abrupt opacity change;
- test the actual media query, not only a code review.

### Server-first baseline

A visual is an enhancement. It never becomes the only carrier of meaning:

- keep the component server-renderable unless interaction or a loop truly needs a Client Component;
- isolate an interactive or looping `/uses` visual in its own `*.client.tsx` module; do not make
  the visual resolver a Client Component;
- keep critical copy, links, and controls in server-rendered HTML, visible and usable without
  JavaScript;
- duplicate explanatory content should be `aria-hidden="true"`;
- meaningful standalone imagery needs useful alternative text;
- reserve layout space before animation starts; never gate navigation, form access, or meaning
  behind a timeline.

## Choosing a motion pattern

`references/motion-patterns.md` catalogues the twenty patterns already built, what each is for,
and which component demonstrates it. Use it to pick, then check the set for duplicates.

Selection process:

1. Read all features in the set.
2. For each, name **three** candidate patterns — most features can be shown more than one way.
3. Assign across the whole set so every visual moves differently. Vary the _container_ too:
   card, console, chart, diagram, orbit, dial, timeline, transcript.
4. Ask of each: **what changes on screen, and does that change carry the claim?** If the answer
   is "things fade in", the pattern is wrong. "A masked field masks itself", "a queue re-ranks",
   "a rail draws to go-live" — those carry a claim.

For page-level motion that is not a kit visual — a section reveal, an ambient background, a
disclosure transition — prefer CSS transitions and keyframes, and keep the timings in
`references/motion-contract.md` — the client's measured `brand.ts` motion block is the single
source for timing, and `motion-system.md` holds only the kit's defaults. State
the purpose of the motion in one sentence. If removing the animation changes nothing about
comprehension, keep it subtle or skip it.

## Choosing a mode for still output

Same three levels as a looping set — a still frame does not get its own
vocabulary. Name the **job** from `references/visual-modes.md`, keep to the
client's **family**, and take the **structure** from
`references/illustration-modes.md`.

Shortlist three structures, then choose the one that communicates the claim most directly and differs
from nearby visuals. Avoid repeating the same card/dashboard structure throughout a page.

Apply the project visual language:

- use the semantic colors from `globals.css`; do not introduce a second palette;
- preserve the serif display/sans body relationship where applicable;
- keep labels short enough to survive mobile layouts and image rendering;
- prefer Lucide or existing project icons for route-native visuals.

## Building a whole set at once

For three or more visuals, the orchestrator designs and the sub-agents build.
Carried over from the Satori lineage because the rule it protects still holds.

1. **You** read every feature, pick each one's job, place it in one of the
   client's families, then assign a structure to each so no two in the set share
   one. This happens before any component is written, and it is a precondition
   of dispatching: if any visual in the set has no assigned structure, the batch
   does not start.
2. **Then** spawn one agent per visual, each brief carrying: the feature's title,
   highlights and description; its assigned job, family and structure, and why;
   two or three example files to read; the stage the set shares; the id it must
   register under; and the output path.
3. Each agent writes one component against the shared `_kit`, on the set's stage,
   and registers its id.
4. **You** review the finished set together on the production path, never visual
   by visual as they land — a set only fails as a set.

**Never let a sub-agent choose its own structure.** It cannot see its siblings,
so it picks the most obvious depiction of the feature in front of it, and the
obvious depiction of four features out of five is a plate with rows. Assigning
up front is the only thing that prevents the duplicate set.

## Writing the component

```tsx
"use client";

import { motion } from "framer-motion";
import {
  LiveBadge,
  Plate,
  PlateHead,
  TONES,
  useLoop,
  VisualFrame,
} from "./_kit";

/** One line on what the loop actually shows — this is the design brief, keep it. */
export default function ThingName() {
  const { ref, phase, cycle, running } = useLoop(6, 1250);

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead title="…" badge={<LiveBadge tone="green">LIVE</LiveBadge>} />
        {/* phase-driven content */}
      </Plate>
    </VisualFrame>
  );
}
```

Rules that come up every time:

- `useLoop(phases, phaseMs)` owns the in-view ref, reduced-motion handling and the cycle counter.
  Do not roll your own interval.
- Drive discrete state from `phase` (`phase > i`), continuous state from a `key={cycle}` plus an
  `initial`/`animate` pair. Mixing the two arbitrarily is what makes loops stutter.
- `<text>` in SVG cannot contain HTML. To put a counter in the middle of a ring, overlay an
  absolutely-positioned `<span>` on the SVG instead.
- Clip any streaming list with a fixed height and `overflow-hidden`, and make the height match
  `rows × row height` — a feed that overflows its box is the most common bug here.
- Keep the plate ≤ 420px wide. These sit beside copy in a two-column block, not full-bleed.

## Writing a generated image

For `ImageResponse`:

- keep dimensions explicit, normally 1200×630 for Open Graph;
- use literal color values, not `var(--token)` and not `brand.ts` — the image renderer cannot
  resolve CSS variables. Read the current value out of `globals.css` and inline it, the way
  `src/app/opengraph-image.tsx` already does, and re-check it when a client swaps the palette;
- use inline values that the image renderer supports reliably;
- use flex layouts instead of CSS Grid;
- keep the headline readable at small share-card sizes;
- include the real site name and a clear visual motif, not a screenshot of an entire page;
- omit claims that are not visible or verified elsewhere.

## Writing a launch asset

Use the gated `/dev/launch-assets` route and `pnpm launch:assets`. Keep asset copy and composition
inside that route, select reusable illustrations only through a validated `visualId`, and let the
exporter discover frames from the rendered `data-launch-asset` contract. Do not parse component
source, copy generated PNGs into `public` automatically, or recreate a live visual in a second
image-only component. The exporter emulates reduced motion and captures the exact frame bounds.

See `references/launch-assets.md` for the file map, access model, content workflow, exporter
contract, and failure modes.

## Content

Real content, always. Real plan names, real objection text, real currency, real language mix.
Every highlight in the feature copy should map to something visible in the component — turn it
into a UI element rather than restating it as a label.

Numbers must be plausible and internally consistent (a funnel that starts at 1,000 does not end
at 1,200).

**Never replace a missing client value with a believable fictional value.** When a real value is
not available, use a `TODO_CLIENT_*` sentinel and leave the matching item in
`docs/launch/checklist.json` as `todo`. An invented figure that reaches a public page is a launch
defect, not a placeholder.

**A photographic ground is never faked, and never forced.** The build does not
invent imagery (no CSS-gradient landscape standing in for a photo) and does not
ship a placeholder photo that cannot actually carry the visual — a dining-room
ground of only empty tables cannot hold live table reads. When a visual needs a
photo, the build ASKS the user to generate it and hands over a ready-to-paste
prompt aligned to the brand guide (the real token hexes, the type, consistent
with any existing imagery), picks the best variation, checks contrast, and drops
it in. Mark the placeholder honestly until the real image lands. (Peekshifts
Floor Intelligence, 2026-12-14.)

## Review on the production path

The gallery or bench that reviews a set must render visuals through the exact component the product uses, never through its own import map. kuote's gallery had a private map; when per-visual ground rotation landed in the production path, the gallery silently kept showing twelve identical grounds. A review surface with its own render path reviews the wrong thing.

## Verify the real output

- run `node scripts/check-all.js` and read the consolidated verdict — all five
  checks, one pass; a **SKIPPED** or **NOT CHECKED** row is not a pass;
- render or open the consuming route;
- review every registered reusable visual at `/dev/visuals`;
- inspect desktop and mobile crops;
- emulate `prefers-reduced-motion: reduce` and confirm the resolved state is composed, not blank;
- test keyboard focus and touch behavior on any interactive neighbour;
- confirm no content or link disappears without JavaScript;
- check for layout shift and excessive main-thread work;
- inspect the generated OG endpoint at its final dimensions when applicable;
- run `pnpm launch:assets` and inspect each exact PNG when launch assets are in scope;
- confirm all visual IDs still resolve in both hero and capability placements;
- check that core copy remains in server-rendered HTML;
- walk the per-visual checklist at the end of `references/motion-system.md` for animated output;
- run `pnpm check`, `pnpm build`, and the applicable launch audit.

## What not to do

- No dark plates — these sit on white/cream sections and are drawn as light cards
- No gradient container backgrounds, no glow, no glassmorphism
- No emoji, no stock illustration, no external images
- No two visuals in a set moving the same way
- No motion that outlasts its meaning — when the loop's story is told, reset
- No Satori dependency added directly; `ImageResponse` is the supported path
- No standalone HTML prototype shipped as the production implementation
- No GSAP, Lottie, Rive, Three.js, or CDN scripts
- No perpetual spinning, bouncing, or pulsing near long-form copy
- No animating every section with the same reveal
- No useful content hidden until a scroll observer runs

## Guardrails

- Do not add `site.json`, a site-wide image/block registry, serialized React props, or
  speculative visual variants. The bounded shared project visual resolver is the only
  intentional ID-to-visual map.
- Do not expose `/dev`, its visual inventory, or its launch gallery without the exact server-only
  `VISUAL_REVIEW_ENABLED=true` allow value.
- Do not add unused example components to production code. `references/examples/` is the quality
  bar, not content to ship.
- Do not use an external image when a small route-native diagram communicates the point better.
- Do not put essential meaning only inside a decorative visual.
- Do not create five nearly identical cards and call them a visual system.
- Do not copy motion values or brand colors from a source template without remapping them
  through this project's token boundary.
