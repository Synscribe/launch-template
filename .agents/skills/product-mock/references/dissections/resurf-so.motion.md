# resurf.so: motion and cards

Measured 23 Dec 2026 at 1440 × 900, headless, with the frame recorder over the whole page and
`document.getAnimations()` sampled every 350px.

**It is entrances only.** No pinned section, no canvas, nothing linked to scroll. The "pieces
coming together" feeling comes from one entrance used everywhere with a careful stagger.

## The one entrance

`blur-fade-slide-in`: `opacity 0, blur(10px), translateY(10px)` → clear, **600ms**, played once
when the element enters the view. Keyframe easing not measured.

Stagger in the 3-column bento: delay = 100ms + 50ms per column + 80ms per row
(100 / 150 / 200, then 180 / 230 / 280, then 260 / 310 / 360, then 340 / 390 / 440).
Headings use 50ms, the paragraph under them follows.

## Hero

- Second line of the headline rotates between four phrases: the old line leaves in 400ms
  (up 10px, blur to 10px, opacity to 0), the new one arrives in 600ms (from 10px below).
  Hold time not measured.
- App window and the strip of thumbnails: fade in (300ms); the strip's thumbnails rest at 75%
  opacity. No growth on scroll. The window holds a looping video (960 × 605).

## Bento cards (twelve)

Each 315 wide, 303 or 324 tall, 8px apart, radius 16px, ground 4% of the ink colour, no border,
no padding on the card. Top 200px is the picture area; title 16/24.8px weight 500 starts at
y216, one or two lines of grey text under it. The pictures are small still compositions in
HTML (key caps, a note card, tag rows, a thumbnail grid, app icons, a search field, a waveform
pill, a highlighted paragraph, a summary card, a toolbar, an agent chat, a folder icon).
**Nothing loops inside them.** Hover: parts inside nudge by 1 to 2px and text darkens
(`group-hover` translate −2px / +2px / 1px, colour to full ink). Durations not measured.

## The two gradient cards

476 × 550, 8px apart, radius 16px. Picture area 476 × 460 holding a painted gradient image
with a UI card laid over it (about 300 × 420). Title at y480. Same entrance, 100 and 150ms.

## Formats strip

A row of format tiles drifts left endlessly: 38s, linear, translate 0 → −50%.

## Device group (Mac, iPad, iPhone)

One still image. It arrives with the same entrance. **It does not assemble.**
