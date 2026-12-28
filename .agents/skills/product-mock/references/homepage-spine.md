# The homepage spine — the eleven sections, and where the CTAs go

The default section order for a harness-built homepage. Use it at **stage 2
(direction)** to decide what the page is made of, before any skeleton exists,
and at **stage 6** to check nothing is missing. This file names WHICH slots
exist; **`section-build.md` is HOW to build each one** — dissect a measured
reference per slot and rebuild it in the bible (nav/footer/features have
pre-built libraries; `section-motion-catalogue.md` carries the motion).

**Status of this file.** The eleven-section spine is a **framework**, not a
measured law: its first ten slots come from the Synscribe startup-website
playbook, which is distilled from YC design advice and qualitative reads of YC
companies (Stripe, Supabase, Replit, PostHog) — publicly visible design, not
controlled conversion experiments. The eleventh, **use cases / who it's for**,
was added from measured sites (the kuote and folkfold homepages, 22 Dec 2026),
not the playbook. Where a line below IS measured, it says so and names the site. Keep the two apart: a framework tells you what slots exist, the
measurements tell you what good fills them with.

## The spine

| # | Section | Job | Goal |
|---|---|---|---|
| 01 | Hero | Headline, subheadline, product visual, primary CTA | Explain the product in 5 seconds |
| 02 | Social proof | Customer logos, investor backing, user numbers, testimonials | Establish credibility |
| 03 | Problem | Customer pain points and existing frustrations | Make visitors recognise their problem |
| 04 | Agitate | Cost of inaction, inefficiency, risk, lost opportunity | Create urgency |
| 05 | Solution | **A heading and at most one sentence. No picture.** It is the heading of slot 06, or a short words-only band above it | Connect pain to solution |
| 06 | How it works | Screenshots, demos, step-by-step workflow. **The product is first shown here** | Make the solution tangible |
| 07 | Benefits / Features | Core capabilities and customer outcomes | Demonstrate value |
| 08 | Use cases / Who it's for | Audience segments or scenarios, each shown concretely | Let each visitor find their own situation |
| 09 | Trust | Certifications, case studies, security, integrations | Remove purchasing objections |
| 10 | Pricing / Getting started | Price, trial, demo, consultation, onboarding | Make conversion easy |
| 11 | Final CTA | Repeat the value proposition and the primary action | Convert interest into action |

### Corroboration

The first ten slots were taken from the YC-derived playbook, not from
measurement (the eleventh, use cases, came from the kuote and folkfold homepages — see that
slot below).
Checked afterwards against the live sites (21 Dec 2026): the playbook's own named
exemplars carry **~8 to 10 content bands** — stripe.com ~8–9, linear.app 9,
supabase.com 10, posthog.com ~8. (An earlier version of this file read
9/10/11/2, which was a count of literal `<section>` tags in view-source — a
proxy, not a measured band count. It breaks on posthog.com, which is built from
`<div>`s: tag-counting gave a false "2" for a page that actually runs ~8 bands,
and "2" directly contradicts this file's own floor. **None of the four is banked
as a dissection yet** — run `dissect-composition.sh` on them and bank the
`.comp.json` to make this line properly measured, per `library.md`.) Two
independent sources landing in the same place — the playbook's ten slots and the
exemplars' 8–10 bands — is the strongest evidence in this file. A candidate under
8 sections is not following the spine.

**Measured on external sites on purpose.** An earlier version of this section
cited four sites this team had shipped. That is circular — our own output
cannot corroborate our own framework, and a standard set from it can only
reproduce the quality we already have. Never calibrate on this pipeline's own
work (founder, 2026-12-10).

### When a slot's usual devices are forbidden

Slots 02, 09 and 10 are written around logos, certifications, numbers and
price. Intake regularly bans exactly those. **A banned device never deletes
the slot — the slot still has a job, so it gets a different device.** The job
column is binding; the content column is a default.

| Slot | Job | When the usual devices are banned |
|---|---|---|
| 02 Social proof | Establish credibility | Specificity in place of names: one operator's night in their own vocabulary, the verbs the product actually performs, the things it declines to do. Detail nobody outside the trade could invent is the proof. |
| 09 Trust | Remove purchasing objections | The boundary, stated plainly: what it will never do without a yes, what it never touches, what gets written down. A named limit does the work a certification badge would. |
| 10 Pricing | Make conversion easy | What each tier *includes*, the shape of the conversation, and what to bring to it. Never a price, never a saving, never a comparison. |

