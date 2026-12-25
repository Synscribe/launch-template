# Text animations — the Spell UI set

Source: [spell.sh](https://spell.sh/docs), repo `xxtomm/spell-ui`, **MIT**. A shadcn registry
of React components. Read on 22 Dec 2026: the ten under "Text Animations".

**What was and was not checked.** The numbers below are **declared in the component
source**, not measured: every demo had finished playing before the first frame could be
captured, so only the end states were seen. Before one ships on a client site, time it on
that page (`micro-ui/references/motion-contract.md`).

The Annnimate bench (`artifacts/annnimate-bench/`) already covers three text effects in
GSAP: `text-reveal`, `dual-scramble`, `rotating-words`. Use those on a GSAP page and these
on a page that already runs framer-motion. Do not load both for one headline.

## The ten

| Component | What the reader sees | Declared in source | Needs |
|---|---|---|---|
| `blur-reveal` | Letters arrive one by one out of a blur, rising 10px | blur 12px → 0, y 10 → 0; stagger 0.03s ÷ `speedReveal` (1.5), so 20ms a letter | framer-motion |
| `words-stagger` | The same arrival, a word at a time | blur 10px → 0, y 10 → 0; 0.5s each, 0.1s apart, ease-out | framer-motion |
| `slide-up-text` | Words, letters or lines slide up from below a mask | 0.5s, `cubic-bezier(.625,.05,0,1)`, 0.1s apart; can start from the first, last or centre | framer-motion |
| `randomized-text` | Letters or words fade in, in a random order | 1.2s each, expo-out, each delayed 0.2s plus up to 0.23s at random | framer-motion |
| `special-text` | Text scrambles through `_!X$0-+*#` and settles | one step every 20ms (`speed`) | framer-motion (`useInView` only) |
| `highlighted-text` | A solid block slides in behind a phrase and the text inverts | spring, stiffness 300, damping 30; from left, right, top or bottom | framer-motion |
| `shimmer-text` | A band of light sweeps across the text, forever | 1.5s sweep, 1.5s rest, linear | framer-motion |
| `text-marquee` | A fixed prefix with a list rolling upward beside it | 1s per item (`speed`), linear, CSS only | none |
| `signature` | A handwritten name draws itself stroke by stroke | each stroke 0.2s after the last | framer-motion, `opentype.js`, a font file |
| `gradient-wave-text` | Bands of colour wash up through the text | canvas-free, `speed` 1 | none |

## Where each belongs on a launch page

Sections are the ten in `homepage-spine.md`. One text animation per screen is the limit: a
second one in view competes with the first.

| Place | Use | Not |
|---|---|---|
| Hero headline (01) | `blur-reveal` for a short line, `words-stagger` for a sentence, `slide-up-text` for a harder, mechanical brand | `randomized-text`: 1.4s before the headline can be read is too long for the first screen |
| Hero or section eyebrow, a label, a figure | `special-text` | — |
| One phrase inside a heading (03 problem, 05 solution) | `highlighted-text`, recoloured | Its black or white block is not a brand colour. The emphasis rule in `check-conformance` wants the brand's emphasis colour |
| A list of audiences or use cases beside a fixed phrase (01, 07) | `text-marquee` | More than about six items: at 1s each the reader never sees the end |
| A paragraph that opens a section (05, 06) | `randomized-text` or `words-stagger` | — |
| Inside a micro UI, for a "working" state | `shimmer-text` | Marketing copy. It never stops, and a loop beside body text pulls the eye off it |
| A founder's note or a testimonial sign-off (02, 08) | `signature` | Anything else. It ships a font parser for one flourish |
| Final call to action (10) | `blur-reveal` or `slide-up-text`, the same one as the hero | `gradient-wave-text` — see below |

**`gradient-wave-text` is on the avoid list.** Multi-colour gradient text reads as
AI-made, and the prime directive in `jaz-taste-and-type.md` is that a site must not. That
file names gradient meshes, not gradient text, so this is a reading of the rule and the
founder can overturn it. It is recorded here so nobody rediscovers it and thinks it was
missed.

## Installing one

`components.json` carries the registry, so:

```bash
pnpm dlx shadcn@latest add @spell/blur-reveal
```

Then fix four things before it is used. None of them is optional on this template.

1. **Change the import.** Spell imports from `motion/react` and asks for the `motion`
   package. This template's one animation dependency is `framer-motion` (same library,
   older name). Change the import to `framer-motion` and do not add `motion`.
2. **Reduced motion.** None of the ten checks `prefers-reduced-motion`. Add
   `useReducedMotion()` and render the plain text when it is true.
3. **Visible without JavaScript.** The four reveals (`blur-reveal`, `words-stagger`,
   `slide-up-text`, `randomized-text`) render at `opacity: 0` until they run. The words are
   in the HTML, so a crawler reads them, but a reader whose script failed sees an empty
   headline. Give the component a no-script fallback, or start it visible and animate only
   after it mounts.
4. **Recolour and retime from the design book.** Colours in these files are Tailwind
   defaults (`bg-black`, `text-blue-600`). Take colour, face and weight from
   `brand/style-guide.md`, and keep durations inside the client's motion contract.

Add only the one the page needs. Do not install the set.

## Also in Spell, not assessed

`logos-carousel` and `marquee` (social proof), `light-rays` and `animated-gradient`
(backgrounds), `tilt-card`, four buttons, four inputs, two spinners. Each needs the same
look before use: open the demo, read the source, then decide.
