# bencho-clones

A token-driven component library: **22 faithful clones of Bencho's UI blocks**
(`bencho.dev/blocks`), rebuilt from the live demos as self-contained React +
framer-motion components. Each is interactive and reskins per project by
overriding CSS tokens — nothing is copied from Bencho's (Pro-gated) source.

```
components/   the 23 clones (one file each, default export)
index.ts      barrel — `import { ChecklistClone } from "bencho-clones"`
CLONES.md     the token contract: every component's --prefix-* set + interaction
```

## Use

Each component imports only `react` + `framer-motion` and is self-contained.
Drop one in; it inherits the page font and, where sensible, the brand tokens
`--paper` / `--ink` by default. To reskin, set the component's `--<prefix>-*`
tokens on any ancestor (from the brand guide) — see `CLONES.md`.

**A token swap is not the whole design guide.** Ground, visual family and
measured motion don't travel as tokens — treat these as mechanic inputs that
go through a `product-mock` design pass per project, not a hex-only drop-in.
`CLONES.md` has the full caveat.

```tsx
import { ChecklistClone } from "../bencho-clones";

<div style={{ "--ck-surface": "#14151a", "--ck-ink": "#eef0f3", "--ck-accent": "#8b5cf6" }}>
  <ChecklistClone />
</div>
```

## Preview

`../bencho-bench` renders every clone (plus reskinned examples) — `npm run dev`
there, open :3064. The bench imports these components directly.

## Fidelity notes

- Measured off each live demo (sizes, radii, gradients, filters copied verbatim),
  built monochrome-on-white (Bencho's own palette); colour is a token.
- **Card swap**'s geometry is faithful but its card *art* is a CSS-gradient
  approximation of Bencho's rendered images — pass real media via the `cards` prop
  for true fidelity.
- **Glass bubble** was reconstructed from measured styles (its orb field wouldn't
  render under headless capture), so it matches the measured facts but wasn't
  pixel-compared to the live render.

## Status

Preview/reference quality. Not yet a published package — promote to `packages/ui`
when it earns a second consumer. Long-tail Bencho blocks (toast-stack,
rolling-counter, context-meter, step-player, slide-confirm — which overlap the
micro-ui loops — plus niche effects) are not cloned here.
