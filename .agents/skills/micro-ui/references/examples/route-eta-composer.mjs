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

// Route path lines SVG
const routeLinesSvg = svg(
  "svg",
  {
    viewBox: "0 0 356 260",
    fill: "none",
    width: "356",
    height: "260",
    xmlns: "http://www.w3.org/2000/svg",
    style: { position: "absolute", top: 0, left: 0 },
  },
  svg("path", {
    d: "M 42 58 Q 100 20 178 34",
    stroke: "#0d9488",
    strokeWidth: "2",
    strokeDasharray: "6 4",
    strokeLinecap: "round",
    fill: "none",
  }),
  svg("path", {
    d: "M 178 34 Q 240 50 278 118",
    stroke: "#0d9488",
    strokeWidth: "2",
    strokeDasharray: "6 4",
    strokeLinecap: "round",
    fill: "none",
  }),
  svg("path", {
    d: "M 278 118 Q 280 160 258 218",
    stroke: "#06b6d4",
    strokeWidth: "2",
    strokeDasharray: "6 4",
    strokeLinecap: "round",
    fill: "none",
  }),
);

// Warehouse icon
const warehouseIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    width: "16",
    height: "16",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", { d: "M8 1L1 5.5V14h4v-4h6v4h4V5.5L8 1z", fill: "#94a3b8" }),
);

// Stop circle
const stopCircle = (num, active) =>
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      fontSize: "14px",
      fontWeight: 700,
      color: "#fff",
      background: active ? "#0d9488" : "#1e3a5f",
      border: "3px solid #fff",
      boxShadow: active
        ? "0 2px 12px rgba(13,148,136,0.35)"
        : "0 2px 8px rgba(30,58,95,0.25)",
    },
    String(num),
  );

// Stop node
const stopNode = (num, label, left, top, active, showWarehouseIcon) => {
  const children = [];
  if (showWarehouseIcon) {
    children.push(
      h(
        "div",
        {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "absolute",
          top: "-18px",
          left: "50%",
          transform: "translateX(-50%)",
        },
        warehouseIcon,
      ),
    );
  }
  children.push(stopCircle(num, active));
  children.push(
    h(
      "span",
      {
        fontSize: "11px",
        fontWeight: 600,
        color: "#0f172a",
        whiteSpace: "nowrap",
        fontFamily: '"Plus Jakarta Sans", sans-serif',
      },
      label,
    ),
  );

  return h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "6px",
      position: "absolute",
      left: `${left}px`,
      top: `${top}px`,
    },
    ...children,
  );
};

// Clock icon for time labels
const clockIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    width: "10",
    height: "10",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", {
    cx: "8",
    cy: "8",
    r: "7",
    fill: "none",
    stroke: "#64748b",
    strokeWidth: "1.5",
  }),
  svg("path", {
    d: "M8 4v4.5l3 1.5",
    stroke: "#64748b",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    fill: "none",
  }),
);

// Time label
const timeLabel = (text, left, top) =>
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "2px",
      position: "absolute",
      left: `${left}px`,
      top: `${top}px`,
      fontSize: "10px",
      fontWeight: 500,
      color: "#64748b",
      background: "#f0fdfa",
      padding: "2px 8px",
      borderRadius: "10px",
      whiteSpace: "nowrap",
    },
    clockIcon,
    text,
  );

// ETA pill
const etaPill = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    position: "absolute",
    left: "296px",
    top: "196px",
    background: "#0d9488",
    color: "#fff",
    fontSize: "12px",
    fontWeight: 700,
    padding: "6px 14px",
    borderRadius: "20px",
    whiteSpace: "nowrap",
    boxShadow: "0 2px 12px rgba(13,148,136,0.3)",
  },
  "ETA 2:45 PM",
);

// Route canvas
const routeCanvas = h(
  "div",
  {
    display: "flex",
    position: "relative",
    width: "356px",
    height: "260px",
    marginBottom: "16px",
  },
  routeLinesSvg,
  stopNode(1, "Warehouse", 24, 40, false, true),
  stopNode(2, "Downtown Hub", 160, 16, false, false),
  stopNode(3, "East District", 260, 100, false, false),
  stopNode(4, "Customer", 240, 200, true, false),
  timeLabel("12 min", 88, 18),
  timeLabel("8 min", 230, 42),
  timeLabel("15 min", 290, 156),
  etaPill,
);

// Corner label
const cornerLabel = h(
  "div",
  {
    display: "flex",
    fontSize: "9px",
    fontWeight: 600,
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "#94a3b8",
    marginBottom: "20px",
    fontFamily: '"Plus Jakarta Sans", sans-serif',
  },
  "Route Optimizer",
);

// Bottom strip
const dot = h("div", {
  display: "flex",
  width: "3px",
  height: "3px",
  borderRadius: "50%",
  background: "#cbd5e1",
});

const bottomStrip = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    borderTop: "1px solid #f1f5f9",
    paddingTop: "14px",
    fontSize: "12px",
    color: "#94a3b8",
  },
  h("span", { fontWeight: 500, color: "#64748b" }, "4 stops"),
  dot,
  h("span", { fontWeight: 500, color: "#64748b" }, "35 min total"),
  dot,
  h("span", { fontWeight: 500, color: "#64748b" }, "18.2 km"),
);

// Card
const card = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "28px 32px 20px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  cornerLabel,
  routeCanvas,
  bottomStrip,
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
    color: "#0f172a",
  },
  card,
);

export default { element, width: 520, height: 440 };
