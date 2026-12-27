# Folkfold front-end session → harness intake (18 Dec 2026)

Consolidated from the folkfold build session (hero/hub raster fixes, the frost
plate, the spanning skyline, hero→section transitions, the Vercel launch).
Same format as the kuote retro: each item carries a STATUS —
**EXISTING** (a rule or gate the harness ALREADY has, which folkfold simply
didn't apply), **TODO-GATE** (should become a check), **RULE** (new doctrine
for the skill text), **SETTLED** (a folkfold-specific value, bank and move on).

---

## Headline — the design "not working" was mostly the harness not being in the loop

Folkfold was built as a direct Next.js template rebrand, **outside the
product-mock client tree** (`<client>/brand/…`). So:

- `stage-gate.sh` never sat in front of it → stages 0–2 (intake → research →
  **direction with a recorded pick**) were all skipped. The raster-scanline
  direction was never offered as one of 3–5 live options for the founder to
  reject. Every comment this session was reacting to a baked-in direction, in
  the browser, after it was built — the exact reactive loop the harness exists
  to kill. **This is the one lesson that would have prevented the whole session.**
- the conformance sweep (`check-conformance.sh`, with its **contrast** gate) and
  `check-single-ground.sh` never ran → defects they already catch shipped.

Almost every defect below maps to a rule or gate that already existed. The
genuinely new material is small: 3 hard rules (§2) and 2 gate candidates (§3).

**The structural gap is upstream of all of them:** nothing *requires* a project
to enter through the harness. A direct rebrand bypasses every gate at once. The
highest-leverage fix is a rule that a launch build runs from the client tree (or
at minimum runs `gates/` + `stage-gate.sh`), not a new check.

---

## 1 · Already covered — the harness had the answer, folkfold skipped it

### 1.1 The harsh raster block = taste rule 10, ungated — EXISTING RULE / TODO-GATE
Founder: *"its clearly not fixed"* (a dense, hard rectangle of blue dashes over
`company.png` in the hero). This is a textbook violation of
`jaz-taste-and-type.md` **rule 10**: "Aesthetic art is a GROUND, never a loud
hero… it sits low, soft, pale, low-contrast, and FADES into the page — no hard
rectangle, it dissolves into the paper… A big, hard, full-bleed art image is
the mistake — restraint IS the technique." The rule existed; nothing enforced
it. Fix applied: per-section clean grounds + a bottom fade mask
(`linear-gradient(to bottom,#000 0%,#000 70%,transparent 100%)`) so the raster
dissolves instead of terminating at a hard edge. See §3.2 for the gate.

### 1.2 Invisible frost / text legibility = taste rule 5 + conformance contrast — EXISTING GATE (never run)
Founder: *"i dont see any frost?"* A `backdrop-filter: blur()` tint over sparse
dashes rendered nothing, and row text sat on a busy ground. Rule 5 already
requires text over imagery be made legible by TREATING the image, checked to AA;
`check-conformance.sh`'s **contrast** gate measures exactly this ("every
element's own text against its real composited background"). It was never
pointed at folkfold. (The fix — an opaque feathered paper-wash — is also §2.2.)

### 1.3 Same image per row-group instead of one span = check-single-ground — EXISTING GATE (never run)
Founder: *"i actually expected the single image to span the whole 5 rows
including the cta banner"* — the feature section repeated the skyline per
row-group. `check-single-ground.sh` (kuote §1.4) is the gate for "the frame owns
one ground"; the same discipline (one `<RasterCanvas>` spanning the section, a
`bare` mid-CTA drawn transparent on top) is what the fix implemented by hand.

### 1.4 No direction pick happened = stage-gate stage 2 — EXISTING GATE (bypassed)
`stage-gate.sh` refuses stage 3+ until `brand/direction.md` records a pick.
Folkfold had no `brand/` tree, so the gate never ran and the raster direction
was never put to the founder as a choice. See Headline.

### 1.5 The brand guide was thin and not consumed = stage-gate stage 3 too weak — EXISTING GATE (too weak) / TODO-GATE
Founder: the brand guide *"didnt add like logo or some other impt stuff — it was
supposed to be more detailed. in fact i had to prompt the creation and use of
brand guide throughout."* Two failures, both real:
- **Incomplete.** No logo/lockup or favicon, and short on the spec it should
  carry. `stage-gate.sh` only checks the guide *exists* with sources filled — not
  that it is *complete*. Existence passed; completeness was never checked. **Fix:**
  the stage-3 gate checks for required SECTIONS, not just a non-template file —
  logo/lockup + favicon, the full type ladder (faces, per-role size + dialed
  tracking + weight), colour tokens, imagery rules (which category + treatment +
  sourcing), motion rules, component/CTA rules, spacing rhythm.
