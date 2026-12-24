# Palette derivation — where the colours come from before there is a style guide

`SKILL.md` says every colour comes from the client's `brand/style-guide.md`, and that the
build order is category scan → style guide → pages. It does not say how the guide gets its
colours. The documented fallback — *take the palette off the homepage* — presupposes a
homepage. A launch client has no site, so in practice the agent picks on taste and then
publishes the picks beside measured contrast ratios, which makes an invented value look
derived.

This file closes that. Three constraints produce the palette; each one **outputs a written
sentence**, not a feeling. Then two hard limits, then options and a pick.

**Nothing here is a colour theory. If you cannot name the object, the photograph or the
sector, you do not have a palette yet — you have a preference.**

## The order, and what each step owes the guide

| # | Constraint | Decides | Owes the style guide |
|---|---|---|---|
| 1 | **Literal object** | the ground, the ink, the material names | "The work is made of X. X is these colours." |
| 2 | **Ground** | whether any of it survives on the photograph | a measured scrim %, per image, per zone |
| 3 | **Industry floor** | hue and value *range*, then one deliberate deviation | "The sector sits at A–B. We meet it on C and deviate on D." |

Run them in that order. 1 is free and usually decides most of it; 3 is the slowest; 2 only
exists if the client has photography. If the work has **no physical form** — a scheduler, an
API, an analytics product — constraint 1 returns nothing and you lean on 3. Say so in the
guide rather than inventing an object; a metaphor object ("it's like a ledger!") is taste
wearing derivation's clothes.

---

## 1 · The literal object

**Ask what the work is physically made of, then name the colours that thing actually is.**

This is the same move `micro-ui` already makes for composition, one level down. Its mode
table picks the *container* from what the work is — "Filing / compliance → Physical Object
(form/receipt)", "Document processing → Scattered Documents", and mode 4 is literally "CSS
shapes simulating tangible objects — credit cards, receipts, folders"
(`micro-ui/references/illustration-modes.md`). Colour follows the same logic: if the
container is a form, the palette is the form's.

kuote's insurance submission work **is** paper documents, so paper-and-ink is a depiction,
not a mood. `arm4-style-guide.md` wrote the derivation out: *"It is set as a document, not a
dashboard… the page borrows the register of the artefact the work actually happens on: paper
ground, ink text, a citation highlight, an approval seal, a flag."* Every token on that page
is a part of a physical file. That is why nobody can argue with it.

**Guard — don't slide into the costume (founder, 22 Dec 2026).** This derives the
palette's *colours* from the object's materials (ink, paper, a highlight). It does
NOT mean dress the page AS that document. Turning the page into a newspaper / menu /
ledger / notebook is the costume **SKILL.md stage 2b forbids**. "Set as a document"
here means the ink-and-paper *colour register* only — never the layout or a page
that impersonates an artefact.

**Checkable:**

- [ ] One sentence in the guide naming the object, in a noun a non-designer would use.
- [ ] Each token traced to a part of that object — `--mark` is the highlighter, `--rule` is
      the ruled line — not to a hue.
- [ ] No token named after its colour. `arm4-style-guide.md` flags its own near-miss here:
      `--paper` and `--leaf` are *material* names that "shade close to colour names", and a
      strict check could argue the point. Material names pass; `--beige` does not.
- [ ] If the object has no physical form, that sentence says so and points at constraint 3.

**What it does not give you.** Hexes. "Paper" spans `#f5f0e5` to `#1f1f1f` depending on
which paper. The object narrows the family; constraint 3 and the options round pick the
value.

## 2 · The ground

**If the client uses real photography, every text pair must survive on the photograph,
measured at pixel level. Nothing declared counts.**

Once anything between the words and the picture is translucent, the stated ratio is fiction
— you are quoting ink-on-token, and the reader sees ink-on-composite. `SKILL.md` records
what that costs: on its first honest run against a page four rounds of hand-written checks
had already passed, the verify script found `--ink-3` at **3.43:1** on every 10px label and
the amber citation chip at **3.71:1**.

