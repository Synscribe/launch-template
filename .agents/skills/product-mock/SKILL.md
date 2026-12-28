---
name: product-mock
description: >
  The design harness: take a company's org info and product bible through a staged
  pipeline — intake, reference research, direction pick, measured brand guide, shared
  design system, page build, instrumented verification — to a launch site that doesn't
  look AI-made. Also the home of its parts: product visuals as live DOM (app windows,
  floating panels, frosted cards, hero shots) and the grounds they sit on, deriving a
  palette and type scale from real reference sites instead of inventing one, the
  measured ranges for window chrome and shadows. Use when building a company's site
  from a product bible, a hero visual, a product screenshot that is not a screenshot,
  an app window mock, a feature panel, a landing page hero, or when the user shares
  reference sites and wants their look applied. Triggers on: design harness, build the site, launch
  site, new company website, hero visual, product mock, app window, product shot for
  the site, landing page hero, make this look like <reference site>, micro UI, make
  the UI sleeker, frosted glass panel, product panel.
---

# Product Mock — the design harness

Marketing sites and product visuals built as **live DOM** — real HTML and CSS, not an
exported image. Every number inside is text you could edit in a pull request, and every
number is **measured, never invented** — four rounds of palettes got rejected on one
project because they were chosen; the fix was to stop choosing and start measuring.

## Pick the right tool first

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

## Built libraries: open one before building a part

