# Where the pictures go: folkfold, kuote, twenty, littlebird (24 Dec 2026)

Question from Jaz: on sites built on an illustration or a treated image, which sections put
the picture behind the content, which leave it out, how the pictures are held, and why the
page still reads as one thing.

Read live, headless, 1440 wide: folkfold.com, trykuote.com, twenty.com, littlebird.ai
(littlebird.com does not resolve). Every section's ground colour and every picture's box
(position, size, corner radius, share of the section) was read from the page, then checked
against screenshots. folkfold and twenty draw their pictures on a canvas, so those were
looked at in a second browser with graphics on. Phone layouts were measured the same day
at 390 x 844, and motion and edges after that (sections below).

## The five ways a picture is held

| Way | What it is | Seen at |
|---|---|---|
| **Ground** | The picture is the section's background, edge to edge, content on top | folkfold hero and two bands (1440 x 603, 1440 x 658); kuote pinned workflow (1461 x 913); littlebird "understands", privacy (1440 x 853) and closing (1800 x 950); twenty closing |
| **Frame** | A box inside the content column; the picture is a mat and product UI panels float on it | kuote hero 994 x 296 r13, use cases 994 x 572, tools 994 x 828; littlebird feed 616 x 449 r34, "gets ready" 732 x 760 r34; twenty problem and building-blocks shapes 660 x 692 (notched corners, no radius) |
| **Banner** | A short rounded strip with one line and one button | kuote 1016 x 199 r26 (three times); folkfold 1238 x 300 r24 (twice) |
| **Thumb** | A small picture at the top of each card in a grid, under a mini UI | kuote 280 x 280 r26 (six cards); folkfold 347 x 260 r14 at 50% opacity (six cards), 242 x 182 (four cards); twenty 390 x 459 icon panels (three cards) |
| **Edge** | The picture rises out of the bottom of the page under the footer, usually with the giant name on it | kuote; littlebird 1440 x 460 with a 1176 x 247 name; folkfold skyline; twenty footer card on a dark halftone |

Also seen once each: littlebird's hero has a 540 x 691 landscape at each side edge that
fades into the page colour behind the product window; twenty's hero has halftone clouds at
the two bottom corners; folkfold places small cut-out figures at a section's edge.

## Section by section

| Section job | folkfold | kuote | twenty | littlebird |
|---|---|---|---|---|
| Hero | Ground, right 60%, fades left | Frame | Corners only | Side edges only |
| Logos / stats band | Ground (faint) | none | none | none |
| Problem | none | none (small drawing) | Frame | n/a |
| How it works | Ground at the bottom of a pinned scene | Ground, blurred, pinned | Frame, pinned | Ground (purple sky) |
| Feature grid | Thumbs | Thumbs | Thumbs | Frames, one per row |
| Use cases / who for | Thumbs | Frame | none | none |
| Quote / proof | n/a | none, then a Banner | none | none |
| Trust / control | Ground (faint sky) | none | n/a | Ground (night sky) |
| Pricing | n/a | n/a | n/a | none, tinted ground |
| FAQ | n/a | none | none, on the dark closing | none |
| Closing ask | Banner | Banner | Ground, dark | Ground |
| Footer | Edge | Edge | Edge | Edge |

Sections with a full Ground picture behind content: kuote 1 of 11, twenty 1 of 9,
littlebird 3 of 11, folkfold 4 of 12 (at very low contrast).

## What never gets a picture behind it

FAQ, pricing, the plain quote, the stats row, the logo row, and any list of short text items
("your team stays in control", "who it is for"). These are reading sections. All four sites
leave them on the plain page colour.

## Why the pages hold together

1. **One page colour under everything.** folkfold rgb(244,243,239) on every section; kuote
   rgb(243,240,232) on every section; littlebird rgb(255,250,235) on 9 of 11; twenty swaps
   between two near-whites (244 and 255) and goes dark once, at the close. The plain
   sections are the same paper the pictures sit on.
2. **One treatment for every picture.** folkfold: one indigo line-raster on photos. kuote:
   one soft, blurred painted landscape in green and ochre. twenty: one black character
   halftone. littlebird: one painted sky and meadow. Different crops, never a second style.
