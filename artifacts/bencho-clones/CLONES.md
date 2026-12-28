# Bencho clones — token-driven component library

Faithful clones of Bencho's blocks, rebuilt from the live demos (not Bencho's
Pro source). Each is **interactive** (real website components, not loops) and
**fully token-driven**: every surface value is a CSS variable with a literal
fallback, and the brand-ish defaults chain to the harness tokens
(`--paper`, `--ink`, the page font). Font inherits the page by default.

## How to reskin for a project (the agentic bit)

Set the tokens on any ancestor — from the project's brand guide — and pass the
component's own content via props. No code change. Example:

```tsx
<div style={{ "--ck-surface": "#14151a", "--ck-ink": "#eef0f3", "--ck-accent": "#8b5cf6", "--ck-radius": "12px", "--ck-font": "Georgia, serif" }}>
  <ChecklistClone />
</div>
```

Dropped into a product-mock-built site with `--paper` / `--ink` defined, a clone
is already on-brand with **zero** overrides. Override only to deviate.

**But a token swap is NOT the whole design guide, and is not enough on its own.**
Colour / type / radius / shadow travel as tokens; a project's **ground** (treated
photography, if any), the **visual family** a feature belongs to, and its
**measured motion** do not — and those are what make a visual read as product
rather than a recoloured chip. So treat these clones as *mechanic inputs*: per
project they go through a `product-mock` design pass (which family, which ground,
motion measured from the client's page), not a drop-in with a few hex overrides.
The easing baked in here is Bencho's, not the client's — replace it with the
client's measured curve.

Motion easing is a JS array, so it can't be a CSS var — it's a prop/constant
(default = Bencho's measured decel `cubic-bezier(0.33,0.55,0.2,1)`; tactile pops
use `cubic-bezier(0.28,1.4,0.36,1)`).

## The library

| Component | File | Token prefix | Interaction |
|---|---|---|---|
| CardSwapClone | `clones/CardSwapClone.tsx` | `--cs-*` | 3D fanned deck, front card deals to the back every 4s. Content via `cards` prop; fan/tilt/ease/interval via props. (Card *art* is CSS-gradient approximation of Bencho's renders — pass real media for true fidelity.) |
| ChecklistClone | `clones/ChecklistClone.tsx` | `--ck-*` | Click a row → fills, ticks, strikes through; "Add new task" appends. |
| TodoTowerClone | `clones/TodoTowerClone.tsx` | `--tt-*` | Leaning-pill tower; click to check (strike + tick). |
| ActionNodeClone | `clones/ActionNodeClone.tsx` | `--an-*` | Workflow node card; staggered reveal, click replays, hover lifts. |
| AssigneesClone | `clones/AssigneesClone.tsx` | `--as-*` | Orb-stack pill → dropdown; select to add/remove faces magnetically. |
| CreateMenuClone | `clones/CreateMenuClone.tsx` | `--cm-*` | "+ Create" pill morphs into an option menu; outside-click / Esc closes. |
| SearchClone | `clones/SearchClone.tsx` | `--sr-*` | Lens circle expands to a field; typing filters a list, matches highlighted. |
| MagnifyingDockClone | `clones/MagnifyingDockClone.tsx` | `--md-*` | macOS-style dock; icons magnify by cursor proximity; click sets active. |
| LiquidToggleClone | `clones/LiquidToggleClone.tsx` | `--lt-*` | Switch with a gooey-metaball knob (SVG `feColorMatrix` filter, unique id per instance). Click / Space / Enter. |
| MagneticSelectClone | `clones/MagneticSelectClone.tsx` | `--ms-*` | 7-chip flower; chips magnetically follow the cursor; hover previews, click commits + glows. |
| CarouselClone | `clones/CarouselClone.tsx` | `--ca-*` | Coverflow stack; drag/swipe, tap a side card, dots, or arrow keys. |
| OneTimeCodeClone | `clones/OneTimeCodeClone.tsx` | `--ot-*` | Segmented OTP; type/paste, auto-advance, Backspace, success flash. |
| LikeClone | `clones/LikeClone.tsx` | `--lk-*` | Heart button; click pops + spark burst, count rolls (fill tokenized). |
| EmojiReactionsClone | `clones/EmojiReactionsClone.tsx` | `--er-*` | Bubble morphs into a dock-magnify emoji picker; pick drops a chip, count rolls. |
| VoiceNoteClone | `clones/VoiceNoteClone.tsx` | `--vn-*` | Hold-to-record → live waveform + timer → playback sweep (simulated audio). |
| SignatureClone | `clones/SignatureClone.tsx` | `--sg-*` | Draw a variable-width ink signature; hint hides, Clear resets. |
| TiltCardClone | `clones/TiltCardClone.tsx` | `--tl-*` | 3D card tilt toward the pointer with dual sheen; springs back on leave. |
| ImageCompareClone | `clones/ImageCompareClone.tsx` | `--ic-*` | Before/after with a draggable seam + handle (grayscale→vivid SVG scene). |
| StackedBarsClone | `clones/StackedBarsClone.tsx` | `--sb-*` | Capsule-segment bar chart; hover tooltip + breakdown, Day/Week toggle. |
| GlassBubbleClone | `clones/GlassBubbleClone.tsx` | `--gb-*` | Draggable frosted bubble refracting an orb field; fling + edge-bounce. *Reconstructed from measured styles.* |
| LabelInputClone | `clones/LabelInputClone.tsx` | `--li-*` | Notched-outline floating-label field (+ password eye). (Bencho's "Label input" is this, not a tag input.) |
| NowPlayingClone | `clones/NowPlayingClone.tsx` | `--np-*` | Music player: art, title, play/pause, scrubbable progress (simulated audio). |

Each file's header comment lists its full `--<prefix>-*` token set with defaults.

### Token sets

- `--cs-*` radius · matte · matte-pad · ring · shadow · label-bg · label-fg · font
- `--ck-*` surface · radius · ink · muted · line · accent · check · font
- `--tt-*` surface · ink · muted · line · check · radius · gap · stagger · shadow · font
- `--an-*` surface · radius · ink · muted · icon-bg · font
- `--as-*` surface · radius · pill · ink · muted · line · accent · check · rowhover · ring · font
- `--cm-*` surface · ink · muted · hover · pill · radius · shadow · blur · font
- `--sr-*` surface · ink · muted · line · accent · radius · font
- `--md-*` surface · radius · ink · muted · dot · font
- `--lt-*` off · on · knob · knob-off · radius · font
- `--ms-*` stage · chip · surface · ink · muted · shadow · glow · size · radius · font
- `--ca-*` surface · ink · font · radius · card-w · card-h · shadow · sheen · dot · dot-muted
- `--ot-*` surface · ink · ring · focus · radius · size · gap · font
- `--lk-*` surface · radius · ink · fill · burst · shadow · font
- `--er-*` surface · ink · muted · accent · radius · font
- `--vn-*` surface · radius · ink · muted · rec · on-ink · font
- `--sg-*` surface · radius · ink · font
- `--tl-*` surface · image · ink · radius · width · height · perspective · shadow-color · accent · font
- `--ic-*` surface · radius · ink · divider · handle · label-bg · label-ink · font
- `--sb-*` surface · ink · muted · radius · track · thumb · bar-w · seg-radius · seg-gap · c1…c5 · font
- `--gb-*` stage · stage-radius · stage-w · stage-h · size · fill · rim · blur · shadow · ink · font
- `--li-*` surface · radius · ink · slab · line · muted · muted-2 · font
- `--np-*` surface · radius · ink · muted · art-radius · art-a/-b/-c · track · fill · play-ink · font

## Notes

- Built monochrome ink-on-white (Bencho's own palette); colour is a token swap.
- Self-contained: each imports only `react` + `framer-motion`.
- Preview: `npm run dev` → the bench at :3064 shows each clone (+ a reskinned
  example for some) in the "Bencho UI blocks" section.
- Long-term home TBD: these live in the bench now; candidate is a standalone
  `bencho-clones` library or a `packages/ui` set.