Two scripts, two different jobs, and they are not interchangeable:

| Script | When | Answers |
|---|---|---|
| `scripts/check-ground.py <image>` | before the image is used | can text sit on this at all, and what scrim does it cost |
| `scripts/verify-build.sh <url>` | before anyone sees the page | does the *delivered* pixel clear AA through every layer |

**`check-ground.py`** crops the text band (`--zone top|centre|lower|full`), reads luminance
at p05 / p50 / p95, and reports the lightest scrim alpha that carries the **worst** of those
three to 4.5:1. Verdicts: ≤35% "the photograph stays visible", ≤55% "the scrim starts to
flatten it", above that *"you would bury it. That is the wrong image, not a scrim problem."*
It also warns separately on detail ≥12 (shreds 10px type) and luminance range ≥0.55 (one
flat scrim will not serve the frame; use a gradient or crop to a calmer band).

> **`--ink` and `--paper` are required, and come from this client's guide.** They were once
> optional with one client's hexes as the defaults, so running the script bare on a second
> client measured the first client's legibility and printed a pass — the exact leak
> `SKILL.md` forbids, hidden in a default value. The script now refuses to run without them.

**`verify-build.js`** does the thing arithmetic cannot: it samples the real canvas pixel
under each run of text, then composites every layer the browser says paints between the
photo and the words, bottom-up, including the text's own background, and demands 4.5:1 —
or 3:1 at ≥24px, or ≥18.66px at weight ≥700. Run it before you show the page.

**The scrim number is a decision, not just a gate.** kuote ships warm paper at **26–37%**
when **AA needs only 17%** (`kuote-brand.html` §07), and the extra is deliberate, to push the
image behind the words. Record both numbers — the floor and what you spent — or the next
reader cannot tell a choice from an accident.

**When the client has no photography, write the skip.** A guide whose ground section goes
quiet is the failure `arm4-style-guide.md` names against itself: *"the ground decision above
is written as an open option rather than a made decision."* Say it outright instead: *"Ground
is flat `<token>`. No photography. Constraint 2 does not apply, so no scrim is specified and
the ground contrast check has nothing to sample."* Both arms did make the call —
`arm3-style-guide.md` DESIGN-05 reads *"flat linen `--canvas`, no gradient, no texture
layer"* — and that one line is the whole difference between skipped and forgotten.

## 3 · The industry floor

`style-vocabulary.md` already defines the scans; do not invent a parallel process. Its table:

| Scan | Job |
|---|---|
| **Broad industry** — the sector, not the rivals | the **credibility floor** |
| **Direct competitor** | the **anti-reference** only, never a model |
| **Outside the category** | the **character** |

For colour, the scan has to come back with **numbers, not adjectives**: the sector's actual
hue and value range. Read grounds and body-text colours live per `SKILL.md` step 2, and start
from `library.md` — it already holds insurance's floor from previous sessions
(boldpenguin.com `#f5f0e5`, indio.io dark navy `#10162c`, semsee.com opening on a product
screenshot), and vestris.ai `#f2efe5` from outside it.

Then place the client on purpose: **meet the floor on structure, deviate on one axis, and
name the axis.** That is `style-vocabulary.md`'s character budget — *"distinctiveness comes
from one unconventional element, with everything else deliberately ordinary"* — and the
sentence it owes the guide is the kind `kuote-brand.html` §01 writes: clears the floor its
industry demands, then spends all of its distinctiveness in **one place**, treated pastoral
photography on warm paper, *"everything else is deliberately plain."*

**Checkable:**

- [ ] Five named real sites in the broad-industry scan, each with a measured ground and text
      colour. `arm3-style-guide.md` fails its own version of this and says so — one row reads
      "indexing tools in this category generally" instead of naming a product.
- [ ] A stated range: "the sector runs `#f5f0e5`–`#10162c`, warm-neutral or dark navy, no
      saturated grounds."
