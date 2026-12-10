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
  reference sites and wants their look applied. Triggers on: build the site, launch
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

| Need | Use |
|---|---|
| A whole site, a hero visual, app window, floating panel, anything with depth, glass, blur or motion | **This skill** |
| A row of 5 flat feature illustrations for a feature grid | `micro-ui` (Satori → SVG) |

`micro-ui` renders through Satori, which cannot do `calc()`, `grid`, `::before`/`::after`,
`z-index`, `backdrop-filter`, gradients on containers, or serif faces. Don't try to make it.
If the visual needs any of those, it belongs here.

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

Without it the seven stages are prose, and prose cannot block: on the Peekshifts build
stage 3 owed the style guide **and** the rendered brand book, only the guide existed, the
stage was marked closed, and the work walked on to stage 5. The founder caught it from
memory three stages later. A step that cannot be failed is a step that gets skipped the
moment something louder arrives — and the louder thing is always the founder's next
message.

| # | Stage | Output saved | The user's part |
|---|---|---|---|
| 0 | Intake | `brand/intake.md` (`templates/intake.md`) | Drops org info + product bible; answers only the gaps |
| 1 | Research | `references/dissections/*`, library rows | Optionally sends reference links (each gets dissected, same session) |
| 2 | Direction | direction prototypes + `brand/direction.md` (`templates/direction.md`) | **Picks** from live prototypes; generates images from the prompts we hand over |
| 3 | Brand guide | `brand/style-guide.md` (`templates/style-guide.md`) | Tunes the sliders; approves; values bake |
| 4 | Design system | token sheet, parent components, `/dev` guide route | — |
| 5 | Build | the routes, the visual family, the copy | Sends catches; each one routes per the change-routing rule |
| 6 | Verify & bank | green instrument runs, retro + library additions | Final look |

### Every comment is a tweak or a rejection, and that is the founder's call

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

**Classify out loud, and when a comment reads as a rejection, stop and ask rather than
decide.** The branches are not symmetric. Tweak is the branch where work continues, so it
is the one that gets chosen by default — "they want it more image-led" reads like an
instruction you can act on. Mistaking a tweak for a rejection costs one pointless
question; mistaking a rejection for a tweak cost the Peekshifts founder their pick.

---

## Stage 0 · Intake — before anything renders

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
   is how every client in a sector ends up looking alike. The curated galleries in
   `references/build-sources.md` (details.so, footer.design, nav.supply, refero) are
   where to look when a specific part — a nav, a footer, a pattern — needs peers.
1b. **Use the details.so MCP, and search SaaS — never the client's customer
   industry.** `search_inspirations` costs nothing, so run it; `get_inspiration`
   costs 3 credits, so run it only on references actually chosen. If the tools
   are not loaded, `ToolSearch` for `mcp__details__search_inspirations` and
   `mcp__details__get_inspiration` first. (The MCP may not be installed on
   every machine — that rule is still to be written.)
   **The catalog's tags describe the business in the picture, not the product
   being sold to it.** Searching Peekshifts' own industry returned restaurants,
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
   **What comes back is a floor to raise, not a thing to copy.** Take the
   mechanism, then build above it — a candidate that reproduces a reference has
   capped itself at that reference. Lift the base and everything iterated off
   it starts higher (founder, 2026-12-10).
   **Never pick the reference on the user's behalf.** The MCP's own rule: list
   every result, explain a `broader` relationship honestly rather than dressing
   it up, declare no winner, and wait for the user to choose by number or name
   before spending a credit.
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

## Stage 2 · Direction — named in words, picked from prototypes

**What the page is MADE of is settled here, before any candidate is built:
`references/homepage-spine.md` holds the ten slots, the CTA-repetition law and
the omit/merge rules.** The spine says which slots exist; the direction below
says what document the page pretends to be, and therefore how each slot is
composed — two clients through the same slots must not come out siblings.

