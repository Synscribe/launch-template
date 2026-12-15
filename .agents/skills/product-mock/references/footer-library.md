# Footer library — 15 real footers, renameable

`artifacts/footer-library/index.html` holds 15 footers cloned from live sites.
Each one is the reference's **own markup and CSS**, so its hovers, transitions
and keyframes are the real ones — not a redrawn lookalike. What is variable is
the brand: type the company name in the panel and every clone changes only its
logotype, keeping whatever treatment that logotype had.

Open it on any static server (`python3 -m http.server`) and use the panel. Each
clone is a full document in its own iframe and exposes:

```js
window.applyBrand({ company, tagline, domain, tokens })
```

`tokens` maps `--c1…--cN` (+ `--ground`, `--img-ground`) so a brand guide drives
every colour and every background picture 1:1. **Every slot defaults to the
reference's own value**, so an unfilled clone reads as the footer it came from.

## Rebuilding

```bash
.agents/skills/product-mock/scripts/clone-footer-library.sh     # all 15
.agents/skills/product-mock/scripts/clone-footer.sh <url> <slug> <BrandName>
python3 -I .agents/skills/product-mock/scripts/build-footer-library.py clones index.html
```

The build fails if any clone still carries a literal colour — a hex left behind
is the reference's brand travelling into the next project.

## The six wordmark kinds

A logotype is never just text, and each kind needs its own swap:

| Kind | Marked as | Swap |
|---|---|---|
| Live SVG `<text>` | `data-wordmark="svg"` | replace the text node |
| Outlined paths (one path per letter) | `data-wordmark="svg"` | rebuilt as `<text>` at the glyphs' measured box |
| HTML inside `<foreignObject>` | `data-wordmark="svg-html"` | swap the text only — its size, weight and colour are CSS |
| CSS-mask mark | `data-wordmark="mask"` | the mask is the shape; slide before shrinking |
| Raster / unknown | `.fl-wordmark` span | the fallback |
| Plain text node | `data-brand="company"` | direct |

Fitting rules that were paid for in rejected builds: **the whole name is always
legible** — shrink the type before cutting a letter; when a mark must crop,
crop it evenly at both ends, never lop the tail; if there is room, do not crop
at all. The reference's own bottom crop is part of the design and is kept, so a
final pass anchors the ink to the box's bottom edge on display marks — descender
depth is a property of the typeface, not of the layout.

## Capture rules (the expensive lessons)

**A footer is what a person would point at, not the `<footer>` element.** The
capture walks outward and absorbs ONE preceding sibling band when it is flush,
full width, and has ≤4 links — a sign-off, not a content section. Sections stack
flush against each other, so taking two in a row swallowed an 808px "Partners"
block that nobody would call a footer.

**Copy the whole scenery group, not the node holding the picture.**
getmitra.com's aurora is a `<video>` inside "Footer Vid" inside "Footer Vid
Wrapper" — and the wrapper's peach block is what dissolves the picture into the
band. Copying the video alone left a hard black edge, and no mask, fade or
z-index invented on top of it ever looked right. The group is found BEFORE the
CSS harvest and added to the set the rule matcher scans, so its real rules come
with it.

**A transform on the thing you are positioning duplicates your measurement; a
transform inside it is layout.** The group root's translation is zeroed (its
place is what the wrapper reproduces); every translate below it is left alone —
getmitra lifts a 741px video out of a 423px wrapper with one, and zeroing that
dropped the picture 371px. Resizing a node moves the pivot of any rotation on
it, so each one's `transform-origin` is carried across in pixels.

**Room above the band comes from the content's reach, not the group's box.**
The wrapper stops 422px above the footer while the video inside reaches 518, so
sizing from the box clipped 96px off the top.

**Scenery only.** Anything holding a button, form or dialog is not a backdrop —
39-bc.com's newsletter popup overlapped the band and came through as a layer.

## Verifying

Never judge a clone from a screenshot you did not just take: the shoot scripts
only fire when `[data-fidelity-subject]` exists, so a failed build silently
leaves the previous image in place. Confirm the artefact contains what you wrote
(`grep` for it) before believing any picture of it.

## Known gaps

- **No clone loads the reference's font files.** The `@font-face` rules are
  harvested but the files are not fetched, so type falls back everywhere. This
  is the largest systematic difference from the live sites.
- **cooldock.app's scene is absent.** Its `<footer>` is a direct child of
  `<body>` with its own opaque ground and no adjacent band to pick up.
- **pengon.dev** renames the partner logo as well as its own.
