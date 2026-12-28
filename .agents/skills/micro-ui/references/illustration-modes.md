# Illustration Modes Reference

Look up mode details here **after** you've chosen modes using the selection process in SKILL.md. Each mode is a visual technique for depicting a feature. Some produce a single card, others produce floating pieces or device frames. Let the mode dictate the container.

## Quick Reference

| #   | Mode                             | When to use                                                                                                           | Container                      | Example files                                                                                                                                                                                                                                                                                                                 |
| --- | -------------------------------- | --------------------------------------------------------------------------------------------------------------------- | ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 1   | Mini Product UI                  | Actual product screen mockup. **Fallback mode — max 1 per set of 5.** Only when no other mode fits.                   | Card                           | `examples/eligibility-screening.mjs`, `examples/transaction-monitoring.mjs`, `examples/deal-pipeline.mjs`, `examples/sleep-tracker.mjs`, `examples/weekly-activity.mjs`, `examples/experiment-lift-snapshot.mjs`, `examples/incident-escalation-ladder.mjs`, `examples/candidate-fit-matrix.mjs`, `examples/invoice-card.mjs` |
| 2   | Stacked Layers                   | Document processing, multi-step workflows, collections. Overlapping panels at different depths.                       | Card (with back panel)         | `examples/stacked-layers-invoices.mjs`                                                                                                                                                                                                                                                                                        |
| 3   | Device Frame                     | Mobile features, "works on any device", full product overview. UI inside phone bezel or browser chrome.               | Device frame (no card wrapper) | `examples/device-frame-restaurant.mjs`                                                                                                                                                                                                                                                                                        |
| 4   | Physical Object Mockup           | Payments, invoicing, financial features. CSS credit cards, receipts, folders mixed with UI.                           | Card or floating               | (no example — use technique below)                                                                                                                                                                                                                                                                                            |
| 5   | Scattered Documents              | Document ingestion, file upload, AI parsing, deconstructed UIs. Floating chips connected by dots to a processing bar. | Floating                       | `examples/command-search-floating.mjs`                                                                                                                                                                                                                                                                                        |
| 6   | Icon Grid / Integration Hub      | Integrations, supported platforms, data sources. Grid or constellation of tool icons.                                 | Card or floating               | `examples/integration-grid.mjs`, `examples/icon-constellation.mjs`, `examples/integration-orbit.mjs`                                                                                                                                                                                                                          |
| 7   | Avatar Stack / Groups            | Team features, collaboration, user management, roles. Overlapping avatar circles with category labels.                | Card or floating               | (no example — use technique below)                                                                                                                                                                                                                                                                                            |
| 8   | Bar Chart / Histogram            | Analytics, tracking, performance metrics, cash flow. Vertical bars with hero stat and trend arrow.                    | Card                           | (no example — use technique below)                                                                                                                                                                                                                                                                                            |
| 9   | Line Graph with Dot Markers      | Growth metrics, trends over time. CSS-only curve with colored dot waypoints.                                          | Card                           | (no example — use technique below)                                                                                                                                                                                                                                                                                            |
| 10  | Node Tree / Flow Diagram         | API access, data pipelines, integrations, what connects to what. A **hub** with curved connectors converging on it, dual-line cards, dashed for absent. **Not a stack of pills with arrows.** | Card or floating               | `examples/node-tree-centralize.mjs`, `examples/route-eta-composer.mjs`                                                                                                                                                                                                                                                        |
| 11  | Numbered Steps                   | Review processes, approval workflows, compliance steps. Separate floating step cards with arrow connectors.           | Floating                       | `examples/numbered-steps-flow.mjs`                                                                                                                                                                                                                                                                                            |
| 12  | Chat Bubble                      | Support features, collaboration, messaging, notifications. Message bubble with avatar and reactions.                  | Card or floating               | `examples/chat-bubble-collab.mjs`                                                                                                                                                                                                                                                                                             |
| 13  | Text with Inline Highlights      | AI features, content analysis, smart editing. Text block with colored highlighted words and action buttons.           | Card                           | `examples/text-highlights-prompt.mjs`                                                                                                                                                                                                                                                                                         |
| 14  | Table / Spreadsheet Mockup       | Data management, inventory, cost tracking. Clean data table with header, checkboxes, icons per row.                   | Card                           | (no example — use technique below)                                                                                                                                                                                                                                                                                            |
| 15  | KPI Stat Boxes                   | Key metrics, summary dashboards. Colored boxes with big numbers, labels, and units in a row.                          | Card or floating               | `examples/kpi-spending-limit.mjs`                                                                                                                                                                                                                                                                                             |
| 16  | Profile Card with Stats          | User management, CRM, team profiles. Avatar + name + status badge + stats row. Stack duplicates for volume.           | Card or floating               | `examples/profile-card.mjs`                                                                                                                                                                                                                                                                                                   |
| 17  | 3D Abstract / Gradient Object    | Speed, power, innovation — abstract concepts. Soft gradient spheres, orbs, cubes.                                     | Standalone                     | (no example — use technique below)                                                                                                                                                                                                                                                                                            |
| 18  | Dot Map / Particle Visualization | Global features, geographic coverage. Small dots forming a shape (world map) with avatar pins overlaid.               | Card or standalone             | `examples/dot-map-global.mjs`                                                                                                                                                                                                                                                                                                 |
| 19  | Terminal / Console Output        | Workflow execution, test runners, CI/CD, logs, CLI tools. macOS terminal window with step-by-step output and badges.  | Card (device frame)            | `examples/terminal-test-runner.mjs`                                                                                                                                                                                                                                                                                           |
| 20  | Honeycomb Grid                   | Modularity, platform capabilities, coverage, feature matrix. Hexagonal cells with accent fills and small icons.       | Floating                       | `examples/honeycomb-grid.mjs`                                                                                                                                                                                                                                                                                                 |
| 21  | Venn Overlap                     | Convergence, combining capabilities, sweet spot. 2-3 translucent gradient circles overlapping with labels.            | Floating                       | `examples/venn-overlap.mjs`                                                                                                                                                                                                                                                                                                   |
| 22  | Funnel Cone                      | Conversion funnels, filtering, progressive refinement. Narrowing horizontal bars with floating number labels.         | Floating                       | `examples/funnel-cone.mjs`                                                                                                                                                                                                                                                                                                    |
| 23  | Constellation with Labels        | Distributed systems, microservices, platform architecture. Dots and lines forming organic network with label pills.   | Floating                       | `examples/constellation-labels.mjs`                                                                                                                                                                                                                                                                                           |
| 24  | Prism / Refraction               | Transformation, parsing, breaking input into categorized outputs. Single beam enters, colored beams fan out.          | Floating                       | `examples/prism-refraction.mjs`                                                                                                                                                                                                                                                                                               |

