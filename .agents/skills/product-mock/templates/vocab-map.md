# Vocabulary map — <company>

Stage 2, **after `brand/decision-path.md` and before any direction is built.**
This is the DESIGN decision the directions execute — not paint. Read
`references/hero-strategies.md` first: a direction is a **strategy × technique ×
mood × ground (+ shader) × motion**, and three variants are genuinely different only
when they are different STRATEGIES, not one skeleton recoloured.

Gated: `stage-gate.sh` will not let Stage 2 reach the pick until this file is filled.
Order is linear — decision-path → **this** → directions → pick.

## 1. The ground — image or non-image (decide FIRST)

- **Decision:** `<IMAGE | NON-IMAGE>` → `ground: <photo | treated-photo | illustration | 3D | canvas | null>`
- **Why, from decision-path:** `<is the image the story — worth the one character
  spend — or does the character come from type/structure, making a photo generic
  stock that wastes it?>`
- Source: `decision-path.md` §"what the devices must do" + `jaz-taste-and-type.md`
  rule 10. If IMAGE → prompt per `image-prompts.md` (Stage 3); if a SHADER
  (halftone/dither/duotone/dot-grid) → it is BUILT live (CSS/canvas), so it can be
  shown near-real at the pick; if interactive → `interactive-grounds.md`.

## 2. The directions — one STRATEGY each (spread them, don't reskin)

Pick 3–5, **each a different hero strategy** from `hero-strategies.md`
(photo-led · illustration-led · 3D/object-led · product/UI-led · story-led ·
built-signature). Name its vocabulary (technique × mood), its ground/shader, how its
motion/story works, and which device line (from decision-path) it carries.

| Dir | Strategy | Vocabulary (technique × mood) | Ground / shader | Motion / storytelling | Device line it carries |
|---|---|---|---|---|---|
| A | `<e.g. photo-led>` | `<e.g. cinematic photography × premium-institutional>` | `<image, generated>` | `<static, or beats: reality → map → structure>` | `<line>` |
| B | `<e.g. built-signature>` | `<e.g. tenebrism × technical>` | `<null, built>` | `<ambient loop + hover>` | `<line>` |
| C | `<e.g. shader-led>` | `<e.g. halftone-duotone × bold editorial>` | `<image + halftone, built shader>` | `<entry-reveal>` | `<line>` |

**Every hero must pass the three tests** (`hero-strategies.md`): meaningful to the
ICP (shows the value, e.g. an org tree not an abstract field), realised (a built
signature or a reference-backed image slot, never plain-ground+layout), and alive
(ambient-animated by default, in a theme — not a flat panel, not hover-gated).

## 3. At the pick — the proxy, and the winner's build

Per `hero-strategies.md`, each direction is shown at the pick as a cheap proxy; only
the winner is generated/built. State each here:

| Dir | Pick proxy | Winner build |
|---|---|---|
| A | `<reference tile + labelled slot + prompt>` | `<generate image → drop in>` |
| B | `<live prototype>` | `<polish>` |
| C | `<shader built over placeholder>` | `<swap in generated image>` |

## 4. What this forbids

- `<the anti-reference's look, from the competitor scan — so no direction drifts into
  a reskin of it (e.g. "not plek's generic analytics template")>`
- "Non-image + plain ground + a layout" — that is the reskin this file stops. If the
  ground is `null`, the character still lands on a named craft that MEANS something.
