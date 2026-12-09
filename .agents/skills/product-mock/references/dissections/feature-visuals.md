# How reference sites make a feature visual

Looked at (not counted) 2026-12-03. The question behind this: the micro-ui skill
has 24 "illustration modes" and 29 examples, yet everything it builds comes out
as one centred white card holding rows. These sites don't do that. What they
actually do:

## The six grammars

### 1. Scattered 3D deck — grail-app.com
The product's content object *is* a card, so the visual is a field of them
floating in black space at perspective angles — maybe 14 at once, rotated on Y
between roughly 10° and 35°, at several depths. Face-up cards carry real content
(a heraldic crest, a quest line, avatar row, a footer aphorism); the rest show
patterned backs. Only one or two are fully legible; the others are deliberately
too small or too turned to read.
**The move:** quantity and depth say "a deck" without any card having to explain it.

### 2. Pale evidence in the margins — pageloop.ai
A near-empty white page. The headline sits dead centre. The UI fragments — a
Linear-style ticket ("Refresh the help center · DOC-112 · Overdue → Next sprint ·
Pushed to next sprint, 3rd time") and a Slack message ("Need help updating docs
for the last 4 releases") — are pushed to the far left and right edges, at well
under full opacity, one of them barely legible. Hairline strands arc down and
converge into a single vertical line between them.
**The move:** the UI is *evidence for* the sentence, not the subject. It is
faded, marginal, and cropped by the viewport on purpose.

### 3. Orbiting pills + wired hub — telli.com
Two panels side by side. Left: a floating agent-builder card on a blue gradient
wash, with labelled pills ("Warm transfer", "Call me later", "Calendar") placed
around it at the edges, half-overlapping the card. Right: six pills, each a flag
plus a language, wired by thin grey curves to a central "Alex" node with a level
meter in it.
**The move:** one is a card with satellites, the other is a topology. Same page,
two completely different grammars, because they state different things.

### 4. Crisp UI on a photographic ground — getfernand.com
White UI cards with real content float on soft photographs — blue sky with
cloud, a field of pink cosmos, a mountain range. The photograph is genuinely
present and in focus, not a blur; the cards sit on it at full opacity with a
real shadow. The caption is *below the photograph*, on white. Elsewhere the same
site drops the card entirely and shows a bare API response list (`200
erlich@bachmanity.com`, six rows, greens fading down), and builds a WHEN/THEN
rule editor on a dotted grid.
**The move:** text takes a surface; the ground stays a photograph. Cards are
used where text lives, and nowhere else.

### 5. Cropped real UI, faded at the cut — voiceflow.com
A soft grey panel holds a fragment of the actual product — a chat exchange, an
insight card with Dismiss/Approve, a Mon–Sun schedule with coloured task bars.
The fragment is clipped by the panel and *fades out* at the top edge, so it reads
as a window onto something larger. Caption below, outside the panel.
**The move:** the crop is the whole trick. It implies the rest of the product.

### 6. Connected steps — cal.com
Grey panels, white UI fragments, and where two things happen in sequence
("24 hours before event" → "Send SMS to attendee ✓ Sent"), a plain vertical line
joins the two cards. An avatar row with counts stands in for a team.
**The move:** the quietest of the six; the connector carries the meaning.

## What they all share, that the library doesn't

| | reference sites | micro-ui's 29 examples |
|---|---|---|
| Fully contained | no — clipped, faded, viewport-cut | every one |
| Opacity | fragments sit at 30–60% | every one at 100% |
| Position | margins, scattered, off-centre | every one centred |
| Ground | photo, gradient, grey panel, black | none |
| Perspective | grail rotates on Y | none, all flat-on |
| Caption | outside and below the visual | inside the card |

The library varies the *diagram* (orbit, prism, honeycomb, venn, funnel) but
never the *presentation*: always one opaque centred box, whole, flat-on, at full
strength, on nothing. That is the gap. A new mode is not needed — the existing
ones need permission to be cropped, faded, scattered, and put on a ground.

## Measured alongside this
`voiceflow-com.json` · `getfernand-com.json` · `telli-com.json` · `cal-com.json`
· `onepagelove-vestris.json` (the build: type, colour, spacing, motion).