| You need | Open |
|---|---|
| A header or menu | Run `scripts/pick-nav.sh <client-dir>` once: it picks one desktop and one phone navigation at random and writes `brand/nav.md`. It drops the pictures phone menu when the design book bans photography (or when you pass `--no-photos`). Build those from `artifacts/nav-library/index.html`. Do not choose one yourself |
| The homepage's sections | Run `scripts/pick-sections.sh <client-dir>` once with the facts from the product bible (hero kind, logo shape, figures supplied, and the step, feature, logo `--logos`, quote `--quotes` and integration `--integrations` counts): it writes `brand/sections.md`. The choice follows what the client has; chance only breaks ties. Build those specimens from `artifacts/section-library` and no others — and **what each section's pictures must show** (problem / features / use-cases / trust are one type, told apart by their micro-UI and images) is in `references/section-visuals.md`. One hero handover and one pinned section per homepage. |
| A footer or closing scene | `artifacts/footer-library/index.html` — nine measured footers in our own markup, with the company name as a live field (`references/footer-library.md`). `pick-sections.sh` picks one. |
| A scroll or text animation — drawer, accordion, scroll reveal, stacking cards, scramble text | `artifacts/annnimate-bench/` — 21 GSAP components, each with a result in `verification.json` |
| A text animation on a framer-motion page — headline reveal, word stagger, scramble, highlight, rolling list | `references/text-animations.md` — the ten from Spell UI (MIT), where each belongs on the page, and the four fixes each needs before it ships |
| An effect you saw on motion.dev/examples, or a Motion recipe for text, scroll, tickers, numbers, page transitions | `references/motion-examples.md` — what the 559 examples cover, which are free and which are Motion+ (paid: measure the demo and build our own, never clone the source), and which bench specimen already does the same job |
| The mid-page or closing CTA banner | `references/cta.md` — the house banner measured on trykuote.com and folkfold.com (rounded, one headline, one line, one button, whole banner is the link), the three measured ways to make it move (bench `artifacts/section-library/cta.html`, 58–60, each in a mid-page and a closing size), and what was looked at and not taken |
| An interaction you saw on framer.university or the Framer Marketplace, or a small CTA extra (proof line under the button, pointer arrow, pick-a-time) | `references/framer-university.md` — 624 Framer University resources and the Marketplace's animated components; all Framer-only, so nothing installs: open the demo, measure it and build our own |
| A CTA button motion, an animated border, an integrations picture, or anything from magicui.design | `references/magic-ui.md` — the 80 Magic UI components (MIT): the seven buttons with a verdict each, what the bench already covers, what is new, and the ones to avoid because they read as AI-made |
| An entrance for a hero or any section, a transition between two sections, or a stat band | `artifacts/section-library/` — one bench per part of the page (`hero.html`, `seams.html`, `stats.html`, `how.html`, `features.html`, `faq.html`, `pictures.html`; `index.html` lists every specimen). Handovers out of the hero are on the hero bench, joins further down on the seams bench — four entrances, two section transitions (column wipe, pixel), a count-up stat band, and three How it works layouts (stacked step panels, step panels with a running label, and Folkfold's pinned sideways steps), and four hero-to-next handovers (rising arc, panel grows, mark floods, hero melts), a pinned list with a changing picture (the scrollytelling How it works), a phone with stacking cards, steps along a line, numbered rows that light up, a closing scene with a hanging arc and a floating footer card, rolling figures with a stem chart, and five rows of feature cards whose visuals loop by themselves (one live card among three, a step carousel, cards that play on arrival, picture cards that open in turn, a ruled grid of small diagrams), each naming the measured site its timing comes from or saying it has none. One entrance per page, quieter below the hero; one kind of transition per page |
| A ground that moves or answers the pointer (soft light, dappled light, mosaic, liquid colour, a spotlight on the name) | `artifacts/section-library/surfaces.html`, specimens 43 to 47. 44 is a WebGL shader with a 2D fallback; 45 and 46 are 2D canvas; 44 and 45 were compared with their sources running (see the catalogue for how to see a shader headless). One per page, under the hero or the closing block. |
| A hero layout (photo with a product screen, words only, words beside an explanation, a phone app) | `artifacts/section-library/hero.html`, group "Hero layouts", specimens 30 to 33: every size and position measured on a live page. They hold still; play any entrance on them. `pick-sections.sh` names the one that fits the hero the client has. |
| An interactive block — checklist, toast stack, slide to confirm | `artifacts/bencho-clones/` — 22 token-driven React clones, token contract in `CLONES.md` |
| A feature-visual grammar as a reusable part — ring, held frame, accretion | `artifacts/feature-visual-kit/` — the parts built so far from `references/feature-visual-language.md` |
| A micro UI composition | `artifacts/micro-ui-library/index.html` and `micro-ui/references/composition-vocabulary.md`; the six Bencho loops run in `artifacts/bencho-bench/` |

## First action on a new build: activate the gates (NOT optional)

Before stage 0, before you write a single file, run these two commands in order:

```
scripts/init-client.sh <client-dir> <base-url>    # creates brand/ + gates/ + the section-manifest stub
scripts/install-gate-hook.sh <client-dir>         # installs the pre-commit hook that RUNS the gates
```

Until BOTH have run, the harness is a drawer of unused checks: the ledger, the
per-stage gates and the section-manifest gate all exist but never fire, and the
build silently reverts to "by eye". This is not hypothetical — **Altair ran 6 days
with no gates because `gates/` was never created, and an earlier project shipped a
founder-rejected home page with all 32 scripts vendored and not one ever run.** The
gates do not make the lazy route impossible; they make it *cost* something — but only
once the hook is live. **No stage-5 build work until it is.** This is the one step
that makes every agent — however non-deterministic — walk the same gated flow instead
of inventing its own; it is the activation the rest of this file assumes has happened.

## The spine: seven stages

A full site build walks these in order. A smaller ask (one hero, one panel) enters at the
stage it needs — but never skips a stage it depends on: no page before the guide, no guide
before a measured direction. **Each stage saves its output in the repo** so another agent
can pick up the work and understand the decisions.

**The ledger is the cursor.** Copy `templates/ledger.md` to `brand/ledger.md` on day one
and run `scripts/check-ledger.sh <client-dir>` before every commit. It holds which stage
is open, what each closed stage produced, and every comment the founder has made. What a
stage *owes* is baked into the gate, not into the ledger — a stage closes only when its
files are on disk, so "closed" cannot be reached by deleting a requirement. Nothing past
the open stage may be closed.

Without it the seven stages are prose, and prose cannot block: on the earlier project build
stage 3 owed the style guide **and** the rendered brand book, only the guide existed, the
stage was marked closed, and the work walked on to stage 5. The founder caught it from
memory three stages later. A step that cannot be failed is a step that gets skipped the
moment something louder arrives — and the louder thing is always the founder's next
message.

| # | Stage | Output saved | The user's part |
|---|---|---|---|
| 0 | Intake | `brand/intake.md` (`templates/intake.md`) | Drops org info + product bible; answers only the gaps |
| 1 | Research | `references/dissections/*`, library rows | Optionally sends reference links (each gets dissected, same session) |
| 2 | Direction | `brand/reference-sheet.html` + 3–5 finished rebuilds + `brand/direction.md` (`templates/direction.md`) | **Picks one of 3–5 FINISHED directions** of their own site, by gut; generates images from the prompts we hand over after the pick |
| 3 | Brand guide | `brand/style-guide.md` (`templates/style-guide.md`) + `brand/visual-families.md` | Tunes the sliders; approves; values bake; **agrees the 4–6 visual families** |
| 4 | Design system | token sheet, parent components, `/dev` guide route | — |
| 5 | Build | the routes, the visual family, the copy | Sends catches; each one routes per the change-routing rule |
| 6 | Verify & bank | green instrument runs, retro + library additions | Final look |

### Two references govern every build — read them first

These two run through all seven stages and are **binding**, especially when a
non-designer drives the build (no eye in the loop to catch slop):

- **`references/jaz-taste-and-type.md`** — the enforced quality bar: the
  prime directive (must not look AI), the eight rules, the measured type system
  (light weights only, match-by-ink, the kuote tracking curve), and the
  non-designer enforcement model (gates + self-critique). Run a self-critique
  pass against it before the founder sees anything.
- **`references/landing-page-template.md`** — the standard page shapes and the
  flow: **Stage 2 produces 3–5 FINISHED hero directions of the client's own
  site** (measured rebuilds, different structures — not a competitor sheet and
  not generated skins); the founder picks one; **Stage 3 derives a design
  bible** from the pick; **Stage 5 builds** the homepage (`homepage-spine.md`)
  and detail pages (`/uses`, `/features`) from the bible, product-UI-led, with a
  labelled square placeholder for any micro-UI not built yet. Benchmark:
  trykuote.com.

### Every comment is a tweak, a rejection, or a pick, and that is the founder's call

A comment from the founder gets logged in the ledger before it is acted on, with its kind.

- **A tweak** has one right answer and nothing to choose between — "make the header
  smaller". Write it into the owning stage's artifact first and the page after, then carry
  on without interrupting them. Which file it edits routes by
  `references/design-system.md` §4b: **parent-first** for a recurring surface, the page for
  one-off content, tokens announced site-wide — ask only when siblings genuinely diverge.
- **A rejection** says the current direction is wrong — "too text-based, give me 3
  variants". It **reopens the owning stage and runs that stage's ritual in full**. For
  stage 2 that means candidates on the pick page and the founder clicking one. Never
  resolve a rejection by building the options and merging the best parts: that is picking
  their design for them, which is the one thing the pick exists to prevent.
- **A pick** records the founder choosing one of the options the harness put in
  front of them — a direction at stage 2, a layout, a nav. It is a settled
  decision that carries forward like a tweak, and it is what a rejection's re-run
  ends in. Log it with kind `pick` in the ledger, never as a tweak.

**Classify out loud, and when a comment reads as a rejection, stop and ask rather than
decide.** The branches are not symmetric. Tweak is the branch where work continues, so it
is the one that gets chosen by default — "they want it more image-led" reads like an
instruction you can act on. Mistaking a tweak for a rejection costs one pointless
question; mistaking a rejection for a tweak cost the earlier project founder their pick.

---

## Stage 0 · Intake — before anything renders

**First two commands of a new client, before the dump is even read:**

```bash
# from the repo that owns the canonical copy of this skill
scripts/install-skill.sh <client-repo>          # vendors it, links it, verifies it
# then, inside the client repo
.agents/skills/product-mock/scripts/init-client.sh . <base-url>
```

`install-skill.sh` brings `references/dissections/` with it — that measured
library is the point, so each project starts further along than the last. It
refuses to report success unless `check-skill-sync.sh` agrees the copy matches;
hand-copying is how micro-ui became four different skills with one name.

`stage-gate.sh <client-dir>` answers "where is this tree, and what may start
next" at any point, and `stage-gate.sh <client-dir> <n>` refuses stage *n*
whose inputs do not exist. The order was prose until 14 Dec 2026, which is how
An earlier project shipped routes before a page plan existed and Altair showed four
rounds of candidates with no composition masters behind them.

It creates `brand/` from the templates and `gates/` from the worked configs,
with every client-specific list emptied so the gates fail until they are
filled. That failing state is correct and it is the point: a harness nobody
installs is a toolbox. Altair ran none of its gates for six days because
`gates/` did not exist, and an earlier project reached a finished, founder-rejected
home page with all 32 scripts vendored in the repo and not one gate ever
pointed at the page — tuned by eye instead, commit by commit. A checklist item
that creates a folder is a script.

**The founder's part is the dump: org info + product bible + assets. That is
all the information they have, and it is enough to start — don't quiz them on
what the bible already states.** The agent DERIVES the A1 four from the dump
(the offer in one sentence, the ICP, the ONE primary action, the top
objections — taken from elayadesign, the one part of that repo worth keeping;
the bake-off showed these answers change the headline itself, not just the
trim), each derivation citing its place in the bible. Only genuine gaps go
back to the founder as questions, and the verbatim answers get recorded.

The intake's real output is **constraints**: what's true, what's unmarketed,
what must never be claimed, which figures are the founder's own in their exact
wording. Record it all in `brand/intake.md` — start from `templates/intake.md`;
every later stage cites it. Never start building with the Gaps section
non-empty — unanswered is how template defaults ship.

## Stage 1 · Research — the library, then three scans

1. **Start from the library.** `references/library.md` indexes every site measured on previous
   projects. **Read it before browsing.** It is cumulative; the point is that each project
   starts further along than the last. Add every new site you measure.
   Then get fresh references with the **three scans** in
   `references/style-vocabulary.md` — broad *industry* (the credibility floor),
   the direct competitor (as the **anti-reference** only), and something from
   outside the category entirely (where the character comes from). Browse
   `refero.design/styles/search` for the third. Scanning only the same category
   is how every client in a sector ends up looking alike.
   **The out-of-category scan feeds the ART direction, not just the layout.** When
   a direction's ground is an illustration or a treated image, its style is derived
   from this scan (+ `references/art-direction.md`) — art that carries the brand's
   feeling, looked outward from a world unrelated to the product. Measure this
   scan for its *art* (technique, register, subject), not only its sections. The curated galleries in
   `references/build-sources.md` (details.so, footer.design, nav.supply, refero) are
   where to look when a specific part — a nav, a footer, a pattern — needs peers.
1b. **Use the details.so MCP, and search SaaS — never the client's customer
   industry.** `search_inspirations` costs nothing, so run it; `get_inspiration`
   costs 3 credits, so run it only on references actually chosen. If the tools
   are not loaded, `ToolSearch` for `mcp__details__search_inspirations` and
   `mcp__details__get_inspiration` first. (The MCP may not be installed on
   every machine — that rule is still to be written.)
   **The catalog's tags describe the business in the picture, not the product
   being sold to it.** Searching an earlier project's own industry returned restaurants,
   hotels and travel brands — the buyer, not the product — and before that,
   "camera video intelligence" returned film-production studios. Both searches
   came back marked `relationship: "broader"` on every result, which is the
   catalog saying in its own words that it found no match. Search two things
   instead:
   - **the page type we are actually building** — SaaS, product marketing,
     operations software, developer tools;
   - **the structural part in hand** — a nav, a pricing table, a three-up row,
     a scroll behaviour, a footer. This is the catalog's real strength and is
     how `build-sources.md` already frames it.
   **Raise the base by choosing better references, not by straying from them.**
   The founder's rule — "if we elevate the base the iterated designs will be of
   better quality anyway" (2026-12-10) — is about WHICH sites get measured. This
   file previously read it the other way round: that a reference is "a floor to
   raise, not a thing to copy", and that a candidate reproducing one has capped
   itself at it. That licensed invention, and invention is where the newspaper
   and the restaurant menu came from. **Each direction's reference is its
   standard.** Going beyond it is a separate decision the founder makes after
   seeing it built — never one the agent takes while building.
   **The agent chooses which references to measure and build directions from** —
   the harness is the standing authorization (the MCP's "explicitly asked to
   choose and continue" case); the founder's pick is on finished pages, not
   references. The MCP's list-everything-declare-no-winner-and-wait rule governs
   only the other case: when the user is actively browsing references with you.
   Report a `broader` relationship honestly either way, never dressed up.
2. **Read the live site**, don't guess from a screenshot and don't trust a listing page — it
   names typefaces the site doesn't actually render. Use `dev-browser --headless` (always
   `--headless`; a visible window obstructs the user) and read *computed* styles:

   ```js
   // one row per distinct type spec actually rendered on the page
   document.querySelectorAll('*').forEach(el => {
     const txt = [...el.childNodes].filter(n => n.nodeType === 3)
       .map(n => n.textContent.trim()).join(' ').trim();
     if (!txt) return;
     const s = getComputedStyle(el), size = parseFloat(s.fontSize);
     const ls = s.letterSpacing === 'normal' ? 0 : parseFloat(s.letterSpacing);
     key(`${s.fontFamily.split(',')[0]} ${Math.round(size)}px w${s.fontWeight} ${(ls/size).toFixed(4)}em`);
   });
   ```
   Also take `getComputedStyle(document.body).backgroundColor` — the ground is the single
   most important value and it is almost never pure white.

### When the founder sends a site

A link is not a mood board. Every site that gets pointed at gets measured and
written down, in the same session it arrives — otherwise the next build
re-derives it from memory, badly.

```bash
scripts/dissect-site.sh https://example.com example-com
scripts/dissect-nav.sh  https://example.com example-com   # if the ask is the menu
```

It loads the page headless, reads **computed** styles, and reports: the type
inventory by frequency, the section rhythm, every floating surface's radius /
fill / border / frost / shadow, the full keyframe and transition vocabulary,
what loops forever, and — by probing below-fold elements, scrolling, and
re-measuring — **what actually moves on scroll**.

Then write `references/dissections/<slug>.md` from the printed summary, with
every number cited. Add the row to `dissections/README.md`. If a finding holds
across sites, promote it to the "Measured laws" table in
`references/library.md` with the counts from each site.

**Never add a site to the library from a screenshot or from memory.** The
point of the file is that it holds things nobody has to trust me about.

**Record the three scans in `brand/research.md`** (from `templates/research.md`),
each naming its measured site and dissection file. `scripts/check-research.sh
<client-dir>` is the Stage-1 eval: it refuses unless all three scans are recorded
and each site was measured with BOTH dissectors (paint + skeleton). It exists
because `stage-gate`'s floor ("a dissection is reachable") passes off the bundled
library before this client has measured anything — the three scans are this
client's own work.

## Stage 2 · Direction — the founder picks from 3–5 FINISHED directions of their own site

> **Updated model (read `references/landing-page-template.md`).** The founder no
> longer picks a bare competitor reference off a sheet. The agent builds **3–5
> finished hero directions of the client's OWN site** — each a measured rebuild
> of a real reference (sourced via Details MCP, anchored on the industry
> crossover), each a genuinely different STRUCTURE, image-led and taste-gated
> per `references/jaz-taste-and-type.md`. The founder picks one by gut; a
> non-designer can do this. Everything below — the rebuild discipline, the
> composition grammar, the gates — is **how each of those directions is built**,
> not a replacement for showing finished work. Never show generated skins or a
> spec/analysis table; lead with the look.

**What the page is MADE of is settled here, before any candidate is built:
`references/homepage-spine.md` holds the eleven slots, the CTA-repetition law and
the omit/merge rules.** The spine says which slots exist; the direction below
says, in its masters' measured composition grammar, how each slot is composed
— two clients through the same slots must not come out siblings. (It does NOT
say what document the page pretends to be: stage 2b forbids that question, and
this line used to ask it.)

**The order changed on 2026-12-10, after this stage failed on all three
projects it had run on.** It used to ask the founder for two adjectives, invent
two or three whole pages from them, and have the founder pick one of those. Two
words are not enough to design a page from, so the gap got filled by
association: a product that watches a dining room was given a restaurant menu
and a newspaper. And three whole pages built in a hurry come out as one skeleton
repainted, which is what all three an earlier project candidates were. The founder's
verdict across Altair, an earlier project and shire was "im still not v happy with our
direction part it has been very bad", and the fixes before this one — composition
masters, the crop test, gates before the pick — all constrained the agent's
invention without replacing it. The composition gate says so in its own source:
it proves a page is not flat, and cannot prove it is good.

**So the standard moved outward: the founder still picks a finished page by gut,
but each of the 3–5 directions is a rebuild of a DIFFERENT real, shipped,
measured site.** Output quality is then bounded by the references rather than by
what an agent invents from two adjectives, and the directions differ by
structure — one reference's skeleton each — rather than by paint. The three came
out as one skeleton repainted before because nothing anchored each to its own
measured structure and the composition gate was not enforced; both are fixed
below. The gates still run, but they are not what makes a direction good — the
references are.

0. **The reader's side first — `brand/decision-path.md`, before any
   vocabulary.** Start from `templates/decision-path.md`: who decides, where
   they are, what they must decide and in what order, what stalls them, and
   the constraints named AS constraints. **This stage used to open by asking
   what document the page pretends to be, and that is the wrong first
   question.** an earlier project got a newspaper and a restaurant menu for a product
   that watches a dining room, because "what document is this?" was answered
   before "what does the reader need?" was asked. The agent that built them
   traced the chain itself: *"I went from show one night specifically, a
   content decision, to the page is a printed log of that night, a costume.
   The first doesn't require the second."*
   Two rules this file enforces downstream:
   - **A supply problem is never a design rationale.** "Needs no photography,
     which matters while the client has supplied no assets" is a note about
     assets. It became the reason for two of three candidates. Constraints go
     in the constraints table and nowhere else.
   - **A surface finding may not become structure.** The measured fact about
     restaurants was cream, serif, two weights — material. Turning it into
     sections-as-courses put the vendor in the buyer's uniform. A material
     finding (`<slug>.json`) licenses ground, face and weights. Only a
     skeleton finding (`<slug>.comp.json`, from `dissect-composition.sh`)
     licenses a layout decision. The two dissectors write two files precisely
     so this line is checkable.

   **Stage 2 is LINEAR and gated — do these in order, never jump ahead:**
   (a) `brand/decision-path.md` (this step) →
   (b) the reference sheet + the three scans (step 1) →
   (c) **`brand/vocab-map.md`** — the image/non-image **ground** decision AND the
       named **vocabulary** (technique × mood) per direction, each picked from
       `references/style-vocabulary.md` (the measured library from the EF board +
       the 50-design-styles reference) and citing `decision-path.md` →
   (d) build the 3–5 directions, **one GRAMMAR each**, from the vocab-map →
   (e) the founder picks — each direction built as a taller vertical slice (hero +
       2–3 sections with the motion in, micro-UI placeheld; step 3), and only the
       winner's full 11-section page is built out (Stage 5).
   `scripts/stage-gate.sh` refuses to advance past the first step you skipped and
   reports it as the open step. **Building directions before `vocab-map.md` exists
   is exactly what produces four palette/font reskins — one LOOK in four palettes
   instead of four designs — the gate now stops that.** The skeleton is shared on
   purpose (the fixed spine); the vocabulary is the ONE character spend, so if a
   direction is not one of the vocab-map's distinct looks, it is a reskin.
   `references/hero-strategies.md` is a companion read for the hero specifically:
   six hero strategies, shaders, storytelling beats, the per-strategy pick/build
   cost, the three tests (meaningful to the ICP · realised · alive), and the rule
   that **Stage 1 must SEE the live hero**, not infer it from CSS. (Its six
   strategies overlap `references/art-direction.md`'s route taxonomy — the two
   haven't been reconciled into one vocabulary yet.)

1. **Assemble the reference sheet — SaaS sites in THIS client's industry,
   derived from the intake and never from taste.** The search axis is
   `industry x SaaS`, and both halves come out of `brand/intake.md`:
   - **Industry** means the industry the client's product is SOLD INTO, and the
     references are the SaaS products sold into it — vertical peers, the sites
     this buyer has already been shown by other vendors. An earlier project sells to
     restaurants, so the references are restaurant-operations software, **not
     restaurants**. Searching the customer's own industry returns the customer:
     "hospitality" gave hotels and dining rooms, every result marked
     `relationship: "broader"`, and that pull is what produced the menu.
   - **SaaS** is the page type, always, whatever the client sells.

   Compose the sheet deliberately — six to eight sites, each row there for a
   stated reason:

   | rows | what they are for |
   |---|---|
   | 3–4 vertical SaaS peers | the credibility floor: what this buyer already expects a serious vendor in their world to look like |
   | 2–3 best-in-class SaaS product sites | the craft ceiling: stripe.com, linear.app and supabase.com measure 9, 10 and 11 sections |
   | 1 direct competitor | the **anti-reference**: measured so the build can differ from it on purpose, never rebuilt from |

   **The intake rules references out, and that is a measurement, not a
   preference.** Read the constraints table before searching. A reference whose
   hierarchy is carried entirely by numerals is unusable for a client who may
   publish no figure; one built on customer logos is unusable for a client who
   may name no customer; one built on integration badges is unusable for a
   client who may name no POS. **Say which constraint killed which candidate
   reference.** A sheet that ignores the constraints sends the founder to pick a
   page we are not allowed to build.

   **Measure every site on the sheet with BOTH dissectors** —
   `scripts/dissect-site.sh` for the paint, `scripts/dissect-composition.sh` for
   the skeleton — and bank the `.comp.json` beside the `.json`. Running only the
   first is what produced the earlier project failure: the library's note on
   carbonenewyork.com read *cream, 83% serif, two weights, four colours*, all
   paint, so the candidate inherited cream and a serif and nothing else.
   Measured properly, that site swings between one, four and eight columns and
   alternates left/centre/right across 11 distinct section shapes; the candidate
   ran 1–2 columns, centred, in every section. None of the structure was in the
   library to build from.

   **Never pick on the founder's behalf.** List every result, report a `broader`
   relationship honestly instead of dressing it up, declare no winner, and wait.

2. **The agent selects 3–5 references with genuinely different LOOKS to build
   from — the founder never picks a reference, they pick a finished page.** A
   non-designer can judge a finished page by gut; they cannot judge a crop sheet,
   and asking them to is how the pick stalled. **Start from the measured shelf,
   `references/page-shapes.md`** — the whole-page shapes already measured here,
   **grouped by what CARRIES them** (illustration / photo / product-UI / type),
   with the sibling pairs too alike to pick both already flagged, and the shapes
   that read as AI-built set aside as things to differ from rather than build on —
   a reference earns its place by taste first, a clean measured skeleton second.
   **Pick across carry-families** so the directions differ by LOOK; go to Details
   only for a look the shelf lacks (its Gaps section names the known ones).
   `scripts/build-reference-sheet.sh` still renders the sheet — a full-page
   screenshot per site with its measured grammar beside it (section count, column
   profile, what carries hierarchy, where the asymmetry sits, how imagery is
   handled, the rhythm) — but the sheet is the agent's working material, not a
   founder decision point. **The directions all sit on the same spine, so what
   must differ is the look** — not the skeleton. The composition gate below no
   longer enforces skeleton difference; it prints each direction's carry-family
   so you can confirm the looks are actually different. Record the chosen
   references and why in `brand/direction.md`, and record the ones measured and
   set aside — a set-aside reference is a decision, not noise, so it does not get
   re-pitched next week.

3. **Each direction is the FIXED SPINE, filled from the section bench, under ONE
   look.** The skeleton is not rebuilt per direction — it is `homepage-spine.md`'s
   ten slots, the SAME for every direction. For each slot you **pluck a section
   from the section bench** (`artifacts/section-library` — measured specimens with
   a layout and a scroll motion baked in, picked the way the nav and footer are
   picked from `nav-library` / `footer-library`; the bench is being built out, so
   until a slot's specimen exists, build it and bank it there). What makes the 3–5
   different is the **look drawn from each direction's reference** — its
   carry-family (illustration / photo / product-UI / type), ground, inks, type and
   vocabulary — run through every slot. **So the directions differ by look and
   paint, and share structure by design.**
   **Narrow the bench by job + flow, not by mood.** Each specimen carries two
   picking tags: `data-flow` (how the section hands to the next — opens / continues
   / breaks / proves / summarizes / any) and `data-register`. For a slot, filter by
   its **job** (which bench page it lives on — hero, stats, how, features, cta,
   seams) and the **flow** your `page-plan.md` calls for at that seam, then by
   content fit (step count, feature count, how many logos). That lands 2–3
   candidates; pick one, name the alternates, founder vetoes. **Register is NOT a
   bench filter.** A motion or layout reads calm or bold from the GROUND under it,
   so almost every specimen is tagged `data-register="inherits"`. Register is set
   once — at the ground + palette (Stage 3): pick the ground from the `surfaces`
   page by register, and every section above inherits that mood. Only a specimen
   whose texture, scale, or a supplied photo fixes its mood regardless of colour
   carries a real register, and those are the only ones register narrows.
   **BUT vary the HERO layout across the directions — pluck a DIFFERENT hero
   specimen from the bench for each** (centred, split, asymmetric, full-bleed), not
   the default "centred text, product below" three times. The full spine stays
   shared, but the hero (and a signature section or two) is where composition
   should differ, so the three aren't one layout in three paints — build it
   straight from the bench at Stage 2, don't hand-draw a generic one. (Observed 23
   Dec: all three directions came out centred-text-product-below because the heroes
   were drawn freehand; the bench is the fix.)
   **Build each direction as a TALLER VERTICAL SLICE, not a lone hero.** A hero can
   look distinctive while the page reverts to the AI kit two screens down (the 3-up
   stat row, the bento of cards) — the sections most likely to revert are exactly
   the ones a founder picking off a hero can't see. So build the **hero + 2–3
   sections below it, stacked as they'd appear, one of them an AI-prone slot**
   (stats / how-it-works / features), with the **scroll + stat motion actually
   running** — a still can't show whether a page reads alive or generated, and that
   is half the pick. Micro-UI stays a labelled placeholder (step 5). The rest of the
   spine is only MAPPED in `direction.md`'s table, not built; the full 11-section
   page is built once, for the winner, at Stage 5. The extra sections are cheap —
   the costly thing per direction is the built ground, paid whether you show one
   section or four.
   **Write the mapping down in `brand/direction.md` as a table per direction, one
   row per spine slot** — the slot and its job, the bench section chosen for it,
   and how this direction's look fills it. **Where the bench lacks a fit, the table
   says so instead of forcing it.** A slot whose usual device is a wall of product
   screenshots does not fit a product with no screenshots yet; the honest row reads
   "how-it-works → no screenshot specimen fits, slot carries the live-read card
   instead", a decision the founder can see and argue with. Substituting silently
   is how a fill turns back into an invention.
   **3–5 built properly, each a distinct look — not three thin reskins.** A thin
   reskin is same look AND same paint; the composition gate no longer fails two
   directions for sharing section shapes (that is the intended build), but it
   still fails shared PAINT — one ground colour or one headline across two
   directions. Build only as many as you can build properly — three real
   directions beat five rushed ones.

4. **The vocabulary pair is DESCRIPTIVE now, not generative.**
   `references/style-vocabulary.md` still gives words for what the picked
   reference is made of, so the brand guide and the build can talk about it, and
   the pair still splits as character vocab (grounds, imagery, signature
   devices) x working-surface vocab (how claims, steps and proof read). **It is
   no longer the brief.** It used to be, and designing from it is exactly what
   went wrong.

### The page type never changes

**What we are building is a SaaS product/service marketing site. Always.**
   Whatever the client sells, the page type is a product site every time;
   stripe.com, linear.app and supabase.com are what that looks like built
   well. **Measure external sites, never ones this harness produced** — our
   own output cannot set the standard for our own output, and a baseline taken
   from it can only reproduce the quality we already have (founder,
   2026-12-10). What changes between
   clients is which sections the page carries and in what order, driven by
   what the product is and who buys it. **The vocabulary pair sets the
   material and the devices — ground, face, rules, how imagery sits, how
   claims and steps read. It never changes the page type.** A candidate that
   turns into a newspaper, a menu, a catalogue or a report has substituted a
   costume for a product site; that is what happened on an earlier project, and it
   came from this skill previously defining the pair as "the production
   process the page pretends to be made by".
   A candidate must still **EMBODY** its pair rather than wear it as a
   colour swap: the material has to run through every crop. The pair splits
   as character vocab (grounds, imagery, signature devices) × working-surface
   vocab (how claims, steps, and proof read).

### Gates run before the founder sees anything

   **Crop test before showing anything:** every crop of the build belongs
   to one of the pair's two names, AND the material system (ground, ink,
   type voice) is continuous through 100% of crops; a colour-swapped template
   fails it. **This test has no worked example yet.** It used to cite a site
   this harness built, which proves nothing about the standard — the example
   owed here is an external site, measured, whose crops hold up. Until one is
   banked, run the test without one rather than borrowing our own work back.
   **The crop test is now an instrument, because as prose it did not run.**
   `scripts/check-composition.sh gates/composition.json` measures each
   candidate's skeleton and fails these ways: one section shape covering
   over half a single page, a candidate flatter than the master it claims to be
   built from, and two candidates sharing PAINT (one ground colour or one
   headline across directions). It no longer fails two candidates for sharing
   section SHAPES — the fixed template + section bench mean shared structure is
   the intended build; it reports that overlap and prints what each direction
   leans on (carry-family) so you can confirm they differ by look. Run it
   before the founder sees anything.
   **Gates run before the founder sees a candidate, never after:**
   `verify-build.sh` + `scripts/detect.sh` + `check-composition.sh` +
   `scripts/check-fonts.sh <url>` + `scripts/check-ai-tells.sh <url>` on every
   candidate. **Each direction is built from its `vocab-map.md` §2b look spec**
   (roster face + weights + tracking + a built ground), so `check-fonts` passes —
   building a direction with an ad-libbed face (Fraunces, Space Grotesk) or stock
   weights is an earlier dry run's miss and this gate fails it. Showing an ungated
   candidate is how four rounds got rejected on the Altair dry run — and how all
   three an earlier project candidates shipped one skeleton restyled. `check-ai-tells.sh`
   is the "does it look AI-made" scan (the measured tells scored against the
   avoid shelf); a hard FLAG is a lead to falsify against the page, and the blind
   read + founder still judge beauty, which no scan measures. The full gate/eval
   map per stage is `references/stage-checks.md`.
   **Always present the 3–5 directions as ONE pick page: `brand/pick.html`** (from
   `templates/direction-picker.html`), each direction shown **beside the reference
   it's built from**, served on a local port — give the founder that single URL.
   Never hand over bare per-direction links; the side-by-side-with-reference pick
   page is how the founder sees and chooses (founder, 23 Dec).
   **The pick page carries a hero-composition toggle** (image below / image right /
   no image) — so the founder also chooses the HERO layout, not just the look.
   Build each direction's hero to honour it: an iframe reads `?hero=below|right|none`,
   an inline render responds to `.hero-below|right|none`. (folkfold = image-right,
   kuote = product window, "no image" = text/ground carries it.)
   **Who picks what:** the founder picks the **direction (look) + the hero
   composition** — the big, composition-defining calls. The agent picks **every
   other section** from the bench; the founder never picks ten section layouts (that
   is the crop-sheet stall — founders judge a finished page). For each section the
   agent **narrows the bench to ~2–3** by the slot's **job** (bench tagged by job),
   the **page-plan relation word** (sequence → steps/scrollytelling, comparison →
   columns, set → grid, dominant → featured), the **direction's register** (motion
   intensity + the ground it sits on), and **coherence** (one page, not ten
   grammars) — then picks one and **names 1–2 alternates** (`agent picks, founder
   vetoes`). This only stays non-random if the **bench specimens are tagged (job +
   relation + register)**; an untagged pile is where a random-feeling pick creeps in.
   **Run the detector through `scripts/detect.sh`, never by hand.** It writes
   every finding to `brand/.detect-record.txt`, and `check-falsifications.sh`
   grades that record rather than the terminal — so trimming the output buys
   nothing. Every an earlier project detector call ended `| grep -v crea…`, deleting
   the cream finding the founder had rejected four times.
   **A finding is fixed, or falsified with an artifact.** The falsification
   names the finding verbatim, says why it is wrong, and cites a file that
   proves it — a crop, a measured number. Prose is not a falsification: two
   findings reading `1.0:1 (need 3:1)`, text the same colour as the thing
   behind it, were dismissed as "a cross-context colour pair", and the
   assertion that had just caught them was rewritten until it exited 0. More
   than three open at once fails on volume, because past that falsifying is
   cheaper than fixing and that is how the habit starts.

