# skydive.com — choreography

Measured 1 Dec 2026 with `scripts/choreograph-site.sh`; numbers in
`skydive-com.choreo.json`. Build in `skydive-com.json`.

**21.3 screens (19171px). 356 layers tagged, 69 move.**

**It does not scroll the window.** `body` is locked to 100vh and the page scrolls
an inner `DIV.scrollbar-hidden.h-full` (900 tall, 19171 of content). Any probe
calling `window.scrollTo` measures nothing here — the first run of this script
reported `0px` of scroll and one mover.

## Four acts, and one of them is enormous

```
div.h-screen.min-h-[520px]   1800px   2.0 screens
div.sticky.top-0             2120px   2.4 screens
div.sticky.top-0             2520px   2.8 screens
div.sticky.top-0             6660px   7.4 screens   <-- the feature act
```

Three acts sit in the 2–3 screen band that every site here agrees on. The fourth
runs **7.4 screens** — that is the one carrying feature after feature through a
single held frame, which is why the phone never seems to leave.

## The zoom has an off-centre origin

```
div.pointer-events-auto.origin-[50%_12%]
    scale 0.62 -> 1.00   fade 0 -> 1   moveY 270px
    scroll-linked, inside section.relative.h-[480vh]
```

`transform-origin: 50% 12%`. The zoom pulls toward a point **12% down from the
top** — the device's screen, not the device's centre. That is the whole trick in
the thing that reads as "it focuses on one feature at a time": as it grows from
0.62, the screen content stays put while the chassis grows away off the bottom
of the frame.

The section is `h-[480vh]` — 4.8 screens of scroll driving one zoom.

Confirmed by measurement, not inference: the layer's `offsetWidth` is
**1440×4320 at every scroll position**. Nothing resizes. It is a pure transform,
which is why it stays smooth over 4.8 screens.

## Everything else is opacity

After the zoom, the mover list is almost entirely `fade 0→1` with small travel:

```
p.z-banner            fade 0->1   moveY 44px
div.relative.flex     fade 0->1   moveY 24px    one-shot
div.flex.flex-col     fade 0->1                 (x many)
div.absolute.inset-0  fade 0->1                 (x3, the stacked device layers)
```

Travel is **24–44px**, never more. The site's build dissection agrees: `opacity
0.18s linear` appears **158 times**. The whole feel is one long held frame with
things fading in and out of it at 18/100ths of a second.

## Frost

```
blur(12px) | bg rgba(255,255,255,.45) | border 1px rgba(255,255,255,.65)
           | radius 22px | no shadow
```

A white 45% panel with a brighter 65% hairline and **no shadow at all** — it
separates by edge and blur rather than by casting.

## Worth stealing

- Put `transform-origin` where the *content* is, not at the centre of the box.
- A long act (7.4 screens) works when the frame is held and only the contents
  change; the held thing is what stops it feeling long.
- Big motion = one transform. Everything else = opacity at 0.18s, travel ≤ 44px.
- Always check what actually scrolls before measuring a page.

---

# Addendum — watched end to end in real Chrome (3 Dec 2026)

The 1 Dec pass measured the acts but tagged layers by CSS class, and so **missed
the hero's 14 animated tiles entirely** — their transforms are written inline by
JS every frame. Everything below comes from scrolling the whole 17,658px by hand
and looking. Anything a class-tagging probe can't see has to be watched.

## One primitive, three payloads

The ring is not a hero decoration, it is the page's load-bearing shape, and it
returns with a different payload at each narrative beat:

| act | centre | on the ring | ring style | overflow |
|---|---|---|---|---|
| hero | the headline + CTA | 14 agent portraits | invisible | — |
| integrations | one agent portrait | tool logos (GitHub, Drive, …) | dashed hairline | app panels orbiting outside |
| team | the Skydive mark | agent portraits **and** tool logos mixed | dashed hairline | a **`+300`** chip, sitting on the ring as a member |

That recurrence is most of why the page reads as woven rather than as a stack of
sections. The reusable unit is **the ring**, not "sixteen puppets" — payload,
centre, ring style and overflow token are all parameters.

## The hero ring opens to make room for the text

```
scroll 0      14 tiles, exact ring, r = 260px, all scale 1, orbiting 5.14 deg/s
scroll ~420   ring breaks open; tiles push outward, pick up varied scale
              and an opacity ladder (1 / 0.95 / 0.8 / 0.4); paragraph begins to fade up
