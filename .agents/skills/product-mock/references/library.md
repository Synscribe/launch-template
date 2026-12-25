# Reference library

Cumulative. Read before measuring anything new; add every site you measure.

**Building, not measuring?** `build-sources.md` is the shelf — need → library, with the
licence traps and a status flag per entry. It defers to the measured laws below, never the
other way round.

## Measured sheets

- **Reference Sites, Measured** — https://claude.ai/artifact/TTuxm7LwVWcFWXWWBTFyAt
  (1 Dec 2026, headless 1440×900). Eight pages probed for density, inventory, motion and
  trust; five mechanisms rebuilt as scrubbable specimens. Sites: grail-app.com, griflan.com,
  littlebird.ai (+ /features/chat, /use-cases/leadership), itsasidejob.com, savvia.studio,
  titan.com.
- **Product Mock Bench** — https://claude.ai/artifact/9FZch57RkgzM9AMEowt7QQ
  Five product mockups built as live DOM, with dimensions under each. Desktop window,
  typed-then-sent FLIP, provenance card, phone in the mocked tool's own face, lock screen.

## Findings that apply to every project

**Density is not the axis.** Eight pages all called beautiful sit across a 4.3× spread of
content density. A whitespace or density check would pass all of them and tell you nothing.
**Gate the inventory instead** — count families, weights and distinct text colours in the
built page. titan.com runs 17,968px on **1 family, 1 weight, 0 `will-change`**; all hierarchy
comes from size and colour, and its most-used text colour is grey, so secondary copy is the
default state and black is reserved for emphasis.

**One unit and its double.** littlebird 136/270, titan 168, sidejob a single vw ladder.
Every good site here has a quantised vertical scale. Pick a unit; use it and its double.

**Trust is a component, not a footer.** Titan puts every claim's qualifier inside the block
that makes the claim — the stat block carries its own as-of date, the screenshot its own
"illustrative purposes" line, the testimonial its own disclosure. A reader who must scroll
to the footer to check a claim has already decided not to trust you.

**A populated panel beats a clean one.** littlebird's strongest product panel admits a
failure: *"I couldn't find Riley Parker's reply to the last proposal, so confirm the seat
count before you send it."* A clean screenshot proves a UI exists; a populated one with a
visible limitation proves the behaviour does.

**Reduced motion separates the careful from the decorative.** Two of six sites ship no
handling at all, including a professional agency site. littlebird forces every reveal
element visible by default so a script failure shows a complete page, and treats mobile and
`saveData` as reduced-motion. grail-app.com spends 166 `will-change` declarations and 260
transforms on a backdrop that is pixel-identical hovered and at rest, with 16px body copy
sitting over it.

**One shell, swapped payload.** littlebird's subpages are one section element with modifier
classes. A tenth audience page costs a writing pass, not a design pass. Colour fields are
spent twice in fifteen sections — where the subject changes, not alternating by section.
Section headings are sentences about outcomes, never feature nouns.

## Mechanisms worth stealing

| Mechanism | Source | Note |
|---|---|---|
| Un-ticking checklist | savvia.studio | Only rows that change animate. A list that can only tick carries no information; watching a row go hollow proves the component can say no. |
| Dim the siblings | itsasidejob.com | Hover drops peers to .28 and scales the target to 1.05; opacity .6s, scale .8s. Answers "where am I" with the group. Pure CSS, works at any size, on black or white. |
| Grain over everything | itsasidejob.com | One fixed canvas, `pointer-events:none`, above every section. Makes hard colour flips read as one print run. One node. |
| The card *is* the image | griflan.com | FLIP driven by scroll: one element, transform only, no second asset. Ship a `radius-fix` or the corner scales with it. |
| Anchored inversion | titan.com | Holding one element pixel-still is what makes a large change legible. Without an anchor the same transition reads as a jump cut. |

## Type, measured across sites that render Inter

| Size | Wise | Linear | mymind | ElevenLabs |
|---|---|---|---|---|
| 64px | — | w510 −0.022 | — | — |
| 40–48px | w600 −0.030 | w510 −0.022 | w400 −0.035 | — |
| 24px | w600 −0.015 | w400 −0.012 | w400 −0.040 | — |
| 20px | w600 −0.005 | w590 −0.012 | w400 −0.020 | w400 −0.010 |
| 15–16px | — | w400 −0.011 | w400 −0.012 | w400 **+0.010** |

