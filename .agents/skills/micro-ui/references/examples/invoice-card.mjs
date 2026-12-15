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

const hashIcon = h(
  "div",
  {
    width: "40px",
    height: "40px",
    background: "#f0fdfa",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  svg(
    "svg",
    {
      width: "20",
      height: "20",
      viewBox: "0 0 20 20",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
    },
    svg("path", {
      d: "M4 7h12M4 13h12M7 3l-2 14M13 3l-2 14",
      stroke: "#14b8a6",
      strokeWidth: "2",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  ),
);

const docIcon = svg(
  "svg",
  {
    width: "48",
    height: "56",
    viewBox: "0 0 48 56",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "4",
    y: "0",
    width: "40",
    height: "56",
    rx: "6",
    fill: "#f9fafb",
    stroke: "#e5e7eb",
    strokeWidth: "1.5",
  }),
  svg("rect", {
    x: "12",
    y: "12",
    width: "24",
    height: "3",
    rx: "1.5",
    fill: "#e5e7eb",
  }),
  svg("rect", {
    x: "12",
    y: "20",
    width: "18",
    height: "3",
    rx: "1.5",
    fill: "#e5e7eb",
  }),
  svg("rect", {
    x: "12",
    y: "28",
    width: "22",
    height: "3",
    rx: "1.5",
    fill: "#e5e7eb",
  }),
  svg("rect", {
    x: "12",
    y: "36",
    width: "14",
    height: "3",
    rx: "1.5",
    fill: "#e5e7eb",
  }),
  svg("rect", {
    x: "12",
    y: "44",
    width: "20",
    height: "3",
    rx: "1.5",
    fill: "#e5e7eb",
  }),
);

function fieldRow(label, maxWidth) {
  return h(
    "div",
    { display: "flex", alignItems: "center" },
    h(
      "span",
      {
        fontSize: "13px",
        fontWeight: 600,
        color: "#b0b0b0",
        width: "56px",
        flexShrink: 0,
      },
      label,
    ),
    h("div", {
      flex: 1,
      height: "12px",
      background: "#f3f4f6",
      borderRadius: "6px",
      marginLeft: "16px",
      maxWidth: maxWidth || "100%",
    }),
  );
}

const card = h(
  "div",
  {
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "32px",
    position: "relative",
    overflow: "hidden",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
  },
  // Header
  h(
    "div",
    {
      display: "flex",
      alignItems: "flex-start",
      justifyContent: "space-between",
      marginBottom: "28px",
    },
    hashIcon,
    docIcon,
  ),
  // Invoice ID
  h(
    "div",
    {
      fontSize: "13px",
      fontWeight: 500,
      color: "#9ca3af",
      marginBottom: "6px",
    },
    "INV-456789",
  ),
  // Amount
  h(
    "div",
    {
      fontSize: "36px",
      fontWeight: 800,
      letterSpacing: "-0.5px",
      lineHeight: "1.1",
      marginBottom: "8px",
    },
    "$284,342.57",
  ),
  // Due
  h(
    "div",
    {
      fontSize: "14px",
      fontWeight: 500,
      color: "#9ca3af",
      marginBottom: "28px",
    },
    "Due in 15 days",
  ),
  // Fields
  h(
    "div",
    { display: "flex", flexDirection: "column", gap: "14px" },
    fieldRow("To", "75%"),
    fieldRow("From", "60%"),
    fieldRow("Address", "100%"),
  ),
  // Fade overlay
  h("div", {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    height: "80px",
    backgroundImage: "linear-gradient(to bottom, rgba(255,255,255,0), #fff)",
  }),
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
  card,
);

export default { element, width: 460, height: 420 };