scroll ~760   tiles are at the frame edges, a clear reading CORRIDOR down the
              middle; the paragraph reveals WORD BY WORD, scrubbed to scroll
              ("learn how you" dark while "r team works." is still grey)
scroll ~1100+ parked off-frame; values stop changing
```

Mean tile radius goes 330 → 896px and the spread 437 → 1548px, so they are not
just fading — they are **getting out of the way**. 22 tile elements exist in the
DOM; 14 are in the ring at rest.

## Content swap inside a held frame

"Chat anywhere" holds **one phone** and cycles what is inside it:

```
iMessage   blue bubbles, "Emma, can you take the support queue this week?"
Slack      channel header "support - 34 members - 2 tabs", Emma tagged APP,
           reactions (check 2, party 3), a human reply "amazing work"
Email      lock-screen style recap
```

The three chips under the heading — iMessage / Slack / Email — **name the cycle**.
The heading, chips, and body copy never move. Only the payload changes.

## Panel accretion, and panels that agree with each other

"Every agent has their own computer" / "Agents that learn as you work with them"
builds a composite by bringing in one surface at a time, each from a different
corner, dimming the ones already there:

```
1  chat card (centre)              Emma / Support agent, a request, a reply
2  file browser (bottom-right)     ticket-logs, refunds.pdf, open-tickets.csv,
                                   handoff.txt, screenshot.png, feedback.pdf ...
3  terminal (bottom-left)          emma:~/support $ python triage.py --since 7d
                                   parsed 1,284 tickets - 6 categories
                                   top driver billing (38%)
4  memory panel (top-right)        EMMA'S MEMORY
```

The strongest detail on the page: the user types *"Three bullets max, and loop
Dana in on anything billing"*, the agent replies *"Billing is 38% of last week, so
Dana has the thread"*, the terminal prints `top driver billing (38%)`, and the
memory panel then lists **"Summaries: three bullets max `NEW`"** and **"Loop in
Dana on billing `NEW`"**. Four surfaces, one consistent fact. The visual proves
the claim instead of asserting it.

## Two transition mechanics

- **Cross-dissolve in place.** Consecutive sections share the same left column and
  cross-fade through each other — both headings are legible at once mid-scroll
  ("Chat anywhere" ghosting out under "Automation that never sleeps").
- **Vertical hand-off overlap.** The outgoing visual is still on screen at the top
  of the frame while the incoming one enters from the bottom. Acts overlap; they
  do not cut.

## Smaller reusable tokens

- **Orbiting message chips** — timestamped chat chips fly in at the team ring's
  edge and cycle ("chart our retention 9:44", "post it to #launch 9:53").
- **Output on a sleeping device** — the lock screen stacks four notifications from
  the *named cast*: Poppy "Launch email sent - Q3 campaign is now live - 2m ago",
  Cleo "New mockups ready - Shared v2 designs in Figma - 1h ago", Moss "Checkout
  fix shipped - Deployed, all checks passed - 3h ago", Dot "Afternoon cleared -
  Moved 3 meetings for focus - 2d ago". The hero roster returns as the senders.
- **`+N` overflow as a ring member**, not as a footnote.
- **Frameless app chrome** for the chat sections (status bar, back chevron, avatar,
  bubbles, compose bar fading at the bottom, ending on typing dots) versus a real
  **bezel** for the lock screen — the device frame appears only when the device
  itself is the point.

## Where the numbers live
Ring geometry and motion (tile size, radius, exact 360/n spacing, 5.14 deg/s,
counter-spin requirement, hover shadow) are tabulated in
`references/feature-visual-language.md` entry 21, and built as a parameterised
part at `artifacts/feature-visual-kit/parts/cast-ring.*`.