5. **Missing assets are placeholders, never a direction.** When the client
   has supplied no photography yet — the normal case at stage 2 — **design
   the page as though the images exist** and stand them in as wireframe
   blocks: the right aspect ratio, in position, labelled with what will fill
   them. The images get generated after the pick (step 6 below) and dropped
   into those slots. **Never choose a direction because it needs no
   photography.** Two of three an earlier project candidates were picked partly on
   that basis, which turned a supply problem into a design decision and
   narrowed the set before the founder ever saw it.

6. **The user never needs photos of their own, and generates nothing until
   they've picked.** Candidate prototypes render on PROVISIONAL grounds — a
   shader wash in each direction's colour family, labelled as a stand-in
   (allowed only on the pick page; a shipped page's ground is always a
   treated photograph). After the pick, AND ONLY IF the winning direction
   calls for photography at all — not every direction does; "whether this
   client uses glass at all" applies to grounds too — hand the user ONE
   GPT-ready image prompt: the winner's atmosphere plus the non-negotiable
   technical lines. `references/image-prompts.md` has the template and the loop: ask
   for 3-4 variations, run `scripts/check-ground.py` on each, let the user
   pick among the ones that reach AA with the lightest scrim (the kuote
   meadows moment), bake the shader treatment. The palette is sampled from
   that ground at stage 3 — after the pick, so nothing downstream ever sat
   on the placeholder. Never describe an image and hope; never leave the
   generator unnamed; never generate type, UI or faces.
   - **Interactive grounds (the HARD class) → `references/interactive-grounds.md`.**
     A generated image ground is a prompt a non-designer can run. An *interactive*
     ground (cursor-reveal, ambient motion) can't be reduced to a prompt — it is
     built once with a designer, then banked as a parameterized component (edit
     `CONFIG`, re-dial with `?tune`). Default to the image ground; reach for a
     banked interactive component only for technical/data products where it earns
     the one character deviation. First component: `examples/halftone-ground.html`
     (neutral paper hiding a colour gradient the halftone reveals under the cursor
     + in slow ripples). If none fits and there's no designer time, use an image
     ground — never improvise an effect from scratch.

   **The ground must SUPPORT the visuals that sit on it, not merely be pretty.**
   A feature that draws live reads on the room (floor state, detection) needs a
   ground that actually shows those states — a dining room of only empty tables
   cannot carry "ordering / waiting on a check", and forcing the labels on anyway
   reads as nonsense. So the prompt describes the *scene the feature needs* (e.g.
   a busy service, tables in varied states), the build ASKS the user to generate
   it, and if the delivered image does not support the reads it is regenerated —
   never faked, never forced. (an earlier project Floor Intelligence, 2026-12-14.)



