# The feature-visual language

Twenty-three grammars for turning one product feature into one picture, read off the
reference sites by looking at them (2026-12-03). Captured myself at 1440×1000,
scrolling progressively so scroll-triggered reveals actually fired — jumping to
an offset shows a blank page on titan, unitedcarriers and guise.

This exists because micro-ui has 24 "illustration modes" and 29 examples, yet
everything it produces is one centred opaque white card holding rows. The modes
differ; the *presentation* never does. These twenty-three are presentations.

---

## A. The ground is a participant

**1. Tone-on-tone UI** — mymind
A saturated orange field. The search bar is two hairlines, a tiny "Quotes" pill
and a magnifier glyph, drawn one step lighter *in the ground's own hue*. No
surface, no white, no shadow.
→ Proof that "text needs a card" is false. Contrast alone can carry it.

**2. Crisp UI on a photograph that stays in focus** — getfernand
Blue sky with cloud, a field of pink cosmos, a mountain range — genuinely sharp,
not blurred into a smear. White cards sit on it at full opacity with a real
shadow. The caption goes *below the photograph*, on white.
→ Cards where text lives, photograph everywhere else.

**3. The screen inside a rendered scene** — savvia
A photoreal room: desk, chair, bookshelf, snowy forest through the window. A real
monitor stands in it, and the page's own copy is rendered on its screen, at the
scene's perspective and light.
→ The device frame is an object in a world, not a floating rectangle.

**4. Atmosphere only** — guise, titan
A black-to-blue gradient with a single bloom rising from the bottom. Titan: a
full-bleed green-grey field with a white panel just entering from below. No
object at all.
→ Sometimes the feature visual is a light source.

