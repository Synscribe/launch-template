# Design tells (VIS-02)

VIS-02 is a judgment item. You flag candidates; the operator decides.

**Where to look:** the `/dev/visuals` gallery (set `VISUAL_REVIEW_ENABLED="true"` and run the dev server, or the page stays closed), and the live pages at phone width (about 390 pixels wide) and desktop width. Use agent-browser for the screenshots.

**Evidence:** every flag carries a screenshot path plus the page URL or the visual id.

## Tells

- **Micro UIs that share one layout.** Several feature pictures with the same structure and only the words changed. Each should look different while staying on brand.
- **Spacing too big or squished.** Large empty gaps between sections, or text and pictures pressed against each other or the screen edge.
- **Off-brand colors or type.** Colors, fonts or font sizes that are not in the brand guide.
- **Inconsistent components across pages.** The same kind of element (button, card, banner, FAQ) drawn differently on different pages.
- **Animations that break at phone width.** Content cut off, overflowing sideways, overlapping, or an animation that stalls or jumps on a phone.

## Flag format

```text
- <page URL or visual id> — <screenshot path> — <tell>: <what looks wrong>
```