Linear uses variable-axis 510 and 590, not 500 and 600. ElevenLabs is the only site opening
tracking at small sizes.

**Non-Inter faces — measured vs. recalled.** Keep these apart; only the first group has a
JSON on disk to point at.

| Site | Face | Status |
|---|---|---|
| skydive.com | `Aeonik` (Inter as fallback), h1 50.4px/w500/−1.26px | **Measured** — `skydive-com.json` |
| fly.io | Fricolage / Mackinac | **Measured** |
| wise.com, linear.app, elevenlabs.io | Inter | **Measured** — tracking table above |
| mercury.com | `arcadia` + `arcadiaDisplay`, h1 49.35px/w480/**normal** tracking; weights 360/400/420/480 on the axis | **Measured** — `mercury-com.json` (2026-12-08) |
| Cursor (CursorGothic), Tomorro (Aeonik/Ozik), Nothing (NType82) | — | **Asserted, not measured.** No dissection on disk. Treat as a lead to verify, not a citation. |

The honest version of the old claim: of the references actually measured, the paid face is
the minority and **Inter is what good sites reach for when they have not commissioned type**.
Do not repeat a count ("five of nine") that no file on disk supports.

## Other measured grounds

vestris.ai `#f2efe5`, Instrument Serif 400 at 96px/−0.03em over Geist, earthy semantics,
a "Watercolour sky" image at 2048×1172. boldpenguin.com `#f5f0e5`, Neue Haas Grotesk,
autoplay video hero. semsee.com opens on a product screenshot. indio.io dark navy `#10162c`.
mymind.com section padding 164px, body 20px at 2.2, H1 128px/w400/−0.066em/0.85.
simplepractice.com white ground, ink `rgb(18,51,51)` ×592 (the ink IS the brand colour),
one face at 100%, zero loops. mercury.com violet-black cards `rgb(39,39,53)` — a dark
surface that is never pure black. taigabilling.com `oklch(0 0 0)` pure black with grey
`oklch(.8274)` ×821 — measured as the AI-SaaS default to avoid. altair-health.com (client)
ink `rgb(20,28,52)`, paper cards `rgb(251,250,248)` on `rgb(4,7,13)` frames.
berryreader.com **tinted single ground** `rgb(211,216,209)` — the whole colour-world in one
continuous ground, no section blocks; Literata 300 display over a system-sans body; 160/160
rhythm. charles.fr warm paper `rgb(251,247,242)`, EB Garamond ×198 at ONE weight (400 ×204,
100%), five colours — the most extreme one-face-one-weight measurement in the library
(titan's company). Both found via siteinspire.com (a founder-sent browsing source, like refero).

---

# Measured laws

Each line below held on **every site tested**, with the count. These are not
preferences; they are what the sites the founder picked actually do. Full
workings in [`dissections/`](dissections/README.md) — add a site with
`scripts/dissect-site.sh <url> <slug>` before citing it.

**Sample: 21 sites, all measured, raw JSON in [`dissections/`](dissections/README.md).**
The six added on 2026-12-09 are the earlier project restaurant-software scan — owner,
7shifts, squareup/restaurants, verkada, leica-camera and the client's own
shireintelligence.com — plus carbonenewyork and noma, measured the same day as
the buyer's own world.
The first four held. **Two did not** and are struck below — they were drawn from
two calm sites and do not survive the wider sample. Do not cite a struck law.

| Law | Status | Evidence |
|---|---|---|
| **Content is never invisible before it arrives.** | **Holds, refined** | Zero scroll-reveals on 7 of 13: griflan 0/156, guise 0/47, mymind 0/383, savvia 0/191, titan 0/78, unitedcarriers 0/371, itsasidejob 0/0. skydive 1/130, littlebird 2/148. The 2026-12-09 restaurant scan adds four more at zero, including the largest probe in the library: **owner 0 of 548**, squareup 0/78, verkada 0/52, leica 0/0 — and one real exception, 7shifts at **54/137**. The four apparent exceptions are not content: pageloop's 7/287 are all Tailwind `invisible.absolute` scaffolding; grail-app's 5/70 are `_rays_`/`_tile_` decoration; grida's 27/153 start at `opacity:1` and move by transform only; joinvoy's 90/207 are `canvas-art` layers at `opacity:0 scale(.72) blur(8px)` while its `canvas-parallax` content sits at `opacity:1`. **Refined law: reading content is never hidden; decorative and canvas layers may be.** |
| **One face dominates, whatever the family count.** | **Holds** | The dominant family carries 60–100% of text nodes on 11 of 13. itsasidejob and titan load exactly one (KH Teka 517; neueMontreal 283). The *count* is noisy — littlebird's 6 are really LBFP Sohne 748 + Sohne Buch 158 (two cuts of one face) plus fallbacks, and mymind's 12 are Wix leftovers — so **measure dominance, not the number of `@font-face` rules.** |
| **One weight carries the page.** | **Holds** | Top weight ≥ 60% of text nodes on 11 of 13: mymind 400 ×100%, titan 400 ×100%, griflan 400 ×98%, littlebird 400 ×93%, grida 400 ×90%, unitedcarriers 400 ×86%, savvia 400 ×77%, pageloop 400 ×64%, itsasidejob 500 ×63%, skydive 400 ×61%, guise 400 ×60%. Only joinvoy (42%) and grail-app (39%) spread wider, and both are the least calm sites in the set. |
| **Nothing loops except a live-state indicator.** | **Holds, with a stated exception** | 4 of 13 loop nothing at all (griflan, itsasidejob, mymind, titan). littlebird loops one 5-bar waveform on a "Live transcript" row. The rest loop 1–7, and where they do it is a marquee, a caret, a typing dot, or a parallax band — states and atmosphere, never content. See "When atmosphere may loop". The restaurant scan makes the marquee the category tell specifically: 4 of 6 loop a logo or badge strip and nothing else — owner `grow-marquee 60s` plus `translateX`/`translateXRev` at **165.6s**, 7shifts `built-for-marquee 30s`, verkada `logo-carousel 45s`, shireintelligence `shire-logo-marquee 20s`; squareup and leica loop nothing. |
| ~~**`will-change` is 0.**~~ | **Falsified** | 0 on only 4 of 13 (littlebird, mymind, titan, and griflan at 2). The rest: grail-app **166**, pageloop 75, guise 71, itsasidejob 70, unitedcarriers 27, savvia 23, skydive 23, joinvoy 17. **Replacement: a high count is a smell, not a technique.** grail-app's 166 sit on a static backdrop that never animates. The calmest sites in the set are still the ones at 0, so write 0 by default — but do not claim the references do. |
| ~~**`position: sticky` is 0.**~~ | **Falsified** | unitedcarriers **16**, titan 5, grail-app 4, skydive 4, grida 3, pageloop 3, guise 2, savvia 2, joinvoy 1. Only littlebird, mymind, griflan and itsasidejob are at 0. Sticky is ordinary; it was never a law. |
| **Body copy is 17–18px, not 16.** | **Untested beyond 2** | littlebird 17px ×290, mymind 18px ×587. Not re-measured across the other 11 — treat as a two-site observation, not a law. |
| **Floating surfaces get a two-layer shadow tinted to their own content.** | **Holds** | littlebird tints per pane (olive / green / plum / navy); mymind to its accent `#ff5924`; skydive `rgba(24,24,27,.14)` + `.04`, two layers. None uses four neutral greys. |
| **Quiet-luxury grammars: whisper type, photographic drama.** | **Holds on the 2 measured + 2 prior** | normcph 11px ×724 of ~950 nodes (30px Caslon titles only); teklafabrics one family w300, 14px ×252 of 281 — no display type at all; charles one weight 400 ×204 = 100%; berry's drama is one Literata 300 @72 moment on a tinted ground. In these vocabularies hierarchy comes from full-bleed photo scale, confident crops, hairline-divided flush grids and emptiness — a big display headline over sparse centered columns is the amateur inversion (the Altair craft-round catch, 2026-12-08). Captions sit OUTSIDE the image (norm, tekla). |
| **A category has one ground, and leaving it is the cheapest differentiation there is.** | **Holds on the restaurant scan (6)** | Restaurant software is white: owner `rgb(255,255,255)`, squareup `rgb(255,255,255)`, 7shifts transparent with white sections (its warm `rgb(241,240,236)` reaches only 17 nodes). The adjacent camera category inverts to near-black — verkada's ink `rgb(3,14,22)` on 567 nodes. The one warm ground in the set belongs to the client's own pre-rebrand site, `rgb(247,246,243)`. So the ground is the first thing a direction should decide and the last thing to copy from the category — and a treated photographic ground has no peer in this sector at all. |
| **Display tracking is not a craft value; it is a category marker.** | **Observation on 6, counted** | The independent-SaaS band goes tight: owner **−0.040em** (80px/w600), shireintelligence **−0.045em** (96px/w600), 7shifts **−0.030em** (64px/w500). The incumbent at scale is effectively untracked: squareup **−0.0078em** at 64px/w400. Both non-software references set `letter-spacing: normal` outright — verkada 56px/w600, leica 76px/w400. Tight display tracking therefore reads as "a startup's landing page", not as quality; pick it on purpose or not at all. |
| **An industry and the software sold to that industry dress in opposite directions.** | **Holds on the 2026-12-09 restaurant scan (5)** | Restaurants, dressing themselves: carbone cream `rgb(255,249,240)` with **83% serif dominance and no grotesk at all**, 18px body ×191, four colours, zero surfaces; noma warm off-white `rgb(249,249,243)`, serif-led, 16–18px body, ink a green-black `rgb(41,56,43)` ×274. Software sold to restaurants: owner and squareup both flat `rgb(255,255,255)`, grotesk-only, 16px body, card surfaces at r12–r16; 7shifts the same with r40. **Not one of the three software sites uses a serif or a warm ground; not one of the two restaurants uses a card or a loop.** So the buyer's own aesthetic world is unoccupied territory in the category that sells to them — and importing it is character taken from the ICP rather than from taste. |

### The shadow formula

```
long layer:     y ≈ 0.55 × blur    spread ≈ -0.58 × blur    alpha .45–.55
contact layer:  y ≈ 0.50 × blur    spread ≈ -0.65 × blur    alpha .30–.35
hue:            the surface's own content, never grey
```
mymind's second layer runs **upward** (`0 -27px 50px -40px`) for a lit look;
littlebird's both fall for a placed look. Pick one per project.

### Loop without the loop showing

littlebird's five waveform bars run at **1.1s / 1.35s / 0.95s / 1.25s / 1.05s**.
Deliberately mismatched, so they never resynchronise and the cycle stays
invisible. Everything decorative gets a finite iteration count instead
(`lbfp-a2-wave ... 3` plays three times and stops).

### Arrival: the overshoot that makes a thing land

Measured on skydive.com across 16 elements. The most transferable value in
this file:

```css
/* opacity eases normally; SCALE overshoots. The 1.4 is the whole trick. */
transition: opacity .4s ease,
            scale   .5s cubic-bezier(.3, 1.4, .5, 1);
