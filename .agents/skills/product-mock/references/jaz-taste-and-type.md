# Taste & type — the enforced quality bar

The design judgment the harness must hold **for non-designers**, so a person who
can't tell good from AI still ships good. These are rules + gates, not advice.
Dissected from the founder's own corrections; the type values are **measured
from trykuote.com** (the founder's launched site), not invented.

## Prime directive — it must not look AI / templated
The AI tell = a generic skeleton (eyebrow → bold headline → two buttons → three
stat tiles → floating glass card) reskinned with Inter + a trendy accent +
glass + gradient-mesh. The cure = **rebuild from a real, measured reference**
with the client's content. Invented "moods" read AI; measured bones don't.

## The rules
1. **Measured & real, never invented.** Rebuild a real shipped page's ACTUAL
   numbers; rigor on EVERY element, not just motion.
2. **Variety = different STRUCTURES**, not tone or font. Options must be
   different skeletons (serif-photo / sans-photo / warm-editorial-colour /
   dark-product-screens / light-split / product-demo), and stay IN the product's
   register — don't force a bold/loud direction on a premium product.
3. **Differentiate by industry crossover** — look like the client's world, not
   the software category.
4. **Imagery non-negotiable, clean, treated.** Every hero needs real,
   mood-matched imagery with calm negative space, no other brand's signage. No
   video → generate a still (print the prompt) or build the product UI. **SAME
   image across the 3–5 directions for a fair pick**; vary only when a direction
   needs a different TYPE → then print the prompt.
5. **Accessibility is a gate.** Text over an image MUST be made legible by
   TREATING the image (scrim/gradient/fade/grain/lower-contrast/shader), checked
   to AA. Never text on a busy/bright image untreated.
6. **Match the reference's visual SLOT TYPE — never swap it.** Product-UI slot →
   build the client's product UI (or a labelled square placeholder); photo slot
   → photo. Never a photo in a product-UI slot.
7. **Curate hard, recommend.** 3–5 finished options, lead with the LOOK, never a
   spec table.
8. **Show the client's OWN site, concretely** — real content, live prototypes.
9. **No section-label eyebrows.** A tracked all-caps kicker that just names a
   section (esp. numbered `"0X · NAME"`) is an AI tell — let the heading carry
   it. Only a meaningful positioning line is ok, never a section counter.
10. **Aesthetic art is a GROUND, never a loud hero.** On the non-realistic / art
    route, art carries the soul and the UI/type gives the proof it's software; art
    is the ONE deviation, type/layout/buttons stay plain (the credibility floor).
    Pick ONE of two ground routes per direction — both keep a calm zone for the
    text, both stay a ground the UI sits on, neither is empty spectacle:
    - **Recessive wash** (kuote treated-photo, telli painterly). Clean light paper
      first, editorial serif headline in empty space up top. The art sits low
      (bottom half / edges), soft, pale, low-contrast, and FADES into the page — no
      hard rectangle — so text/UI stay legible with no heavy scrim. Product-UI
      floats on top.
    - **Full-bleed varied painterly** (littlebird, duna, corridor, adaline). Rich
      painted scenes that fill the frame, a DIFFERENT scene per section — one
      hand/palette, theme-and-variation, never one image repeated — alternating
      with clean paper/product sections. The scene stays full-strength; what stays
      calm is the text's own zone within it (see `image-prompts.md`), light scrim
      at most.
    Restraint is route 1's technique; variation-on-one-hand is route 2's. (The old
    rule called full-bleed art "the mistake" — that was route 1 mistaken for the
    only route. Jaz, 24 Dec 2026, from the reference survey.)
11. **Motion matches the restraint — no scroll-jacking.** Measured off the same
    exemplars: NONE use heavy choreography (no GSAP timelines, no Lenis smooth-
    scroll, no pinned/scrubbed scroll, no framer orchestration). Motion is three
    quiet things: (1) the GROUND gently breathes — ambient, barely-there (kuote =
    canvas, telli = a looping hero video, or a slow photo zoom); (2) soft ONE-SHOT
    fade/rise reveals as a section enters (not scrubbed, not pinned); (3) hover
    micro-transitions on buttons/cards/links (where most of the "transitions"
    actually live). The page scrolls normally. **If the motion announces itself,
    it's wrong.**
12. **Study animated/interactive references LIVE — never from a still.** A
    screenshot flattens exactly what makes a ground feel alive: a cursor-reveal, a
    shader, ambient drift. If a reference has motion or interaction (antimetal's
    halftone reveals *under the cursor* over a gradient; telli's hero is a *video*;
    kuote's ground is a *canvas*), open it in a real browser and **move the cursor,
    scroll, and capture several frames** before rebuilding — ideally interact with
    the live page, not just load it. Rebuilding a live effect from a static image
    is how you ship the wrong thing and burn the client's time (learned the hard
    way recreating antimetal's ground from stills — guessed mosaic, dots, grid, all
    **Correction, 24 Dec 2026 (seen live, on an earlier dry run).** "No pinned scroll" is not
    true of the exemplars as they stand today. trykuote.com holds its meadow and
    the product cards on it for several screens of how-it-works while the step
    text changes; folkfold.com holds its dithered ground beside steps 01 to 04.
    Each page holds ONE scene, and that held scene is most of what makes the page
    feel like one piece. So the rule is: **one held scene per homepage (the
    how-it-works), plus at most one hero handover, and nothing else pinned** —
    the same limit `pick-sections.sh` writes. Reading this rule as "nothing may be held" produced a page of
    unrelated sections that each scroll past once.
    wrong, until I moved the cursor on the real site and saw the halftone reveal).
- **The allowed font roster is `type-system.md`** — the only typefaces to use
  (two defaults + a small curated alternate set, each with its weight/tracking
  rule). Never pick a face outside it.
- **Faces:** Petrona (serif display) + **Inter** (sans body/UI) is the house
  default; or the ink-matched substitute for the picked reference's own face.
- **Weight: 300–400 only. NO bold** unless the product is genuinely fun/loud.
- **Match by INK, not px.** Different faces at the same size are different
  sizes (cap/x-height differ) — scale the substitute so its ink matches the
  reference (`substitute_size = ref_size × ref_xheight / sub_xheight`). Tune the
  substitute's OWN tracking to match visually; don't copy the reference's value.
  Tool: `shire/brand/_type-match.html` (drag the word over a screenshot).
- **Don't oversize.** Display stays within the kuote curve (~46–62px), weight **300**.
  A 70px+/weight-400 headline reads AI/bombastic (founder, 22 Dec 2026 — I shipped
  clamp-to-74px w400; wrong). Smaller + lighter + tighter tracking is the house look.
- **Tracking tightens with SIZE** (a curve), benchmarked to kuote:

  | role | size | tracking | weight |
  |---|---|---|---|
  | serif display (Petrona) | ~62px | −0.061em | 300 |
  | serif heading (Petrona) | ~36px | −0.04em | 300 |
  | serif sub-head (Petrona) | ~22px | −0.025em | 300–400 |
  | sans display (Inter) | ~60px | −0.032em | 400 |
  | sans body (Inter) | ~20px | −0.019em | ~300 |
  | sans small | ~17px | −0.011em | — |

  **Bank the dialed tracking per typeface** and reuse it; it goes in the bible.
- **The bible must match the LOCKED pick EXACTLY — don't drift when you
  generalise.** Lifting the picked direction's type into the shared bible is where
  it silently loosens: copy the tracking, the size clamp, the line-height AND the
  font-loading verbatim, then **re-measure the bible's computed px + em against the
  pick** before trusting it. (an earlier project: the hero drifted −0.055 vs the locked
  −0.061 and capped smaller the moment it went into the bible.)
  - **opsz gotcha:** load the variable font the SAME way the pick does. Requesting
    an `opsz` (optical-size) axis the pick didn't use makes the browser auto-resize
    the letterforms, so the serif renders looser/different from what was approved.
- **The ladder must READ as a ladder.** In the bible/guide, section labels are
  quiet signposts, NOT the marketing heading; give display → heading → sub-head →
  body clear SIZE steps (don't let display and h2 sit a few px apart). Hierarchy
  comes from size + tracking, never bold.

## Enforcement for non-designers
- **Gates** (objective, scriptable where possible): AA contrast over every
  text-on-image; type measured-by-ink vs the reference; ≥N distinct STRUCTURES;
  no banned generic skeleton; a real image or built UI present (not a gradient);
  crossover sourcing used; light weights only.
- **Self-critique pass** against this file before any human sees the build; fix
  the misses.
- **Ask the non-designer only what they can answer** — content/brand facts, a
  gut pick among 3–5 pre-vetted options, "more like X." Never a craft question
  (font weight, tracking).
- Honest limit: gates + self-critique clear the FLOOR reliably; the subjective
  last mile may still want a real designer — say so rather than ship confident
  slop.
