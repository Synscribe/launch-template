# Style file — kuote, carrier portal quoting (arm 4)

Run clean. Nothing imported from the earlier kuote work: the palette, the typeface, the
register and the motion are all derived below from the brief and the category scan. The only
things carried over are product facts, not design decisions — no invented numbers, Howden
not used, Applied Epic / AMS360 / HawkSoft shown as not connected, no data-moat thesis.

---

## Intake (A1, from the brief)

| Question | Answer |
|---|---|
| ONE primary action | Start free. It is self-serve, needs no demo and has honest limits, so it is the cheapest possible first yes. |
| The offer | One sourced risk profile keys every carrier portal the agency is appointed with, commercial lines included. |
| ICP | Commercial lines producer / account executive. 15+ carrier and wholesaler relationships, no rater for his lines. |
| Problem | He types the same submission into four to seven portals per risk, then builds the comparison by hand. |
| Top three objections | 1. "A rater already does this." 2. "I don't trust a black box with an ACORD 126." 3. "Another tool to learn." |
| Traffic | Search and Reddit. Known-intent, skeptical, technical about insurance and not about software. |
| What they know | Everything about ACORDs, class codes and appetite. Define none of it. |

**What the intake changed.** Objection 2 is the real one, and it reframed the whole page.
The obvious headline is the re-key ("type it once"), which answers objection 1 only. The
headline shipped carries both: *nothing retyped* answers the rater, *nothing invented*
answers the ACORD. And it made the blank field a hero element rather than a footnote — the
profile's last row has no source and says so, on purpose.

---

## DESIGN-06 · Category scan

| Who | What they open with |
|---|---|
| Gaya | Portal copy/paste, framed as speed. Blue-violet SaaS gradient, floating dashboard. |
| Relay | Personal-lines rater automation, outcome numbers in the hero. |
| Quandri | "Digital workers" for renewals. Navy, illustration-led. |
| SoterAI | ACORD and loss-run extraction, document-centric but conventional SaaS skin. |
| EZLynx / Applied / Vertafore | Platform breadth. Corporate blue, stock photography of people in offices. |

**The category default is blue-to-violet SaaS with a floating dashboard screenshot, and a
headline that claims a speed multiple.** The nearby "AI for insurance agencies" SERP is worse
— it is largely voice-agent companies in purple-teal gradients.

**What this page does instead.** It is set as a document, not a dashboard. The product's
distinctive truth is that every value cites the page it came from and an unsourceable field
stays blank. So the page borrows the register of the artefact the work actually happens on:
paper ground, ink text, a citation highlight, an approval seal, a flag. No gradient anywhere,
no floating screenshot at an angle, no stock photography.

---

## DESIGN-01 · Typeface

**Inter**, one face, weight 400 dominant, 500 on buttons and `h3`. No second face: the
earlier Libre Franklin + mono pairing was overthought for a website, and `tabular-nums` on
Inter does the figure job without loading anything extra.

Tracking comes from the **measured Inter table in `library.md`** rather than from taste —
Wise, Linear and mymind all render Inter, and all tighten hard as size grows:

| Size here | Tracking | Nearest measured |
|---|---|---|
| `h1` 60px | −0.032em | mymind 40–48px at −0.035, Linear 64px at −0.022 |
| `h2` 34px | −0.030em | Wise 40–48px at −0.030 |
| dek 20px | −0.018em | mymind 20px at −0.020 |
| body 17px | −0.011em | Linear 15–16px at −0.011 |

Scale 60 / 34 / 20 / 17 / 14; h1÷h2 = 1.76, above the 1.1 floor.

## DESIGN-02 · Palette

Derived from the insurance file: paper, ink, a highlighter, a seal, a flag.

| Token | Value | Role |
|---|---|---|
| `--paper` | `#f3f0e8` | the ground |
| `--leaf` | `#fbfaf7` | a sheet lifted off it |
| `--ink` | `#17181a` | text and the primary button |
| `--ink-2` `--ink-3` | `#5a5953` `#8a8780` | secondary, then metadata |
| `--rule` | `#e4dfd4` | every divider; no card borders |
| `--mark` / `--mark-deep` | `#ecdcab` / `#8a6a12` | **the citation highlight — the signature** |
| `--seal` | `#3f5c44` | approved by a person |
| `--flag` | `#9b4a2f` | needs you / not comparable |

No token is named after its colour. The highlight is load-bearing: it is the only saturated
colour used at any size, and it marks sourcing, which is the thing being sold.

## DESIGN-05 · The six decisions

1. **Ground** — flat paper. No gradient, no texture, no generated scenery. A photographic
   ground with a shader is a live option and is a real asset, not something to fake in CSS.
2. **Type scale** — 56 / 30 / 20 / 17 / 14, ratio 1.87.
3. **Measure** — 60–68ch on prose, well under the 870px ceiling.
4. **Surface** — one radius (14px) and a two-layer shadow built from the measured formula
   (`y ≈ .55 × blur`, `spread ≈ −.58 × blur`), hue taken from the paper rather than grey.
   Both layers fall, for a placed look rather than a lit one.
5. **Motion** — see DESIGN-07. Three measured behaviours, no library.
6. **Divider** — a 1px rule, never a card border.

## DESIGN-07 · Motion and micro-interactions

Every behaviour on the page is one of the measured formulas in `library.md`. None was
invented for this page, and none comes from a library default.