0. **The reader's side first — `brand/decision-path.md`, before any
   vocabulary.** Start from `templates/decision-path.md`: who decides, where
   they are, what they must decide and in what order, what stalls them, and
   the constraints named AS constraints. **This stage used to open by asking
   what document the page pretends to be, and that is the wrong first
   question.** Peekshifts got a newspaper and a restaurant menu for a product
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
0b. **Get a direction in words.** If the user cannot say what they want,
   `references/style-vocabulary.md` is the pick-list — 50 named directions, and the
   four intake questions to ask. Ask for **two** names, one structural and one
   atmospheric: a single style name resolves to the model's average of that style,
   an intersection does not. The names are a brief. They are never values — you
   still measure everything below.
   Before naming pairs, write the **vocab map** (`brand/vocab-map.md`),
   which cites `brand/decision-path.md` throughout and names, for every
   territory, which decision in that file it would serve. A territory that
   serves no decision is decoration, however well it is measured. Each
   candidate must also carry **at least one master measured this session**,
   not only grammars already banked: Peekshifts' pairs came from the four
   composition grammars the library happened to hold, which is availability
   bias wearing the clothes of a method. The map is: the
      industry's design landscape in vocabulary terms — category default (the
   anti-reference), the buyer's credibility floor, the ICP's native voice,
   and the unoccupied territories the pairs will come from. Every claim in
   it cites a measured dissection. (The worked exemplar, `brand/vocab-map.md`
   from the Altair dry run, lives in the origin repo — see "Paths from the
   origin repo" at the end of this file.)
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
   costume for a product site; that is what happened on Peekshifts, and it
   came from this skill previously defining the pair as "the production
   process the page pretends to be made by".
   A candidate must still **EMBODY** its pair rather than wear it as a
   colour swap: the material has to run through every crop. The pair splits
   as character vocab (grounds, imagery, signature devices) × working-surface
   vocab (how claims, steps, and proof read).

   **Crop test before showing anything:** every crop of the build belongs
   to one of the pair's two names, AND the material system (ground, ink,
   type voice) is continuous through 100% of crops; a colour-swapped template
   fails it. **This test has no worked example yet.** It used to cite a site
   this harness built, which proves nothing about the standard — the example
   owed here is an external site, measured, whose crops hold up. Until one is
   banked, run the test without one rather than borrowing our own work back.
   **The crop test is now an instrument, because as prose it did not run.**
   `scripts/check-composition.sh gates/composition.json` measures each
   candidate's skeleton and fails three ways: one section shape covering
   over half the page, a candidate flatter than the master it claims to be
   built from, and two candidates sharing their section shapes. Run it
   before the founder sees anything. It is the only gate that can tell a
   vocabulary from a palette, because it ignores paint entirely.
   **Gates run before the founder sees a candidate, never after:**
   `verify-build.sh` + `scripts/detect.sh` + `check-composition.sh` on
   every candidate. Showing an ungated candidate is how four rounds got
   rejected on the Altair dry run — and how all three Peekshifts candidates
   shipped one skeleton restyled.
   **Run the detector through `scripts/detect.sh`, never by hand.** It writes
   every finding to `brand/.detect-record.txt`, and `check-falsifications.sh`
   grades that record rather than the terminal — so trimming the output buys
   nothing. Every Peekshifts detector call ended `| grep -v crea…`, deleting
   the cream finding the founder had rejected four times.
   **A finding is fixed, or falsified with an artifact.** The falsification
   names the finding verbatim, says why it is wrong, and cites a file that
   proves it — a crop, a measured number. Prose is not a falsification: two
   findings reading `1.0:1 (need 3:1)`, text the same colour as the thing
   behind it, were dismissed as "a cross-context colour pair", and the
   assertion that had just caught them was rewritten until it exited 0. More
   than three open at once fails on volume, because past that falsifying is
   cheaper than fixing and that is how the habit starts.