An earlier project is the worked case: no customer may be named, no third party may be
named as an integration, no figure may ship as a figure, and no price may
appear anywhere (`brand/intake.md`). Three slots, every default device gone,
and all three still owed. Dropping them is how a page arrives with five
sections.

The sequence is a journey, not a list: **01–02** explain and establish,
**03–05** make the problem matter and the product relevant, **06–07**
demonstrate, **08** lets the visitor place themselves, **09–10** remove
objections, **11** converts.

## The CTA law — don't make them reach the bottom

**A visitor who is convinced at section 06 must be able to act at section 06.**
Put the primary action wherever the page has just earned it — after the
how-it-works walkthrough, after the proof, after the trust block — not only in
the header and the close.

This one is measured, not borrowed: **fernand opens AND closes with the same
CTA trio; littlebird repeats its download block in four separate sections**
(`dissections/homepage-structures.md`). The kuote build carried header + close
only, and that was recorded as a gap.

Rules for the repeats:
- **One action, one wording.** The same verb every time. Two competing primary
  CTAs is the playbook's most common hero mistake, and it is worse mid-page.
- **A repeat is a peak marker, not furniture.** If a section did not just make
  the case, it does not get a button.
- **The repeat inherits the section's own evidence**, so it reads as a
  consequence ("Little Rock Recovery started in September → Start billing"),
  not as a floating button.
