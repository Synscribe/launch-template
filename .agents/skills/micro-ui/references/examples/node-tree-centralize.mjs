function h(type, style, ...children) {
  const props = { style };
  if (children.length === 1) props.children = children[0];
  else if (children.length > 1) props.children = children;
  return { type, props };
}

function svg(type, attrs, ...children) {
  const props = { ...attrs };
  if (children.length === 1) props.children = children[0];
  else if (children.length > 1) props.children = children;
  return { type, props };
}

const connectors = svg(
  "svg",
  {
    viewBox: "0 0 480 187",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    width: "480",
    height: "187",
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "480px",
      height: "187px",
    },
  },
  svg("path", {
    d: "M 84 61 L 84 100 Q 84 106 90 106 L 234 106 Q 240 106 240 112 L 240 151",
    stroke: "#e5e7eb",
    strokeWidth: "1",
    fill: "none",
  }),
  svg("path", {
    d: "M 240 61 L 240 151",
    stroke: "#e5e7eb",
    strokeWidth: "1",
    fill: "none",
  }),
  svg("path", {
    d: "M 396 61 L 396 100 Q 396 106 390 106 L 246 106 Q 240 106 240 112 L 240 151",
    stroke: "#e5e7eb",
    strokeWidth: "1",
    fill: "none",
  }),
  svg("path", {
    d: "M 162 127 L 162 140 Q 162 146 168 146 L 234 146 Q 240 146 240 151",
    stroke: "#e5e7eb",
    strokeWidth: "1",
    fill: "none",
  }),
  svg("path", {
    d: "M 318 127 L 318 140 Q 318 146 312 146 L 246 146 Q 240 146 240 151",
    stroke: "#e5e7eb",
    strokeWidth: "1",
    fill: "none",
  }),
);

const iconColors = {
  purple: { bg: "#ede9fe", fg: "#7c3aed" },
  orange: { bg: "#fff7ed", fg: "#ea580c" },
  teal: { bg: "#f0fdfa", fg: "#0d9488" },
  pink: { bg: "#fdf2f8", fg: "#db2777" },
  red: { bg: "#fef2f2", fg: "#dc2626" },
};

function entityCard(color, iconSvgChildren, title, subtitle) {
  const c = iconColors[color];
  return h(
    "div",
    {
      background: "#fff",
      borderRadius: "14px",
      padding: "10px 14px",
      display: "flex",
      alignItems: "center",
      width: "140px",
      boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)",
    },
    h(
      "div",
      {
        width: "24px",
        height: "24px",
        borderRadius: "50%",
        background: c.bg,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      },
      svg(
        "svg",
        {
          width: "12",
          height: "12",
          viewBox: "0 0 12 12",
          fill: "none",
          xmlns: "http://www.w3.org/2000/svg",
        },
        ...iconSvgChildren.map((child) => {
          const newAttrs = { ...child.props };
          if (newAttrs.stroke === "currentColor") newAttrs.stroke = c.fg;
          return svg(child.type, newAttrs);
        }),
      ),
    ),
    h(
      "div",
      { display: "flex", flexDirection: "column", marginLeft: "10px" },
      h("div", { fontSize: "13px", fontWeight: 700, lineHeight: "1.3" }, title),
      h(
        "div",
        {
          fontSize: "9px",
          fontWeight: 600,
          color: "#9ca3af",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
          lineHeight: "1.3",
          marginTop: "1px",
        },
        subtitle,
      ),
    ),
  );
}

// Icon parts as raw svg elements
const customerIconParts = [
  svg("circle", {
    cx: "6",
    cy: "3.5",
    r: "2",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M2 11c0-2.2 1.8-4 4-4s4 1.8 4 4",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
];

const orderIconParts = [
  svg("rect", {
    x: "2",
    y: "1.5",
    width: "8",
    height: "9",
    rx: "1",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M4.5 4.5h3M4.5 6.5h2",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
];

const shipmentIconParts = [
  svg("path", {
    d: "M1.5 8.5l3-3 2 2 4-4",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M7.5 3.5h3v3",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
];

const projectIconParts = [
  svg("rect", {
    x: "2",
    y: "2",
    width: "8",
    height: "8",
    rx: "1.5",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M4.5 6l1.5 1.5 2-3",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
];

const interviewIconParts = [
  svg("circle", {
    cx: "6",
    cy: "4",
    r: "2",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M3 10.5c0-1.7 1.3-3 3-3s3 1.3 3 3",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M8.5 3l1.5 1.5",
    stroke: "currentColor",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
];

const importIcon = svg(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M7 2v8M4 7l3 3 3-3",
    stroke: "white",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M2 11.5h10",
    stroke: "white",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// Row 1: 3 cards
const row1 = h(
  "div",
  {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    marginBottom: "16px",
  },
  entityCard("purple", customerIconParts, "Customers", "2,490 Available"),
  entityCard("orange", orderIconParts, "Orders", "11,559 Completed"),
  entityCard("teal", shipmentIconParts, "Shipments", "11,224 Shipped"),
);

// Row 2: 2 cards
const row2 = h(
  "div",
  {
    display: "flex",
    justifyContent: "center",
    gap: "16px",
    marginBottom: "24px",
  },
  entityCard("pink", projectIconParts, "Projects", "23 Tasks"),
  entityCard("red", interviewIconParts, "Interviews", "12 Completed"),
);

// Import button
const importBtn = h(
  "div",
  { display: "flex", justifyContent: "center" },
  h(
    "div",
    {
      background: "#111827",
      color: "#fff",
      borderRadius: "100px",
      padding: "10px 24px",
      display: "flex",
      alignItems: "center",
      fontSize: "13px",
      fontWeight: 700,
      boxShadow: "0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.12)",
    },
    importIcon,
    h("span", { marginLeft: "8px" }, "Import"),
  ),
);

const canvas = h(
  "div",
  {
    position: "relative",
    width: "480px",
    display: "flex",
    flexDirection: "column",
  },
  connectors,
  row1,
  row2,
  importBtn,
);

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
  canvas,
);

export default { element, width: 520, height: 230 };
