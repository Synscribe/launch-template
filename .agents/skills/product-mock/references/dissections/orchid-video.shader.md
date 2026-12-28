# Orchid hero: the soft-focus light field (from the preview video)

Source: the preview video on details.so/inspo/orchid-84509a, 1920 × 1196, 5.35 s, 290 frames.
The live site has changed, so there is no code to read: everything here is measured from the
video's frames (80 frames at 15 fps, plus one full-size frame). Colours are frame averages.

## What it is

It reads as a **photograph of round glass objects, thrown far out of focus, with lights passing
behind them**. It is not a blob gradient: the large shapes do not move at all.

- **Left 38% of the frame is plain white** (`#f8f8f9`). The picture fades into it over about
  240px (luma 250 → 191 → 148 between x = 42% and 52%). The headline, text and buttons sit on
  the white, bottom left; the nav sits over everything on no ground of its own.
- **The still shapes** (centres as a share of width, height):
  - a large periwinkle orb, centre about 60%, 45%, about 33% of the width across, lit from above
    (`#9aaeda` → `#6b73b2` → deep `#44579b` at its foot);
  - a second, darker blue orb low and right, centre about 62%, 92% (`#2f3f87`);
  - a near-black violet orb top right, 82%, 8% (`#32294f` to `#3c2e42`);
  - a charcoal block bottom right, 92%, 90% (`#232220`);
  - a sky-blue wash down the right edge (`#9dc8e8`, `#6fa1da`);
  - one small cyan streak at about 68%, 51%, tilted about 20°.
- **Blur:** edges are about 190 to 290px wide at 1920 (10 to 15% of the width). Rebuild with a
  blur radius near 6% of the stage width.
- **Grain: none.** High-frequency noise is under 1 level of 255 everywhere. Do not add grain.

## What moves

Only one band moves: 17% of the frame changes at all, 4% strongly, all of it at x 52 to 100%,
y 16 to 55%.

- An **orange-red glow** (`#f4a788`, hot core `#f4d7cb`) sits across the top of the big orb,
  x 45 to 80%, y 17 to 47%.
- Inside it, **small bright yellow-white bars** appear at the left end (x ≈ 49%, y ≈ 25%), often
  as **two short bars stacked** about 4% of the height apart, each about 4 to 5% of the width
  long and 2 to 3% of the height tall.
- They **slide right to about x 80%, sink from y 24% to about 45%, grow to 3 to 4 times the size
  and soften**, then go out. One pass takes about **0.8 to 1.0 s**.
- A new pass starts about every **1.1 s** (starts seen at 0.0, 1.0, 2.2, 3.2 and 4.2 s). The
  number of bars on screen goes 1 → 2 to 4 → 1.
- The orange glow brightens as the bars cross it (its hot area goes from under 0.3% to about 2%
  of the frame) and dims between passes.

There is no clean loop point in the clip (the last frame differs from the first as much as any
two frames do). Treat it as a 1.1 s beat with slight variation, not a 5.35 s loop.

## How to rebuild it in our own code

1. Still layer: six to eight radial gradients on a white ground, in the positions above, under
   one blur of about 6% of the width (or drawn already soft). Mask the left 40% to white.
2. Moving layer, clipped to the glow band and blurred the same: two or three small rounded bars
   in warm white, on a 1.1 s track from (49%, 25%) to (80%, 45%), scaling 1 → 3.5 and fading out
   in the last third; offset each bar's start by 0.1 to 0.3 s so the count varies. Blend with
   `screen` or `plus-lighter` so they brighten the orange.
3. A slow pulse of the orange glow's opacity in step with the bars.
4. Pause it under reduced motion (the still layer alone is the fallback).

## Not measured

Pointer reaction (a cursor is visible in the clip but nothing follows it), behaviour on scroll,
anything below the first screen, and the real technique (video, WebGL or CSS).