- [ ] One sentence naming the deviation axis, and only one. Ground, or type, or density, or
      colour — pick. Four deviations is not four times the character; per
      `style-vocabulary.md` it is illegible and fails the floor.
- [ ] A competitor scan that is cited as the thing avoided. `arm4-style-guide.md` found the
      category default was *blue-to-violet SaaS with a floating dashboard screenshot* and
      went the other way; a scan that reads like a shopping list has been used backwards.

> **The arm4 scan is a competitor scan, and it is filed under DESIGN-06 as "category scan".**
> It produced an anti-reference and no floor range. Both are needed. Do not let one scan
> stand in for three.

---

## Two hard limits

Non-negotiable. Both caught real failures on the live client.

### One status colour, used rarely, everything else neutral

`kuote-brand.html` §02 carries the measurement that forced this. The earlier palette
specified a seal green that measured **0.00% of painted area** and a rust at **0.18%** — a
colour nobody painted, and an accent too small to read as one. The fix was a single accent
with a **1–2% target** and a warning above **3%**, against paper ~70% / leaf ~9% / ink and
supporting values ~14% / structure ~4%.

And the status colour means *one* thing. The same section rejects a forest-filled "Start
free" beside a forest "no source" chip as *"one colour meaning opposite things"*. This is
also the measured habit, not a house style: `library.md` records titan.com running 17,968px
on one family, one weight, zero `will-change`, with grey as its most-used text colour — so
secondary copy is the default state and black is reserved for emphasis.

- [ ] Exactly one saturated colour in the token list, with one meaning written beside it.
- [ ] A painted-share target per token, and a measurement against the built page. 0.00% is a
      failure, not restraint.
- [ ] **The primary action must be the single most prominent element on the page — and which
      way it earns that is a CHOICE, not a default to fall into.** A button reads as *the*
      action two ways: by **weight** (a solid ink/dark pill — the only filled element on a pale
      ground) or by **hue** (one *licensed accent*: the single saturated spot the muted rule
      allows, reserved for the action alone). Both are valid. kuote's is ink-by-weight because
      the character is spent on photography and a loud button would waste it — but **ink is not
      the automatic answer.** Convention is a coloured primary; a quiet brand can earn the same
      prominence by weight. Pick one deliberately and write which, with why.
- [ ] **The action colour must clear a real gap from the body ink** (a distinct lightness or
      hue). A near-ink "accent" used on the button is the silent failure the live guide hit:
      the swatch says *accent*, the eye says *black*, and nobody chose the quiet action — the
      muted palette just collapsed it into ink. If the chosen `--action` sits within that gap
      of `--ink`, **warn, don't ship**: either push it to a real accent or commit to
      ink-by-weight on purpose. The judge is not the writer — measure `--action` against
      `--ink` and against the ground, never eyeball it.
- [ ] A "don't" line for the inversion the build will attempt anyway — kuote's is *"treat
      the primary as a neutral because it happens to be brown"* (§12).

### Every text pair clears measured contrast *after* translucency

- [ ] Every pair in the guide carries a ratio measured by `verify-build.sh` on the composite,
      not computed from the two tokens.
- [ ] A pair that only appears over a photograph is measured there, over that photograph, in
      that zone.
- [ ] 10–11px metadata is measured, not assumed. It is where both live failures were.
- [ ] No ratio in the guide that no script printed.

---

## When restraint reads bland (founder, 22 Dec 2026)

The "one status colour, 1–2%, everything neutral" rule below is a **credibility-floor**
move — right for conservative B2B, but applied by default it produces the timid,
basic palette that reads AI. The distinctive references do the opposite and it is
why they have life: they **commit to colour** — Shopify Ventures is ~30% hot pink
with a lime accent, Opero ~24% deep blue, Lonser deep blue on cream, runcycle a full
spread of thread pastels (measured from their images, 22 Dec 2026). A single muted
accent on 95% neutral is the bland default, not the safe version of good.

