# Section manifest — <client>

One row per built page section. Filled during Stage 5 (`references/section-build.md`),
read by `scripts/check-section-manifest.sh` as a gate: every cell must be filled —
a blank, `TODO`, `FIXME` or `?` fails the commit. This records WHERE each section
came from and that its motion was matched, so the per-section loop can't be skipped.

Columns:
- **slot** — the homepage-spine slot (nav, hero, logos, features, social-proof, cta, footer…).
- **source** — the Details id/slug (or library: `nav-library`, `footer-library`,
  `section-motion-catalogue`, `image-prompts`, `interactive-grounds`) the section was built from.
- **scroll-kind** — `none` · `entry-reveal` · `scroll-linked` · `scroll-jack`.
- **motion-matched** — `yes` once the exact easing/duration/stagger from the source is in the
  build (not approximated); `n/a` if the section has no motion. Never blank.
- **contrast** — `AA` once every text slot passes `check-conformance.sh` contrast; never blank.

| slot | source | scroll-kind | motion-matched | contrast |
|---|---|---|---|---|
| nav | nav-library | none | n/a | AA |
| logos | interfere (section-motion-catalogue) | none | yes | AA |
| features | clarasight + trynova (section-motion-catalogue) | entry-reveal + self-loop | yes | AA |
| cta | polar (section-motion-catalogue) | entry-reveal | yes | AA |
| footer | footer-library | none | n/a | AA |

<!-- The rows above are a FILLED example (Solder-shaped). Replace with this client's
     actual sections; every slot the page builds needs a row, every cell filled. -->