- **Not auto-produced, not consumed.** The operator had to prompt both the
  guide's creation AND its use throughout — so it was an afterthought, not a
  load-bearing output. **Rule:** stage 3 is produced automatically from stages
  0–2 as a required input before stage 5, and the build reads FROM it as the
  single source (ties to stage 4's one-token-home; the taste doc already says
  re-measure the bible's computed px/em against the pick). A guide the operator
  must summon and re-summon is a stage that did not really run.

---

## 2 · New hard rules (skill doctrine)

### 2.1 Section transitions fade to the adjacent edge, never to transparent
Founder: *"after the opacity fades the next section is 100% opacity again — maybe
match the previous section or the edge of the image for opacity."* A ground that
masks to `transparent` at the section boundary reveals the next section's full-
opacity paper as a visible seam. **Rule:** a section transition fades to the
adjacent section's actual edge colour/opacity — continuity across the boundary,
not a fade to nothing against a different ground. Also give the section below the
hero real top breathing room (folkfold: `.hubhero + section{padding-top:180px}`)
so the fade has somewhere to land. See §3.1 for the gate.

### 2.2 Glass/frost over sparse content needs its own opaque wash
`backdrop-filter: blur()` alone is invisible over sparse or low-contrast texture
— there is nothing to blur. **Rule:** a frosted plate carries its own opaque,
feathered wash (radial-gradient paper fill + a matching mask) and uses
backdrop-blur only as a secondary. Corollary (founder: *"make the square more
like a circle" → "let it overflow"*): a radial wash needs a px/length radius for
a true circle (a `%` radius makes an ellipse stretched to the box), and the
`::before` paints only inside its own inset box — size the inset larger than the
circle or it clips to a squircle.

### 2.3 An inline style silently beats the CSS fix you just wrote
Founder: *"the trickle didnt fade — you didnt apply it to the hubs."* The CSS
padding/fade fix was correct but an inline `style={{paddingTop:0}}` on every
`.band` overrode it, so the fix never rendered on the hubs. **Rule:** when a fix
"is in the code" but doesn't show, grep the element for an inline `style`/prop
before re-editing the sheet; inline styles and props out-rank any stylesheet.
(Symptom signature: the diff looks right, the screen doesn't change.) This is a
render-vs-source trap — a screenshot diff (§3) catches it in one frame.

---

## 3 · New gate candidates (TODO-GATE)

### 3.1 Boundary-seam check
Screenshot the built page; for each section boundary sample the pixel row just
above and just below the seam and assert colour continuity (ΔE under a floor).
Catches §2.1 directly, and any "fades to the wrong thing" transition. Needs a
render — folds into the render-and-judge step the harness still lacks.

### 3.2 "Ground dissolves" check (rule 10 made measurable)
Rule 10 ("no hard rectangle; it dissolves into the paper") is currently prose.
Make it a gate: on the ground/raster layer, sample its own alpha along its top
and bottom edges — **fail if the layer terminates at full opacity** (a hard
rectangle) instead of feathering to ~0. Static-ish on the layer's mask; the
harsh-block defect (§1.1) fails this immediately.

---

## 4 · Settled values (folkfold-specific — baked into the repo, recorded here)

All live in `~/src/tries/folkfold`; recorded so they're never re-litigated:

- **Frost plate** (`src/components/hub/landing.css`, vars on `.fh`):
  `--frost-ix:-54px; --frost-iy:-105px; --frost-blur:30px;
  --frost-geom:circle 386px; --frost-peak:0.79; --frost-mid:0.28;
  --frost-solid:86%`. A live tuner (`frost-tuner.tsx`, shows on `?frost`) exists
  to re-dial by eye — itself an admission the harness can't make this call yet.
- **Hero→section transition:** ground mask
  `linear-gradient(to bottom,#000 0%,#000 70%,transparent 100%)` +
  `.hubhero + section`/`.landinghero + section { padding-top:180px }`.
- **Spanning skyline:** one `<RasterCanvas src="/home/skyline-up.png">` over the
  whole feature section; mid-CTA rendered `bare` (transparent, `z-index:1`).
- **Per-section grounds:** uses → `/home/bridge-pano.png`, features →
  `/home/campus-pano.png` (never the old harsh `company.png`).

## 5 · Process traps (any repo)

- **A build outside the harness tree bypasses every gate at once** — not one gap,
  all of them. The fix is upstream: require a launch build to run from the client
  tree (or at least copy `gates/` + run `stage-gate.sh`) on day one.
- **"The code is right" is not "it looks right."** Judge the rendered page, not
  the diff (`verify-with-real-content`); this session's defects were all pixels
  the source looked fine for.
- **Domain config is a brand surface and it regresses.** The canonical flipped to
  www because a later Vercel domain mutation reset the redirect and nothing
  re-checked it — belongs with the launch checklist's SEO-07 as a *go-live* live
  check (fetch apex + www, assert the 200-host == the canonical-host), not a
  predeploy prose item.