So **colour commitment is a deviation axis** a brand can spend on:
- **Commit the hero colour** — real saturation, and a meaningful *share* (a colour
  field, a bold ground), not a 2% chip.
- **A two-colour pairing** (often warm + cool pulled from the same image) gives depth
  a lone accent can't — the room photo has warm candle-gold AND cool blue; use both.
- **Judge palette ON the imagery, not a swatch plate** — in a photo-forward direction
  the image carries most of the colour (this file already says the photography drives
  more of the look than the palette); an abstract card strips that out and any palette
  looks flat. Build the options on the real hero.

Restraint is still correct for a floor-clearing B2B with no credibility to spend
(`style-vocabulary.md`); it is the wrong default for a brand with character budget.
Decide which, and say so.

## Measured registers — match the brand's WORLD, not "software = blue" (22 Dec 2026)

Palettes from real sites in the brand's own world, measured from their images:

- **Restaurant / hospitality** = **earthy**, and the food/room **photography carries
  the colour**. Archer: olive `#6B6B49` + near-black `#211E12` + cream `#F4F5F3`.
  Ramen house: cream `#FBF3E9` + one warm **red** punch. Wine bar / ghostbar: black
  `#100C0A` + cream `#F0E7DD` + the dish photos. Optional single warm accent (red).
  **Not amber-cliché, not blue.**
- Accessibility gotcha: a **mid-tone** olive like `#6B6B49` fails AA with dark text
  (black on it is only ~3.7:1). Deepen the ground to a dark olive (`#343826`) with
  cream text, or lighten it — measure, don't eyeball (22 Dec 2026).
- **Tech / software (esp. illustration-led)** = folkfold's blue (`#2b37d6`) or
  gradients.

The trap this fixes: an earlier project is restaurant *software*, and I twice reached for a
tech palette (dot-matrix, then deep blue). It sells to restaurants, so it reads
**hospitality** — earthy + real food/room photography. **Match the register to the
brand's world, not to the fact that it's software.**

## Best-practice checks (web colour systems) — the anti-AI layer

The three constraints above decide WHERE colours come from. These decide whether the
result reads designed or AI (added 22 Dec 2026, from web colour-system practice —
Vision Australia 60-30-10; atmos / Refactoring UI colour systems):

- **60-30-10.** ~60% dominant (a neutral), ~30% secondary, ~10% accent. This is the
  same shape as the one-accent limit above, stated as proportions.