3. **Text never sits on a busy picture.** Either the content is on its own cream panel over
   the picture (kuote, littlebird, twenty frames), or the picture is made quiet where the
   words are: folkfold fades it out to the left with a gradient, kuote blurs it and fades it
   in from the page colour, littlebird sets text on the flat part of the sky.
4. **The edge is either a box or a fade.** Contained pictures share one radius family per
   site (kuote 13 for frames, 26 for banners and cards; littlebird 34; folkfold 24 and 14;
   twenty 20 or a notch). Uncontained pictures dissolve into the page colour. A hard-edged
   full-width rectangle appears only on littlebird, and only with a dark picture.
5. **Contained pictures keep to the text column.** kuote: text column 1016 wide, frames 994
   inside it, banners 1016. littlebird: column 1128, frames inside it. Nothing half-bleeds.
6. **Picture, plain, picture.** No site runs two Ground sections back to back. Every site
   opens with the picture and ends on it (closing ask and footer edge), so the plain middle
   is bracketed.
7. **The big picture goes with the feeling sections, the product goes in frames.** Ground
   pictures sit behind the hero, the "how" scene, trust and the closing ask. Wherever the
   product has to be read (features, use cases), the picture drops back to a mat or a thumb.

## On a phone (390 wide)

Read the same way at 390 x 844, all four in the browser with graphics on.

| | folkfold | kuote | twenty | littlebird |
|---|---|---|---|---|
| Page height, desktop to phone | 13212 to 14121 | 12048 to 14505 | 12716 to 14091 | 10615 to 12937 |
| Side gutter | 16 | 20 (frames 31) | 16 | 20 |
| Radius, desktop to phone | banner 24 to 18; thumbs 14 kept | banner 26 to 18; frames 13 and cards 26 kept | 20 kept | 34 to 24 |

What each holder does:

| Holder | Desktop | Phone |
|---|---|---|
| **Ground** | Often beside the text (folkfold hero: right 60%) or pinned (kuote workflow 1461 x 913) | Goes full width behind the text, or drops under it. folkfold hero: 390 x 844 behind the words, washed out; its four steps each get a 390 x 320 band **under** the text. kuote workflow: unpinned, one 390 x 2209 ground, edge to edge with no gutter, steps stacked on it. littlebird privacy: 390 x 1156 |
| **Frame** | Landscape (kuote hero 994 x 296) | Turns portrait and the panels inside restack. kuote hero 328 x 502, use cases 328 x 1091 (four cards in one column on the picture), tools 328 x 517 (the logo grid is dropped). littlebird 350 x 476 |
| **Banner** | Text left, button right (kuote 1016 x 199; folkfold 1238 x 300) | Gets taller, button moves under the text. kuote 350 x 285; folkfold 358 x 343 and 358 x 300 |
| **Thumb** | Three or four across | One column, thumb about the same size as on desktop. kuote 302 x 302 (was 280); folkfold 292 x 219 (was 347 x 260); twenty 358 x 517 (was 390 x 459) |
| **Edge** | littlebird 1440 x 460, name 1176 x 247 | Kept on all four, shorter. littlebird 390 x 180, name 342 x 72 |

Other things seen:

- **The closing ask on littlebird splits.** On desktop the text sits on the picture. On the
  phone the text sits on flat blue and the picture (390 x 395, its own phone crop) comes
  under it.
- **The product window is handled three ways.** twenty keeps it at reading size and lets
  it run off the right edge (1040 wide window, 374 showing). littlebird fits it to 350 and
  simplifies what is inside. kuote restacks its panels.
- **littlebird's two hero side pictures** (250 x 635 each) overlap in the middle and become
  one ground under the product window.
- **littlebird loads smaller, phone-cropped files** for its pictures. kuote and folkfold
  use the same file and crop it with the box.
- **No picture is removed.** Every section that had one on desktop has one on the phone,
  and the reading sections are still plain. The count of Ground sections does not change.

Rules that follow:

1. Contained pictures keep one gutter (16 or 20) and one smaller radius (18 to 24).
2. A picture beside text becomes a picture behind or under text; it never shrinks to a
   small side picture.
3. Frames turn portrait; the picture is cropped by the box (cover), never squashed.
4. Thumbs keep their desktop size, so a card grid becomes a long single column. This is
   where most of the added page height comes from.
5. Pinned scenes are unpinned and laid out as one long ground.

## Motion (1440 wide)