- **The action repeats; the sentence does not.** Each banner's line names what
  the reader has just seen. Read live on 24 Dec 2026: kuote runs three banners
  with three lines ("See your carrier screens prefilled." after the prefill
  walkthrough, "Review the work before it goes out." after the benefits, "See
  Kuote on your own file." at the close); folkfold runs two ("Review your first
  analysis free." mid-page, "Build your workforce plan from the roles behind
  it." at the close). A dry run wrote the same offer into its mid-page banner,
  its getting-started section and its closing banner; a fresh reader named all
  three as one section said three times.
- `check-duplicate-links.sh` still applies: repeated CTAs share one
  destination on purpose; two DIFFERENT labels pointing at one page is the
  defect it catches.

## What the measured evidence adds, per slot

From `dissections/homepage-structures.md` (fernand / telli / littlebird,
measured 3 Dec 2026) and `library.md`:

- **02 Social proof** — telli runs an 18-logo marquee plus review-score
  badges; littlebird a logo wall; fernand five testimonials with names and
  faces. **This slot is a DATA gap, never a design gap**: it closes only with
  founder-supplied, permissioned logos, quotes and scores. Never fabricate a
  mark, a face or a count. With nothing permissioned yet, the honest fill is
  the strongest real signal you have — breadth, a named first client,
  compliance — in the page's own register.
- **03 + 04 Problem / Agitate** — may merge into one block. PAS is a
  copywriting frame, not a required pair of sections; the playbook says not to
  force it. Merging is a decision to record, not a slot to skip silently.
- **05 + 06 Solution / How it works** — **decided (founder, 24 Dec 2026): the
  solution is just a header, and how it works shows the product.** Build the
  solution as the heading of how it works: one heading, at most one sentence
  beside it, no product picture, no card. Its motion is a text reveal from the
  section bench: "A heading lit from the middle out" (hero 54), or "A sentence
  that lights up as it is read" (hero 35) when it needs two or three short
  paragraphs. Its layout can be "Words left, the explanation right" (hero 32).
  `pick-sections.sh` prints this line. The evidence follows.
  Merge the two unless each can name
  something the other does not say (`adds` in the page plan). In most products
  the solution claim IS the middle step of the walkthrough, so two sections
  repeat each other. The measured form is ONE band: the claim as a lead-in
  heading, then the steps as its proof (kuote; see `landing-page-template.md`
  slot 4). An earlier dry run, 24 Dec 2026, built both and the founder could not tell them
  apart.
  Looked at live on 24 Dec 2026: kuote, littlebird and telli each run ONE
  section here. folkfold runs two, and they differ in kind: the solution is a
  short centred statement with three large figures and no product picture
  (about 580px); the product picture appears only in how it works. So if the
  two stay separate, the solution is words and figures only. A second product
  picture there is what made that run's pair read as one section twice.
  (fernand.com did not load headless that day and was not checked.)
  Same day, three larger sites, none with a separate solution section:
  **cal.com** puts problem, solution and steps in ONE section — a before/after
  heading ("Finding a time took a week of emails. Now it's one link."), three
  step tabs on the left, one picture on the right that changes with the tab,
  one customer figure under the tabs. **1password.com** and **stripe.com**
  have no how-it-works at all: a claim heading, then a grid of product tiles.
  **supabase.com**, the playbook's own Solution example, has no solution
  section: the solution is the hero itself (headline left, one sentence right),
  then seven product tiles, a one-line statement, logos, and only then the
  product shown in three tabs over a real dashboard recording.
  Count across eight sites: seven run one section, one (folkfold) runs two.
  The playbook this spine came from says the same, and the spine dropped it:
  its Solution example is a paragraph of copy and a headline (Supabase), with
  no product visual; the product is first shown in How it works ("Show the
  product doing the thing you promised in your hero"). It also says the ten
  sections are "a starting point, not a rigid rule".
- **06 How it works** — fernand's feature sections each stage ONE scripted
  product scene that plays a story (ticket arrives → action → badge lands).
  That is a level above a static mock or a looping micro-UI, and it is the
  measured form of "show the product doing the thing the hero promised."
- **07 Benefits** — three to five capabilities, each written as an outcome.
  An abundance wall belongs here or at 08 when breadth is the claim
  (fernand's stack integration section at 1000px tall; littlebird's
  integration grid + "100+ more"). Breadth is SHOWN, not said in a line.
- **03 Problem, 07 Benefits, 08 Use cases and 09 Trust are one section type** —
  a heading and a set of blocks each with a small visual, picked from one pool
  (`features.html`). **What tells them apart is the micro-UI and images inside,
  not the layout**; what each must show is in `references/section-visuals.md`.
  `pick-sections.sh` fills the logo (`--logos`), quote (`--quotes`) and
  integration (`--integrations`) counts, and names the FAQ specimen from
  `faq.html`.
- **08 Use cases / Who it's for** — two measured homepages carry it and the
  bare playbook missed both (22 Dec 2026): **kuote** runs a grid of cards each
  linking to a `/uses/{slug}` page; **folkfold** closes on audience cards, one
  per buyer scenario, each reusing that use-case's own hero visual. The slot's
  job is to let a visitor find their own situation, so the device is a card set,
  one per scenario — **not a new argument**, and never a wall of personas nobody
  asked for. Place it between Benefits (07) and Trust (09). It is **optional**:
  a product with one obvious audience folds it into the hero or drops it as a
  recorded decision in `brand/direction.md`.
- **09 Trust** — the strong pattern is a headline that names the trust
  proposition, then three specific credentials each with one line on what it
  means for the customer. Integrations live here too: they answer "do I have
  to rip out my system?", which is an objection, not a feature.
- **10 Pricing** — when there is no public price, the slot becomes *getting
  started*: say what the next step is even when you will not say what it
  costs. Hiding the step is the defect; withholding the price is a choice.
  **With no price, getting started is not a section of its own: it is the
  body of the final CTA** (what the first step asks of the buyer, beside the
  one action). Read live on 24 Dec 2026: of eight sites, only the one with
  plans to show (littlebird) has a section here; kuote, folkfold, telli,
  cal.com, 1password, stripe and supabase go from their last content section
  to the closing banner. A getting-started section followed by a closing
  banner makes one offer twice.
- **11 Final CTA** — repeat the value proposition, one action, no new message.
  It restates the promise of the page; it does not restate the banner or the
  section directly above it.

Three more repeats the first section read found (24 Dec 2026, a dry run's
13-section page, a fresh reader given only pictures of the sections). None is
a slot rule; each is a thing to check when filling the page plan's `adds`
column:
- **Two kinds of proof for one claim.** A figures row and a customer quote that
  both say "it is faster" are one proof shown twice. Stripe and cal.com do run
  figures and customer stories as separate sections, so the rule is not "merge
  them": each must prove a different claim, or the quote sits with its figure.
- **A use-case card that re-explains a product section.** Slot 08 lets a
  visitor find their situation. A card for an audience whose product already
  has its own section names the situation and links to it; it does not explain
  the product again.
- **A line said twice.** The boundary ("it prepares, your people decide")
  belongs to the trust slot. It is not also the closing line of a step.

Also measured as present on all three references and absent from kuote: a
live-chat launcher, and an interactive moment (telli: enter your number, the
AI calls you). Both are product/ops decisions, not page decisions — record
them, don't invent them.

## Order of work: structure first, copy last

**Settle the sections, then run the copy pass — never the other way round**
(founder, 2026-12-09). Until `concise-product-copy` has run, every line on
the page is a structural placeholder: right in meaning, deliberately not
final in wording.

Two things follow:
- **Don't hand-polish sentences during stages 2–5.** Words written to fill a
  slot are scaffolding. Time spent perfecting them is spent twice, and a
  nicely-written wrong section is harder to cut than an obviously rough one.
- **Don't treat placeholder copy as a founder decision.** Only wording the
  founder fixed themselves, or the intake's exact figure set, survives the
  copy pass untouched. Mark those; everything else is the skill's to rewrite.

A voice-rule violation found before the copy pass is therefore not a bug to
fix by hand — it is an input to that pass.

## The seam with the copy skill

`concise-product-copy` (launch-template
`.agents/skills/concise-product-copy/SKILL.md`) carries its own sequence:
**problem → practical consequence → solution mechanism → proof → next
action**, which it calls a reasoning sequence, "not five mandatory
sections." That is the same ground as slots 03–06 and 10, so say the
boundary out loud or the two will fight:

- **This file owns the SLOTS** — which sections exist, their order, where
  the CTAs repeat, what gets merged or omitted. It is page architecture.
- **The copy skill owns the WORDS** inside them, plus every SEO field
  (title, meta description, H1, slug, opening paragraph) and brand voice.
  Never restate its rules here, and never pre-write copy "in its style."
- Where they appear to disagree, the copy skill wins on wording and this
  file wins on structure. Its sequence is how one argument is made; the
  spine is how a page is built. A page can carry the full reasoning
  sequence inside slot 05 alone.

**When the intake's wording breaks a voice rule, note it and move on.** The
template's Brand voice rules ban negative parallelism — "not X, but Y," and
defining a product by what it is not — and some intakes hand you exactly
that (Altair's bible: "a service, not software"). Record it as an input to
the copy pass. Do not rewrite it by hand mid-build, and do not stall the
structure over a sentence that is going to be rewritten anyway.

**One more seam:** the copy skill expects a launch-template repo around it
(`docs/launch/checklist.json`, `docs/recipes/homepage.md`, the root
`AGENTS.md`). A standalone `artifacts/<client>/` tree at stages 2–3 has none
of those. Either run the copy pass after the client lands in a real repo, or
hand the skill the brand guide's Claims & constraints section as its brief
and record that the checklist items went unchecked.

## Adapting the spine

The order is a starting point. The playbook's own caveat, which the measured
sites bear out: a developer tool may demo before it explains the problem; an
enterprise product may need trust earlier and heavier; a consumer app may run
on screenshots and reviews.

Three standing rules:
- **A slot is a job, not a section.** The spine lists what the page must do for
  the reader. Two jobs done by one section is normal. Two sections doing one
  job is a repeat, and `check-page-plan.sh` fails it through the `adds` field.
- **Every omitted or merged section is a recorded decision** in
  `brand/direction.md`, with its reason — never a slot nobody noticed.
- **The vocabulary pair still has veto power over the skeleton** (SKILL.md
  stage 2). This spine says which slots exist; the direction says how a slot
  is composed — in the measured grammar of that candidate's own masters:
  column count and swing, where the mass sits, how images sit, what repeats.
  Running the same slots through two clients must not produce siblings.
  **Not** "what document does the page pretend to be" — SKILL.md 2b forbids
  that question, and this paragraph used to be where it survived.
