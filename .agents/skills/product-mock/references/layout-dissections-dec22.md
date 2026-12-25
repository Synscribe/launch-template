# Layout dissections — 22 Dec 2026

Seven pages the founder sent to teach **full-page layout** (not just hero):
Corridor, Bond, Sphere (home + a product page), Plasma (home + Personal),
Walton Opportunity. Read for how the **whole page** is built — section
organisation, where the micro-UI sits (on a ground? on illustration? on plain
paper?), where a background is illustrated vs contained vs full-bleed, how the
hero is composed (full image? where is the text?), what the visual *is* and how
it relates to the content, and what animates on scroll.

**Method + honesty.** Observed from live screenshots (hero + two scroll frames
each, 22 Dec). These are **not measured skeletons yet** — the cardinal rule
(`library.md`) is that a shelf row cites a `dissections/<slug>.comp.json` from
`dissect-composition.sh`. Next pass: run the dissector on all seven, add the
measured signatures, then promote the distinct ones onto `page-shapes.md`. Scroll
*timing* below is observed/inferred; exact eases need a `check-motion` pass.

---

## The layout spectrum (what makes these seven genuinely different)

| Site | Hero composition | Ground / background | Micro-UI placement | Visual ↔ content | Scroll motion | Route |
|---|---|---|---|---|---|---|
| **Corridor** | full-bleed **painted illustration** meadow, text upper-left, **orb** centred | illustration — full-bleed in hero, then **contained rounded panels** per section | product **chat cards float ON the illustration** (sender message + "Corridor" reply/typing dots) | the human moment (a new hire, a denied claim) drawn as a serene landscape; the UI is the product quietly handling it | **orb expands** to seam hero→next; chat cards reveal on the illustration panels | 2/3 — made illustration + overlay UI |
| **Bond** | full-bleed **dark moody photo**, **centred** serif, product app **screenshot rising** from bottom | photo (dark graded) in hero → **cream** section below | the **app screenshot IS the hero object** (dark UI on dark photo), two panels | the product shown doing the work; photo = mood, not subject | product screens **rise/parallax** over the photo; **dark→light** section handoff into "How it works." | 4 — product screens carry it |
| **Sphere** (home) | **centred giant serif**, white, **no image** | plain **white**, alternating with a **black** feature section | **bento cards** on black; UI restrained | restraint = authority; near-imageless, type does the talking | entry reveals; bento; minimal | — type-forward (reads clean, not AI because the type is set with real craft) |
| **Sphere** (input-tax) | **two-column hero**: big serif headline **left**, supporting sub **right**, mono eyebrow | plain white → contained sections | — | a product page variant of the same system | entry reveals | — type-forward, split hero |
| **Plasma** (home) | full-bleed **premium photography** (desert dusk), **centred** serif (italic accent) | **full-bleed photo** throughout — lifestyle **and** studio product shots | the **physical card** shot like a luxury object (studio metal) | photography sells the feeling (travel, status); product is a hero object, not a screen | full-bleed photo per section; product **card shot** on monochrome; likely parallax | 3 — photo-forward (treatment = grade) |
| **Plasma** (personal) | **dark** ground, **centred** serif, **phone mock rising** from bottom | black → cream | **iPhone mock** carries the app | same brand, device-led variant | phone mock **rises**; app screens | 4 over dark ground |
| **Walton** (opportunity) | **oversized editorial type**, cream, **no image** → then scrollytelling | cream paper; **pinned centred portrait** that wipes between photos | — (data donuts/charts scrubbed) | type sets the theme; portraits + scrubbed charts carry the story | **full scrollytelling** — pinned portrait clip-scale/wipe + scrubbed Lottie charts (see `section-motion-catalogue.md`) | long-scroll choreography |