Each picture was tracked every 100px of scroll (position against its section, size,
opacity, transform), then two stills 0.8s apart and one with the pointer on it.

| Site | What moves | What does not |
|---|---|---|
| folkfold | Hero picture is held on screen for 4230px while four text beats pass, and it redraws all the time (26% of its pixels change in 0.8s). The "how" picture is 2448 wide and slides 1008px sideways while its section is pinned | Bands, banners, thumbs, footer skyline: no scroll effect, no idle motion |
| kuote | The workflow picture is held for 3600px and grows from 1.00 to 1.14 | Hero frame, the two other frames, three banners, six thumbs, footer: still |
| twenty | The building-blocks picture is held while three steps pass; its halftone reacts to the pointer (16% of pixels change) | Hero noise ground: still. Hero corner clouds and the closing halftone were not captured |
| littlebird | Nothing. Every picture scrolls with the page at 1:1 | All of it |

- **No parallax anywhere.** Outside a pinned scene every picture moved exactly with its
  section (0.00px per px against the section, on all four sites).
- **No picture fades or scales in on arrival.** Opacity was constant for every picture.
- **A picture moves only inside a pinned scene**, and then by one slow change: a 14% grow
  or a sideways slide.
- **Hover:** banners change only at the button (about 2 to 3% of pixels). Thumbs do not
  react; the mini UI on top of them does (folkfold, 6 to 16%).
- Not measured: easing curves, phone motion.

## How a Ground meets the next section

Read from the CSS mask or overlay on each full-width picture, and checked on stills of the
top and bottom edge.

| Site | Picture | Top edge | Bottom edge |
|---|---|---|---|
| folkfold | Two bands (603 and 658 tall) | Fade over the first 22% (133 and 145px) | Fade over the last 22% |
| folkfold | "How" scene (900) | Fade over 16% (144px) | Fade over 16% |
| folkfold | Hero | none (starts under the nav) | Runs on behind the next beats; fades **sideways** to the page colour from 2% to 44% of the width |
| folkfold | Footer skyline (567) | Fade over the first 49% (278px) | page end |
| kuote | Workflow scene | Fades in from the page colour over about 120px | Fades out to the page colour |
| kuote | Footer picture (290) | Fade over the first 52% (151px) | page end |
| littlebird | Night sky (853) | **Hard cut** | **Hard cut** |
| littlebird | Closing picture | Hard cut | Hard cut into the footer |
| littlebird | Footer landscape (460) | Fade: 0 to 40% by 18%, full by 42% (193px) | page end |
| twenty | Dark closing | Hard cut, with a notched tab shape on the line | Footer card sits on it |

Three seam types, then:

1. **Mask fade** to the page colour: 16 to 22% of the picture's height at each end (130 to
   150px), or about half the height for a footer edge. Used whenever the picture is light
   and close to the page colour (folkfold, kuote).
2. **Hard cut**: only when the picture is dark or saturated and the section reads as a
   block of its own (littlebird night sky, twenty closing).
3. **Sideways wash**: a page-colour gradient over the text side so the picture stops
   being a rectangle at all (folkfold hero and banners).

No site uses a wave, a curve or a wipe to leave a picture.

**House rule (Jaz, 24 Dec 2026).** That is what these four do, not a limit on us. A ground
may leave by one of the seams bench specimens (05 column wipe, 06 pixel, 26 glowing
horizon, 34 wave edge, 61 wave of light) as well as by a fade. **Avoid the hard cut**: Jaz
does not like it. A dark ground takes a seam specimen or a fade into its own darkest
colour, not a straight line.

## For the harness

- Give each page a picture budget: Ground at most three times, never adjacent, always at
  the open and the close.
- Pick Frame or Thumb as the page's way of showing product on a picture and keep to it.
- Reading sections (FAQ, pricing, stats, short lists) stay on the page colour.
- A Ground leaves by a mask fade (about 20% of its height each end), a sideways wash, or
  a seams specimen. Not by a hard cut. Pictures do not move unless the section is pinned.
- Each plan row should name its picture: `none`, `ground`, `frame`, `thumb`, `banner` or
  `edge`, and for a ground its seam: `fade`, `wash`, or a seams specimen number.
- Not built: a bench page for these five holders and their seams; the picture column in
  `page-plan.md`; a gate that counts Ground sections and rejects two in a row.
