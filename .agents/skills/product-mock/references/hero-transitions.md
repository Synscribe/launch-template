# Hero transitions & the scrollytelling hero

Two things the motion catalogue was missing: the **hero→next-section seam** (how
one section hands off to the next) and the **scrollytelling hero** (a hero that
builds as you scroll). Both are layout+motion decisions, not ambient polish.

## The scrollytelling hero (the pattern to reach for when the product watches a real space)

A pinned hero where the **visual builds step by step as you scroll** and the
left-hand copy changes with each step. Folkfold's hero is the reference: left
column = headline → changing narration + CTA + stats; right = a visual that
resolves on scroll. Carry it onto a **photo** for any product that observes/acts
on a real space.

**Shape:** a tall section (~5× viewport), an inner `position:sticky` 100vh stage.
Inside: the real photo (fixed), a left copy column that swaps text per step, UI
elements that fade/scale in **onto the real scene** per step, a step indicator.
Drive the step from scroll progress (`(-rect.top)/(height-vh)` → step index).

**an earlier project build (works):** step 0 the plain room; step 1 green markers appear on
the real tables; step 2 one table flags coral; step 3 the text-message card slides
in over the scene; step 4 it resolves + "logged." Reduced-motion: render the final
state. Measure the scrim so the left copy clears AA.

**Cost / caveat:** this is full scrollytelling — a real commitment, and the
composition gate reads the whole thing as *one* section (it can't see the
scroll-step build). Tag the shape as gate-exempt with a motion note, or teach the
gate to count scroll-steps.

## Seam library (hero → next section) — start measuring these

The founder likes the **orb-expand** (Corridor) and it's on the bench. Beyond it,
each is a measurable mechanism — build a small seam bench and measure timings:

| Seam | Mechanism | Fits |
|---|---|---|
| **Expanding-shape mask** | a circle/orb grows from centre to reveal the next section (`clip-path` scrub) | Corridor; playful/consumer |
| **Zoom-through** | you fall *into* an element in the hero (a plate, a table) and it becomes the next section | when a hero object can host the next topic |
| **Inverse zoom-through** | the hero shrinks into an element of the next section | reverse of above |
| **Clip-path wipe** | next section wipes across (inset reveal) | Walton portrait wipe |
| **Pinned handoff** | hero holds; next section slides up *over* it with depth | layered, premium |
| **Ground inversion / cross-dissolve** | light hero dissolves into a dark section as one continuous grade | Bond dark→cream |
| **Image→UI morph** | the hero photo recedes/zooms as the product UI rises to carry the next section | **an earlier project** — the honest seam (no reason for an orb) |

**Rule:** pick the seam from the content, not for novelty. An orb on an earlier project
would be decoration; the room receding into the first feature (image→UI morph) is
the true handoff.