**The one-line read:** the single biggest layout decision is **what carries the
page** — illustration (Corridor), product screens/device (Bond, Plasma Personal),
premium photography (Plasma), or type alone (Sphere, Walton). Everything else
(where the text sits, full-bleed vs contained, what animates) follows from that.
This is the same "carry-family" axis `page-shapes.md` already sorts by — these
seven extend it with two families the shelf is thin on: **illustration-carries**
(Corridor) and **type-carries / imageless** (Sphere, Walton).

---

## Design lessons — how to build better sections from these

Plain rules these seven teach, to design from (not just file):

1. **The visual should *be* the content, not decoration.** Bond shows the actual
   app; Plasma shoots the card like a luxury object; Corridor draws the stressful
   HR moment as a calm scene. Every picture proves the sentence beside it — no
   stock filler.
2. **Pick the image type from the product's world.** A tool you stare at → show
   the screen. A physical product → photograph it. A human/emotional service →
   illustration or lifestyle photo. A serious authority play → barely any images,
   let the type carry it (Sphere).
3. **Where the text goes.** Big and centred when the brand is the star (Bond,
   Plasma, Sphere); off to one side when the product/visual is the star (Corridor's
   text sits upper-left so the scene breathes). Text always gets a clean zone and
   never fights the busy part of an image.
4. **Full-bleed vs contained.** Full-bleed when the image sets a mood or place
   (Plasma desert, Bond mountain); a **contained rounded panel** when it's a
   specific scene you're explaining (Corridor's per-topic illustrations). Don't
   full-bleed everything.