## Stage 3 · Brand guide — INHERIT the pick, then formalize and tune (never invent)

**Stage 3 does not invent the look.** The type (face + weights + tracking),
palette (ground + ink + accent) and ground treatment were decided in Stage 2's
`vocab-map.md` §2b and are already in the picked direction. Stage 3 **inherits
those values** into `style-guide.md`, then formalizes the rest and tunes against
the real page. If you find yourself choosing a face or a ground colour here, the
Stage-2 spec was skipped — go back; inventing paint at Stage 3 is what left the
directions built on defaults.


3. **Write the style guide, then cite every number.** The numbers go into
   `brand/style-guide.md` first (start from `templates/style-guide.md` — every
   table in it carries a Source column on purpose). Then, in the prototype, put a "where these numbers came
   from" table at the bottom, one row per decision, naming the site it came from. If a
   row has no source, the user is entitled to ask why, and usually the answer is that
   you made it up. `scripts/check-style-guide.sh <client-dir>` is the Stage-3 eval:
   it refuses if any value row carries no Source, or a required section or the
   contrast floor is missing. How this client's colour, ground and type values are *derived* —
   `references/palette-derivation.md`. For what consensus says beautiful systems share —
   `references/design-principles.md` (13 sourced rules).
4. **Render the brand book.** `brand/style-guide.md` is the binding text; the
   BOOK is its agent-facing rendered twin — copy `templates/brand-book.html`
   to `<client>/system/guide.html` beside `system/tokens.css` (the one token
   home; move the reference page's `:root` there) and fill every SLOT. The
   template's own laws, proven on the Altair dry run (founder: "make this
   the template"): swatches render LIVE from tokens.css so the book cannot
   drift; every section teaches by rendered specimen, never prose alone;
   every law carries a source span; the do/don't pairs are THIS project's
   own rejected moves from direction.md, never generic; the header names
   the contract (style-guide.md binds values, direction.md binds decisions,
   tokens.css binds the CSS). Canon coverage the template enforces:
   wordmark rules, interaction states, image jobs rendered as miniatures,
   layout/pulse, claims &amp; constraints, accessibility floor, cumulative
   forbids.
   **The book holds no voice, tone, wording or SEO guidance —
   `concise-product-copy` owns that** (launch-template
   `.agents/skills/concise-product-copy/SKILL.md`; the Brand voice rules it
   reads are in that repo's root `AGENTS.md`), **and a second source would
   conflict with it on the same sentence.**
   What the book does carry is the intake's FACTUAL boundary (never-claim
   list, exact figure set, naming and casing), because the banned list feeds
   `check-conformance`'s `bannedCopy` regexes and the figure set is what
   stops an agent inventing a number. Facts in, style out.
5. **Let the user tune, then bake — AFTER the book exists, AGAINST the real
   page.** The Altair dry run's sequencing lesson: the founder's real tweaks
   (softness, image purpose, blends) only surface once the picked page sits
   on its real photographs — so book v1 comes straight from pick + chosen
   ground, and the tune round runs with the book open. Every accepted tweak
   edits the style guide/book FIRST, then the page. Ship sliders for anything subjective (tracking, weight,
   leading). Print the resulting CSS in a copyable box. When they hand back values, make them
   the defaults and say so. Never make them re-slide: if changing one control silently resets
   another, that is a bug, not a preference.

### The visual families — agreed here, before any set is built

`brand/visual-families.md` names the **4–6 registers this client's product
visuals are allowed to occupy**, one short section each: what belongs in it,
what does not, and which ground and surface it uses. It is written at this
stage, with the founder, and it is the thing `micro-ui` reads before it builds a
set.

Derive the families from what the product *is*, never from a list of visual
tricks. A product whose cameras watch a dining room earns a camera's-eye family
(full-bleed room, detection drawn on it, no panel) that would be meaningless to
a payroll tool. The families do not transfer between clients; the habit of
having them does.

**A family is an object, not a mood.** The useful way to name one is the thing
the visual physically is — the surface the feature actually lives on. That makes
the family testable: two scenes in different families cannot be mistaken for
each other at a glance, because they are not the same kind of thing. An earlier project
settled on five, and this is the shape to copy (the words are its own):

| Family | The object | What may go in it |
|---|---|---|
| Phone | a real iPhone, screen-accurate | what actually arrives on somebody's phone |
| Kitchen/till hardware | an expo display or a POS terminal, dark screen, lit by the room | what runs on fixed hardware in the building |
| Printed record | a thermal receipt strip | what literally prints at the till |
| The room | full-bleed photograph, the read drawn on it | what a camera sees |
| Dashboard | a cream panel of rows | a view somebody opens to read — and nothing else |

**The relevance law, which is the whole point of naming families as objects:**
the surface must be the object the feature actually lives on. Receipts only for
what prints; phones only for what arrives on a phone; dark screens only for
hardware; the room for what the camera reads; a panel only for a true dashboard.
A feature dressed in a family it does not belong to is a costume, and it reads as
one. The founder's instruction on 12 Dec 2026 was blunt: "only use the receipts
where relevant."

Each family's object is **measured, not invented** — the same law as every other
number in this skill. The phone family exists because an invented phone
silhouette was rejected and a real device's proportions replaced it; the receipt
family exists because an eyeballed receipt was rejected and a real component was
dissected to rebuild it.

**Why this is a stage and not a judgement call during the build.** Asked for 26
feature visuals without an agreed family set, a build drew all 26 from the same
general-purpose register — a photograph with a panel of rows on it — and the
founder's verdict was that they all looked the same (2026-12-11). The families
are what let a visual refuse the obvious depiction. Agreeing them with the
founder costs one conversation; discovering them after 26 visuals costs the set.

Pair it with the one-approval rule: when the founder approves one visual out of
five, that is one data point about one family. It does not authorise making the
other four resemble it — that is how a set converges.

### A rebuilt reference never carries the reference's own assets

When a measured site is rebuilt into a library page, its **photography becomes a
slot, never a file**. Declare the ground as a token (`--ground`, filled by a
placeholder wash in the library page) and let the project's own image fill it,
so the mechanism is what transfers and the picture is not. Same reasoning as
the hex: a reference's ground baked into a rebuild is a reference's ground
shipping to the next client, and the whole point of the harness is that two
companies through it do not look like siblings.

This applies to every asset a reference supplies — ground photographs, logos,
illustrations, icon sets. Measure the SIZE, the POSITION, the crop ratio, the
treatment; slot the content.

**Colour the same way.** A library page renders every rebuilt reference from
ONE set of tokens, and those tokens are the project's — `--ground`, `--ink`,
`--ink-2`, `--line`, `--accent`. Swapping the token block must restyle all of
them at once; if one rebuild carries a literal hex, it is the reference's brand
shipping into the next client's build. The library page states its token block
at the top and every rebuild reads from it, so a founder can see the twenty
mechanisms wearing their own colours and judge the mechanism rather than the
palette.

### Brand values are never in this skill

**The client's `brand/style-guide.md` is binding.** Read it before building or changing any
page — the harness says so (`lt/AGENTS.md`) and the DESIGN checks gate on it. Take every
colour, face, weight, size and tracking value from it. If a value is wrong, **change the
style guide first, then the page.** Never carry a value from another client's site, from a
reference site, or from a previous session.

This matters because the point of the harness is that two companies through it do not look
like siblings. A hex or a tracking number that travels between projects is exactly the leak
that makes them look alike.

So the split is:

| Transfers between clients | Never transfers |
|---|---|
| How to measure a reference site | The hexes you measured |
| Shadow construction, value restraint, container units | The ground colour |
| That tracking tightens with size | What the tracking is |
| That figures need parallel units | Which figures |
| The frosted-glass recipe | Whether this client uses glass at all |

If the style guide has not been written yet, **write it first.** A prototype built before the
guide produces values that then get retro-fitted into the guide, which inverts the whole
dependency. Build order is: category scan → style guide → pages.

## Stage 4 · The shared design system (from the second surface on)

The style guide holds the client's values; the **design system** holds the components that
consume them. **Fill `brand/design-system.md` from `templates/design-system.md`** — the
component inventory, the states each must define, the 3-tier token taxonomy, the patterns
and the accessibility floor, with a `/dev` specimen per component. It is the field spec the
build composes from; `scripts/check-design-system.sh <client-dir>` gates its completeness
and **Stage 5 may not start until that passes** (the brand guide was fully templatised and
the design system was prose — which is how a build invented four buttons and three card
grammars route by route). Full doctrine with the kuote evidence: `references/design-system.md`.
The short form, binding on every harness-built site:

- **Any UI request starts at the client's design guide and shared components.** Compose
  from what exists; extend a shared component for a recurring need; update the guide page
  in the same change. Never re-type CSS for an object that has a canonical component.
- **One token home** — the sheet every route loads. A page-scoped `:root` breeds mirrored
  hexes in modules and `var(…, fallback)` hedges in components; a mirrored hex is a token
  that stopped being one.
- **Page sheets never style bare elements.** Next.js keeps a visited route's CSS loaded
  across client-side navigation, so a bare `section` rule in a page sheet styles every
  route the user reaches afterwards — right on hard refresh, wrong after client nav.
  Scope element rules with `:where(.page-root)` (zero added specificity, so the sheet's
  internal cascade is untouched; a plain class prefix out-ranks component classes and
  breaks it). `scripts/check-scoped-styles.sh` gates this.
- **The CTA banner and each recurring card grammar get ONE parent** that owns surface,
  spacing and responsive behaviour, with slots for heading / copy / actions / media. Same
  component when only content or placement changes; a named, guide-rendered variant only
  for a recurring semantic need; a child extracted when it has a real second consumer.
- **Radius nesting is law, checked rendered:** evenly inset concentric child =
  max(0, outer − inset); zoomed stage in a card well = stageRadius × zoom < cardRadius.
- **The guide is a `/dev` route importing the real component modules** — default, variants,
  long heading, missing optional content, narrow/wide, keyboard focus — never a page that
  restates values by hand.
- **Migration ends with deletion**: dead styles removed after a consumer grep, checks
  re-run, narrow+wide inspected, and a written list of pages migrated / variants retained /
  anything unverified.

## Stage 5 · Build — craft constants and the anti-AI rules

### Build each section from a measured reference → `references/section-build.md`

Stage 5 is not built from imagination. **Every band of the page is dissected from
a measured reference and rebuilt in the bible** — the Stage-2 hero discipline,
applied section by section via Details MCP (and the details.so vault / spell.sh,
which carry real code). The rule: **structure from the reference, soul from the
bible** — pull the mechanism/layout, rebuild in the project's own tokens, never
bake the reference's colour or type, or the page becomes an effects zoo. Default
picker: **agent picks, founder vetoes** (name the pick + 1–2 alternates). Section →
category map, the 0-credit search loop, and the worked example (Interfere → Solder
logo strip) live in `section-build.md`. The founder's curated features/solution
pool is **pre-studied** in `references/section-motion-catalogue.md` — 21 reference
sections with their EXACT motion (easing/duration/stagger) and a four-family
synthesis — so a picked section comes with its animation attached. Match both
**layout AND motion** to source; a rebuilt layout with approximated motion is the
AI tell (see `section-build.md` → "Study the animation").

### Before any route: the page plan and the forbid list

**A section's shape is a claim about how its items relate.** A divided stack
says these follow one another; columns side by side say compare these; tiles of
unequal size say these are all true at once and this one matters most. Pick the
shape before deciding what the items ARE to each other and the page spends
itself making claims that are not true of its own content — most visibly when
the shape contradicts the copy, as "Five pieces. Start with one." did by
rendering 01–05 in order.

**Before the first route, the design system must be built.** Run
`scripts/check-design-system.sh <client-dir>`; a FAIL blocks the build — every
component in `brand/design-system.md`'s inventory needs its `/dev` specimen and
`tokens.css` every foundation category, because a build that invents components
route by route is how one site shipped four buttons and three card grammars.

So, per route, before building: write `brand/page-plan.md` from
`templates/page-plan.md`. The argument first — proof may never appear before
the claim it proves — then one row per section giving what it **adds** (the one
thing it tells the reader that no earlier section did; two rows with the same
answer are one section, so merge them), its items, its relation
(`set` · `sequence` · `comparison` · `dominant` · `single`), its shape and why
that shape. `scripts/check-page-plan.sh` grades the built page against it; run
it with no plan to scaffold one off a page that already exists.

**The shapes are never in this skill.** The five relation words transfer; the
shapes come from THIS project's references — and search them by the section's
**job**, not its look, because a problem section and a capability section are
different jobs while the catalogues index by visual type. Dissect what gets
picked, bank it in `references/dissections/`, and **name that record in the
plan row's `source`** — the gate checks the file is really there.

That last part is not bookkeeping. A gallery with no dissections behind it is
not a library: `footer.design` sat in this skill's prose from the start with no
row in `build-sources.md` and no records behind it, so "use the footer library
for reference" resolved to browsing and building from memory, and the footer
that shipped had a 216px wordmark, three content-width columns, a column of one
link and a 0px link gap — every number a browser default. Naming where to look
is not the same as having measured it.

And turn the style guide's Forbids section from prose into
`gates/forbids.json`, checked by `scripts/check-forbids.sh`. Every founder
rejection becomes an entry the day it is said: the earlier project hairline had to
be reported three times because the first two corrections lived in a chat log.
The skill ships three kinds of check — `absent`, `geometry`, `declared` — and
not one rule.

### Craft constants

**Construction transfers. The numbers mostly do not.** This section used to say "physics,
safe anywhere", and under that cover three values sat here as law that were one project's
taste: the frost depth, the window radius, and the serif/grotesk tracking ratio. Each line
below is now labelled as one of three things — a **relationship** that held across
`references/dissections/`, a **measured range with the sites named**, or a **house rule** the
sample does not support either way. Where the sample disagrees with itself the instruction is
to measure the client, never to take the middle. Colours still come from the style guide.

**Window chrome**
- **Radius: measured 10–26px, and the sample does not explain where in that range a frame
  lands.** savvia's app frame and mymind's container run 12; grida's six windows 16 and its
  dark node 13; skydive 12 on its floats, 15 on the device screen, 18 on its main card;
  savvia's composer 22; joinvoy's cards 24; littlebird's panes 24 inside a frame at 26. Width
  does not predict it — mymind is 1368px wide at r12, littlebird 1040px at r26. **What did
  hold: a set of peer surfaces shares one radius exactly** — grida's 6 windows all 16,
  skydive's 4 floats all 12, joinvoy's 3 cards all 24, littlebird's 3 panes all 24. Pick one
  number per client and repeat it; the sameness is the craft, not the value.
- Nesting gives no rule either: mymind's radius goes **up** going inward (12 → 16),
  littlebird's **down** (26 → 24 → 18). Both were measured a day apart and both read as
  composed.
- All four corners when the window floats.
- **Shadow is two layers** — that part holds on every tinted floating surface measured
  (littlebird per pane, mymind, skydive). One layer alone reads as a sticker. The geometry
  that held on the warm two-layer sites, littlebird's four panes and savvia's frames:
  ```
  long layer:     y ≈ 0.55 × blur    spread ≈ -0.58 × blur
  contact layer:  y ≈ 0.50 × blur    spread ≈ -0.65 × blur
  ```
  e.g. littlebird's notes pane `0 48px 80px -44px` + `0 16px 30px -22px`; savvia's app frame
  `0 40px 80px -44px`. **The relationship breaks on white grounds** — grida's windows
  (`0 12px 50px 0`) and joinvoy's cards (`0 18px 40px 0`) carry **zero spread**, and mymind
  runs y ≈ blur (`0 57px 60px -54px`). Derive the spread from the blur on a warm or textured
  ground; drop it on white.
- **No portable alpha.** grida on white runs `.047` on one layer; littlebird on warm bone up
  to `.55` on two; skydive `.14` + `.04`; joinvoy `.133`. An 11× spread, which is why
  `library.md` states it as "shadow weight follows the ground" and not as a number. On white,
  lighter than instinct says.
- **Tint toward the surface's own content, not the ground.** littlebird gives each pane its
  own hue — olive frame, green notes, plum routing, navy follow-up; mymind tints to its
  accent `#ff5924`. A grey shadow on a warm ground is the tell, but matching the ground is
  not the fix; matching what the card holds is.
- A dark surface swaps its contact layer for a 1px rim — grida's output node,
  `0 0 0 1px rgba(255,255,255,.04)`.
- **Sidebar against content pane: a few points of value, not a contrast step.** Measured:
  mymind `#fff` → `rgb(252,252,254)`, three points; skydive `#fff` → `rgb(251,250,249)`,
  four. littlebird's frame → pane is the widest in the set at 11/15/23 points
  (`rgba(255,252,240,.6)` → `rgba(244,237,217,.6)`) and still not a contrast step. *That
  restraint is what reads as expensive, not the radius.*

**Frosted glass — measure this one per client. There is no consensus value.** The
construction is all that transfers; fill the slots from the table below and from the ground:

```css
background: <fill from the client's ground, measured>;
backdrop-filter: blur(<smallest that still separates>);
-webkit-backdrop-filter: blur(<same>);
border: 1px solid <rim brighter than the fill on white, darker on a warm ground>;
```

| Site | Blur | Fill | Edge |
|---|---|---|---|
| littlebird | `4px` | `rgba(255,252,240,.6)` | 1px dark `rgba(27,28,21,.14)` |
| skydive | `12px` | `rgba(255,255,255,.45)` | 1px **white `.65`** — brighter than its fill |
| savvia | `16px saturate(1.2)` / `22px saturate(1.5)` | oklab `.58` / `.86` | inset ring, no border |
| titan | `4 / 12 / 16 / 128px` | — | none, on any of the four |
| mymind, grida | `4px` | — | — |

- **The ground picks the blur, not taste.** `library.md`'s controlled finding: `blur(4px)`
  and `blur(18px)` are *indistinguishable over a smooth gradient*, because a gradient blurs
  to itself. Only over high-frequency ground does the difference exist, and then 4px
  separates the panel while 18px erases what is behind it. Build the textured ground first,
  then take the smallest blur that still separates.
- `saturate()` above 1 is **one site**: savvia, at 1.2 and 1.5. littlebird, skydive, titan,
  mymind and grida ship none. Blur does desaturate; the references mostly let it.
- On white a **light rim brighter than the fill** reads as a lifted edge where a dark border
  reads as a box (skydive, `.65` over `.45`). On a warm ground littlebird does the opposite,
  a dark hairline at `.14`. Pick by ground, and note titan ships four blurred layers with no
  edge at all.
- Only over something worth blurring. Over a flat fill it is just grey and the compositing
  buys nothing.

**Scale off the container, not the viewport.** `container-type: inline-size` on the stage,
`--u: <100/designWidth>cqw`, every size `calc(N * var(--u))` with N in design px. One
component at any width, no breakpoints. Restack with `@container`, not `@media`. House
rule — no dissection measures container units, and the only number in it is arithmetic.
For a fixed-width stage in a card well, the exact-fit form is
`zoom: min(1, calc(100cqw / <stageWidth>px))` on the stage with `container-type:
inline-size` on the well — the stage renders at exactly the card's inner width at every
viewport (stepped per-breakpoint zooms leave it narrower than the card between steps,
which the founder reads as "not full width"). Pin `well > div { width: 100% }` or a flex
well shrink-wraps it ragged.

**Type craft**
- **Negative tracking at display size is a default, not a law.** Five of six measured sites
  go negative; titan sets every heading at `letter-spacing: normal`, on one family and one
  weight, and it is the library's exemplar for hierarchy from size and colour.
- **It does not loosen smoothly as type shrinks.** Two sites hold **one em value across a
  size band** — savvia −0.020em at both 85.4px and 72px, littlebird −0.040em at both 72px and
  54px. Two do step with size: grida Inter −0.067em at 113.8px → −0.058em at 78px, skydive
  Aeonik −0.025em at 50.4px → −0.010em at 46px. And mymind inverts inside its own ladder —
  `library.md` has it tighter at 24px (−0.040em) than at 40–48px (−0.035em). So set tracking
  **per role** — display, head, body — and measure each role. Don't compute it from a size.
- Body tracking is not always negative: ElevenLabs opens to **+0.010em** at 15–16px
  (`library.md`, Inter table). It is the only site in the set that does.
- ~~Serifs absorb far tighter tracking than grotesks; a grotesk wants roughly a third less.~~
  **Falsified, and backwards.** The two measured serif displays are the *loosest* values in
  the set — savvia −0.020em and littlebird −0.040em, both at 72px — while the measured sans
  displays run −0.058 to −0.067em (grida, Inter) and −0.060em (mymind, Avenir at 140px). The
  sizes differ, so the comparison is confounded and the sample settles nothing; what it does
  not support is a fixed ratio in either direction. Measure the face you are actually using.
  The "roughly a third" traced to no file.
- **Never a light weight for sans display above ~40px; thin cuts go spindly.** House rule.
  The dissections count weights and sizes separately and never join them, so no file on disk
  says which weight carries a given size — and two sites ship light cuts at volume
  (grail-app's *dominant* weight is 300 at 39%, savvia runs 300 ×112). Every display weight
  actually recorded is 400 or 500.
- Request a variable range (`wght@100..700`) or the browser silently clamps a weight to the
  nearest end of the range you asked for, and the user judges a number they never saw.
  Browser mechanics — nothing to measure.
- Give display, section heads and small-screen their own tracking values — **on two of four
  sites.** grida and skydive step between h1 and h2; savvia and littlebird use the identical
  em value for both. One value for the whole display band is a defensible choice.
- **Font smoothing is global or nowhere.** `-webkit-font-smoothing: antialiased` scoped to
  one route's sheet makes identical type read heavier everywhere else — the founder reports
  it as "the font weight is different". It belongs on `body` in the global sheet.

### Rules that keep it from looking AI-made

**Before the founder sees the build, run a self-critique pass against
`references/jaz-taste-and-type.md`** — the enforced bar (anti-AI, light weights,
match-by-ink + the kuote tracking curve, every image treated to AA, product-UI
in product-UI slots, real variety) — and fix the misses. For a non-designer run
there is no eye in the loop, so this pass stands in for one. The rules below are
the specifics that pass checks.

1. **Real content, always.** Grey placeholder bars are the single clearest tell. Write the
   actual ACORD line, the actual dollar value, the actual page citation. If you don't know
   the domain well enough to write real content, that's the problem to fix first.
2. **Figures must be parallel.** A row of `90s / 0 / Yours` fails because one of them is a
   pronoun wearing a number's clothes. Same kind of thing, same unit family, or it isn't a
   stat row. Give every figure a unit label — it also rescues a lone `0` from being one glyph.
3. **Grounds come from a treated photograph, never CSS pretending to be a landscape.**
   Stacked gradients read as unprofessional the moment they try to depict something. A real
   photo with a shader over it (directional smear, defocus, painterly warp) is the pastoral
   look. One starting point is on disk — the ICM preset in
   `artifacts/design-bakeoff/ground-shader.js`: `blur .047 / angle 29° / grain .10 /
   sat .93 / lift .04`. The painterly `warp .37` and the defocus triple that used to sit
   here trace to no file; re-derive them against the client's own image before quoting
   them. Grain `0.10` on photographic treatments, `0` on a woven one — one process per
   image, never a filter stack.
4. **The palette is sampled from the ground image, not chosen.** Pick the picture, read six
   hexes out of it. Colour stops being taste and becomes a consequence.
5. **Decoration that pretends to be meaning is worse than no decoration.** A connector line
   that ends in empty space, or crosses the value it points at, reads as nonsense. If a
   graphic claims a relationship, it must terminate on the thing it relates.
6. **A wordmark's typeface does not set the system.** Vestris pairs its own wordmark with
   Instrument Serif *and* Geist. If the user wants coherence anyway, build the toggle and
   let them look rather than arguing.

### Mobile is an act of its own

Scroll choreography written for desktop does not shrink — it breaks. Under the small
breakpoint the hook bails and the page tells the SAME story statically: one exemplar
instead of four stacked repeats, captions moved in front of their objects, connection
drawings redrawn for the stacked topology (curved wires down the gutter beat a desktop
fan squeezed sideways). "Shorter micro UIs" on mobile means the measured stage floor
(`stage-floor.sh`), not a guess. The patterns that survived the founder's mobile pass
are in `references/patterns.md`.

### Footers: start from the bench, don't redraw one

`artifacts/footer-library/index.html` holds **nine measured footers**, each
rebuilt in our own markup from sizes read on a live site, with the template's
links and the company name as a field that is resized to fit. `pick-sections.sh`
writes the one to use into `brand/sections.md`. Take the arrangement and its
measurements from the bench and every colour, face and radius from
`brand/style-guide.md`. Read `references/footer-library.md` for which footer
suits which client and the four rules they share. To add one, measure the live
footer with `scripts/dissect-footer.sh` first; do not build from a screenshot.

## Stage 6 · Verify & bank

### Verify the build — not just the references

`dissect-site.sh` measures somebody else's site so you can learn from it.
`verify-build.sh` measures **yours**, so you can tell whether you applied what
you learned. **Run it before you show the page to anyone**, and run
`scripts/check-ai-tells.sh <url>` on the built page too — the "does it look
AI-made" scan (measured tells scored against the avoid shelf; a hard FLAG is a
lead to falsify, not a verdict). Then the blind read for comprehension.

```bash
scripts/verify-build.sh http://127.0.0.1:3061/your-page.html
```

It loads the page at three viewport heights plus 390px, emulates reduced
motion, scrolls each photographic ground into view, and reports pass/fail on
nine things that the library says separate a good page from a nice-looking one:

| Check | The rule it enforces |
|---|---|
| Type families ≤ 2 | hierarchy comes from size and colour, not more faces — **house rule, stricter than the references** |
| Neutral text ramp ≤ 4 steps | titan's grey ramp is tiny **by usage** — **house rule, counts distinct colours** |
| Section rhythm quantised | one unit and its double — it infers the unit as the GCD of the real ink-to-ink gaps |
| Nothing clipped at any height | a stage that fits your monitor is not a stage that fits |
| Text over grounds passes AA | the real composited pixel, through every scrim and card fill |
| Pin budget 2–4 screens | 8 of 9 measured acts land in 2.0–3.8; the script passes 1.5–4.5 |
| Reduced motion shows everything | two of six measured sites ship no handling at all |
| Mobile: no overflow, nothing hidden | littlebird treats mobile as reduced-motion |
| No console errors | — |

**Two of the nine are house rules, not measured laws, and the column used to pretend
otherwise.** A families cap of 2 would fail 10 of 13 measured sites (mymind loads 12,
littlebird 6, savvia 6, grida 5); `library.md`'s refined law is *dominance* — one face
carries 60–100% of text nodes on 11 of 13 — so a fail here means check dominance, not
rewrite the page. And titan, the exemplar the ramp check cites, measures **11** distinct
neutral text colours; three of them carry 240 of its 283 text nodes. The check counts
colours with no usage threshold, so titan would fail it. Both are stricter than the
references on purpose. Say so when you report a fail.

**The contrast check is the one that earns its keep.** It samples the actual
canvas pixel under each run of text, then composites every layer the browser
says paints between the photo and the words — scrims, translucent card fills,
the text's own background. Eyeballing this is not possible and arithmetic on
the gradient stops is not reliable. On its first honest run against a page that
four rounds of hand-written checks had already passed, it found `--ink-3` at
**3.43:1** on every 10px label and the amber citation chip at **3.71:1**.

Three ways it lies to you if you let it, all fixed and all worth knowing:
- Measure at the centre of the **words** (a Range over the text node), not of
  the element — a chip whose box also covers a sub-label samples the wrong spot.
- Skip any text the browser's own hit test does not return at that point. A
  rectangle is not the same thing as being on screen: collapsed panels and
  not-yet-lit captions have rects but no pixels, and score a meaningless 1:1.
- Scrims are `pointer-events:none`, so the hit test skips them. The script
  patches that off for the length of the measurement. Missing the scrim inverts
  the answer.

`verify-build.sh` never clicks either, so **a collapsed morph panel and a
clipping bug look identical to it**. It now exempts a clipped box that declares a
transition on its own size, and a child parked outside by an ancestor's
transform. Both exemptions were falsified against a page with one real clip and
one morph: it still reports the real one.

**When a check fails, triage before you change the page.** Several of the first
failures this script reported were its own bugs — `<title>` counted as black
text, a hover button at `opacity:0` counted as clipped, the deliberate portal
collapse counted as clipping. A checker you have not falsified is just a second
opinion from yourself. Fix the checker, re-run, and only then fix the page.

### The site-level gates (ported from the kuote build)

`verify-build.sh` judges one page's craft. Further instruments judge the
SITE and the visual family — every one was written because a founder caught
the defect before the check existed (the full story per rule:
`references/retros/kuote-launch-site.md`). They live in `scripts/` with a
config file each; `scripts/CHECKS.md` documents them.

- `check-conformance.sh` — every route: no computed weight over what the font
  loads, no off-token colours, heading emphasis is colour not weight, no
  overflow, banned-copy regexes (case-insensitive — `portal.progressive.com`
  slid past a case-sensitive one), token scopes resolve, **every text node
  clears the contrast floor against its real composited background** (both
  colours in an invisible button are usually legal tokens, so the palette rule
  cannot see it), and **no text renders in a family the guide never named** —
  that is text no stylesheet reached, which is how a footer shipped unstyled on
  nine routes. Point `bannedCopyFile` at `scripts/banned-template-copy.txt` so
  the launch template's own demo copy is banned on every client without anyone
  having to remember it.
- `check-loop-frames.sh` — **a looping visual has no resting pose, so one
  screenshot certifies one frame.** Samples each scene across a full loop and
  fails on content crossing outside its stage, two labelled things colliding,
  an element visible in only a sliver of the loop, or a stage that spends most
  of its loop not yet whole. Run it on any set that animates, before the
  founder sees it: on 12 Dec 2026 a founder found all four of those defects by
  screenshotting a gallery that had been reported fixed.
- `blind-read.sh` + `check-blind-read.sh` — **you cannot judge whether your own
  scene is legible.** Shoot the set, hand the images to a fresh-context agent
  that has not seen the feature list, and grade what it says each picture
  shows. See the dispatch rule below.
- `audit-visual-family.sh` — a visual set: per-visual word count against the
  family budget, only ladder radii, grounds rotate, the stage is one fixed
  box for the whole set and no animation beat moves it (sampled at two beats).
- `check-floating-text.sh` — no text floats on photography: every visible
  text node has an opaque (or genuinely frosted: alpha ≥ .6 WITH backdrop
  blur) ancestor. Multiple opaque objects are fine; floating words are not.
- `check-tokens.sh` — static: every `var(--…)` in the sources resolves to a
  real definition (the `--k-inset` bug); warns on mirrored hexes.
- `check-single-ground.sh` — static: the shared frame owns the ONE
  photographic ground; any other use of it is the double border.
- `check-scoped-styles.sh` — static: no bare element selectors outside the
  declared global sheets (the cross-route leak: a page sheet's `section`
  rule padded every hub section via client nav; right on hard refresh,
  wrong after navigation). `:where(.page-root)` is the passing form.
- `stage-floor.sh` — painted-extent floor across four animation phases: no
  cell's painted content leaves the stage box, and the report says how
  short the stage could run.
- `check-lead-visuals.sh` — "the twins": adjacent cards sharing a lead
  visual warn; one visual over 34% of a directory's leads fails.
- `check-og-renders.sh` — share cards: every route's og:image loads at card
  size and its text band is LEGIBLE, measured in pixels (Satori drops whole
  layers silently — the invisible scrim shipped three byte-identical
  "fixes"); warns when every card renders identical (rotation dead).
- `check-cover-ratio.sh` — artwork at native aspect: a cover crammed into
  the wrong box reads "zoomed in". Grounds crop by design — exempt them in
  config, which makes the exemption a recorded decision.
- `check-duplicate-links.sh` — chrome links: two labels, one destination
  ("book a demo and contact is the same page").

### The blind read — dispatching it, and what a miss means

Run it on any set past about five scenes, **before the founder sees it**.

1. Write the key as part of the set plan, not afterwards: per visual, the
   feature and two or more `accept` words that mean the reader saw the right
   thing, plus `reject` words that mean they saw the wrong one. Two scenes may
   not share an accept word — if one word fits both, the scenes are not
   distinguishable in words, which is the finding.
2. `./blind-read.sh br.json out/` shoots each scene cropped to itself.
3. Dispatch a **fresh-context agent** with `out/questions.txt` and nothing
   else. Not the feature list, not `brand/visual-families.md`, not the style
   guide, not this conversation. The brief tells it not to go looking either —
   a reader who has read the answer is spent, and the reading has to be re-run
   with a different one.
4. `./check-blind-read.sh out/ answers.tsv` grades it.

**On a MISS, the scene gets rebuilt. The key does not get loosened.** Widening
an accept word until the answer fits is the same move as loosening a threshold
until a gate goes green, and it is the move this whole file exists to prevent.
If the reader described shapes — "some words on a cream panel over a dark
background" — that is the founder's "i still dk what is going on" arriving
early and cheap, which is the entire value of running it.

The check cannot prove the reader was blind; nothing in a script can. The
answers file names its reader, this rule says who may be one, and the builder
writing its own answers is a gate run in bad faith, like any other.

### The section read — do two sections say the same thing?

Run it on every finished page at stage 6, the same way as the blind read.
`check-page-plan.sh` makes you write what each section adds, but it can only
compare your own wording, and you cannot see a repeat in a page you planned.
1. `./read-sections.sh <url> out/` shoots each section by itself.
2. Dispatch a fresh-context agent with `out/questions.txt` and the images only.
   It says what each section tells it, then names any two that tell it the same
   thing.
3. `./check-section-read.sh out/ answers.tsv` grades it. A named pair fails.

**On a named pair, merge the sections.** Do not restyle the weaker one: a dry
run rebuilt a repeated section three times before its founder asked what the
difference was. A repeated call to action is not a repeat.

**Instrument discipline, learned the expensive way:**
- **Gate the class, not the instance.** Every instrument exists because the
  founder caught one case — but a check written at the case's level only
  protects that case (the hub's corner got fixed while the homepage carried
  the same inversion for weeks). When a catch lands, write the rule one
  level up: not "the hub card radius is 20", but "any nested rendered
  corner sits inside its parent's". The founder's catches are samples of a
  class; the class is what gets a gate. And know the limit: no gate covers
  a failure class nobody has imagined — that cover comes from the
  class-level instruments (verify-build, check-components) and from the
  design system making each bug exist in ONE place instead of three.
- Every instrument ends in a per-subject ok/FAIL line and one final verdict,
  and its wrapper exits non-zero on FAIL. A table nobody gates on is
  decoration — a transparent root shipped while the audit was PRINTING
  rootA=0, because no line failed.
- A probe that clicks must settle the page first (step-scroll so every
  ScrollTrigger and pin lays out), re-measure its target fresh, and assert
  the rect is inside the viewport before clicking. A probe that can miss its
  target reports phantom bugs with full confidence.
- Verify COMPUTED styles, never the stylesheet. The minifier strips the space
  in multi-function filter lists (`blur(12px) saturate(1.15)` ships invalid
  and computes to `none`); the first "frosted" header had no blur and only a
  `getComputedStyle` probe caught it.
- **The symptom "right after hard refresh, wrong after client nav" (or the
  reverse) is the route-leak signature.** Grep the PREVIOUS route's sheet for
  bare element selectors before touching the page that looks broken.

### Copy, claims and the head

Sweep the `<head>` with the same rigour as the body — template copy survived
longest in a meta description, which no visual check ever renders. Per route:
title and description present, title ≤ 60 chars before the template suffix,
description ≤ 160, banned phrases absent, and the HOME title carries the
category words a searcher types. A brand-voice title with zero searchable
terms is a design win and an SEO zero.

### Homepage completeness — before calling a homepage done

**The section order comes from `references/homepage-spine.md`** — the ten-slot
spine (hero → social proof → problem → agitate → solution → how it works →
benefits → trust → pricing/getting started → final CTA), the CTA-repetition
law (a visitor convinced at "how it works" must be able to act there, not only
at the bottom), and the omit/merge rules. Read it at stage 2, when deciding
what the page is MADE of, not here — by build time the slots are already set.

Then compare the built inventory against
`references/dissections/homepage-structures.md` (fernand / telli / littlebird,
measured). The blocks a winning homepage carries beyond ours were: named
proof (DATA the founder must supply — never invent it; leave the slot), a
demo video or a scripted product scene that COMPLETES a story, an abundance
wall where breadth is shown not said, the primary CTA repeated at each
natural peak, and the numbers joined to the roles they belong to. A missing
block is a decision to record, not an oversight to discover.

### Bank what the build taught

The last act of a build is writing down what it caught: new founder catches go
into a retro under `references/retros/` (gate the class, not the instance),
newly measured sites into `references/dissections/` and `library.md`, and any
mechanism worth reusing into `references/patterns.md`. The next build starts
further along than this one or the harness isn't working.

## Build checklist

- [ ] `brand/intake.md` answered — offer, ICP, primary action, objections, constraints
- [ ] `brand/style-guide.md` exists and is filled in; every value below comes from it
- [ ] Tokens live in the one sheet every route loads — no page-scoped `:root`, no hex in a
      module that mirrors a token's value
- [ ] Recurring surfaces (CTA banner, cards) are the shared parent components; the `/dev`
      design-guide route renders the same modules the pages import
      (`references/design-system.md`)
- [ ] Nested radii follow the two laws, checked on the rendered page
- [ ] References read live with `--headless`, computed styles not guesses
- [ ] Ground colour taken from a real site; not `#fff`
- [ ] Every number traceable to a source row in the prototype
- [ ] Real content throughout; zero placeholder bars
- [ ] Sizes in container units; works at 400px without a media query
- [ ] Sliders for anything subjective, with a copyable CSS readout
- [ ] Figures parallel and unit-labelled
- [ ] Scratch controls removed once values are baked
- [ ] No photograph used twice on one page — one image, one place
- [ ] `scripts/verify-build.sh <url>` reports 9/9, and every failure you dismissed
      was falsified as a checker bug, not waved away
- [ ] Impeccable's static detector is clean on the page source:
      `~/.claude/skills/impeccable/scripts/impeccable detect --json <file>`
      — it catches selector-specificity contrast bugs (the `.nav a` > `.btn`
      collision) and computed-pair contrast misses that the screenshot gates
      cannot see (proved 3/3 runs in the 2026-12-09 Stoffregen retro); the
      only dismissible finding is its tiny-text flag on dev-chrome badges
- [ ] `scripts/preflight-build.sh <client-dir> <url>` passes — the one command
      that runs every configured gate and refuses the page on any failure.
      This replaces walking the list below by hand, which is how both Altair
      and an earlier project reached a rejected page with every script vendored and
      not one gate ever run. `gates/` comes from `scripts/init-client.sh` at
      stage 0, not from prose at the end; its configs arrive with every
      client-specific list emptied, so they fail until filled, and a gate that
      does not apply here is removed by DELETING its config — an explicit act
      in the diff, never a silent skip. Relative paths resolve against the
      config's own directory (a config in `gates/` needs `../`), and every
      gate's output is read for its scanned-subject count: a PASS over zero
      subjects is a broken path, not a clean page.
- [ ] `scripts/check-conformance.sh` passes on every route, `<head>` included
- [ ] `scripts/check-consistency.sh gates/consistency.json` passes — one side
      gutter across ALL pages, and ONE shared nav + footer (from `nav-library` /
      `footer-library`) on every page. Centre-aligned sections are fine (folkfold
      mixes them); this checks the gutter and the shared furniture, not alignment.
- [ ] Nav and footer are picked from the bench (`nav-library` / `footer-library`),
      not hand-drawn, and are the same shared components site-wide
- [ ] Every page's values trace to `brand/style-guide.md` + `system/tokens.css`
      (the brand book + design system) — no off-guide colour/face/spacing
- [ ] `scripts/check-tokens.sh` and `scripts/check-scoped-styles.sh` pass on the sources
- [ ] If the page carries a visual family: `audit-visual-family.sh`,
      `check-single-ground.sh`, `stage-floor.sh`, `check-lead-visuals.sh` and
      `check-floating-text.sh` pass on the production render path
- [ ] If any visual loops: `check-loop-frames.sh` passes — nothing clipped,
      colliding, ghosting, or still assembling through most of its loop
- [ ] If the set is more than five scenes: a blind read passed, by a reader who
      was not this build, with the key written before the shots
- [ ] Every page: a section read passed (`read-sections.sh` +
      `check-section-read.sh`), by a reader who was not this build — no two
      sections tell it the same thing
- [ ] Site-wide: `check-og-renders.sh` on every route with a share card,
      `check-cover-ratio.sh` where artwork displays, `check-duplicate-links.sh`
      on the chrome
- [ ] Homepage only: section inventory compared against
      `references/homepage-spine.md` (the eleven slots + the CTA-repetition law)
      and `references/dissections/homepage-structures.md`, every missing or
      merged slot a recorded decision
- [ ] Retro updated: every founder catch this build got its class-level rule or gate

## Appendix · Reading a site's motion (the dissection instruments)

**Nor can any check see a menu that is SHUT, or one that no longer opens.**
`scripts/check-nav-states.sh <url> [width]` clicks every `[data-nav]` specimen and
pixel-diffs its closed stage against the same stage with the panel `display:none`'d.
Read the result by its **bounding box, not its percentage**: a box the size of the
collapsed pill is intended chrome, a box the size of the stage is a stacking bug.
It also reports how much the stage changes on a real click — under 3% means the click
did nothing, or the panel is the same colour as the page behind it, which reads as
broken just the same.

Two bugs shipped on the nav library that every other check passed:

- **A panel at `z-index: 1` parked "behind" a page at `z-index: auto` paints in
  front of it.** Three specimens showed their whole menu while closed. Give the page
  its own explicit layer; don't leave the one it must hide behind on `auto`.
- **A control at `opacity: 0` still takes clicks.** Close buttons sitting over the
  burger swallowed the gesture that should open the menu, so two navs never opened at
  all. Gate `pointer-events` on anything hidden by opacity alone.
- **`dissect-nav.sh` saves six stills per site — LOOK AT THEM.** Three separate
  errors on fourmula (a 147px closed pill, a near-black page, a resting burger tilt)
  all came from reading the numeric channels without opening `*-0-closed.png` and
  `*-5-settled.png`. The channels say what moved; only the stills say what it looked
  like. Read the stills first, then go to the numbers for the timing.
- A bounding box beats a decomposed `rot`: a 22×1 box cannot be a tilted line.
- `verify-build.js`'s reduced-motion check walks `p, h1, h2, h3, dt, dd, li, span` —
  **not `button`** — so a label hidden at `opacity: 0` inside a button slips past it.
  Prefer generated content over a second copy of the word when a control swaps labels.
- The lesson behind both: **setting `data-open` by hand is not a test.** It proves the
  CSS and nothing else. The click path and the closed state are separate claims, and
  each needs its own check.

**A tween count is not proof that anything moved.** `check-components.sh` provokes every
component in a manifest and pixel-diffs the frames. Three things it taught, all of them
the hard way on the Annnimate bench:

- **Provoke it the way a person would.** Scrolling at a component that only answers a
  hover or a pointer drag reports it dead. Four of 21 came back DEAD purely because the
  manifest provoked them wrongly; the component was fine. `provoke` takes `scroll`,
  `click`, `hover` and `drag` — and the drag is a real pointer sequence, because
  Draggable and InertiaPlugin listen for pointer events and ignore synthetic ones.
- **Capture a frame mid-flight, not only after.** A component that springs back to rest —
  a magnetic tag, a hover state — is byte-identical before and after. Only the mid-flight
  frame proves it ever ran.
- **Keep console errors apart from the motion verdict.** 20 of 21 pages logged a 404 and
  still animated perfectly: the pack references two fonts it never ships. A broken font is
  a real defect, but reporting it as an animation failure hides both.

Before that script existed I had written "verified running — 7 tweens, 1 ScrollTrigger"
for a component that moved nothing. The tweens were real and they were running on
something off-screen.

**Neither of those two can see a menu open**, because neither clicks.
`dissect-nav.sh` does: it finds the trigger, records a 700ms baseline, clicks,
and samples every frame for 2.4s — transform, opacity, box, clip-path, filter —
then reports per moving group when it started, how long it ran, how far it went
and the measured easing. `scripts/fit-ease.py` turns that progress curve back
into a `cubic-bezier`, so a rebuild uses the curve the site produced rather than
whichever named ease looks about right. Five things it learned the hard way, all
now built in, and all of which will bite again on the next site:

- **Reload between passes.** An open menu hides or covers its own trigger on four
  sites in ten, so the second click never lands.
- **Record a baseline before the click.** A marquee or a looping cylinder of text
  otherwise swamps the gesture; ambient channels get reported separately.
- **Numbers alone miss the reveal.** Two of ten sites wipe open with `clip-path`
  and one blurs the page behind — those are strings, recorded on change.
- **Position cannot be the filter for the universe.** The wrapper that slides or
  blurs is usually static-positioned; take anything that *declares* the move.
- **The declared CSS is not the motion** on four of ten. Where the stylesheet and
  the frames disagree, the frames win.
