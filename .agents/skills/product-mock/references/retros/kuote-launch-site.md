# kuote launch site — build retro (living document)

Every founder correction from the kuote build, with the root cause and where
the fix now lives. The purpose is replication: next client, these are rules
and checks from day one, not discoveries. Append new entries as they happen;
each needs the founder's words, the root cause, and WHERE THE RULE NOW LIVES
— a lesson that lives only in a conversation is a lesson lost.

Format: founder's words (verbatim where short) → root cause → rule → where it lives.

## Design corrections

1. **"the primary is forest not ink... no wonder everything is weird. ink is for texts"**
   The guideline itself was self-contradictory (§02 said ink-primary, §02b said forest).
   → A guideline must be read end-to-end for conflicting instructions before anything is built from it.
   → kuote-brand.html §02 retaxonomised; same rule as AGENTS.md prompt-editing ("print the final assembled prompt").

2. **"it looks completely different from the arm... clone it first"**
   Porting + restyling in one step destroyed the reference.
   → Clone first, measured against the original as a control; restyle second, as its own diff.
   → Habit, enforced by side-by-side probes (sidebyside.js pattern: same probe against both).

3. **"wait i think the ink was a brownish colour?"**
   The port predated the brown-ink decision and nobody re-read the guideline.
   → The guideline is the authority; when code disagrees with it, the code is wrong until the founder says otherwise.

4. **CTA padding lopsided (16px left / 6px right).**
   A `data-icon="inline-end"` attribute triggered a `has-*` variant that silently beat `px-4`.
   → Measure computed padding, all four sides, not the class list.

5. **"still need the text to be white hello"** — label measured 1.07:1 on forest.
   Unlayered CSS beats `@layer` regardless of specificity; a ported sheet's bare `a{}` reached every link in the app.
   → Any stylesheet that began life standalone goes into `@layer base` when imported into a Tailwind app.

