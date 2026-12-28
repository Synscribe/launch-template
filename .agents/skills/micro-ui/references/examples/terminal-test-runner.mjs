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

// --- Check icon ---
const checkIcon = svg(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M3 7l2.8 2.8L11 4",
    stroke: "#22c55e",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// --- Traffic light dots ---
const trafficDots = h(
  "div",
  { display: "flex", alignItems: "center", gap: "8px" },
  h("div", {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#ff5f57",
  }),
  h("div", {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#febc2e",
  }),
  h("div", {
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#28c840",
  }),
);

// --- Title bar ---
const titleBar = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    padding: "14px 20px",
    borderBottom: "1px solid #f0f0f0",
  },
  trafficDots,
  h(
    "div",
    {
      display: "flex",
      flex: 1,
      justifyContent: "center",
      fontSize: "13px",
      fontWeight: 600,
      color: "#6b7280",
      marginLeft: "-60px",
    },
    "test_runner.log",
  ),
);

// --- Inline badge ---
function badge(text, bgColor, textColor) {
  return h(
    "span",
    {
      display: "flex",
      fontSize: "12px",
      fontWeight: 700,
      color: textColor,
      background: bgColor,
      padding: "2px 8px",
      borderRadius: "4px",
      lineHeight: "1.4",
    },
    text,
  );
}

// --- Step row ---
function stepRow(label, timing, badges) {
  const labelParts = [];
  let remaining = label;

  // Inject badges into label
  if (badges) {
    for (const b of badges) {
      const idx = remaining.indexOf(b.placeholder);
      if (idx >= 0) {
        if (idx > 0)
          labelParts.push(
            h("span", { display: "flex" }, remaining.slice(0, idx)),
          );
        labelParts.push(badge(b.text, b.bg, b.color));
        remaining = remaining.slice(idx + b.placeholder.length);
      }
    }
  }
  if (remaining) labelParts.push(h("span", { display: "flex" }, remaining));

  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      padding: "8px 0",
    },
    h(
      "div",
      { display: "flex", alignItems: "center", width: "18px", flexShrink: 0 },
      checkIcon,
    ),
    h(
      "div",
      {
        display: "flex",
        alignItems: "center",
        gap: "6px",
        flex: 1,
        marginLeft: "10px",
        fontSize: "14px",
        fontWeight: 500,
        color: "#374151",
      },
      ...labelParts,
    ),
    h(
      "span",
      {
        display: "flex",
        fontSize: "13px",
        fontWeight: 500,
        color: "#9ca3af",
        marginLeft: "12px",
        flexShrink: 0,
      },
      timing,
    ),
  );
}

// --- Steps ---
const steps = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    padding: "20px 28px 16px",
  },
  h(
    "span",
    {
      display: "flex",
      fontSize: "15px",
      fontWeight: 700,
      color: "#1f2937",
      marginBottom: "16px",
    },
    "Running workflow test...",
  ),
  stepRow("Input validation", "12ms", null),
  stepRow("Fetch from {sheets}", "847ms", [
    {
      placeholder: "{sheets}",
      text: "Sheets API",
      bg: "#dbeafe",
      color: "#2563eb",
    },
  ]),
  stepRow("Process {rows}", "156ms", [
    { placeholder: "{rows}", text: "24 rows", bg: "#dcfce7", color: "#16a34a" },
  ]),
  stepRow("Send to {channel}", "203ms", [
    {
      placeholder: "{channel}",
      text: "#sales",
      bg: "#fef3c7",
      color: "#d97706",
    },
  ]),
);

// --- Result summary ---
const resultSummary = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    padding: "14px 28px",
    borderTop: "1px solid #f0f0f0",
  },
  h(
    "span",
    {
      display: "flex",
      fontSize: "14px",
      fontWeight: 800,
      color: "#16a34a",
      letterSpacing: "0.02em",
    },
    "PASS",
  ),
  h(
    "span",
    {
      display: "flex",
      fontSize: "14px",
      fontWeight: 500,
      color: "#6b7280",
      marginLeft: "10px",
    },
    "All steps completed",
  ),
  h(
    "span",
    {
      display: "flex",
      fontSize: "14px",
      fontWeight: 600,
      color: "#374151",
      marginLeft: "auto",
    },
    "1.22s",
  ),
);

// --- Output preview block ---
const outputPreview = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    margin: "0 28px 24px",
    padding: "14px 16px",
    background: "#f9fafb",
    borderRadius: "10px",
    border: "1px solid #f0f0f0",
  },
  h(
    "span",
    {
      display: "flex",
      fontSize: "11px",
      fontWeight: 600,
      color: "#9ca3af",
      marginBottom: "6px",
      letterSpacing: "0.02em",
    },
    "Output preview:",
  ),
  h(
    "span",
    {
      display: "flex",
      fontSize: "13px",
      fontWeight: 500,
      fontFamily: '"Menlo", "Consolas", monospace',
      color: "#d97706",
      lineHeight: "1.5",
    },
    '"sent": true, "channel": "#sales"',
  ),
);

// --- Card ---
const card = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "440px",
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  titleBar,
  steps,
  resultSummary,
  outputPreview,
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

export default { element, width: 500, height: 480 };
