# Retro — the Altair dry run (2026-12-04 → 2026-12-09)

Altair Health (done-for-you medical billing) was the harness's full dry run.
It took ~7 rejected rounds to converge; everything below is now IN the
harness (SKILL.md, templates, dissections, gates) — this file is the map of
what changed and why, for the next agent. Full round-by-round record with
the founder's verbatim verdicts: `artifacts/altair/brand/direction.md`.

## The failures that shaped the harness, in order

1. **Colour swaps are not variations** ("i dont mean just change colour").
   Three candidates on one skeleton = one candidate. → the pair model +
   embodiment test (SKILL Stage 2 step 0).
2. **Correct tokens, amateur composition** ("so basic and ametuer...have you
   studies what a good site is like?"). Dissections measured type/colour but
   not composition. → per-candidate composition masters + the five
   questions, the document-type idea (SKILL Stage 2 step 1; normcph /
   teklafabrics / wff-opportunity / casamomo-at dissections).
3. **Her-pipeline comparison** (Stoffregen PDF, run faithfully 3×): lands on
   the buyer floor, varies skin never bones; its mechanical detector caught
   a real specificity bug ours missed. → `impeccable detect` joined the
   gate list; stoffregen/ V1+V3 kept as the floor baseline. (Own retro:
   stoffregen-pipeline-dryrun.md.)
4. **Whisper registers below AA** — all three candidates ran caps labels at
   ~.5 alpha (2.8-3.4:1). The masters whisper by SIZE (norm 11px ×724 at
   ~4.6:1), never by contrast. → detector gate + the 11px floor.
5. **"Cleaner" is measurable** — P3 had 45% of text nodes in the caps
   register; the masters' counts said cut. → inventory your own page like
   a reference site; caps only where they carry content.
6. **Images need a citable job** ("youre just plugging them randomly").
   (a) hero ground = claim made literal / (b) ground under product
   evidence / (c) the work or people themselves. Mood bands between
   sections exist nowhere in the references. Photographs dissolve in from
   the paper and back out — hard cuts read as unworked. → style-guide
   template + brand-book image-jobs section with rendered miniatures.
7. **Softness is a system property** — the founder read the frosted pane as
   the page's adjective set; one hard object breaks the vocabulary. →
   radius/frost/whisper-shadow decisions bound in the guide before the page.
8. **The book leads, tweaks follow** ("we shouldve built the brand
   guidelines and book that allows for the agentic build too right?").
   Book v1 straight from pick + chosen ground; the tune round runs against
   the real page with the book open; every accepted tweak edits the
   guide/book FIRST. → templates/brand-book.html + SKILL Stage 3 steps 4-5.

## What the dry run produced

- 8 new measured dissections; the quiet-luxury law in library.md.
- brand/intake.md, vocab-map.md, direction.md (the decision record),
  style-guide.md, system/tokens.css + guide.html — the three-file contract
  (style-guide binds values, direction binds decisions, tokens bind CSS).
- templates/brand-book.html (founder: "make this the template"),
  direction-picker evidence strips, the composition-masters step, the
  detector gate, the sequencing law.
- A picked, gated, founder-tuned reference page:
  directions/p3-japandi-luxtype.html ("calm and says health").

## Still owed (not harness work)

Stage 4-in-repo (specimens → imported modules, guide as /dev route) happens
when Altair or the next client lands in a real codebase; the launch-template
port awaits the founder's go-ahead.

## The missing spine (2026-12-09, founder)

"whats the section structure/framework for the homepage in the harness?"
There wasn't one. The harness could only judge a homepage AFTER it existed
(`dissections/homepage-structures.md` is a gap comparison, measured against
four built sites) and never told you which slots to build in the first
place. The founder supplied the ten-section playbook; it is now
`references/homepage-spine.md`, read at stage 2 and checked at stage 6.

Gate the class, not the instance: the rule is not "Altair needed an
integrations wall" but **every slot is decided before any candidate is
built, and every omission or merge is a recorded decision.**

Banked with it, founder's own rule and measured-backed: **a visitor
convinced at "how it works" must be able to act there** — CTAs repeat at
whichever section just earned them, same verb, same destination, never
header-and-close only (fernand opens and closes with one CTA trio;
littlebird repeats its download block in four sections; kuote carried
header + close and that was the recorded gap).

The Altair page was deliberately NOT rebuilt to the spine — the founder
scoped this to the harness. Its own structure already maps onto the slots
after the integrations/trust/mid-CTA additions earlier that day.

## The gates that never ran (2026-12-09, found while prepping the next run)

Altair was gated by `verify-build.sh` and `impeccable detect` only — the two
instruments that take a bare URL. **Every config-taking gate (eleven of
them) never ran once in a six-day build**, because `CHECKS.md` documented
the config SHAPE in prose and shipped no fillable file; the configs that
proved these gates on kuote survived only in that project's
`.recovery/tools/` scratch folder, outside the skill.

Gate the class: **an instrument whose config is friction is an instrument
that does not run.** Porting a check without porting its config is half a
port. → `templates/gate-configs/` (eleven fillable configs, fill order,
rules), wired from CHECKS.md and the Stage 6 checklist.

Two defects found the moment the first one was actually run, both now fixed:

1. **A gate that passes on zero input.** The first Altair token config put
   its paths relative to the cwd; they resolve against the CONFIG FILE's
   directory, so everything pointed at nothing — and `check-tokens.py`
   printed `scanned 1 files, 0 distinct tokens referenced` followed by
   `VERDICT: PASS`. This is the audit's Finding 3 class (a check that
   prints the defect without failing), one layer down: a check that cannot
   see its subject and reports success. It now FAILs on zero files and on
   zero references, naming the path trap. Verified by re-running the
   original broken config: FAIL. **The other ten config-taking gates have
   not been audited for the same hole.**
2. Corrected config: 23 files, 61 tokens, 0 unresolved — Altair's token
   discipline is genuinely clean, which is only knowable now.

## Founder catches, same day

- **Fixed decorative chrome competes with reading** ("make sure no side
  text its a bit distracting"). The vertical margin rail was Norm's device
  carried over as atmosphere; it followed the viewport and earned nothing.
  Class: viewport-fixed decoration needs a job, same as a photograph does
  (retro item 6) — marginalia is an image-job rule, not a free texture.
- **Generated kickers.** Two eyebrow labels written above new section
  headings were caught by `impeccable detect`
  (`kicker-above-heading`: "the heading carries its own weight"). Worth
  knowing before writing them, not after — the detector is a gate, not a
  style opinion.

## Voice leaves the book (2026-12-09, founder)

"dont include voice or language we have a copy skill for this that we will
use and it might conflict." Right: two sources prescribing how a sentence
should sound will disagree, and the book is the one with no author.

But the section was mixed, and deleting it wholesale would have been a
regression — its "Never" row is the documented source for
`check-conformance`'s `bannedCopy` regexes, and its figure row is what
stops an agent inventing a number. So the split, now the rule:

**Facts in, style out.** The book and style guide carry the intake's
FACTUAL boundary — never-claim list, exact figure set, naming and casing,
positioning line. They carry no register, no tone, no "say it like this".
Renamed Voice → **Claims & constraints** in `templates/brand-book.html`,
`templates/style-guide.md`, SKILL.md Stage 3 canon list, and the Altair
exemplar (guide.html + style-guide.md) so the worked example does not
contradict the rule.

The copy skill writes INSIDE that boundary; the boundary is not advice
about writing.

### Which copy skill (same day, resolved)

It is **`concise-product-copy`**, in the launch-template repo
(`.agents/skills/concise-product-copy/SKILL.md`, origin/main); the Brand
voice rules it reads live in that repo's root `AGENTS.md`. It owns voice,
wording AND all on-page SEO (title, meta description, H1, slug, opening
paragraph). Named in brand-book.html, style-guide.md, SKILL.md Stage 3 and
the Altair exemplar, so no file says "the copy skill" generically.

Two seams found while wiring it, both now written into homepage-spine.md:

1. **It has its own sequence** — problem → consequence → solution → proof →
   next action — covering the same ground as spine slots 03-06 and 10.
   Boundary: the spine owns SLOTS (which sections, what order, where CTAs
   repeat), the copy skill owns WORDS and SEO. Its sequence is how one
   argument is made; the spine is how a page is built, and the whole
   sequence can live inside a single slot.
2. **Its Brand voice rules ban negative parallelism** ("not X, but Y";
   defining a product by what it is not) — and Altair's intake hands us
   exactly that ("a service, not software"). Founder's call, same day:
   leave it. **The copy pass runs AFTER the structure is settled, and the
   skill rewrites the lot.** So a voice-rule violation found mid-build is
   an input to that pass, not a bug to hand-fix — and placeholder copy is
   never treated as a founder decision. Sequencing law now in
   homepage-spine.md; the dry run's own copy is marked unbaked in
   artifacts/altair/brand/style-guide.md.

It also expects a launch-template repo around it (`docs/launch/checklist.json`,
`docs/recipes/homepage.md`). A standalone `artifacts/<client>/` tree has
none of those, so either run the copy pass after the client lands in a real
repo, or hand it the Claims & constraints section as its brief and record
the unchecked items.