- **Neutrals are TINTED, never pure.** `#000`/`#fff` and evenly-saturated hues are the
  AI tell. Dark neutral = a low-saturation warm or cool near-black; light neutral = an
  off-white with a hue. Deriving from the photo/object gives this for free (the room
  photo's dark is `#1B1310`, a warm near-black — not `#000`).
- **One accent, and it must survive GREYSCALE.** Desaturate the palette: if the accent
  stops standing out, the hierarchy fails. (Pairs with the 1–2% painted-share rule.)
- **Build a scale per colour** — tints→shades (e.g. 50–950, base 500, hue fixed, vary
  lightness in HSL), neutrals getting the most steps. Then **semantic tokens**
  (`--bg`, `--ink`, `--accent`, `--line`) point at the scale, so one change updates the
  page. This is what `bible.css` ships.
- **Verify contrast on the real text**, not the scale position (already enforced by
  `verify-build.sh`).

Why this matters for the "AI palette" complaint: an AI palette is the sector cliché
(constraint-3 failure) rendered as pure, evenly-saturated hues with no tinted neutrals
and no scale. Fix both ends: derive from a real source AND run these checks.

## Options, then a pick

The constraints narrow the palette. They do not choose it, and the agent must not.

**Before the style guide is written, build 3–4 complete palettes applied to the same real
page section.** `style-vocabulary.md` step 3 is explicit — *"real page sections with their
real copy in each direction — never swatches, never a moodboard, never a style name on its
own"* — and kuote took weeks of adjectives going nowhere before five built arms made the pick
take seconds.

**Swatches are the failure mode, not a lighter version of the same thing.** A chip shows a
colour at 72px against the one neighbour you chose for it; a page shows it at 10px, through a
scrim, next to the five things it has to beat. `palette-options.html` is the working shape of
this round: four treatments of the identical plate — same four rows, same ACORD citations,
same blank field — with the painted accent share computed live under each plate, and the
instruction *"Pick by looking, not by reading the percentages."* Applied is also the only view
in which the primary-button question shows up at all: that a brown primary had been filed and
reasoned about as a neutral is invisible in a swatch grid and obvious on a plate.

Per variant, write two lines:

| | |
|---|---|
| **Driven by** | which constraint produced it — "the object, read literally" / "the floor, met plainly" / "the deviation spent on colour instead of ground" |
| **Costs** | what it gives up — "the accent stops marking status" / "warmer, and closer to the category default" |

Then: **the founder picks.** Ask what is **wrong**, not what is right — per
`style-vocabulary.md` step 4, kill one, then ask what is wrong with the survivors, and expect
the winner to be a hybrid. kuote's was, and `palette-options.html` says so in its own footer:
options 02 and 03 are not exclusive and 04 combines with either.

**Record the pick and what it beat, in the style guide.** Not a changelog — the guide itself,
beside the tokens. `kuote-brand.html` §02 does this in four lines: the earlier palette carried
a seal green at 0.00% and a rust at 0.18%, both are gone, forest replaces them as the single
accent at 1–2%, and the near-black ink was replaced with low-saturation brown so the page
reads warm rather than merely quiet. A reader who gets that sees a decision with alternatives.
A reader who gets a token table sees a law, and cannot challenge it.

### Same pattern for ground and for type

Both are equally the agent's invention today, and **the photography drives more of the final
look than the palette does** — `kuote-brand.html` §07 opens *"This is the brand. Everything
else on this page is a credibility floor that any competent B2B product could clear; the
photography is what makes it kuote."*

- **Ground** — real photography vs flat vs none. Build the comparison the way
  `kuote-grounds.html` does: eight images, one treatment, each slot holding the same three
  kuote cards, so the question is *"not 'is the photograph nice' but 'does a leaf-white card
  sit on it legibly and still look like paper'."* Then `check-ground.py` on every candidate
  and report the scrim each costs. `image-prompts.md` has the shipped round — ivory-daisies
  10%, italian-lake 14%, tuscan-hills 15%, english-meadows 17% and chosen — with the division
  of labour stated: **the tool rejects; the human chooses.** All four passed; the founder
  picked by eye from a live page.
- **Type** — faces and scale, same content, side by side at real sizes. `SKILL.md` already
  requires sliders for anything subjective with a copyable CSS readout; the options round is
  the same instinct one step earlier.

---

## What this still needs judgement for

Three things in here are **not** checkable, and pretending otherwise would be the same
failure this file exists to fix. Name them in the guide as judgement rather than derivation.

1. **Which axis to deviate on.** You can check that exactly one is named. You cannot check
   that it was the right one — kuote could have spent its budget on type and stayed flat, and
   nothing measurable says that was worse. The only test is the options round: build both, let
   the founder look.
2. **Whether the reader has credibility to spend.** `style-vocabulary.md` asks it directly —
   a studio or a games company does, an insurance product does not — and the answer comes from
   the business brief, not from a measurement. Write the answer down with the sentence from the
   brief that supports it, so it is at least traceable.
3. **Whether a photograph is the right photograph.** `image-prompts.md` is blunt that
   `check-ground.py` does not answer this: *"A pale UI screenshot scores GOOD on every measure
   and would be absurd as a ground."* Legibility is measured; suitability is the human's.

Everything else above is a number a script prints or a sentence someone can read back to you.
If a palette decision is not one of those, it has not been derived.
