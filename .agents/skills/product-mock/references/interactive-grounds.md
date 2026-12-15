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

(Add a row per component as the library grows.)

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

## Honest limit

This library is grown by designer-in-the-loop sessions, not generated on demand.
If no banked component fits the brand and there's no designer time to build a new
one, **use an image ground instead** — don't let an agent improvise an
interactive effect from scratch. That's how you ship generic slop with motion on
top.