## Build Techniques

Detailed CSS techniques for each mode. Read only the section for the mode you're building.

### 1. Mini Product UI

Dashboard rows, checklists, stat panels, form fields. Wrapped in a white card with subtle 3D tilt.

- `.scene` > `.card` with perspective and tilt
- Read 1-2 example files from the table above that match your use case

### 2. Stacked Layers

Multiple UI panels overlapping at different depths and slight offsets.

- `position: absolute` with varying `top`, `left`, and `transform: rotate(Xdeg)`
- Back panels get lower `z-index` and muted color

### 3. Device Frame

Phone bezel or browser chrome as the outermost container.

- Phone: `border-radius: 36px`, notch bar, status bar icons
- Browser: traffic light dots, URL bar, optional sidebar
- No additional card wrapper around the frame

### 4. Physical Object Mockup

CSS shapes simulating tangible objects — credit cards, receipts, folders.

- Rounded corners, subtle textures (lines, masked text)
- Mix with UI elements around them

### 5. Scattered Documents

Individual document chips floating freely, connected to a processing bar.

- Flex-wrapped rows of document chips → connector dots → engine bar → extracted field rows
- Each chip has its own shadow, no card wrapper

### 6. Icon Grid / Integration Hub

Circular icon containers arranged in a grid or constellation.

- Inline SVGs or emoji for brand representations
- Optional thin connecting lines from central icon

### 7. Avatar Stack / Avatar Groups

Overlapping avatar circles with colored border rings.

- `margin-left: -8px` for overlap, colored borders, initials inside
- Category pill labels above groups

### 8. Bar Chart / Histogram

CSS flexbox row of `div` elements with varying `height`.

- Labeled x-axis below, optional annotation callouts
- Hero stat with trend arrow above the chart adds context

### 9. Line Graph with Dot Markers

Absolutely positioned dots connected by a thin line via pseudo-elements.

- Or SVG `polyline` for smoother curves

### 10. Node Tree / Flow Diagram

**A topology, not a list.** If the feature is "A connects to B", the picture has to show
a shape — things converging on a hub — or it is a bulleted list with arrows glued on.
Every number below is measured from `artifacts/design-bakeoff/arm5-kuote.html`, which
solved this; copy it rather than re-deriving it.

**The four parts, and none is optional:**

