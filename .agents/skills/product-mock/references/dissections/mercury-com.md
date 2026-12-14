# mercury.com — Mercury (out-of-category scan; finance-grade calm)

Measured 2026-12-08, `dissect-site.sh`, headless. Raw: `mercury-com.json`.
Role in the Altair engagement: the out-of-category character source — a
company people trust with all their money, which is exactly Altair's ask of a
practice. Also converts the library's "Mercury (arcadia) — asserted, not
measured" row into a measurement.

## Type

- H1 **arcadiaDisplay at 49.35px / 54.28px line / letter-spacing NORMAL /
  weight 480**, colour `rgb(237,237,243)` (near-white over a dark hero).
- Families: **arcadia ×1144, arcadiaDisplay ×53** — one commissioned family in
  two optical sizes carries ~99% of text. (Library row updated: measured.)
- Weights: **400 ×650, 420 ×364, 480 ×139, 360 ×38** — a variable axis used at
  non-round stops; Linear's 510/590 trick, Mercury's 420/480. Emphasis is
  +20–80 on the axis, never a jump to 600.
- Sizes: 16px ×745 dominant, 14 ×233, 18 ×86, 12 ×76; display 42 / 49.3 / 65.3.
- Display tracking **normal at 49px** — with titan, the counter-example to
  negative-tracking-as-default.

## Colour

- Dark hero: text `rgb(237,237,243)` ×448 and cards `rgb(39,39,53)` (ink-violet,
  not black); light body: text `rgb(0,0,0)` ×593, secondary `rgb(195,195,204)`
  ×148. Five text colours total.
- The dark surface is a **violet-tinted dark** (39,39,53), never pure black —
  the direct contrast with Taiga's `oklch(0 0 0)`.

## Surfaces / motion

- Card `rgb(39,39,53)` r12 with a **four-layer micro shadow** at 2–4% alphas
  (`rgba(28,28,35,.02) 0 10px 16px` + `.04 0 6px 10px` + …) — barely-there
  stacked depth on dark.
- **Zero infinite loops.** 0 of 264 below-fold elements reveal. sticky 4,
  will-change 1.
- Transitions: 46× `opacity .3s cubic-bezier(0,0,.2,1)`, 40× colour-group .3s;
  10× `grid-template-rows .3s` (layout-animated accordions).
- One signature keyframe: `grain-jitter` — a stepped translate of a grain tile
  (film-grain texture layer, same instinct as itsasidejob's grain-over-
  everything, here jittered).

## Read

How a company that holds your money dresses: one commissioned face on a fine
variable axis, normal tracking at display size, violet-black instead of black,
4-layer whisper shadows, film grain for texture, zero ambient motion. The
transferable lesson for Altair: "serious about money" is achieved through
restraint plus one textural signature (grain), not through dashboards and
glow. Numbers stay Mercury's; the construction transfers.
