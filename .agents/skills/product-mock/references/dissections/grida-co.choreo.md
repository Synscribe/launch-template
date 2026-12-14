# grida.co — choreography

Measured 3 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`grida-co.choreo.json`. Build in `grida-co.md`. Then walked end to end in
headless Chrome at 1440×900 — eight screenshots and four probes, including a
22-stop pin map and a read of the motion control.

**13.6 screens (12219px). 259 layers tagged, 210 move. Window-scrolled.**

The build dissection already called grida "the counter-example: the one measured
site that does animate content on scroll, and does it well." The choreography
pass says how: **three held acts, each 1.8–2.4 screens, each a different kind of
held frame.**

## Three acts, mapped by watching the stickies reach top:0

```
                                     offsetHeight / parent    top:0 window        run
div.canvas-journey-module__stage          900 in 2565      y 1636 → 3229      1665px  1.9 screens
div.fx-world-section-module__stage        900 in 2520      y 5400 → 7020      1620px  1.8 screens
div.models-section-module__stage          900 in 3060      y 7800 → 9960      2160px  2.4 screens
div.fx-section-module__stage              500 in  647      never reaches 0     147px  — not an act
```

Three 900px stages pinned back to back, 1.9 / 1.8 / 2.4 screens. Nothing is
longer than 2.4, nothing shorter than 1.8. Compare skydive's 2.0 / 2.4 / 2.8 /
7.4 — grida refuses the long one and gets four narrative beats out of three
short pins instead.

The fourth sticky in the list is a 500px element in a 647px parent: 147px of
run, which never pins. Drop it.

## Act 1 — the editor is the frame, and selection chrome is the device

```
y 1260   a canvas window: breadcrumb "Form study / Exploration 01", label "Canvas",
         two artboards (a type specimen "Aa — Good things take shape.", an orange
         ribbon render) with a BLUE SELECTION RECTANGLE and four corner handles
         drawn around the words "In good form."
y 2520   grey canvas ground, FIVE plates of one illustration offset from each
         other, EACH inside its own selection frame with corner handles
y 3360   near-black field, "GRIDA FX / Worlds start here." alone
```

The mover list names the parts:

```
canvas-journey-module__layerSelection   ×5   fade 0→1
canvas-journey-module__worldLayer       ×5
canvas-journey-module__worldArtwork          rotate 5°
canvas-journey-module__worldShade            fade 0→1
canvas-journey-module__worldTitle            fade 0→1
canvas-journey-module__previewEnter   0.52s cubic-bezier(0.22, 1, 0.36, 1)
```

**`layerSelection` is a real element that fades 0→1 with the scrub.** That is the
mechanism: the product's own selection UI — marching rectangle, four square
handles — is used as the device frame for the feature visual. The viewer is not
shown a render of the artwork, they are shown the *file*, mid-selection, and the
scroll closes the five offset plates into one picture. Then the selection chrome
fades out and the picture goes full-bleed under `Worlds start here.`

The whole argument (what you make in the tool becomes the world) is carried by
that convergence. No copy explains it. There is no body paragraph in the act.

## Act 2 — a held frame with its beats named underneath

"Build a world. Layer by layer." holds one output frame for 1.8 screens while a
four-stop strip underneath names what is in it (frame dimensions below are read
off the 1440×900 captures, not from computed style):

```
Artwork — Seams — Depth — Loop        (active stop set in white, the rest grey)

at "Depth":   source artwork ~312×175 ──── f(x) ──── an exploded 5-plate stack,
              plates fanned down-right, with the layer names listed at the right
              edge: Sky · Hills · Trees · Ground · Foreground
at "Loop":    the same artwork, composited, ~864×485, with a motion control
```

The heading, sub and strip never move. Only the payload inside the frame changes.
This is skydive's content-swap-inside-a-held-frame, but with the cycle **named as
a tab strip** rather than as chips — so the viewer can see how many beats are
left, which is what makes 1.8 screens of holding tolerable.

A second version of the same idea appears as a node graph at `y 4620`:

```
[ thumbnail ]────○  [ dark settings node ]  ○────[ output thumbnail ]
 "5 layers connected"  "Preserve transparency"     "5 layers · Seamless repeat" ✓
                       "Layers → Looping background" ✓
```

Both ends state the **same number** — `5 layers` in, `5 layers` out. Two panels
agreeing on one fact, the way skydive's four panels all agree on 38%.

## The parallax ladder, written inline and exact

The looping background is five plates, and the depth ramp is not a feel — it is
arithmetic:

