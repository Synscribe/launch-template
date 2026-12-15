# Micro UI Design System

## Fonts

Fonts are not hardcoded. **Always read the repo's `src/app/layout.tsx`** to discover which Google Fonts the project uses.

**Use only the sans-serif font** for all text (headings, body, stats, labels). Never use serif fonts unless the user explicitly asks for them.

The fallback default (if no repo config is found):

```
Plus Jakarta Sans (400, 500, 600, 700, 800) — body, headings, stats, labels
```

Load the repo's sans-serif font from Google Fonts:

```html
<!-- Example: if the repo uses Plus Jakarta Sans as --font-sans -->
<link
  href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
  rel="stylesheet"
/>
```

## Base structure

All illustrations use Satori's element tree format. Every `.mjs` file uses two helpers:

- `h(type, style, ...children)` for HTML elements
- `svg(type, attrs, ...children)` for SVG elements

Root element pattern:

```js
const element = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    color: "#1a1a1a",
  },
  card,
);
```

Card pattern:

```js
const card = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "32px",
    transform: "rotate(-1deg)", // vary between -3deg and 3deg, or omit for flat
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  } /* children */,
);
```

## Backgrounds

Default is transparent background (the SVG has no background fill). This works well for compositing into any page.

**Note:** The Unsplash mockup-wrapper pattern from HTML mode is not available in Satori (no `::before`/`::after` pseudo-elements). For mockup backgrounds, use a separate wrapping element with `backgroundImage` set to a gradient instead.

## Color tokens

**Always read the repo's `src/app/globals.css`** to discover the project's actual color palette (CSS custom properties). Use the repo's tokens for all colors. The values below are fallback defaults only.

### Text (fallback defaults)

- Primary: `#1a1a1a`
- Secondary: `#6b7280`
- Muted: `#9ca3af`

### Status

- Success: `#16a34a` on `#f0fdf4`
- Warning: `#a16207` on `#fefce8`
- Neutral: `#9ca3af` on `#f3f4f6`

### Accent (for source/integration tags)

- Blue: `#2563eb` on `#eff6ff`
- Purple: `#7c3aed` on `#faf5ff`
- Amber: `#a16207` on `#fefce8`

### Surfaces

- Card: `#fff`
- Inset section: `#fafaf9`
- Divider: `#f3f4f6`

## Typography scale

Use the repo's font-family for all elements. The table below shows sizing and weight conventions:

| Element              | Size    | Weight |
| -------------------- | ------- | ------ |
| Card heading         | 18px    | 700    |
| Feed/list item title | 14px    | 600    |
| Body label           | 13px    | 500    |
| Meta / timestamp     | 11px    | 500    |
| Badge / tag          | 11-12px | 600    |
| Stat value           | 22px    | 800    |
| Stat label           | 11px    | 500    |
| Monetary amount      | 13px    | 700    |

Always use `font-variant-numeric: tabular-nums` on numbers and monetary values.

## Common UI patterns

### Header with badge

```js
const header = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
  },
  h("span", { fontSize: "18px", fontWeight: 700, lineHeight: 1.3 }, "Title"),
  h(
    "span",
    {
      fontSize: "11px",
      fontWeight: 600,
      letterSpacing: "0.02em",
      color: "#6b7280",
      background: "#f3f4f6",
      padding: "4px 10px",
      borderRadius: "100px",
    },
    "LABEL",
  ),
);
```

### Progress bar

```js
const progressBar = h(
  "div",
  { display: "flex", flexDirection: "column", gap: "8px" },
  h(
    "div",
    { display: "flex", justifyContent: "space-between" },
    h("span", { fontSize: "13px", fontWeight: 500 }, "3 of 4 screened"),
    h("span", { fontSize: "13px", fontWeight: 600 }, "75%"),
  ),
  h(
    "div",
    {
      width: "100%",
      height: "8px",
      borderRadius: "4px",
      background: "#f3f4f6",
      overflow: "hidden",
    },
    h("div", {
      width: "75%",
      height: "100%",
      background: "#16a34a",
      borderRadius: "4px",
    }),
  ),
);
```

### Checklist with amounts

```js
const checkItem = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 12px",
    borderRadius: "10px",
  },
  checkIconDone, // 28px circle with SVG checkmark
  h("span", { fontSize: "14px", fontWeight: 500, flex: 1 }, "Item name"),
  h(
    "span",
    {
      fontSize: "13px",
      fontWeight: 700,
      color: "#16a34a",
      background: "#f0fdf4",
      padding: "3px 10px",
      borderRadius: "100px",
    },
    "$24,800",
  ),
);
```

### Stats row

**Important:** Always use `lineHeight: '1.2'` on stat values and stack value/label vertically in a flex column. When placing multiple stats side-by-side, use `flex: 1` per column with `gap: '16px'`. Never exceed `fontSize: '22px'` for stat values in multi-column layouts.

```js
// Single stat column
const stat = h(
  "div",
  { display: "flex", flexDirection: "column", flex: 1 },
  h(
    "div",
    { display: "flex", alignItems: "baseline" },
    h(
      "span",
      { fontSize: "22px", fontWeight: 800, lineHeight: "1.2" },
      "1,284",
    ),
    h(
      "span",
      {
        fontSize: "11px",
        fontWeight: 500,
        color: "#9ca3af",
        marginLeft: "4px",
      },
      "units",
    ),
  ),
  h(
    "span",
    { fontSize: "11px", fontWeight: 500, color: "#9ca3af", marginTop: "4px" },
    "Screened today",
  ),
);

// Multiple stats in a row
const statsRow = h(
  "div",
  { display: "flex", gap: "16px", marginBottom: "20px" },
  stat1, // each with flex: 1
  stat2,
  stat3,
);
```

### SVG icon in a container

```js
const iconBox = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "32px",
    height: "32px",
    background: "#f0fdf4",
    borderRadius: "8px",
  },
  svg(
    "svg",
    { viewBox: "0 0 16 16", width: "16", height: "16", fill: "none" },
    svg("path", {
      d: "M3 7.5l2.8 2.8L11 4",
      stroke: "#16a34a",
      strokeWidth: "1.5",
      strokeLinecap: "round",
    }),
  ),
);
```

## Spacing

- Card padding: `32px`
- Section gap: `24px` (margin-bottom between major sections)
- Inner gap in lists: `2-4px`
- Item padding: `10px 12px`
- Border radius: cards `20px`, sections `14px`, items `10px`, icons `8px`, badges `100px`

## Icons

Use inline SVGs with `viewBox="0 0 16 16"` (or `0 0 14 14` for smaller icons inside circles).
Style with `stroke="currentColor"`, `stroke-width="1.5"`, `fill="none"`.
Icon containers: `32px` square with `8px` border radius.
Check circles: `28px` diameter.