| Part | How it reads |
|---|---|
| **A hub that is not a spoke** | Filled dark — `background: var(--ink)`, `color: var(--paper)`, weight 500, and a lifted shadow (`0 20px 36px -20px rgba(60,46,24,.32), 0 2px 4px -2px rgba(60,46,24,.26)`). A white hub among white cards is the single commonest failure: the eye cannot find the centre. |
| **Connectors that converge** | One cubic bezier per spoke, both control points on the horizontal midpoint: `M x y C mx y, mx ey, end ey`. It leaves the node horizontally and arrives horizontally, so it reads as a cable. Live: `stroke: var(--seal)`, `stroke-width: 1.25–1.5`, no dash. |
| **A second line on each card** | `font-size: 11px`, `color: var(--ink-3)`, `display: block`. The label says what it is; the qualifier says what it does or does not do ("read-only · one creates on click"). One-line cards carry no information a heading could not. |
| **A state for absent** | `background: transparent; box-shadow: none; border: 1px dashed var(--rule)`, muted ink, and a dashed connector (`stroke-dasharray: 3 5; opacity: .45`). What is *not* connected is usually the most valuable thing on the diagram. |

**The dashed line must stop against a wall.** Left to trail into open space it reads as an
unfinished drawing rather than as a "no". `arm5-kuote.html` terminates every dead line on
one vertical.

**Do not** render a relationship as a stack of identical pills with arrows pointing off
their right edge into nothing. That is a list wearing a diagram's clothes: the arrows
imply a target they never reach, the hub is invisible, and a reader learns nothing a
sentence would not have told them faster.

- Card (vertical flow inside) or floating (separate nodes with curved connectors)

### 11. Numbered Steps

Numbered circles (1, 2, 3) with colored fills for done/active/pending.

- Arrow SVGs between pieces
- Each step is its own floating piece with its own shadow

### 12. Chat Bubble

Rounded rectangle with small triangle pointer.

- Avatar circle to the left, reaction pills below

### 13. Text with Inline Highlights

`<span>` elements with colored `background` highlights inline within text.

- CSS cursor arrow and action button pill

### 14. Table / Spreadsheet Mockup

CSS table or grid with `border-bottom` separators.

- Checkbox circles, emoji/icon per row, aligned columns

### 15. KPI Stat Boxes

Row of boxes with colored top borders or backgrounds.

- Large `font-weight: 800` numbers, small labels below

### 16. Profile Card with Stats

Avatar circle + name/title + status badge, then stat boxes or key-value rows below.

- Stack 2-3 cards with `position: absolute` offsets to show "many"

### 17. 3D Abstract / Gradient Object

CSS `border-radius: 50%` with radial gradients.

- `box-shadow` for depth, layer multiple shapes
- Only mode where gradient container backgrounds are allowed

### 18. Dot Map / Particle Visualization

Grid of small gray dots (`width: 3px; height: 3px; border-radius: 50%`) approximating a shape.

- Overlay avatar circles at key positions

### 19. Terminal / Console Output

macOS-style terminal window with traffic light dots and structured log output.

- Traffic light dots (red, yellow, green circles) in the title bar
- Step rows with checkmark icons, colored inline badges, and right-aligned timing
- Summary row with PASS/FAIL status and total time
- Optional output preview block with monospace font in a gray inset

### 20. Honeycomb Grid

SVG hexagonal cells arranged in offset rows forming a honeycomb pattern.

- Each hexagon is an SVG `polygon` with 6 computed vertices
- Mix active cells (accent fill + optional icon) with inactive cells (gray outline)
- Glow effect via `boxShadow` on wrapping divs behind active hexagons
- No card wrapper — standalone floating composition

### 21. Venn Overlap

2-3 large translucent circles overlapping to show convergence.

- Circles use `borderRadius: '50%'` with `radial-gradient` backgrounds at low opacity
- Position with `position: 'absolute'` for controlled overlap
- Thin border matching each circle's color at ~0.18 opacity
- Small floating pill labels near each circle, white bg with shadow
- Optional center dot at the triple intersection

### 22. Funnel Cone

Progressively narrowing horizontal bars stacked vertically with labels.

- 3-5 centered bars decreasing in width, each a different accent color
- `borderRadius: '10px'` on each bar, ~36px tall
- Floating pill labels to the right with numbers and stage names
- Optional dashed connector lines between bar edges

### 23. Constellation with Labels

Distributed network graph — dots and lines forming an organic mesh.

- SVG layer for dots (circles) and connecting lines
- Mix primary nodes (larger, colored) with secondary nodes (small, gray)
- Absolutely positioned div pills for labels near primary nodes
- Organic, non-geometric layout — avoid perfect grids or radial symmetry

### 24. Prism / Refraction

Single input beam splits through a prism into multiple colored output beams.

- SVG `polygon` for the triangular prism with subtle gradient fill
- Single thick gray line entering from the left
- 5 colored lines fanning out from the right vertex at different angles
- Floating label pills at each beam endpoint with matching text color
- Input label ("Raw Data") on the left side