```
inline on each div.fx-section-module__gameLayer:

  sky.webp         animation-duration: 875s                 z-index 0
  hills.webp       animation-duration: 318.1818181818182s   z-index 1
  trees.webp       animation-duration: 155.55555555555554s  z-index 2
  ground.webp      animation-duration: 93.33333333333333s   z-index 3
  foreground.webp  animation-duration: 70s                  z-index 4

  --tile-width: 177.77777777777777cqh      (= 16/9 × 100cqh — one 16:9 tile,
                                              sized in container-query height)
  animation: game-pan, linear, infinite
```

Solve it and the ladder falls out exactly:

```
875      = 70 / 0.08       depth  8%
318.1818 = 70 / 0.22       depth 22%
155.5556 = 70 / 0.45       depth 45%
 93.3333 = 70 / 0.75       depth 75%
 70      = 70 / 1.00       depth 100%
```

**One 70s base period and a five-stop depth ladder of 8 / 22 / 45 / 75 / 100 %.**
The front plate crosses in 70 seconds; the sky takes 14½ minutes. Copy those five
numbers, not the durations.

The page documents its own choreography in ARIA, which is worth noting on its own:

```
aria-label="A seamless five-layer Wind Garden background scrolling at different depths"
aria-label="Game studios example: Your layers, Make it loop, Looping world"
data-workflow-node="output"
```

## Act 3 — one object type at a descending scale, labelled only at the focus

The models stream, measured at one depth inside the 2.4-screen pin:

```
figure (natural size, every card)   400 × 580
rendered card                scale        label
  focal ~390×541 (from the capture; its scale fell outside the probe's window)
                                          "Gemini Omni 1.1"  + provider glyph
  236×328                    0.6557       (figure holds "Recraft V4.1")
  150×209                    0.4175       (figure holds "Flux 2 Pro")
  107×149                    0.2982       (figure holds "Gemini 3 Pro Image")
   75×105                    0.2092       (figure holds "Seedream 5.0 Pro")
   70× 97                    0.1945       (figure holds "Tripo H3.1")

each figure also carries its own translateX:  715px / 990px / 1235px / 1725px / 1970px
```

Every card is authored at the same 400×580 and scaled by a continuous function of
its distance from the focal slot — it is a scale *field*, not five discrete
sizes. The translateX is written per figure by JS, which is why the choreo pass
tagged 210 of 259 layers as moving: almost everything in the three stages is a
JS-driven resize, not a CSS transition.

Visually: the focal card is a full-colour generated image; the rest descend to
70px wide and run off the right edge. **Only the focal card's label and
provider mark are legible** — a deliberate illegibility that costs nothing,
because the ramp itself says "and many more."

## The motion control — declared, not confirmed

```
button            "Pause motion"  →  label flips to "Play motion" on click
input[type=range] min 0.25  max 1.75  step 0.25   (7 stops, default 1)
                  data-world-speed  aria-label="Scene motion speed"
```

After clicking the button, all five `gameLayer` animations still read
`animation-play-state: running`, and after setting the slider to 0.25 and 1.75
with dispatched `input`/`change` events, every `animation-duration` stayed at its
original value. **So I could not confirm that either control reaches the panning
layers.** Either the controls drive something else (a `<canvas>` or a JS ticker on
the same stage) or my synthetic events did not land. Recorded as not measured.

## Not much else moves

Outside the three stages the page is almost static — the build dissection's
`arrive 0.65s cubic-bezier(0.22, 1, 0.36, 1)`, one iteration, with the three flow
nodes starting at **24 / 42 / 60px below rest** at `opacity 1`. Staggered by
*distance*, never by opacity. The grid and `worldShade` are the only elements that
use opacity at all, and `fx-section__grid` only goes `0.5 → 1`.

```
frost: none
```

## Worth stealing

- **Three short pins beat one long one.** 1.9 / 1.8 / 2.4 screens, back to back,
  carrying four beats. Nothing here holds for 7 screens.
- **Use the product's own selection chrome as the device frame.** A marching
  rectangle with four corner handles around the feature visual says "this is a
  file in the tool" more cheaply than any browser mock, and it can fade 0→1 with
  the scrub so it gets out of the way at the end.
- **Name the beats under a held frame.** `Artwork — Seams — Depth — Loop` with the
  active one in white makes a 1.8-screen hold legible as progress.
- **The parallax ladder: 8 / 22 / 45 / 75 / 100 % of one base period.** Measured,
  reusable, and `--tile-width: 177.78cqh` sizes the seamless tile off the
  container rather than the viewport.
- **A scale field, not sizes.** Author every card at one size and scale by
  distance from focus; label the focus only.
- **Two panels stating the same number.** `5 layers connected` → `5 layers ·
  Seamless repeat`. The visual proves the claim.
- Put the choreography in `aria-label`. It is the only site in this set that
  describes its own motion to a screen reader, and it is also free documentation.
