# Footer bench: nine measured ways to end a page

`artifacts/footer-library/index.html`. Open it on any static server. Rebuilt 23 Dec 2026.

Each specimen is our own markup, laid out from sizes and positions read on the live site it
names. Nothing is copied from the reference: the links are this template's (Features, Use
cases, Blog, the legal pages), every picture is a labelled slot that takes the client's file,
and the company name is typed into the bar at the top and resized to fit each footer.

| # | Specimen | Measured on | Use it when |
|---|---|---|---|
| 01 | The name from edge to edge | baseten.co | the name is short and the brand is confident |
| 02 | The name cut by the page edge, under a scene | getmitra.com | there is brand art to end the page on |
| 03 | The ghost name | good-fella.com | the page has been loud already |
| 04 | The name above an illustrated foot | getnudge.info | there is a brand illustration for the bottom edge |
| 05 | The ruled frame | joinarlo.com | few links, an exact and friendly brand |
| 06 | The index | 39-bc.com | an editorial or product-catalogue site |
| 07 | The colour slab | baba.com | many links and legal text; the brand colour is strong |
| 08 | Two cards | withotter.com | a small site with few pages |
| 09 | Hanging arc into an illustrated close | corridoradvisors.com | the hero used the rising arc (section bench 16) |

`scripts/pick-sections.sh` picks one and writes it into `brand/sections.md`. 02 and 04 are only
in the pool when the client has artwork.

## Motion

Measured the same day; the numbers are in `dissections/footers.motion.md` and the bench's
provenance table.

- **03 comes out from under the page.** It starts a fifth of its height too high and settles as
  it fills the screen, the top row fades in with it, then the name's letters rise one by one.
- **04 has depth.** The name and legal line rise in, and four copies of the illustration slide
  at different speeds over the last 410px.
- **05 is a curtain.** The footer is pinned behind the page and the page slides off it.
- **01, 02, 06, 07 and 08 are still on the source.** Only the links answer the pointer. Do not
  add an entrance to these and call it measured.
- **09** is scroll-driven; see the section bench notes for the arc.

On the bench, 03 to 05 sit in a one-screen stage and play once when they come into view; Play
runs them again. Every motion stops under reduced motion.

## Rules that hold for all of them

- **The whole name is always readable.** The name is shrunk to fit before any letter is cut.
  Only 02 cuts it, by design, and only by about an eighth of the letter height.
- **The art decides the ground.** Where a footer sits on a picture (02, 04, 09), its ground
  colour is the colour the picture ends on.
- **No invented marks.** Compliance badges, seals, faces and status lines are slots. Leave them
  out when the client has no real one.
- **Take the arrangement, not the dress.** Colours, faces and radii come from
  `brand/style-guide.md`. The provenance table at the foot of the bench lists every number and
  flags the few read from stills.

## The old clone library

Until 23 Dec 2026 this folder held 15 footers cloned from live sites (their markup, CSS and
pictures). It was replaced because the clones carried the references' own content and artwork,
no clone loaded its fonts, and several broke when renamed. The files are still in
`artifacts/footer-library/clones`, `solo` and `_verify`, with `scripts/clone-footer*.sh`,
`build-footer-library.py`, `templatise-footer.py` and `check-clone-fidelity.sh`. They are no
longer linked from the bench. `scripts/dissect-footer.sh` is still the tool for measuring a new one.
