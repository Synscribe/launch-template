# What the best systems agree on

Distilled 4 Dec 2026 from the published principles of Linear (design-refresh
post), Stripe (Sessions 2024 craft talk), Apple HIG, Material 3, Shopify
Polaris, Refactoring UI (secondary summaries), and Rauno Freiberg's craft
essays. These are RELATIONSHIPS, safe to carry between clients; the values
that satisfy them are measured per client as always. Where a rule matches a
law already measured in `library.md` or enforced by an instrument, that is
noted — convergence is the point.

## Attention and hierarchy

1. **Don't compete for attention you haven't earned** (Linear, verbatim).
   One prominent thing; nav, chrome and supports recede (Apple: deference).
   Linear dims the sidebar so content wins; shrinks and de-decorates icons;
   compacts tabs.
2. **Structure should be felt, not seen** (Linear, verbatim). Group with
   spacing, not lines; a surviving divider gets softened contrast and a
   reason to exist. — The founder enforced this on kuote before we read it:
   hairlines rejected twice, numbered eyebrows carry the device instead
   (intake §2.9).
3. **Design in grayscale first** (Refactoring UI). Hierarchy must hold from
   spacing, size and contrast alone; colour added after is seasoning, colour
   needed for hierarchy is a crutch.

## Values

4. **Fixed scales, no arbitrary numbers** (Refactoring UI; Material/Polaris
   token architecture). Spacing, type, radius ladders force deliberate
   choices. — Ours: the --s ladder and radius ladder, gated by
   `audit-visual-family` and `check-tokens`.
5. **Neutrals are tinted, never pure** (Linear: warmer gray, "too warm goes
   muddy — tune and iterate"; Refactoring UI). — Ours: paper/ink; the
   harness's ground-is-never-#fff rule.
6. **Start with too much whitespace and too little contrast, then add back
   where needed** (Refactoring UI). Subtraction-first beats
   decoration-first.
7. **One face carries the page** — hierarchy from size and colour, not more
   fonts. — Ours as a measured law: one face carries 60–100% of text nodes
   on 11 of 13 sites (`library.md` dominance).

## Depth and sameness

8. **Shadows are physical and consistent**: two layers, tinted toward the
   surface's content, one implied light source. — Ours, measured
   (SKILL.md window-chrome section).
9. **Peer surfaces share exact values — the sameness IS the craft** (grida's
   six windows all r16, joinvoy's three cards all r24). — Ours, measured;
   it is the argument for one canonical parent per surface.

## Motion

10. **Respond immediately; animate interruptibly; never animate
    high-frequency actions** (Rauno: removing motion from command menus made
    the product FEEL faster; an animation you wait out reads as lag).
    Motion is spent on novelty and story beats, not on controls used fifty
    times a day. — Pairs with our arrive-once-and-stay law (intake §2.5).
11. **Lightweight actions fire during the gesture; destructive actions only
    on release** (Rauno) — a changed mind must cost nothing.

## Process

12. **Quality is mostly invisible.** Linear: "If most people don't
    immediately notice what changed, that's probably a good sign." Details
    are tuned by change-look-adjust loops against the live surface, never
    derived on paper. Stripe runs meticulous craft as an operating
    principle because "beautiful things are more enjoyable to be around."
13. **Fewer, canonical components beat more** — Polaris cut its component
    count ~30% between major versions. Tokens stay the one source, synced
    both directions between design tool and runtime. — Ours as doctrine:
    `design-system.md`.

## Sources

- https://linear.app/now/behind-the-latest-design-refresh (read 4 Dec 2026)
- https://rauno.me/craft/interaction-design (read 4 Dec 2026; his
  "Designing Depth" essay is unread — fetch before quoting depth rules)
- https://stripe.com/sessions/2024/craft-and-beauty-the-business-value-of-form-in-function
- https://developer.apple.com/design/human-interface-guidelines/design-principles
- Refactoring UI (Wathan/Schoger) — via secondary summaries only; verify
  wording against the book before quoting it
- Material 3 / Polaris — via 2025 roundups; token architecture and the
  Polaris component-count cut are secondhand