```

Without the overshoot an element *appears*; with it, the element *lands*.
Eight more elements run that curve on a custom property (`--dotscale`) and
`box-shadow` beside it, at `.45s / .6s / .45s`. The site's quieter arrivals use
`opacity, translate` at `.4s cubic-bezier(.22,.61,.36,1)` — note `translate`,
the property, not `transform`.

Its two rise keyframes, for reference:

```css
@keyframes play-appear             { 0% { opacity:0; transform:translateY(4px) } 100% { opacity:1; transform:translateY(0) } }
@keyframes office-share-entry-rise { 0% { opacity:0; transform:translateY(8px) scale(.98) } 100% { opacity:1; transform:none } }
```

### Typing indicator: three dots, lifted 3px

Two variants ship on skydive.com. Both are **three round dots** — an earlier
note in this file claimed a width reveal, which was wrong.

```css
/* marketing: a clean symmetric wave */
@keyframes marketing-typing-dot {
  0%,100% { opacity:.35; transform:translateY(0) }
  50%     { opacity:1;   transform:translateY(-3px) }
}
/* imessage: rests flat from 80-100%, so the wave pauses each cycle */
@keyframes imessage-typing-dot {
  0%,80%,100% { opacity:.35; transform:translateY(0) }
  40%         { opacity:1;   transform:translateY(-3px) }
}
```
`1.1s ease-in-out infinite`, dots staggered ~180ms. A live-state indicator, so
it is one of the few things allowed to loop forever.

### Press: overshoot, then settle short of the peak

```css
@keyframes pop     { 0% { scale: 1    } 58% { scale: 1.16 } 100% { scale: 1.12 } }
@keyframes pop-out { 0% { scale: 1.12 } 52% { scale: .975 } 100% { scale: 1    } }
```
Neither half lands where it started mid-curve, which is what reads as physical.
Run it at `.34s` down / `.42s` release on `cubic-bezier(.22,1,.36,1)` and deepen
the shadow while held. The tighter `.22s` version reads as a twitch.

### Frost needs texture behind it to mean anything

`blur(4px)` and `blur(18px)` are **indistinguishable over a smooth gradient** —
a gradient blurs to itself. Only over high-frequency ground does the difference
appear, and then 4px separates the panel while 18px erases what is behind it.
Measured: skydive `rgba(255,255,255,.45)` + `blur(12px)` + `1px solid
rgba(255,255,255,.65)`; littlebird, mymind and grida all at 4px. When
demonstrating frost, build the textured ground first or the demo proves nothing.

### When atmosphere may loop

The "loop only a live state" rule has one exception, measured on grida.co:
background layers panning at **875s / 318s / 156s / 93s / 70s**, linear,
infinite. At that speed nobody can perceive the repeat, so it reads as weather
rather than as animation. The test is whether a viewer could ever see the
cycle close.

### Shadow weight follows the ground

| Ground | Shadow |
|---|---|
| White (grida) | `0 12px 50px 0 rgba(0,0,0,.047)` — one layer, 4.7% |
| Warm bone (littlebird) | two layers, tinted to the pane's content, up to 55% |
| Dark surface (grida) | `0 14px 38px rgba(0,0,0,.267)` + `0 0 0 1px rgba(255,255,255,.04)` rim |

On white, go lighter than instinct says. A dark surface takes a 1px white rim
at 4% in place of the contact layer.

### The patterns, built

Every mechanism in this file exists as a live, replayable specimen on the
**[Motion Bench](https://claude.ai/artifact/FwcXenf54PRD7cqAWFhDT5)** — orbit
with a side-crossing payload, self-ticking checklist, canvas zoom-through,
typing indicator, count-up, press overshoot, skeleton sweep, frost at 4px vs
18px over real texture, four-depth parallax, and notifications arriving on a
lock screen. Every specimen replays on click. Read the numbers here; copy the
construction from there.

The device construction itself lives on the
**[Product Mock Bench](https://claude.ai/artifact/9FZch57RkgzM9AMEowt7QQ)** —
two phones, and the right one depends on the job. The `723/1204` crop with a
bottom mask is for a feed cut off by the frame; the `320/660` night variant with
a `2.6u` bezel and `3.8u` light rim is for anything, like a notification, where
the device needs a visible edge.

---

## Added 2026-12-10 — the earlier project luxury-hospitality references

Three founder-sent references (reddottours-com.md, ledeliziedeltartufo-com.md,
casamomo-boutique.md) agreed with each other on a register, measured:

| Law | Held on | Counts |
|---|---|---|
| Display is a light flared serif at weight 400 — never a didone, never bold | 2 of 3 (casamomo goes giant grotesk, still single-weight) | Wicklow Light ×216 at 30.7–56.1px; "The Seasons" 87.8px w400; Lay Grotesk 180px w400 |
| One weight carries the whole site; bold barely exists | 3 of 3 | reddottours w400 ×767 (700 ×1); tartufo w400 ×725; casamomo w400 ×1238 (only weight) |
| Page ink is warm, never black | 3 of 3 | rgb(92,84,72) ×468; deep green rgb(23,33,23) ×173; cream-on-green-black #fff0ca/#0e1201 |
| Type on photographs is warm-tinted, not pure white | 2 of 3 (pools.capital uses pure white — the counterexample is recorded) | casamomo cream rgb(255,240,202) ×479; tartufo blush rgb(236,209,198) ×269 |
| Surfaces are box-free: text sits on hairline rules or directly on photographs | 3 of 3 | zero bordered cards on any of the three (the earlier project thread box was a build invention and was removed for it) |

Instrument lesson from the same build: back-to-back `verify-build.sh` runs can
smear state through `~/.dev-browser/tmp` (one page reports another's gap
signature, or a phantom mobile H-SCROLL right after a prettier write). Isolate
runs — a sleep between them, or re-run any surprising failure alone before
acting on it. Two false fails and one swapped rhythm signature on 2026-12-10.

# Measured laws — choreography

Everything above this line is the **micro** layer: what a control does when you
press it, how a thing arrives, how long a frost is. It was measured with
`scripts/dissect-site.sh`, which reads computed styles.

This section is the **macro** layer: what a page does as you scroll it. It is
measured with `scripts/choreograph-site.sh`, which walks the page in 40 steps,
samples every layer at every step, then walks back up to tell scroll-linked
motion from a one-shot reveal.

> **Why this section exists.** The build dissections reported titan at *0 of 78
> elements changed on scroll*, guise at *0 of 47*, skydive at *1 of 130*,
> littlebird at *2 of 148* — the four sites chosen for their motion read as
> having none. The old probe scrolled to the bottom, came **back to the top**,
> and compared top-state to top-state, so everything scroll-linked had already
> reverted and everything pinned was never seen mid-scrub. The library held the
> grammar and none of the narrative.

Sources: [titan](dissections/titan-com.choreo.md) ·
[guise](dissections/guise-apara-design.choreo.md) ·
[skydive](dissections/skydive-com.choreo.md) ·
[littlebird](dissections/littlebird-ai.choreo.md).

### A pinned act runs 2–4 screens

| Site | Acts |
|---|---|
| titan | 2.5, 2.0, 2.0 screens |
| guise | 2.8, 3.8 |
| skydive | 2.0, 2.4, 2.8, **7.4** |
| littlebird | **none, on 17.9 screens of page** |

Eight of nine measured acts fall in 2.0–3.8 screens. Under ~2 the scrub has no
room; over ~4 the reader starts checking whether the page is broken. The one
7.4-screen act (skydive) earns it by holding a single frame and changing only
its contents — the held thing is what stops it feeling long.

### Scale the ground, not the subject

guise, over one pinned act: atmosphere `scale 0.08 → 2.50` (**31×**), product
`scale 0.95 → 1.05` (**1.1×**). The background opens up enormously while the
thing being sold barely changes size, so the eye keeps a fixed reference and all
the drama happens behind it. Inverting this — zooming the product, holding the
ground — is what a demo reel does, and it reads as showy.

### Two motion policies on one page, split by diagram vs prose

Across all four: the storytelling layers are **scroll-linked** and scrub back
when you reverse; the reading content is **one-shot** and settles. guise names
them — `ScrollStory` (linked) against `SectionHeadingReveal` (one-shot, `scale
0.96 → 1.00`). Never make a paragraph reversible; never make a diagram final.

### Travel is small, or it is the whole point

littlebird caps travel at **12–15px** and has no pins. skydive caps at
**24–44px** outside its one zoom. titan's content moves **236–305px** while its
ground moves **674–678px** — a 2.2× ratio, which is the entire parallax. There
is no middle: either a thing barely moves, or its movement *is* the section.

### Grow by layout when type must stay crisp

titan's wordmark goes 230×52 → 596×135 (**2.59×**) with **no `transform: scale`
anywhere on it** — it is font-size growth. Type scaled by transform goes soft;
type grown by layout stays crisp at both ends. The trade is that layout growth
cannot be composited, so reserve it for one element, not a section.

### A crossfade survives a scrub; a morph usually does not

titan's logo transition is **two stacked copies** at identical sizes, ink-masked,
fading past each other, with a full-screen curtain collapsing 900 → 183px
behind. Every number returns when you scroll back up.

### Put the transform-origin where the content is

skydive zooms a device from `scale 0.62 → 1.00` with
`transform-origin: 50% 12%` — 12% down from the top, on the screen rather than
the chassis. As it grows, the screen content holds its place and the body grows
away out of frame. A centred origin would push the content you are meant to read
*up* and out.

### No pin is a decision

littlebird: 17.9 screens, zero pins, and the most composed page of the four. Pin
only to buy a specific thing — a zoom, a journey, a held frame. Pinning without
one is just withholding the page.

### Measure what actually scrolls

skydive locks `body` to 100vh and scrolls an inner `div` (900 tall / 19171 of
content), so `window.scrollTo` is a no-op. A probe that assumes the window
reports a 21-screen site as having 0px of scroll. Check the scroller first.

### Two artifacts that read like choreography and are not

Both cost a full re-measure of all four sites before they were caught:

- **`position: fixed` is not a pin.** A fixed element's viewport top never
  changes, so a naive pin detector reports every fixed nav and hidden cookie
  banner as pinned for the whole page. Only `position: sticky` can be pinned.
- **`getBoundingClientRect()` is post-transform.** Every element inside a
  scaling ancestor reports a resize it never had — skydive's "893 → 1440" was
  its parent's `scale(0.62)` read back. Use `offsetWidth`/`offsetHeight` to ask
  whether a box actually changed size.

# Measured laws — navigation

**Sample: 10 sites, 9 measured, raw JSON in [`dissections/`](dissections/README.md)**
(`*.nav.json`), prose in [`nav-patterns.nav.md`](dissections/nav-patterns.nav.md).
Recorded frame by frame with `scripts/dissect-nav.sh`; flowty.co would not open
under automation and contributes nothing.

| Law | Status | Evidence |
|---|---|---|
| **Distance predicts duration, not style.** Panel-only navs run 171–494ms; every nav that moves the document runs 552–758ms | holds 9/9 | brunello 171 · fourmula 245 · primeasia 494 · inversa 552 · realevate 656 · exoape 650 · cominvi 758 · joby 478–904 across its five layers |
| **The page itself moves on most of them** — a menu is more often a page transition than a panel | 6 of 9 | inversa −720px · exoape +440px/7°/1.3× · realevate →641×401 · cominvi ×0.9556 · joby and brunello move panels only |
| **A shrunk page must take a radius.** Every nav that scales the page down also rounds it | 2 of 2 | cominvi 0 → 16px at scale .9556 · realevate 0 → 10px at scale .445. Shrinking without rounding reads as a rendering bug |
| **The declared CSS is not the motion** | 4 of 9 disagree | sunday, inversa, exoape and primeasia animate from JS; their stylesheets' transitions belong to other properties. Measure, never read off the stylesheet |
| **Overshoot is rare** | 1 of 9 | only sunday (1.026 width, 1.051 height); fourmula ships the same gesture with none and is 72ms quicker. A spring is a choice, not the default |
| **A cascade is built from duration, not delay** | joby, 5 layers | identical 722px travel, starts within 50ms of each other, runs 478–904ms. They leave together and arrive apart |
| **The scrim follows the panel** | sunday | panel starts at 0ms, scrim at +70ms over 205ms. Dimming first announces the menu before it exists |
| ~~A menu locks the page behind it~~ | **falsified** | 8 of 10 lock (`html { overflow: hidden }`, inversa adding `body { position: fixed }`) — but **fourmula and cominvi lock nothing at all**, and both read as finished work. Not a law |

These ten were on the bench until 22 Dec 2026, when they were removed: each hides the
whole menu behind a button, which does not suit a SaaS site that depends on search. The
laws above still hold. **The bench now holds nine link-first navigations** —
`artifacts/nav-library/index.html`: four house builds (Kuote, Folkfold, WhailPay, Vesper)
and five rebuilt from nav.supply, dressed with our usual bar (Features, Use cases, Blog, one call to action), each with its measurements and a provenance row. Do not choose one:
`scripts/pick-nav.sh <client-dir>` picks one desktop and one phone navigation at random and
writes `brand/nav.md`. Prose in `dissections/nav-patterns.nav.md`.

### A phone layout is a different composition, not a scaled one
Measured on five sites at 390×844 on 2026-12-09 (`dissections/mobile-390-2026-12-09.md`).
The body text does not shrink — 14–16px, the same as the desktop. The display
collapses on its own (leica 76→44, noma 72→28) and still clears the body by
1.75× to 4.9×. Leading tightens rather than loosens (0.80 / 1.05 / 1.11 / 1.20),
tracking is carried per em rather than re-chosen, the page gutter drops to zero
with the text block keeping its own inset, media runs edge to edge, and every
one of the five collapses its nav to a single control. The failure this law
exists to stop: scaling the desktop by viewport ratio, which rendered a hero
headline at 10.8px — smaller than its own body text.

### A restaurant that is open does not look like the restaurant on the award list
Measured 2026-12-10 (`dissections/amritpalace-com.md`) against the two
fine-dining flagships already in the library. The flagships are one-face sites:
carbone 83% serif with no grotesk at all, noma serif-led at w400 ×94%, both on
a cream (`rgb(255,249,240)`, `rgb(249,249,243)`). A working restaurant splits
the job instead — a high-contrast serif in 29 rules for `h1`/`h2`/`h3`, a
grotesk for the body at weight 500 and −.01em — grounds on a deep beige
(`#d8cbb8`), sets its display UPPERCASE at 14–16em, flanks it with captions on
a `.75fr .42fr .75fr` grid (two sibling rules prove it is a system), keeps one
amber as a FILL and never as type, uses a 3px radius that reads as stock rather
than as a card, and carries both actions in the chrome at every width, docking
them to a fixed bottom bar at ≤479px. **Scanning a category's flagships is not
scanning the category**, and the difference is the whole brief when the buyer
is the ordinary operator rather than the award winner.
