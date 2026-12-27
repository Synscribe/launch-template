# shireintelligence.com — measured 2026-12-09

Headless 1440×900, computed styles. Raw: `shireintelligence-com.json`. **The
client's own live site** (Framer), measured as the baseline the rebrand to
An earlier project replaces. All 18 sitemap routes also read for content.

| Thing | Measured |
|---|---|
| Ground | **`rgb(247,246,243)`** — warm bone, the only non-white ground in the restaurant-software scan |
| Display | Plus Jakarta Sans 96px / w600 / **−4.32px** = **−0.045em**, white over a dark hero |
| H1 | "Run every shift" |
| Families | Plus Jakarta Sans **496** · sans-serif 145 · Times 10 — 76% dominance |
| Weights | **seven**: 400 ×392 · 600 ×95 · 500 ×58 · 700 ×46 · 800 ×30 · **650 ×26** · **750 ×4** |
| Sizes | **12px ×340** dominant · 15px ×48 · 16px ×38 · 13px ×36 · 24px ×23 · 22.32px ×20 · 17.28px ×19 |
| Surfaces | **five radii on one page** — 30 · 14 · 32 · 24 · 24 |
| Frost | `blur(25px) saturate(1.15)` on the r30 surface, `blur(12px)` on an r24 at `rgba(255,255,255,.78)` |
| Shadows | two-layer on the frosted header (`0 34px 90px` at .28 + a 1px white rim); single-layer elsewhere (`0 20px 60px` .34; `0 28px 80px` .14; `0 22px 55px` .13) |
| Motion | sticky 2 · will-change 31 · scroll reveal 2 of 104 |
| Loops | `shire-logo-marquee 20s linear` |

**What it teaches — and what the rebuild must fix.** The instincts are good: a
warm bone ground where the whole category is white, a genuinely frosted header,
two-layer shadow on it. The execution is where it falls down, measurably:
**seven weights including two variable mid-stops (650, 750)**, **five radii on
one page**, and a **12px dominant body size** (340 nodes) — the page's most
common text is its smallest. `library.md`'s peer-radius law and the
dominance law are both broken here, and both are cheap to fix.

Content findings from the 18-route read (for `brand/intake.md`): no POS
integration is named anywhere; Toast and Square appear only on `/benefits`, as a
processing-rate savings slider (Toast 3.34%, Square 2.85%, "Other POS" 3.47%);
six routes carry under 150 words (`/features/pos` 118, `/features/kds` 121,
`/features/vision` 142, `/features/owner-app` 169, `/insights` 136,
`/contact-us` 115) against `/shire-agent` at 1493 and `/insights/menu-analytics`
at 2626.
