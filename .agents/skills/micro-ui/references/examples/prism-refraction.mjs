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

// Layout constants
const W = 520;
const H = 380;
const prismLeft = 175;
const prismTop = 110;
const prismW = 120;
const prismH = 160;

// Prism vertices: triangle pointing right
const pxA = prismLeft; // top-left
const pyA = prismTop;
const pxB = prismLeft; // bottom-left
const pyB = prismTop + prismH;
const pxC = prismLeft + prismW; // right vertex (midpoint)
const pyC = prismTop + prismH / 2;

// Entry point: midpoint of left face
const entryY = prismTop + prismH / 2;
const entryX = prismLeft;

// Exit point: right vertex
const exitX = pxC;
const exitY = pyC;

// Beam config
const beams = [
  { color: "#3b82f6", label: "Invoices", angle: -28 },
  { color: "#8b5cf6", label: "Receipts", angle: -14 },
  { color: "#22c55e", label: "Reports", angle: 0 },
  { color: "#f59e0b", label: "Emails", angle: 14 },
  { color: "#ef4444", label: "Contracts", angle: 28 },
];

const beamLength = 175;

function beamEndpoint(angleDeg) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: exitX + beamLength * Math.cos(rad),
    y: exitY + beamLength * Math.sin(rad),
  };
}

// SVG layer: prism + beams
const svgLayer = svg(
  "svg",
  {
    viewBox: `0 0 ${W} ${H}`,
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    width: String(W),
    height: String(H),
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      width: `${W}px`,
      height: `${H}px`,
    },
  },

  // Prism gradient
  svg(
    "defs",
    {},
    svg(
      "linearGradient",
      { id: "prismGrad", x1: "0", y1: "0", x2: "1", y2: "1" },
      svg("stop", { offset: "0%", stopColor: "#f3f4f6" }),
      svg("stop", { offset: "100%", stopColor: "#ffffff" }),
    ),
    // Glow filter for input beam
    svg(
      "filter",
      { id: "glow", x: "-20%", y: "-20%", width: "140%", height: "140%" },
      svg("feGaussianBlur", { stdDeviation: "3", result: "blur" }),
      svg(
        "feMerge",
        {},
        svg("feMergeNode", { in: "blur" }),
        svg("feMergeNode", { in: "SourceGraphic" }),
      ),
    ),
  ),

  // Input beam (white/gray, with glow)
  svg("line", {
    x1: "20",
    y1: String(entryY),
    x2: String(entryX),
    y2: String(entryY),
    stroke: "#d1d5db",
    strokeWidth: "4",
    strokeLinecap: "round",
    filter: "url(#glow)",
  }),

  // Output beams
  ...beams.map((b) => {
    const end = beamEndpoint(b.angle);
    return svg("line", {
      x1: String(exitX),
      y1: String(exitY),
      x2: String(Math.round(end.x)),
      y2: String(Math.round(end.y)),
      stroke: b.color,
      strokeWidth: "3",
      strokeLinecap: "round",
    });
  }),

  // Prism triangle
  svg("polygon", {
    points: `${pxA},${pyA} ${pxB},${pyB} ${pxC},${pyC}`,
    fill: "url(#prismGrad)",
    stroke: "#d1d5db",
    strokeWidth: "1.5",
    strokeLinejoin: "round",
  }),
);

// Floating label pills at beam endpoints
const labelPills = beams.map((b) => {
  const end = beamEndpoint(b.angle);
  const pillW = 80;
  const pillH = 24;
  return h(
    "div",
    {
      position: "absolute",
      left: `${Math.round(end.x) + 4}px`,
      top: `${Math.round(end.y) - pillH / 2}px`,
      background: "#ffffff",
      borderRadius: "12px",
      padding: "4px 10px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 2px 8px rgba(0,0,0,0.04)",
      fontSize: "11px",
      fontWeight: 600,
      color: b.color,
    },
    b.label,
  );
});

// "Raw Data" label on the left
const rawDataLabel = h(
  "div",
  {
    position: "absolute",
    left: "16px",
    top: `${entryY - 22}px`,
    fontSize: "11px",
    fontWeight: 600,
    color: "#9ca3af",
  },
  "Raw Data",
);

const canvas = h(
  "div",
  {
    position: "relative",
    width: `${W}px`,
    height: `${H}px`,
    display: "flex",
  },
  svgLayer,
  rawDataLabel,
  ...labelPills,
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

export default { element, width: W, height: H };
