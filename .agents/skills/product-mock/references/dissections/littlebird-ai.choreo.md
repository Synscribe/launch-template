# littlebird.ai — choreography

Measured 1 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`littlebird-ai.choreo.json`. Build in `littlebird-ai.md`.

**17.9 screens (16092px). 346 layers tagged, 62 move.** Window-scrolled.

## It has no pinned sections at all

```
PINNED ACTS: none
```

Zero. On the longest page of the four. Nothing is ever held while the page
scrolls past it, nothing is scrubbed, and the whole site still reads as one of
the most composed in the set. **That is the finding.** A page does not need a
pin to feel authored, and the three sites here that do pin are each buying
something specific with it (a zoom, a journey, a feature carousel). Pinning
without one of those is just withholding the page.

## Its motion is growth, not travel

```
div.fd-open          0x0    -> 388x226
div.fd-draft         0x0    -> 388x83
div.fd-msg           0x0    -> 388x69
div.fd-card.fd-hr    440x50 -> 440x276    fade 0->1
```

Panels **unfold from nothing, in place**. `fd-card` growing 50 → 276px tall at a
constant 440 wide is a card opening, not a card arriving. Compare the whole rest
of the mover list, where travel never exceeds **15px**:

```
span.r9-rec   fade 0->1   moveY 14px   one-shot
div.a2-rec    fade 0->1   moveY 15px
div.v2-card   fade 0->1   moveY 12px
figure.fd-fig fade 0->1
p.lead        fade 0->1
```

12, 14, 15px. Everything else is pure opacity. The product demonstration
"being clean and sleek" is this: the layout never moves, the content inside it
grows, and the eye never has to track anything across the screen.

## Frost

```
blur(4px) | bg rgba(255,252,240,.6) | border 1px rgba(27,28,21,.14)
          | radius 26px | shadow rgba(60,70,30,.45) 0 50px ...
```

**4px**, not 12 or 18 — the measured-frost finding in `library.md` comes from
here. The shadow is tinted green-grey (60,70,30) to the warm ground rather than
neutral black, and the hairline is ink at 14%, not white.

## Micro layer (from the build dissection)

`opacity, filter 0.18s ease` ×64 · `transform, box-shadow 0.18s
cubic-bezier(.16,1,.3,1)` ×33. The `.16,1,.3,1` curve is the one the Motion
Bench's count-up and meter are built on.

## Worth stealing

- **No pin is a decision, not an omission.** Pin only to buy a zoom, a journey
  or a held frame.
- Grow in place rather than arrive from elsewhere; cap travel at ~15px.
- Tint the shadow to the ground (60,70,30 on warm paper), never neutral black.
- 4px of frost, not 18 — at 18 the texture behind is gone and so is the point.