6. **`paper` meant two colours** (#f3f0e8 in the page, #fbfaf7 in the app).
   Two styling systems merged without reconciling token names.
   → One word, one colour: on merge, diff the `:root` blocks of both systems BEFORE anything renders (collide.py pattern).

7. **"the text can be brought down a little lower... same as the ui at the bottom"**
   Caption text top-anchored in its reservation box; all slack fell below.
   → Centre content in reservation boxes (`align-content:center` — works on plain blocks, survives GSAP `y` tweens that a transform-centre would fight).

8. **"i dont want the quote first to be bolded... the font or weight looks so weird"**
   Inter loaded at 400/500 only; `<b>` asked for 700 → synthetic faux bold.
   → Emphasis in a heading is a COLOUR change, never a weight change; never ship a weight the font doesn't carry. Sweep: computed fontWeight > 500 anywhere = defect.

9. **"wtf happened to everything"** (unstyled header screenshot)
   Not a design bug: stale CSS chunk during a server rebuild. A reload fixed it.
   → When a screenshot looks apocalyptic, check what's served before touching code.

10. **"no more free plan everywhere just straight to book a demo"** + **"dont put any specific company names"**
    Template copy and real names survived in corners nobody looked at (a closing section offering a free tier; `portal.progressive.com` in lowercase sliding past a case-sensitive check).
    → Content rules are swept site-wide by script, case-insensitively, on every route — never fixed point-by-point. Legal pages (privacy/terms) may keep naming connected systems: disclosure, not marketing (founder confirmed).

11. **"i really expected it to be polished... was it too much?"**
    Defects were fixed where pointed, not as classes.
    → Every founder-caught defect is a CLASS: sweep the whole site for the class the same hour. The conformance sweep (conformance.js) runs every route: weights, token colours, emphasis rule, overflow, banned copy, micro-UI token resolution.
    → Biggest catch: /contact was still the raw template — the page every CTA pointed at.

## Micro-UI corrections (now sections of the micro-ui skill)

12. **"am i hallucinating or are you?... apart from portal-prefill every other micro ui looks different"** + **"i dont need the extra thick ass border"**
    The skill's prime directive was per-feature variety; no family rule existed. One visual drew its own ground, eleven had none, every host added its own tray.
    → THE STAGE CONTRACT: one stage per set, owned by the shared frame, never by a visual, never doubled by a host. → micro-ui SKILL.md + references/stage-contract.md (real before/after images) + kuote-brand.html §07.

13. **"your border radius corners are all over the place. talk about consistency?"**
    The radius ladder existed in THREE files — one citing the page scale for visual-scale objects, one inventing a `sheet: 7` rung.
    → ONE LADDER, DEFINED ONCE; the guideline's §05 second scale (26/18/11/3) is the only source. → micro-ui SKILL.md "One ladder, defined once".

14. **"change up the bg... its missing the shader application"**
    All twelve visuals used one raw photo; the page's grounds run through ground-shader.js.
    → Bake the client's own shader into static grounds (bake-grounds.html pattern) and rotate them staggered across the set. The review gallery must render through the production component — its private import map hid the rotation. → SKILL.md "Review on the production path".

15. **"portal-prefill is so clean... the others are so cluttered and messy and everything just looks like words"**
    Clean = 60 words; cluttered = 90–119. The clutter was countable.
    → THE DENSITY BUDGET: measure the set's cleanest visual, treat its word count as the family budget (≤70 here); one focal moment per visual; skeleton bars instead of words wherever text isn't the point. → SKILL.md "The density budget".

16. **"they should all be the same height and width... the height should not change along with animation"**
    The stage sized itself to content: twelve contents, twelve heights.
    → THE STAGE IS A FIXED BOX: one width and height per set, content centred, no animation beat may move it. Enforced by a two-beat measured check, not by eye. → SKILL.md stage contract + twelve-audit.js.

17. **FAINT used as text colour.** Its own definition said "structure only, never text."
    → A token's own comment is a rule; sweep for violations of tokens' self-declared roles.

## Page composition (the current rework)

18. **"we kinda lost the proper spacing between sections... it looks plain and sad. i only really like the hero and the section with the shader bg"**
    The added sections were uniform 80px editorial blocks; the page's own grammar — full-bleed shader grounds, framed ground bands, generous pulses — never reached them.
    → What the founder loves is the measure: identify the loved moments' shared property (photographic presence, scale) and spread THAT, not more text blocks. Section rhythm must vary; identical padding on every section reads as a template.

19. **"check clarity, claims, SEO field"** (founder-requested copy audit)
    Template copy survived in the blog's meta description and lede ("the
    publication connected to this website") — fields the visual conformance
    sweep never sees, because meta lives in `<head>` and the sweep reads the
    rendered body.
    → The copy sweep must read `<head>` too: title and description per route,
    length bounds (title ≤ 60 before the template suffix, description ≤ 160),
    banned phrases, and the category keyword present on the home title.
    → And the home page's SEO fields must carry the category words a searcher
    types ("insurance", "quoting", "agency") — a brand-voice title with zero
    searchable terms is a design win and an SEO zero.

20. **"i cant even see the microui... make them bigger/wider"** + **"why is the border or padding around the images so thick? fill the width till the text and image has the same surrounding padding"**
    Host-side scaling was tuned for well HEIGHT, never for column fill: the
    rail zoomed the 480px stage to a 163px thumbnail, and the feature plate
    carried its own 20px padding plus a zoom that left the stage centred short
    of the card's text edge.
    → A scaled stage must FILL its host's content width: zoom ≈ columnWidth/480,
    chosen so width/zoom stays at or under the stage's 480px cap (over the cap
    it centres and the founder sees "thick padding"), the plate wrapper takes
    width:100% (shrink-to-fit makes four different widths), and a host adds no
    padding of its own. Measure imageInset == textInset, per side, per card.
    → process-rail.css + sections.css comments; micro-ui SKILL.md stage contract.

