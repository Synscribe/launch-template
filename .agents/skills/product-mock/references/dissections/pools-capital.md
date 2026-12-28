# pools.capital — dissected 2026-12-10

AI platform for private-capital firms. A SaaS site that carries its hero on
PHOTOGRAPHY + an oversized serif, not on a dashboard screenshot. Measured live
with dissect-site.sh. Composition banked 2026-12-10: pools-capital.comp.json — 11 sections, 11 distinct shapes, 9% dominant, columns 1→18, sequence c1Cm2 c1Cr6+h c3Cr4vm3+ c3Cr4hm3+ c18Rr6+h c1Rr4v c2R c2Cr3vm2 c4Cr5h c1Rr6+v c4Cr6+v.

- Ground rgb(246,245,241) warm paper. H1 "Season Serif" 103.68px w400,
  letter-spacing -2.592px (-0.025em), line-height 1.0, WHITE — display serif
  over a photo. Fallback stack includes Marcellus (loaded ×2).
- Body: STK Bureau Sans (custom) 16px ×413; weights almost all 400 (×920).
- Inks: rgb(18,20,23) ×492, rgb(106,103,95) ×139; white over imagery in
  .86/.62/.55 alpha steps; one green rgb(47,122,82) ×4.
- Hero photo moves: `heroZoom` settles to scale(1); `heroDrift` scale
  1→1.08 — a slow drift, not a parallax.
- Reveal grammar: `appear` = opacity .01→1 + translateY(18px)→0; transitions
  1s / 0.25–0.35s on cubic-bezier(0.2,0.7,0.1,1) — one easing everywhere.
- Rhythm is punctuated, not even: 56/64, 160/180, 180/180, 120/120, 0s between.