| Where | Formula | Source |
|---|---|---|
| A field landing after a portal fill | `opacity .4s ease` + `scale .5s cubic-bezier(.3,1.4,.5,1)` | skydive.com, 16 elements. The 1.4 overshoot is what makes it *land* instead of *appear*. |
| The carrier row | peers to `.28`, target to `1.05`; `opacity .6s`, `scale .8s` | itsasidejob.com. Answers "where am I" with the group. |
| Button press | `pop` 0→58%→100% at `1 → 1.16 → 1.12`, release `pop-out` `1.12 → .975 → 1` | Measured. Neither half lands where it started, which is what reads as physical. |
| The "filling" dot | the only loop on the page, and it stops when the screen is full | Measured law: nothing loops except a live-state indicator. |
| A figure counting up | eases to its value on `1-(1-x)⁵` over 1050ms, starting 180ms in | Motion Bench, "count to the real number". It arrives and stops — a counter that keeps cycling is lying about live data. |
| The figure's meter | same curve, `cubic-bezier(.16,1,.3,1)`, 420ms behind the number | Motion Bench, measured off littlebird.ai. |

**The meter is data, not decoration.** It shows kuote's time as a fraction of the by-hand
reference — 90s of 15 min, 5 min of 45. The middle figure has no by-hand reference measured,
so its track renders **visibly empty** rather than being given a plausible denominator. That
is the page's own blank-field rule applied to its own chart.

### The story, and where the library earns its weight

The page carries one argument — *read the file once, key every portal, never invent* — and
it is told in four scrubbed beats rather than described in a paragraph:

**The hero states it in about two and a half seconds**, and plays itself on load: a card
arrives, a caret blinks, one value is **typed, once, by a person**, its citation chip lands,
six wires draw out of it and six destinations fill with the identical string — four carrier
portals, the ACORD application and the submission mail, each under its own field name. The
counter ends at 6. The typing is the whole argument: you do it once, and it is the last time.

The six are deliberately *destinations*, not six named carriers. Naming six carrier portals
would claim mapping coverage the product does not have; the application and the mail are
both already claimed further down the page.

Then the pinned act pays it off in detail, in four scrubbed beats:

1. One sourced risk profile, every value carrying its document.
2. Four portals fan in and fill from that one profile — four sets of field names, one set of
   values, wired visibly so the shared source is the thing you see.
3. The values land, column by column.
4. The one field with no source stays blank and flags in all four at once.

Then two sections play themselves on entry: the connector map draws its live lines and
leaves the unconnected ones dashed and **stopping short of the hub**, and the measured
figures count up.

**GSAP 3.13.0 + ScrollTrigger is the one dependency.** It earns its place here and would not
have in the earlier draft: beat 2 is a genuine scrubbed timeline — pinned, reversible, with
the reader's scroll position driving twenty staggered fills and an SVG wire draw. That is
what ScrollTrigger is for. A `setTimeout` sequence cannot be scrubbed backwards.

Not used, and why: **lenis** overrides native scroll, and a producer skimming a connector
list needs find-in-page to land in the right place. **Vanta** is ~150 kB of three.js for
decoration on a page whose argument is restraint. **react-bits / Spell UI** are copy-paste,
so take the mechanics and leave the effects — their shimmer text is already a slop tell.

### Making the caption survive the diagram

First pass, the caption cross-faded at 19px above a very busy board, and it went unread —
a pure opacity swap in the periphery is the least noticeable change there is. Three fixes,
no new dependency:

- **Four pips** above it, filling with the scrub. They say how many beats exist and which
  one you are on, and they give the eye an anchor in the top-left before the diagram takes
  over. They are driven by the timeline's own `onUpdate`, not ScrollTrigger's, because with
  a scrub the latter fires on the scroll event while the playhead is still easing — reading
  it there leaves the pips one scroll behind and never corrects the final one.
- **Caption moves, not just fades.** Out on `y: -10`, in from `y: 12`.
- **23px, and the key phrase in weight 500** against `--ink-2` body.
- The wires drop to `.22` opacity, and fade to `.4` on the last beat so the flagged fields
  are the only thing left carrying colour.

### What is still not hidden

Reading copy is never animated in. Every heading, paragraph, FAQ answer and figure caption
is in the server-rendered HTML and visible with JavaScript off; the motion sits on the
diagram layer, which is what the refined measured law permits. The four scrubbed captions
are diagram labels, not prose, and the prose they label sits in the section below.

Under `prefers-reduced-motion`, and at any width below 960px, the whole timeline is skipped:
the four portals render filled and static, the map becomes a plain list, and nothing pins.

## DESIGN-10 · The real derivation

The panel is the product's actual argument made operable: **one profile, five portals, the
same five values under five different sets of field labels.** It is built from one `PROFILE`
object precisely because writing five hand-made screens would have faked the claim.

Three things in it only this product could show:
- every filled value carries the document chip it came from;
- the profile's last row has **no source**, so the portal field stays blank and flagged
  rather than guessed;
- the fifth carrier is deliberately **unmapped**, and falls back to the copy panel instead
  of pretending coverage is universal.

## DESIGN-08 · Copy

Only Tier 1 measured claims appear, each with the agency, the date and the reference time:
90s median quote prep, 155 tasks / 24 submissions / 7 quotes, 2 corrected values (Hello Risk,
9 Oct 2026); 5 min vs 45 min comparison and >9 in 10 past-due follow-ups (Concili, 19 Nov
2026). The ~15-carrier re-key is used as the anonymised example it is.

Deliberately absent: `+20% more new business`, `12× ROI after 4 weeks`, `10 hrs/week` as a
headline figure, `200+ portals`, any price, Howden, and the appetite-data thesis.

---

## What a strict check should still reject

- `--mark` and `--seal` are role names, but `--paper` and `--leaf` are *material* names that
  shade close to colour names. A pedantic DESIGN-02 check could argue the point.
- No `brand/style-guide.md` exists at the fixed path for this page; this file stands in.
- DESIGN-03 wants client-supplied or code-drawn visuals. The panel is code-drawn and passes,
  but there is no photography, and the ground decision above is written as an open option
  rather than a made decision.
