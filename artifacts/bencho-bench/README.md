# Bencho Bench

The six Bencho mechanics rebuilt as non-operable micro-ui loops, running. Built 14 Dec 2026.

```
npm install          # once (react, react-dom, framer-motion, vite)
npm run dev          # Vite on http://127.0.0.1:3064
```

Port 3064. Not 3062 (nav library), not 3063 (annnimate bench).

Unlike the other benches (static HTML + CDN), these are framer-motion React
components, so this one runs a tiny Vite app. It imports the **real** skill
files from `.agents/skills/micro-ui/references/examples/` — nothing is copied —
so what renders here is exactly what's on disk.

## What is here

| Path | What it is |
|---|---|
| `src/main.tsx` | Mounts the six components in a grid, importing them from the skill's `examples/` dir. |
| `src/tokens.css` | Concrete values for the CSS vars the kit's `brand.ts` points at. A **bench** palette, not a client's — in a real app these live in the app's `globals.css`. |
| `src/lib/utils.ts` | The `cn` helper `_kit` imports via `@/lib/utils`. |
| `index.html` | Tailwind Play CDN (JITs the kit's arbitrary values, no build step). |
| `vite.config.ts` | Aliases `react`/`react-dom`/`framer-motion` to this dir's node_modules so the out-of-root example files resolve, and allows fs access to the repo root. |

## The six

`ToastStack` · `Odometer` · `Gauge` · `SlideConfirm` · `CompareWipe` · `CardSwap`
— see `.agents/skills/micro-ui/references/motion-patterns.md` ("added from Bencho").

## Palette

Monochrome ink on white — `src/tokens.css` matches Bencho's own measured look
(ground #fff, ink rgb(11,11,12)/rgb(23,24,26), grey tints, **no coloured
accent**). A real client swaps these tokens for its brand; the kit's role system
is unchanged.

## Motion (calmed 14 Dec 2026)

First pass read as "fast / jumpy". Measured cause and fix:

- **Hard loop resets** were the main culprit — `Gauge`/`Odometer` snapped back to
  empty/zero each cycle. Now `Gauge` *breathes* (86↔81, never empties) and
  `Odometer` climbs on a live feed (only ever upward). No remount, no snap.
- **Stiff springs → Bencho's measured curves:** decel `cubic-bezier(0.33,0.55,0.2,1)`
  for travel, gentle overshoot `(0.28,1.4,0.36,1)` for tactile landings.
- **Slower cadence** and longer holds, so each state rests.
- **No React StrictMode** — its dev double-invoke double-fired the loop timers.

## Verified 14 Dec 2026 (dev-browser, headless)

- All six render, zero console errors.
- Motion runs with `prefers-reduced-motion: no-preference`.
- `prefers-reduced-motion: reduce` holds the **composed resolved** state for each
  (86% full, CONFIRMED, 48,920 held) — not a blank, per the kit rule.

Headless Chrome defaults to `reduce`, so force `no-preference` to see motion.

This is a verification harness, not shipped UI. The components' real home is a
consuming app's visual kit, on that app's tokens.