21. **"can you check this ams-connectors its obviously not working"** + **"why are they all just cards with some working or animated features... look at the littlebird and the skydive references"**
    Two slips with one root. (a) ams-connectors shipped a transparent hairline
    root: the audit PRINTED rootA=0 for it, but the instrument was a printout,
    not a gate — nothing failed, and the reader scanned only the columns that
    day's question cared about. A number nobody fails on is decoration.
    (b) 9 of 12 visuals opened with the identical EYEBROW/Title/meta/rows
    block: the skill demanded mode variety but nothing counted it, and under
    the density/stage/opacity gates every rebuild converged on the one safest
    compliant shape — a titled card.
    → Every instrument ends in a PASS/FAIL line per subject (root-opacity.js).
    → DIEGETIC TEXT ONLY: a visual's words belong to the depicted object
    (window tab, form label, folder tab, file chip, ledger entry); the
    editorial voice (eyebrow/heading/explainer) belongs to the page around it.
    Portal-prefill is loved precisely because all its text is diegetic. The
    countable check: a visual that opens with an editorial title block is a
    card about the feature, not a depiction of it.
    → micro-ui SKILL.md (rule to land with the rework once the founder signs
    off the rebuilt six); gate in scratchpad root-opacity.js.

## Process / harness lessons

- **Subagent reports are measured, never trusted.** Re-run the numbers on their output; one agent's "verified" hid a transparent root the founder screenshotted the same day.
- **Verify in situ, not standalone.** Components correct on a dev route broke on the real page twice (reveal-block, token scope).
- **Concurrent builds in one dir collide** (BUILD_ID swap killed a server mid-verification). One builder at a time; agents get their own ports but builds serialize.
- **Cross-vendor agents coordinate through AGENTS.md, not an agent bus.** The
  "lost build" of 3 Dec was a Codex session (sandbox off) restructuring the
  same tree a Claude session owned; messages can't reach another vendor's
  agent, but every agent reads the repo's AGENTS.md — ownership splits, brand
  rules and build serialization live THERE, committed, before two agents ever
  share a repo.
- **The 3 Dec machine crash (and the scratchpad wipe) was four headless
  Chromiums in parallel on tall pages** (confirmed by the session that ran
  them). One browser at a time, ever; and a client site never lives in a
  temp folder — durable repo, commit as you go.
- **Judgement defects are caught by instruments.** Every correction above became a script: sidebyside, conformance, twelve-audit, capgap. A design rule without a check regresses.
- **A probe that can miss its target reports phantom bugs.** The accordion check clicked at coordinates measured before the page's pinned sections finished laying out — the clicks landed 3400px away and the "failure" was the probe. Before clicking: settle every ScrollTrigger (step-scroll the page), re-measure the rect fresh, and ASSERT it is inside the viewport.
- **Verify computed styles, not source.** The CSS minifier strips the space in a multi-function filter list (`blur(12px) saturate(1.15)` → `blur(12px)saturate(1.15)`), which parses as invalid and computes to `none` — the first "glass" header shipped with no blur and only a computed-style probe caught it. One function per filter value, and every visual claim is checked against `getComputedStyle`, never against what the stylesheet says.
- **The drafted-thing rule (founder, three visuals in a row):** a drafted paper/note/slip must SAY its drafted line — a skeleton bar plus a compliance caption shows the rule instead of the product — and must be visibly attached to the thing it answers (tail into the gap, tucked under the folder, sliding from the rail).

## Open items

- Section rework per #18: DONE — role cards on a framed photographic band,
  full-bleed ground close, elastic divider (founder's annnimate pack, ported
  to the house GSAP pattern) as the living rule between editorial sections,
  varied section air. The principle that worked: find the shared property of
  the moments the founder keeps ("the hero and the section with the shader
  bg" = photography at scale) and spread THAT property in the page's own
  idiom, never a new one.
- Collect further corrections here as they happen.
