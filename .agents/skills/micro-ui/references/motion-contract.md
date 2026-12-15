# The motion contract

**Read before writing a single `transition`.** This file exists because four
rounds of visuals were rebuilt for motion reasons alone, and every one of those
rounds was preventable with a number already written down somewhere.

## The problem this solves

The old `motion-system.md` parks a timing table — entry 0.65s, stagger 0.14s,
expo-out. Those numbers are **the kit's**, measured from nothing in particular.
A client's page has its own. When arm5-kuote.html was measured properly:

| | kit's parked value | arm5's actual value |
|---|---|---|
| Ease | `[0.22, 1, 0.36, 1]` | `cubic-bezier(.16, 1, .3, 1)` — one variable, whole page |
| Stagger | 0.14s | **0.06s** |
| Reveal gesture | y-translate | **`scale(.96)` → none**, origin left top |
| Blur on reveal | 6–7px | **none** (`filter: none` on every reveal) |

Build to the kit's numbers and you get a visual that is internally consistent
and **visibly foreign to the page beside it**. That is not a taste problem; it
is a measurement problem, and it is checkable.

## The rule

**`brand.ts` holds a `motion` block, measured from THAT client's page.** Every
visual reads its ease, stagger, durations and reveal gesture from there. A
hard-coded duration anywhere in a visual is a bug.

```ts
motion: {
  ease: [0.16, 1, 0.3, 1],          // the one curve, used everywhere
  stagger: 0.06,                     // seconds between siblings
  reveal: { from: { opacity: 0, scale: 0.96 }, blurPx: 0 },
  durations: { hover: .18, colour: .18, layout: .35, morph: .5, disclosure: .45 },
  minDwellMs: 900,                   // shortest readable loading state
}
```

Measure it with `scripts/dissect-motion.js` against the client's page before
building anything. **Never copy another client's block forward** — see
`brand-adoption.md`.

## Four laws, each from a shipped defect

### 1. A phase must be at least as long as the work inside it

```
phase_ms  >=  (morph + stagger × (siblings - 1)) × 1000
```

A 650ms morph inside a 380ms phase can never complete: the next beat
interrupts it. The result reads as jitter, and no amount of easing fixes it.
*This is what made the "faster" loop worse than the slow one.*

### 2. A loading state must dwell long enough to be read

Below `minDwellMs` (~900ms) a skeleton is a flicker. The reader sees the swap,
not the work — so the visual stops demonstrating anything. **A skeleton that
nobody can read is worse than no skeleton**, because it costs a beat and
delivers nothing.

### 3. Never swap content without a transition on the swap itself

Animating a row's opacity while its *contents* hard-cut from skeleton to text
is the single most common cause of "it looks abrupt". The fade is real; the
content underneath it is not fading at all.

Cross-fade instead: render both states, absolutely positioned inside a
**fixed-height** line, and let them overlap.

### 4. The visual's height must be identical at every phase

A skeleton bar, a line of text, and a value-plus-chip are three different
heights. Across five rows they compound into a card that grows through its
loop and relayouts the page under the reader. Reserve the line.

## Reduced motion

`useLoop` pins `phase` to the last beat. Anything whose correct value arrives
after the first render must be **rendered conditionally, never faded in** — the
template's global `animation: none !important` freezes framer mid-update, so a
faded-in element stays invisible forever.

**And never branch the DOM on `useReducedMotion()` directly.** It returns
`null` on the server and resolves on the client, so the first render disagrees
with SSR and React throws a hydration error. Gate it behind a mounted flag:

```ts
const prefersReduced = useReducedMotion();
const [mounted, setMounted] = useState(false);
useEffect(() => setMounted(true), []);
const reduce = mounted && !!prefersReduced;
```

*This exact bug shipped twice in one session — once in `useLoop`, once in
`FieldRow`.*

## Proving it

`scripts/check-motion.js` enforces all of the above against the built bench and
prints a **motion report** — the beats, morph, stagger and tween counts the
build actually used — so the numbers can be compared with the client's page
before anyone looks at the result.

Each visual publishes its own facts from a **plain module** (not the
`"use client"` component — a Server Component importing a data export from a
client module gets a reference proxy, not the object), and the bench renders
them as `data-*` attributes:

```
data-beats · data-morph · data-stagger · data-siblings · data-min-dwell
```

A check that has never failed is unproven. After adding one, break the thing it
guards and confirm it fails with a message that names the fix.