5. **Animation earns its place** by showing the product work (Bond's app rises,
   Corridor's chat types) or by one strong hero→section move (the orb wipe,
   Walton's pinned portrait). Not ambient drift.
6. **Rhythm.** Alternate heavy-visual sections with quiet type sections, and light
   grounds with dark (Bond dark→cream, Sphere white→black), so a long page doesn't
   go flat.

---

## Per-site notes (the useful specifics)

### Corridor — illustration ground + floating product chat-UI
- **Hero:** full-bleed painted meadow (Tuscan register — cypress, hills, a tiled
  house), headline **upper-left** in cream serif, Trustpilot + G2 chips, green
  pill CTA; a dark **orb** sits centred and **expands to wipe** into the next
  section (the founder's liked transition).
- **Sections:** alternate a **contained rounded illustration panel** (new
  painterly scene per topic — hydrangeas, a stone bridge) with a text heading
  ("Day-to-day administration"). The illustration is the recurring language.
- **Micro-UI:** chat cards (`Sender · role` + message + file chips like
  `Census.csv` / `renewal.pdf`, then a `Corridor` reply with typing dots) **float
  on the illustration**. This is the model for "UI on an illustrated ground."
- **Why it works for them:** benefits-broker = a human, anxious moment; the
  painterly calm + a quiet assistant card says "we handle it" without a dashboard.

### Bond — dark photo hero, product screens are the visual
- **Hero:** centred serif ("The AI to-do list that updates itself."), centred
  sub + dark pill, then the **app screenshot rises** from the bottom over a dark
  mountain-at-dusk photo. YC / Product-of-the-Week chips above the headline.
- **Sections:** product panels (Delegate / Ask) over the dark photo, then a
  **dark→cream handoff** into a centred "How it works." The photo is mood; the
  **screens are the subject**.

### Sphere — type-forward, imageless authority
- **Hero (home):** centred **giant serif** on white, centred sub, centred black
  pill. No image at all. **Product page** variant: **two-column** hero (serif
  headline left, sub paragraph right, mono eyebrow `Input Tax Software`).
- **Sections:** white sections alternate with a **black** feature section; **bento
  cards**. Restraint reads as authority — but it clears the AI-slop bar because
  the serif is genuinely well set (size/tracking), not a default stack.

### Plasma — premium photography carries everything
- **Hero (home):** full-bleed warm **desert-dusk photo**, centred serif ("Spend
  like a local, *anywhere*"), two pills. **Personal page:** **dark** ground,
  centred serif, **iPhone mock rising**.
- **Sections:** full-bleed photography throughout — lifestyle **and** a **studio
  shot of the metal card** rising from a tin (luxury-object treatment). The
  product is photographed like an object, not screenshotted.

### Walton Opportunity — editorial type → scrollytelling
- **Hero:** **oversized serif** "WHERE OPPORTUNITY TAKES ROOT" filling the
  viewport on cream, tiny mark. Then a **pinned centred portrait** that
  clip-scales/wipes between photos while **scrubbed charts** advance — full
  scrollytelling (already measured in `section-motion-catalogue.md`).

---

## The spine is fixed — so directions differ by LOOK, not structure

The homepage **sections are templated** — the 11-section spine in
`homepage-spine.md` is the fixed skeleton every build uses. So the 2–3 stage-2
directions **share section structure by design**; the composition gate
(`check-composition.sh`), which exists to stop "one page recoloured" by forcing
*structural* variety, is **not** what separates directions here — they're meant to
share the spine.

What separates them is the **look**, measured on these axes:
- **carry-family** — illustration / photo / product-UI / type (the single biggest lever)
- **ground type** — illustrated vs photographic vs flat, full-bleed vs contained
- **hero composition** — full image / centred / split / type-only; where the text sits
- **micro-UI placement** — on-illustration / as-object / on-paper-bento / overlay-on-real-photo / none
- **motion** — what animates on scroll, and the hero→section seam

The dissector measures geometry (columns, alignment, mass, repetition, section
count, ground *colour*, font) and **now also the look axes** (23 Dec): per
section it records media footprint + kind, image vs flat ground, full-bleed vs
contained, micro-UI count and whether UI sits over media; page-level it rolls up
a **carry-family guess** (type / photo-or-illustration / product-UI / mixed) with
its evidence and the dominant image URLs. Two honest limits remain: (a) **photo
vs illustration is not machine-decidable** — the tool prints the dominant image
URLs and leaves that call to an eye; (b) the look roll-up is only as good as the
**section detection under it**, which collapses on Framer/Webflow sites with no
semantic `<section>` landmarks (Corridor measured as one slab) — there, trust the
page-level `mediaKinds` + `dominantMedia` + the eye, not the per-section ground.

**Settled (23 Dec):** the homepage is a fixed ~10-section template built by
plucking sections from the bench, so directions SHARE structure by design. The
composition gate no longer fails two directions for sharing section shapes — it
reports the overlap and prints each one's carry-family as **information**, so you
can confirm they differ by look and paint. The look read is a reading aid, not a
blocker. What the gate still fails: a single page too repetitive within itself, a
candidate flatter than its reference, and shared PAINT (one ground colour or one
headline across directions).

## What this changes in the harness (to-do, same session)

1. **Run `dissect-composition.sh`** on all seven → `dissections/*.comp.json`, then
   add the distinct ones as **shelf rows in `page-shapes.md`**. Two carry-families
   the shelf is thin on get filled: **illustration-carries** (Corridor) and
   **type-carries / imageless** (Sphere, Walton).
2. **Micro-UI placement is its own axis** — DONE (23 Dec): the dissector now
   emits `ui` count + `uiOver` (UI sitting over media) per section and rolls them
   into the carry guess. The human-named placements still describe the shelf:
   *(a)* UI on an **illustrated** ground (Corridor), *(b)* UI/device as the **hero
   object** (Bond, Plasma Personal), *(c)* UI on **plain paper / bento** (Sphere),
   *(d)* no UI — **photography or type** carries (Plasma, Walton). An earlier project is a
   fifth: *(e)* UI **overlaid on a real photo of the watched space** (`uiOver`).
3. **Seam bench** — hero→next-section transitions have no shelf. Start it with
   Corridor's **orb-expand**, plus zoom-through, clip-wipe, pinned-handoff,
   ground-inversion, image→UI morph. Measure each.
4. **Scrollytelling-hero shape** — add to `page-shapes.md`; note the composition
   gate reads it as one section and misses the scroll-step build (teach the gate,
   or tag the shape as gate-exempt with a motion note).