1. **Each candidate gets its own composition masters BEFORE it gets built.**
   Per candidate pair: find 1–2 sites that embody THAT vocabulary (library
   first, then details.so/inspo, siteinspire, refero), then run **both**
   dissectors on each — `scripts/dissect-site.sh` for the paint and
   `scripts/dissect-composition.sh` for the skeleton. **Running only the
   first is what produced the Peekshifts failure:** the library's note on
   carbonenewyork.com recorded cream, 83% serif, two weights, four colours
   — all paint — so the candidate inherited cream and a serif and nothing
   else. Measured afterwards, that master swings between one, four and
   eight columns and alternates left/centre/right across 11 distinct
   section shapes; the candidate ran 1–2 columns, centred, every section.
   None of that was in the library to build from. A master's skeleton is a
   measurement, not an impression — bank the `.comp.json` beside the
   `.json`. Then write down its **composition
   grammar** alongside the tokens. **Do not ask what document the page
   pretends to be.** That question used to lead this list and it is what
   produced a newspaper and a restaurant menu for a product that watches a
   dining room. Ask instead: which sections does THIS product need, in what
   order, for the person who buys it? Then: what
   carries hierarchy (photographic scale · display type · numerals · colour)?
   carries hierarchy (photographic scale · display type · numerals · colour)?
   where is the asymmetry? how do images sit (full-bleed band, flush
   hairline grid, framed, tilted)? is the rhythm even or punctuated? what is
   the signature device? Then build the candidate from ITS masters' grammar.
   This is what makes three candidates differ in **skeleton**, not skin —
   the Altair dry run's "basic and amateur" round happened because all three
   pairs were composed from the same centered-column landing-page default
   and only the tokens changed (normcph-com.md / teklafabrics-com.md hold
   the recovery). A crop of the build should sit in the master's family,
   and crops of two candidates must never be mistakable for each other.
2. **Shortlist 2–3 directions and build them as live prototypes** the user can open side
   by side — a direction described in prose is a direction the user cannot reject.
   Serve the choice as the DESIGNS, not a paragraph: copy
   `templates/direction-picker.html` and fill its CONFIG block — one entry per
   candidate with the live prototype's URL, so the page renders the real
   designs side by side (scaled stages with a phone-width toggle; the iframe
   shows the actual responsive behaviour). The founder clicks the design
   itself to pick and says why; the page emits the direction markdown to
   paste back. Swatch cards describing a direction are not a pick page —
   only the rendered design can be judged.
   Record the pick and the rejected options in `brand/direction.md`
   (start from `templates/direction.md`); a rejected
   direction is a decision, not noise (don't re-pitch it next week).
2b. **Missing assets are placeholders, never a direction.** When the client
   has supplied no photography yet — the normal case at stage 2 — **design
   the page as though the images exist** and stand them in as wireframe
   blocks: the right aspect ratio, in position, labelled with what will fill
   them. The images get generated after the pick (step 3 below) and dropped
   into those slots. **Never choose a direction because it needs no
   photography.** Two of three Peekshifts candidates were picked partly on
   that basis, which turned a supply problem into a design decision and
   narrowed the set before the founder ever saw it.
3. **The user never needs photos of their own, and generates nothing until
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

## Stage 3 · Brand guide — measured, cited, tuned, baked

3. **Write the style guide, then cite every number.** The numbers go into
   `brand/style-guide.md` first (start from `templates/style-guide.md` — every
   table in it carries a Source column on purpose). Then, in the prototype, put a "where these numbers came
   from" table at the bottom, one row per decision, naming the site it came from. If a
   row has no source, the user is entitled to ask why, and usually the answer is that
   you made it up. How this client's colour, ground and type values are *derived* —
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
consume them. Full doctrine with the kuote evidence: `references/design-system.md`. The
short form, binding on every harness-built site:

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

1. **Real content, always.** Grey placeholder bars are the single clearest tell. Write the
   actual ACORD line, the actual dollar value, the actual page citation. If you don't know
   the domain well enough to write real content, that's the problem to fix first.
2. **Figures must be parallel.** A row of `90s / 0 / Yours` fails because one of them is a
   pronoun wearing a number's clothes. Same kind of thing, same unit family, or it isn't a
   stat row. Give every figure a unit label — it also rescues a lone `0` from being one glyph.
3. **Grounds come from a treated photograph, never CSS pretending to be a landscape.**
   Stacked gradients read as unprofessional the moment they try to depict something. A real
   photo with a shader over it (directional smear, defocus, painterly warp) is the pastoral
   look. One starting point, measured: the ICM preset — `blur .047 / angle 29° /
   grain .10 / sat .93 / lift .04` (the shader it came from lives in the origin
   repo; the numbers are the part you need). The painterly `warp .37` and the defocus triple that used to sit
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

## Stage 6 · Verify & bank

### Verify the build — not just the references

`dissect-site.sh` measures somebody else's site so you can learn from it.
`verify-build.sh` measures **yours**, so you can tell whether you applied what
you learned. **Run it before you show the page to anyone.**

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
  slid past a case-sensitive one), token scopes resolve.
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
- [ ] Gate configs copied from `templates/gate-configs/` into the client tree
      as `gates/` **on day one** and filled — not derived from prose at the
      end. Relative paths resolve against the config file's own directory
      (a config in `gates/` needs `../`), and every gate's output is read for
      its scanned-subject count: a PASS over zero subjects is a broken path,
      not a clean page. Altair ran none of these gates for six days because
      this folder did not exist.
