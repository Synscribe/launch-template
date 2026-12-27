# Five scroll-effect GIFs (sent by Jaz, 23 Dec 2026)

Five screen recordings, 600 × 374, 25 frames a second, 5 to 8 seconds each. No source link
came with them. They share one serif face and a "Scroll down" opener, so they are likely
demo pages from one author.

**Limit.** These were read from the GIFs only. A 600px recording of a scroll-driven effect
gives the order of events, proportions and rates. It does not give exact pixel sizes,
easings or scroll distances; those are by eye and marked so in each provenance row.

| # | File | What happens | Driven by | Where it would go | Already on a bench? |
|---|---|---|---|---|---|
| A | `unnamed (2).gif` | Between a dark section and a white one, the join is a soft wavy band of violet light instead of a line. The wave travels up the screen as the next section arrives, and its shape keeps shifting. The same band, inverted, takes the white section back to dark | Scroll, with the wave itself moving in time | Seams | No. 34 (wave edge) is a hard edge; 26 (glowing horizon) is straight. This is a blurred, moving one |
| B | `unnamed (3).gif` | A dark hero. The headline arrives out of a blur, then two buttons. About 0.75s in, thin streaks of colour start falling from the top edge like a curtain, and by about 1.75s they hang across the whole width at uneven lengths, shimmering | Time, on load | Hero ground / surfaces | No. Nearest is 43–46, none of which falls from an edge |
| C | `unnamed (4).gif` | "Our work, their words" stays pinned in the centre. Small photos and quote cards rise from below in two offset columns, grow as they near the middle, pass over the heading and shrink away at the top. Each quote card takes its colour from the photo before it | Scroll | Testimonials (features bench) | Partly. 55 (stacking quote cards) and 50 (testimonial word by word) hold quotes; neither streams past a pinned heading |
| D | `unnamed (5).gif` | The last section is a dark rounded card. As the page ends, the card lifts away and the footer is found already sitting underneath: one line, one button, link columns, and a giant "LET'S TALK" line running sideways with small photos between the words | Scroll | Footer bench, as a closing scene | Partly. Footer 03 comes out from under the page. The rounded card lifting off it, and the sideways giant line with photos in it, are not there |
| E | `unnamed (6).gif` | Three photos stand in a row low on a dark screen. On scroll the middle one grows until it fills the screen while the outer two slide off; then it dims slightly and one centred line fades in over it | Scroll | Leaving the hero | Yes in kind: 39 (the film grows to the full width) and 04. The three-in-a-row start is new |

## Read against the house taste

- **A** and **D** are the two that add something we lack and fit a B2B SaaS page.
- **C** fits when the client has real photos and real quotes. With stock pictures it is decoration.
- **B** is a mood piece. It needs a brand whose feeling it carries (`illustration-is-art`).
- **E** is covered; take only the three-photo start if a client has three strong pictures.
- D's "Let's talk" is a studio ask. On our pages the line would be the product's primary
  action, per `cta.md`.

## Built the same day

Jaz asked for them to be built from the recordings, as 59 and 60 were. Four are on the
section bench, each with a provenance row saying it came from a recording and naming what
was read off frames and what is by eye:

| GIF | Specimen | Page |
|---|---|---|
| A | 61 A soft wave of light between two colours | `seams.html` |
| D | 62 The page lifts off the closing scene | `cta.html` (closing only; it is the footer too) |
| C | 63 Quotes stream past a pinned heading | `features.html` |
| B | 64 A curtain of light falls behind the headline | `surfaces.html` |

E was not built: 39 and 04 do the same job.

Method that worked: extract every frame (`ffmpeg -i x.gif f/%03d.png`), read positions off
full-size frames, scale by 2.4 (600 wide to 1440), and track one edge or one item across
frames for rates. If the live pages are found later, re-measure and replace the by-eye values.
