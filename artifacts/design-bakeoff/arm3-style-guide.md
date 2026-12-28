# Style file — Mole Google Indexer landing page (arm 3)

The file `brand/style-guide.md` is meant to be, written for one page so the harness items
have something to check. Every section below maps to a DESIGN item in
`docs/superpowers/specs/2026-11-30-guided-website-design-harness-design.md`.

---

## Intake (borrowed from arm 2, A1 — the harness has no equivalent today)

| Question | Answer |
|---|---|
| The ONE primary action | Connect Google Search Console. Not "sign up" — the product is useless until a property is connected, so that is the conversion. |
| The offer, exactly | Every page you publish is submitted through three submitters, and held in Requested until Google or Bing confirms it. |
| ICP | The person at an agency or in-house team who publishes pages and is asked why they are not in Google yet. Has Search Console open already. |
| The problem they have | They cannot tell, per URL, which of three things is true: never submitted, submitted and waiting, or submitted and refused. |
| Top three objections | 1. "Search Console is free, why pay." 2. "Submitting does nothing, Google indexes what it wants." 3. "Another dashboard to check." |
| Traffic source | Search and in-product links. Known-intent, so no education preamble. |
| What they already know | What indexing is. Do not define it. |

**What the intake changed about the page.** Objection 2 is the real one, and it is correct —
submission does not guarantee indexing. So the page concedes it in the headline rather than
selling around it, and the whole argument becomes *we tell you which of the three states each
URL is in*. Objection 3 killed a feature grid: the page shows one list instead of describing
six capabilities. Without the intake this page would have opened on "submit 200 URLs a day",
which is the weaker claim and the one a skeptic rejects first.

---

## DESIGN-01 · Typeface

**Instrument Sans**, one face, weight 400 carrying the page. Weight 500 appears only on the
two buttons and the table head.

Chosen because it is what `apps/mole` already loads (`src/app/layout.tsx`), so this page and
the product render in the same voice. Measured law: *one face dominates, one weight carries*
— the top weight is ≥60% of text nodes on 11 of 13 measured sites.

Tracking is set by hand, not inherited: `h1` −0.032em, `h2` −0.028em, dek −0.012em. The
measured tracking table in `library.md` is for Inter and does not transfer; these were set
against Instrument Sans's own width.

## DESIGN-02 · Palette

Lifted verbatim from `apps/mole/src/app/globals.css`, which mirrors
`docs/brand-review/DECISIONS.md`. Nothing on this page was invented.

`--canvas #f1eee9` · `--paper #f8f6f3` · `--ink #1a1c1e` · `--ink-muted #5e5a55` ·
`--ink-faint #837c73` · `--line #e9e5df` · `--signal #41603a` · `--signal-strong #36512f` ·
`--mint #e3e7e2`

No token is named after its colour, per the spike finding behind DESIGN-02's companion check.
`--signal` is the only fill that means "act"; it appears twice.

## DESIGN-03 · Visuals

Zero stock imagery and zero illustration. The one visual is the indexing record itself, drawn
as live DOM (see DESIGN-10). Measured law permits this: *no image-count floor* — Terms.so
ships zero images.

## DESIGN-05 · The six decisions

1. **Ground** — flat linen `--canvas`, no gradient, no texture layer. Measured: the calmest
   sites in the set are flat.
2. **Type scale** — 54 / 28 / 19 / 17 / 14. h1÷h2 = 1.93, over the 1.1 floor.
3. **Reading measure** — `max-width: 56–68ch`, which computes under the 870px ceiling.
4. **Surface** — one card radius (16px) and one two-layer shadow tinted warm
   (`rgba(66,48,30,…)`), not neutral grey. Measured law: floating surfaces are tinted to their
   own content.
5. **Motion** — none on arrival. Only a 180ms hover on two buttons. See DESIGN-07.
6. **Divider** — a 1px `--line` rule does the work a card border would. Borders were ruled out
   as a general device for Mole UI; washes and rules instead.

## DESIGN-06 · Category scan

Five pages that sell indexing or crawl tooling, and what they open with:

| Site | Opens with |
|---|---|
| Google Search Console | A product name and a sign-in. No claim at all. |
| IndexNow (indexnow.org) | A protocol explanation. Spec-first, no outcome. |
| Indexing tools in this category generally | A number — "index 10,000 URLs", "instant indexing" |
| SEO suites with an indexing module | A feature grid with the module as one tile among twelve |
| Bing Webmaster Tools | A dashboard screenshot |

**The category default is a throughput number in the headline.** Every paid tool here opens
on volume, because volume is the easy thing to say.

**What this page does instead.** It concedes that submitting is not indexing in the headline,
and puts the throughput number below the fold in the subline, where it supports the claim
instead of being it. The reason: the ICP's strongest objection is that submission is theatre.
A page that opens on 200-a-day is arguing the point the skeptic already rejected.

## DESIGN-07 · Motion

No scroll-triggered animation anywhere. Every word of reading content is present and visible
in the server-rendered HTML with JavaScript off. The page carries no JS at all.

Measured law, refined: *reading content is never hidden before it arrives* — 7 of 13 measured
sites run zero scroll reveals; decorative and canvas layers may animate, copy may not.

`prefers-reduced-motion` collapses the two hover transitions. `will-change` count is 0.

## DESIGN-08 · Copy

Facts on the page and where each comes from:

| Claim | Source |
|---|---|
| Three submitters: Indexing API, IndexNow, Fast lane | `artifacts/google-indexer-copy/copy-only.patch` |
| Up to 200 URLs a day through Google | Confirmed claim (memory `indexer-200-a-day`) |
| Search Console takes about ten a day | Same patch, and the original page copy |
| A URL reads 2 of 3 when a submitter fails | Same patch |
| Google and Bing confirm separately | Same patch |
| Setup needs GSC, Bing Webmaster Tools, an IndexNow key file | Same patch |

**Nothing else is asserted.** Price and risk reversal are `TODO_CLIENT_PRICING` and
`TODO_CLIENT_RISK_REVERSAL`, per `apps/mole/AGENTS.md`: *never replace a missing client value
with a believable fictional value*. There are no testimonials, no customer count, no logo
strip and no rating, because none was supplied.

## DESIGN-09 · Type and measure

h1 54/1.04, h2 28/1.2, body 17/1.55. Ratio 1.93 ≥ 1.1 floor. No prose block exceeds 68ch.

## DESIGN-10 · The real derivation

The indexing table is the product's own record, not a mock of a generic dashboard. It shows
the three things only this product knows: which of three submitters confirmed, the position in
the capped Google queue with a send time, and the Google and Bing confirmations as separate
columns. The fourth row shows the state the whole page is arguing about — crawled by Google
and not kept — with the reason in plain words.

Row values are illustrative of shape and are labelled as such under the panel. Live counts
come from the viewer's own account.

---

## What this file would fail on today

Honest note, since the point of the exercise is to test the harness and not to pass it.

- `DESIGN-06`'s check wants **five named real competitors**. One row above says "indexing
  tools in this category generally" rather than naming a product. A strict check should
  reject that, and it would be right to.
- There is no `brand/style-guide.md` in `apps/mole`, and none of the `DESIGN-*` items exist in
  `docs/launch/checklist.json` yet. Every claim of conformance above was checked by hand.