**5. Painterly ground, cream cards** — (reference image)
Oil-paint texture in muted sage and grey. Two large soft-cornered cream cards
bleed off the right edge, caption *inside* in two-tone serif ("**Guide.** Handhold
shows what to do…"), a small dotted ring glyph in the card's bottom-left.

---

## B. Multiplicity and depth

**6. Scattered 3D deck** — grail-app
Roughly fourteen cards floating in black space, rotated on Y between about 10°
and 35°, at several depths. Face-up ones carry real content; the rest show
patterned backs. One or two are legible; the others are too small or too turned.
→ Quantity and depth say "a deck" so no single card has to.

**7. Receding size-graded row** — grida
The same object type at diminishing scale, left to right — large, medium, small,
smallest — each labelled with what made it ("GPT Image 2.5"). The page hands the
viewer a **Pause motion / Speed** control.
→ Size gradient implies an endless stream. And the visual can be governable.

**8. Staggered diagonal cascade of variants** — elevenlabs/creative
The same ad creative in three languages, overlapping on a diagonal, a faint grid
behind. Localization shown as one artifact repeated, not as a flag list.

**9. One tile, one medium** — griflan
A portfolio grid on near-black where each tile is a different medium: street
photo, flat colour with a wordmark, painterly landscape, 3D render. Rows
staggered vertically, captions below.
→ The variety is the content.

**10. Circular crops bleeding off both edges** — (reference image)
Round media thumbnails in a single row running past the left and right edges of
the frame.

---

## C. Topology and connection

**11. Wired hub** — telli, arm5-kuote
Six pills, each a flag plus a language, joined by thin grey curves to a central
"Alex" node with a level meter in it.

**12. Orbiting satellites** — telli
A floating builder card on a blue wash, with labelled pills — "Warm transfer",
"Call me later", "Calendar" — placed around its edges, half-overlapping it.

**13. Ring with labels on the ring** — elevenlabs/creative
A large white circle over a warm peach photo ground, with the stages named *on*
the ring itself ("Ads Platform", "Review", "Localization") and a stack of squares
inside it.

**14. Labelled points along an arc** — biograph
Dots on a bezier, each with a label, fading out at both ends of the curve, one
highlighted with a small thumbnail.

**15. Cluster around a mark** — biograph
Circular avatars ringed loosely around a small logo tile. A community, without a
list.

**16. Sequence connector** — cal.com
Two stacked cards joined by one plain vertical line: "24 hours before event" →
"Send SMS to attendee ✓ Sent". The quietest grammar here.

---

## D. Crop, fade, and margin

**17. Cropped window, faded at the cut** — voiceflow
A soft grey panel holds a fragment of the real product — a chat exchange, an
insight card with Dismiss/Approve, a Mon–Sun schedule of coloured bars. The
fragment is clipped by the panel and fades out at the top edge.
→ The crop implies the rest of the product. 12 of telli's 14 holders also clip.

**18. Pale evidence in the margins** — pageloop
A near-empty white page, headline dead centre, and the UI fragments — a Linear
ticket ("Refresh the help center · DOC-112 · Overdue → Next sprint"), a Slack
message — pushed to the far left and right edges at well under full opacity.
Hairline strands arc down and converge between them.
→ The UI is evidence *for* the sentence, not the subject.

**19. Device frames with floating chips over skeleton content** — (reference image)
Two phones, their content deliberately reduced to grey placeholder bars, with
only the status chips legible: "Verifying…", "Fraud Protection", "Encrypted
Data". A green glow behind.

**20. The statistic as the visual** — littlebird
A giant display serif "80%" beside a one-sentence claim and a small provenance
line ("In a survey of Littlebird users"). No card, no diagram.

---

## E. The cast and the sleeping device — skydive

Seen in real Chrome; skydive.com serves a blank page to a headless browser, so
these three were missed on the first pass.

**21. A cast ringed around the claim** — built: `artifacts/feature-visual-kit/parts/cast-ring.*`
Portrait tiles of felt-puppet characters ringed around the centred headline and
CTA. The product is "agents with names and roles", so the visual is the roster,
not a diagram of one. Directly relevant to Mole.

Measured in real Chrome, and it corrects what eyeballing suggested — there is no
size variation and no vertical jitter; the ring is mathematically exact:

| | |
|---|---|
| tiles | **14**, each **56.9 × 68.6px**, `border-radius: 7.75px` |
| ring | perfect circle, **r = 260px** in a 1054 × 748 box (r = 0.247 × width) |
| angles | exactly **360/n** apart — 25.71° steps, spread under 0.1px |
| per tile | `scale(1)`, `rotate(0)` for all 14 — **no jitter, no size ramp** |
| motion | rigid orbit, **5.14°/s**, one revolution **≈ 70s**, counter-clockwise |
| driver | `animation-name: none` — skydive drives it from JS, so a CSS rebuild needs a counter-spin on each face or the tiles tumble |
| rest | **no shadow at all** |
| hover | `box-shadow .3s cubic-bezier(.4, 0, .2, 1)`, z-index raised |

Rebuilt and verified at n = 4, 7 and 14 with plain images: gaps came back 90.0°,
51.43° and 25.71°, radius spread ≤ 0.1px, and every tile travelled (45–99px in
3s, matching the chord the declared spin predicts). The first build measured
perfect geometry on **invisible** tiles — a double-encoded SVG gradient
reference — which is why a geometry probe is not sufficient on its own.

**22. Frameless app chrome, cropped tall**
"Chat anywhere" shows an iMessage thread with **no phone bezel at all** — just the
conversation's own chrome: status bar, back chevron, avatar and name, bubbles,
and a compose bar fading out at the bottom. It runs off the section's edge, and
ends on typing dots, so it reads as still going. One of the puppet portraits is
the contact avatar, tying the cast to the product. Beside it: three channel chips
with real brand marks (iMessage, Slack, Email).
→ The bezel is optional. Cropping the app's own chrome is enough to say "app".

**23. Output arriving on a sleeping device**
"Automation that never sleeps" is a phone **lock screen** — real wallpaper
(mountain above cloud at dawn), the full-size 9:41 clock, and the product's
output delivered as a notification: "Weekly support recap, ready for review ·
212 tickets resolved this week, median first reply under 4 minutes · Two refunds
over $500 are waiting on your approval", with a PDF chip beneath. Here the
device frame *is* present, because a lock screen needs one.
→ The claim is proved by where the output lands, not by a diagram of the system.
Note also that skydive cross-dissolves consecutive sections in place — the
previous section's text is still ghosted behind this one — rather than scrolling
them apart.

---

## The five moves underneath all of them

1. **Deliberate illegibility.** Skeleton bars, blur, too-small, too-turned,
   under 60% opacity. Only the labels are meant to be read. (grail, pageloop,
   elevenlabs, the phone mocks)
2. **The caption lives outside the visual**, below it — not inside the card.
3. **Things bleed off the frame.** Clipped by the panel, cut by the viewport,
   running past the right edge.
4. **Supporting fragments sit at partial opacity**; one thing is at full strength.
5. **The ground is chosen**, not absent: photograph, render, gradient, flat
   saturated colour, or black.

## What micro-ui does instead

| | these sites | micro-ui's 29 examples |
|---|---|---|
| Contained whole | no | all 29 |
| Opacity | 30–60% for support | all at 100% |
| Position | margins, scattered, off-centre | all centred |
| Ground | chosen, always | none |
| Perspective | grail rotates on Y | all flat-on |
| Caption | outside, below | inside the card |
| Legibility | partly illegible on purpose | everything readable |

It is not a missing mode. The existing modes need permission to be cropped,
faded, angled, pushed to a margin, and put on a ground.

## Sources
Measured builds in `dissections/`: skydive · guise-apara · titan · grail-app ·
pageloop · griflan · unitedcarriers · savvia · design-joinvoy · mymind ·
littlebird · grida · voiceflow · getfernand · telli · cal-com ·
onepagelove-vestris. Screenshots in `~/.dev-browser/tmp/p-*.png`.
**skydive.com serves a blank page to a headless browser** (scrollHeight stays at
1000, body empty). It loads normally in real Chrome — section E was read there.
Anything measured headlessly should be spot-checked in a real browser before it
is called absent.