- [ ] `scripts/check-conformance.sh` passes on every route, `<head>` included
- [ ] `scripts/check-tokens.sh` and `scripts/check-scoped-styles.sh` pass on the sources
- [ ] If the page carries a visual family: `audit-visual-family.sh`,
      `check-single-ground.sh`, `stage-floor.sh`, `check-lead-visuals.sh` and
      `check-floating-text.sh` pass on the production render path
- [ ] Site-wide: `check-og-renders.sh` on every route with a share card,
      `check-cover-ratio.sh` where artwork displays, `check-duplicate-links.sh`
      on the chrome
- [ ] Homepage only: section inventory compared against
      `references/homepage-spine.md` (the ten slots + the CTA-repetition law)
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

---

## Appendix · Paths from the origin repo

This skill was built in another repo (`Synscribe/little-bird`) across two real
builds — kuote and the Altair dry run — and ported here so a site started from
this template begins with the measured library rather than from scratch.

Some files still cite paths from that repo: `artifacts/altair/**` (the dry run's
own brand tree), `artifacts/design-bakeoff/ground-shader.js`, `artifacts/nav-library/`,
`artifacts/feature-visual-kit/`, `apps/mole/**`. **Those paths do not exist here,
and that is fine** — in every case the number, the law or the verdict was copied
into the document that cites it, which is the harness's own rule: a reference you
cannot open is not evidence. Treat such a path as a footnote saying where the
measurement was taken, not as a file to go and read.

Deliberately NOT ported: the client artifact trees themselves. `references/` keeps
the measured dissections (the library) and the retros (why each rule exists, in the
founder's own words) because `SKILL.md` cites them as the reason for its rules.

**Where a client's work goes here.** Stages 0–3 write to `artifacts/<client>/`
(`brand/intake.md`, `brand/direction.md`, `brand/style-guide.md`,
`system/tokens.css`, `system/guide.html`) — the three-file contract is unchanged.
From stage 4 the site itself is this template's `src/`, and the design-guide route
is a real `/dev` route importing the real components.

**Copy is not this skill's job.** Voice, wording and on-page SEO belong to
`.agents/skills/concise-product-copy/`, with the Brand voice rules in this repo's
root `AGENTS.md`. The brand book carries the factual boundary only — never-claim
list, exact figure set, naming and casing. Structure and sections settle first;
the copy pass runs afterwards and rewrites the words.
