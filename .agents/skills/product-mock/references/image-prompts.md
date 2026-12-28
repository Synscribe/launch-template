# Asking the founder for an image

**Standing rule (founder, 4 Dec 2026): whenever the build needs an image you are
not generating yourself, tell the user to generate it with GPT and hand them the
exact prompt** — paste-ready, filled in, Technical block verbatim. Never describe
the image you wish existed, never leave the generator unnamed, never make the
user write the prompt. (Midjourney or Higgsfield are fine if the user prefers;
GPT is the default ask.) Get the files back and measure them before anything
goes near the page.

This is already how kuote's grounds were made — the filenames are the prompts
(`Misty English Meadows and Farmhouse`, `Ivory Daisies in a Sage Meadow`). This
file turns that into a repeatable step.

## The loop

1. Fill the template below from the chosen direction and give it to the user.
2. Ask for **three or four variations**, not one. The pick is cheap, the
   generation is not, and you want a bake-off here too.
3. They paste the files back.
4. Run `scripts/check-ground.py <file>` on every one.
5. Keep the one that reaches AA with the **lightest scrim**. A ground you have to
   bury under 60% paper was the wrong image — that is not a scrim problem.
6. Put the winner's measured scrim in `brand.ts` under `ground.scrim`.

## The template

Fill the slots. Everything after "Technical" is non-negotiable and should be
pasted verbatim — those lines are what make the output usable rather than merely
pretty.

```
A [TECHNIQUE or REFERENCE from style-vocabulary.md] photograph of
[SUBJECT: a place or surface, never a product or a person].

Mood: [one or two words from the chosen direction].
Palette: [the measured temperature — e.g. "warm, desaturated, ivory and sage,
nothing saturated"]. Light: [a quiet but real direction — e.g. "soft
late-afternoon light from one side, gentle long shadows"; avoid both a flat
sourceless haze and dramatic god-rays].

Technical:
- Wide landscape, 16:9, at least 1800px wide.
- No text, no lettering, no watermark, no logo, no signage of any kind.
- No people, no faces, no animals in the foreground.
- ONE quiet focal event — a light break in the cloud, a far boat, a headland, a
  lit surface — placed OUT of the text zone (the per-job line below says where the
  text sits). It is a painting with a point of view, not an even wash.
- Keep ONLY the text zone low-contrast and free of fine detail; everywhere else
  carries real structure — varied cloud/tone, depth, believable brushwork.
- Genuine tonal range from deep shadow to lit highlight — avoid a dead, uniform
  mid-tone or an even all-over haze.
- Muted in colour, not in contrast. No vivid/neon colour, no HDR look, no heavy
  vignette.
```

**Why the focal event is required, not forbidden (24 Dec).** The old template said
"no single focal subject, even and calm, nothing should pull the eye, middle band
free of detail." Those lines convert an *illustration* ground into an *atmospheric
wash* — the weakest, subject-less family on the art-board shelf (only one example,
flagged as the thin end). Every working illustration ground on the shelf
(carbonenewyork's figure, corridor's dusk meadow + barrel, trajectory's charting
pen, the Kensett seascapes) has a clear focal subject or incident — kept off the
text side, never absent. The shared pattern is *subject on one side, headline on
the other, depth giving it life*. Build to that, not to fog. (The file already
recorded the symptom: the "nearly featureless" candidate below is what the old
lines produced.)

### Add one line per job

| The image is for | Add |
|---|---|
| A page ground behind headings | "The upper third should be the calmest part of the frame." |
| A ground inside a frame beside UI | "Shot from a distance — it will be cropped to a narrow vertical panel." |
| A texture, not a place | "Flat-on, evenly lit, tiling-friendly, no perspective, no horizon." |
| Several variations of ONE ground (bake-off for a single slot) | "Keep the light, season, palette and time of day identical across all four — I'm picking the best take on the same scene." |
| Grounds for DIFFERENT sections of one page | "Same painterly hand and palette across all of them, but a DIFFERENT scene and mood in each — they punctuate the page, don't repeat one image." |

### Grounds across a page vary — one hand, different scenes (24 Dec)

A multi-section page that reuses one ground, or four near-identical generations,
reads as the same image repeated — static, not dynamic. The references that use
painted or treated grounds (littlebird, duna, corridor, adaline) do the opposite:
ONE painterly style and palette (the brand constant), a DIFFERENT scene and mood
at each occurrence, full-bleed grounds alternating with clean paper/product
sections. So generate per-section grounds as *theme and variation*, never one
ground cloned. (Bake-off variations for a single slot are the exception — those
stay the same scene; see the job table.)

## Worked example — kuote (predates the 24 Dec fix — note the flattening lines)

The direction was **Wabi-Sabi × Utilitarian**, temperature warm, and the ground
had to carry 10px labels. That produced:

```
A soft-focus photograph of misty English meadows with a distant farmhouse.

Mood: quiet, pastoral, unhurried.
Palette: warm, desaturated — ivory, sage, pale ochre; nothing saturated.
Light: overcast, diffuse, early morning haze, no hard shadows.

Technical:
- Wide landscape, 16:9, at least 1800px wide.
- No text, no lettering, no watermark, no logo, no signage of any kind.
- No people, no faces, no animals in the foreground.
- No single bright focal subject. The composition should be even and calm —
  this sits BEHIND text, so nothing should pull the eye.
- Keep the middle band of the frame low-contrast and free of fine detail.
- Soft, slightly hazy. Avoid high-frequency texture and strong tonal jumps.
- Muted throughout. No vivid colour, no HDR look, no heavy vignette.
```

Four came back. Measured:

| Candidate | Scrim to reach AA | Verdict |
|---|---|---|
| ivory-daisies | 10% | lightest, but nearly featureless |
| italian-lake | 14% | good |
| **english-meadows** | **17%** | **chosen** — most character for the scrim it costs |
| tuscan-hills | 15% | good, warmer |

The founder picked by eye from a live page; the measurements said all four were
viable, which is the right division of labour. **The tool rejects; the human
chooses.**

## What the check does and does not tell you

`check-ground.py` answers **"can text sit on this?"** — luminance spread in the
text band, high-frequency detail, and the lightest scrim that reaches 4.5:1.

It does **not** answer "is this the right image". A pale UI screenshot scores
GOOD on every measure and would be absurd as a ground. Suitability comes from
the prompt and the human; legibility comes from the check. Do not confuse them.

## Rules that save a round trip

- **Never ask for text in the image.** Generators cannot spell, and any lettering
  dates the asset and blocks translation. All type is live DOM.
- **Never ask for a product, UI, or dashboard.** Those are `micro-ui`'s job and a
  generated one will be subtly wrong in a way reviewers cannot unsee.
- **Never ask for a person's face** for a real company unless the user confirms
  they have rights to a real photograph of a real person.
- **Ask for more frame than you need.** A 16:9 image can be cropped to a vertical
  panel; a vertical one cannot be widened.
- **Below ~200px square a photograph stops reading as a place** and becomes a
  coloured smear. If the slot is smaller than that, use no ground at all.
