# Interactive grounds — the component library

The **hard** class of creative add-on. A generated image ground is a prompt
(see `image-prompts.md`) — a non-designer can run it and approve the result. An
*interactive* ground (cursor-reveal, shader, ambient motion) **cannot be reduced
to a prompt**: it took ~20 rounds of taste calls to land the first one. So we
don't ask an agent or a non-designer to originate these. We **build each once,
with a designer in the loop, then bank it here as a parameterized component.**

Using one is configuration; inventing one is design. The library grows one
session at a time — that's the whole point. Build once → reuse forever.

## When to reach for an interactive ground (vs an image ground)

- The product is **technical / data / developer-facing** and a photo would feel
  off, but a flat gradient would feel generic. An interactive halftone reads as
  "engineered" without a literal picture.
- You want the ground to feel **alive on its own** (ambient motion) AND reward
  the cursor — image grounds can't do either.
- Default to the **image ground** (`image-prompts.md`) otherwise. It's the path
  that actually scales to non-designers. Interactive is the exception, spent once
  per brand where it earns the character budget (rule 10 — still ONE deviation).

## The components

| # | Component | File | The feel |
|---|---|---|---|
| 1 | **Halftone reveal** | `examples/halftone-ground.html` | Neutral paper hiding a colour gradient; a halftone reveals the colour under the cursor + in slow self-running ripples. Colour is *earned* by interaction. |
| 2 | **Particle field** | `examples/particle-field-ground.html` | Thousands of fine particles settle into a recognisable shape — a wordmark or silhouette — breathe in place, and scatter away from the cursor before springing back. (Acquire's dust-figures are the reference.) |

(Add a row per component as the library grows.)

### The keeper test: a craft must MEAN something, not just decorate

What separates the two live components from the rejects below: each turns the
**brand's own content or nature** into the visual. The particle field forms the
*wordmark*; the halftone reads *engineered* for a technical product. A craft that
is only a pretty surface — laid behind anything, belonging to nothing — is
decoration, and decoration has nowhere it *has* to go. Bank a craft only when it
carries meaning or forms real content; send pure texture to the image route.

**Tried and set aside:**
- **Ribbed (fluted) glass** (kaiko.w reference; the working file still exists at
  `examples/ribbed-glass-ground.html`). It looked good, but it's pure texture —
  no product it belongs to, only ones it doesn't clash with (founder, 22 Dec
  2026). Fails the keeper test. Usable as premium decoration for a calm/clarity
  brand, but it is not a go-to craft; don't reach for it to give a brand an edge.

**Tried and rejected: data-as-illustration (a line chart as the hero).** Built it
from the board's chart reference; without the treated photo behind it, it came out
as a generic analytics widget — the AI-SaaS default we exist to avoid (founder,
22 Dec 2026). The reference's edge was the **duotone photo + industrial type**, not
the curve; the data was an overlay. Lesson: that reference belongs to the image /
photo-treatment route (`image-prompts.md`), not here. Don't bank a chart as a craft.

## How to adopt a component for a brand

1. **Copy the two layers + the script** into the page root (the file's header
   comment says exactly which lines). `pointer-events:none`, so it never blocks
   the page; it respects `prefers-reduced-motion`.
2. **Edit only `CONFIG`.** For the halftone the one real brand swap is `GRAD` —
   the hidden gradient, built from the brand's warm + cool accents. Keep it
   **evenly saturated** (a pale middle makes the reveal fade there — that was a
   real bug; a portrait photo with a cream centre read as "no colour on the
   right"). `GROUND` is the neutral paper (near-bg + a slightly darker edge).
3. **Re-dial if needed with `?tune`.** Append `?tune` to the URL and the slider
   panel appears (gap, dot, blur, reveal radius/strength, ambient, ripple, tone).
   Dial to the brand live, then paste the values back into `CONFIG`. The sliders
   ARE the parameterization — that's the surface a non-designer (or an agent) can
   operate; nobody edits the draw loop.
4. **Legibility is still a gate (rule 5).** Copy sits over the ground — keep the
   reveal `tone` low enough that text stays AA. The neutral ground does most of
   the work; the colour is a whisper. (Solder locked `tone:0.45`, `rev:0.55`.)

## Solder's locked pick (the exemplar)

```
gap 6 · dot 2.0 · soft 1.5 · reveal radius 190 · reveal strength 0.55
ambient 0.03 · ripple 0.75 · tone 0.45
GRAD orange #cf5f2e → rose #cf7a86 → periwinkle #6f86c4
```

Lessons banked while building it (so the next one skips the 20 rounds):
- **It's a GROUND, not a hero.** Neutral at rest; the colour is hidden and only
  revealed by interaction. A full-screen loud gradient was wrong every time.
- **The halftone samples the gradient's local colour** — left reveals warm, right
  reveals cool. Don't tint the dots a flat accent; sample the hidden field.
- **"Ripple," not "wave."** Rings that spawn on their own and expand outward
  (raindrops), not travelling sine bands. Slow is better (`RSPEED` low).
- **Even saturation beats a pretty photo** as the colour source — a procedural
  gradient reveals consistently; an uneven image reveals blotchily.
- **Study the reference LIVE** before rebuilding (rule 12) — this came from moving
  the cursor on antimetal's real site, not from a screenshot.

## Particle field — the brand swaps and the lessons

The one real brand swap is **SHAPE** (what the dust forms) + **COLORS**:
- **SHAPE** defaults to `TEXT` — a word or wordmark. Set `IMAGE` to a URL
  instead and the dust samples a silhouette (a transparent PNG, or a dark shape
  on white). The shape must be **recognisable** — that is the whole craft.
- **COLORS** is a left→right ramp across the shape. One colour is flat; two or
  three (warm→cool) make the field read as *lit*, with depth.
- `BG` dark makes fine dust glow; on a light ground use darker, denser colours.
- `?tune` brings up sliders (density, dot, drift, repel radius/strength, spring,
  tone). Dial live, paste back into `CONFIG`. Nobody edits the physics loop.

**Both brand swaps come straight from the bible — this one is fully agentic.**
Unlike the halftone (whose `GRAD` needs a hand-picked, evenly-saturated warm+cool
pair), the particle field's swaps are already in the design bible: `TEXT` = the
brand wordmark/name, `COLORS` = the brand accents as a left→right ramp. So the
build step can configure it from `bible.css` + the brand name with no designer in
the loop — adoption really is just configuration.

Lessons banked while building it (so the next one skips the rounds):
- **It must form a SHAPE, not a cloud.** A formless particle fog is exactly the
  generic-AI look. The recognisable wordmark/figure is what earns the character.
- **Sample a source, don't scatter randomly** — the component rasters the text
  (or image) offscreen and reads its pixels as the particle targets.
- **Fine + many beats few + big.** Dust (1–2px, thousands), not confetti. The
  component auto-thins density to a hard `MAX` so it stays smooth.
- **The gather IS the reward.** Particles start scattered and spring home on
  load; the cursor repels them and they spring back. A static field is dead.
- **Colour by position, not a flat white** — a subtle warm→cool ramp across the
  shape gives the dust depth, the same lesson as the halftone's sampled field.
- **Reduced motion renders the formed shape** (no entrance, no breathing) — the
  figure still reads, it just doesn't move.

## Honest limit

This library is grown by designer-in-the-loop sessions, not generated on demand.
If no banked component fits the brand and there's no designer time to build a new
one, **use an image ground instead** — don't let an agent improvise an
interactive effect from scratch. That's how you ship generic slop with motion on
top.
