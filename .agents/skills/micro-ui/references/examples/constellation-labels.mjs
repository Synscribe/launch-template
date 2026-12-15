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

// Node positions (x, y, radius, color, label)
const primary = [
  { x: 120, y: 80, r: 12, color: "#3b82f6", label: "Analytics" },
  { x: 380, y: 110, r: 11, color: "#7c3aed", label: "Auth" },
  { x: 90, y: 280, r: 10, color: "#22c55e", label: "Storage" },
  { x: 360, y: 290, r: 11, color: "#f59e0b", label: "API" },
];

const secondary = [
  { x: 250, y: 50, r: 6 },
  { x: 200, y: 180, r: 8 },
  { x: 310, y: 200, r: 7 },
  { x: 160, y: 330, r: 6 },
  { x: 440, y: 200, r: 6 },
  { x: 50, y: 170, r: 7 },
];

const allNodes = [...primary, ...secondary];

// Edges: pairs of indices into allNodes forming an organic mesh
const edges = [
  [0, 4], // Analytics — top mid
  [0, 5], // Analytics — left mid
  [0, 9], // Analytics — far left
  [1, 4], // Auth — top mid
  [1, 6], // Auth — right mid
  [1, 8], // Auth — far right
  [2, 5], // Storage — center
  [2, 9], // Storage — far left
  [2, 7], // Storage — bottom mid
  [3, 6], // API — right mid
  [3, 7], // API — bottom mid
  [3, 8], // API — far right
  [4, 5], // top mid — center
  [5, 6], // center — right mid
  [5, 7], // center — bottom mid
  [6, 8], // right mid — far right
];

// SVG layer: lines + dots
const svgLayer = svg(
  "svg",
  {
    viewBox: "0 0 500 380",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    width: "500",
    height: "380",
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "500px",
      height: "380px",
    },
  },
  // Lines
  ...edges.map(([a, b]) =>
    svg("line", {
      x1: String(allNodes[a].x),
      y1: String(allNodes[a].y),
      x2: String(allNodes[b].x),
      y2: String(allNodes[b].y),
      stroke: "#e5e7eb",
      strokeWidth: "1",
    }),
  ),
  // Secondary dots (gray)
  ...secondary.map((n) =>
    svg("circle", {
      cx: String(n.x),
      cy: String(n.y),
      r: String(n.r),
      fill: "#d1d5db",
    }),
  ),
  // Primary dots
  ...primary.map((n) =>
    svg("circle", {
      cx: String(n.x),
      cy: String(n.y),
      r: String(n.r),
      fill: n.color,
    }),
  ),
);

// Label pill positions (offset from their primary node)
const labelOffsets = [
  { dx: 20, dy: -28 }, // Analytics — top-right of dot
  { dx: 18, dy: -28 }, // Auth — top-right
  { dx: 18, dy: 18 }, // Storage — below-right
  { dx: -70, dy: 18 }, // API — below-left
];

const pillStyle = {
  position: "absolute",
  background: "#fff",
  borderRadius: "20px",
  padding: "4px 12px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.10), 0 1px 3px rgba(0,0,0,0.06)",
  fontSize: "11px",
  fontWeight: 600,
  fontFamily: '"Plus Jakarta Sans", sans-serif',
  display: "flex",
  alignItems: "center",
  whiteSpace: "nowrap",
};

const labels = primary.map((n, i) =>
  h(
    "div",
    {
      ...pillStyle,
      top: `${n.y + labelOffsets[i].dy}px`,
      left: `${n.x + labelOffsets[i].dx}px`,
      color: n.color,
    },
    n.label,
  ),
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
  h(
    "div",
    {
      position: "relative",
      width: "500px",
      height: "380px",
      display: "flex",
    },
    svgLayer,
    ...labels,
  ),
);

export default { element, width: 500, height: 380 };
