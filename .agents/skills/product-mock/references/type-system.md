# The font roster — the only typefaces the harness uses

Never pick a font outside this list (founder, 22 Dec 2026 — stop ad-libbing faces
like Fraunces / Space Grotesk / Newsreader). Two defaults + a small curated set of
alternates. The **tracking curve and weight law live in `jaz-taste-and-type.md`**;
this file names WHICH faces are allowed and each one's rule.

## Defaults (house faces — use unless the brand needs a different character)

- **Inter** (sans · body/UI) — the measured **kuote settings** from
  `jaz-taste-and-type.md`: display ~60px −0.032em w400; body ~20px −0.019em w300.
  Don't re-pick the numbers — reuse that curve.
- **Petrona** (serif · display) — **folkfold's serif**: display ~62px −0.061em w300;
  heading ~36px −0.04em w300; sub ~22px −0.025em w300–400.

Both on Google Fonts (load the variable font the SAME way the pick does — opsz gotcha).
Default pairing = **Petrona + Inter**.

## Alternate serifs (pick ONE when the brand wants a different serif)

| Face | Rule | Character | Loading |
|---|---|---|---|
| **Goudy Bookletter 1911** | letter-spacing −3px base | classic / literary | Google Fonts |
| **Superior Serif** | weight **400 only**, reduced tracking | refined / editorial | self-host (bestfreefonts) |

## Alternate sans (pick ONE)

| Face | Rule | Character | Loading |
|---|---|---|---|
| **Instrument Sans** | — | clean, lightly characterful | Google Fonts |
| **Host Grotesk** | kerning −3 | modern grotesk | Google Fonts |
| **Open Sauce** | weights **300/400 only**, kerning −3 | soft / friendly | self-host |
| **Giphurs** | kerning −3 | geometric | self-host |

## Techy / mono

| Face | Rule | Character | Loading |
|---|---|---|---|
| **Departure Mono** | kerning −3 | pixel / terminal — data/dev vibes + mono labels | self-host |

## Rules (all faces)

- **Two faces per site**: one serif + one sans. Default = Petrona + Inter. Add
  **Departure Mono** only when the brand is techy / needs a mono.
- **Weight 300–400 only, no bold** (`jaz-taste-and-type.md`). Face exceptions:
  Superior Serif 400-only; Open Sauce 300/400-only.
- **Tracking tightens with size** (the kuote curve). The **−3px / −3 kerning**
  values are the DISPLAY/base tracking for those faces; still dial each face's own
  tracking to match visually at each size, and **bank the dialed tracking in the
  bible**.
- **Loading**: Google-Fonts faces (Inter, Petrona, Instrument Sans, Host Grotesk,
  Goudy Bookletter 1911) load via the Google Fonts stylesheet. Self-host faces
  (Superior Serif, Open Sauce, Giphurs, Departure Mono) need the actual font files
  via `@font-face` — in an artifact, upload them as assets (external stylesheets
  only load from Google Fonts). Sources: bestfreefonts.com.
- **Style tiles must show the ACTUAL chosen faces** at real sizes, never generic
  defaults.

Founder-supplied sources (22 Dec 2026): Superior Serif, Goudy Bookletter, Host
Grotesk, Open Sauce, Giphurs, Departure Mono — bestfreefonts.com.
