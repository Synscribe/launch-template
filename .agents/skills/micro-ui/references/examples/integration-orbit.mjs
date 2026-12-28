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

// --- Layout constants ---
const CX = 240;
const CY = 240;
const ORBIT_R = 170;
const ICON_SIZE = 52;
const ICON_RADIUS = "14px";
const ICON_SHADOW = "0 2px 8px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)";

// Positions for 9 icons around the orbit (evenly spaced, starting from top)
const iconAngles = Array.from(
  { length: 9 },
  (_, i) => (i * 40 - 90) * (Math.PI / 180),
);
const iconPositions = iconAngles.map((a) => ({
  left: CX + ORBIT_R * Math.cos(a) - ICON_SIZE / 2,
  top: CY + ORBIT_R * Math.sin(a) - ICON_SIZE / 2,
}));

// --- Dashed orbit rings (SVG) ---
const orbitRings = svg(
  "svg",
  {
    viewBox: "0 0 480 480",
    width: "480",
    height: "480",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "480px",
      height: "480px",
    },
  },
  // Outer glow ring
  svg("circle", {
    cx: "240",
    cy: "240",
    r: "200",
    stroke: "#e8ecf4",
    strokeWidth: "1",
    strokeDasharray: "6 6",
    opacity: "0.5",
  }),
  // Main orbit ring
  svg("circle", {
    cx: "240",
    cy: "240",
    r: "170",
    stroke: "#c7d0e0",
    strokeWidth: "1.2",
    strokeDasharray: "8 6",
  }),
  // Inner glow ring
  svg("circle", {
    cx: "240",
    cy: "240",
    r: "120",
    stroke: "#dce3f0",
    strokeWidth: "1",
    opacity: "0.4",
  }),
  svg("circle", {
    cx: "240",
    cy: "240",
    r: "80",
    stroke: "#e8ecf4",
    strokeWidth: "1",
    opacity: "0.3",
  }),
);

// --- Layered radial glow (multiple concentric divs for depth) ---
const glowOuter = h("div", {
  position: "absolute",
  width: "380px",
  height: "380px",
  borderRadius: "50%",
  top: `${CY - 190}px`,
  left: `${CX - 190}px`,
  background:
    "radial-gradient(circle, rgba(195,200,235,0.25) 0%, rgba(195,200,235,0) 70%)",
});

const glowMid = h("div", {
  position: "absolute",
  width: "280px",
  height: "280px",
  borderRadius: "50%",
  top: `${CY - 140}px`,
  left: `${CX - 140}px`,
  background:
    "radial-gradient(circle, rgba(185,190,230,0.35) 0%, rgba(185,190,230,0) 70%)",
});

const glowInner = h("div", {
  position: "absolute",
  width: "180px",
  height: "180px",
  borderRadius: "50%",
  top: `${CY - 90}px`,
  left: `${CX - 90}px`,
  background:
    "radial-gradient(circle, rgba(175,180,225,0.5) 0%, rgba(175,180,225,0) 70%)",
});

// --- Center hub icon (chat bubble with sparkle) ---
const centerHubIcon = svg(
  "svg",
  {
    width: "32",
    height: "32",
    viewBox: "0 0 32 32",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  // Chat bubble shape
  svg("path", {
    d: "M6 8C6 6.34 7.34 5 9 5H23C24.66 5 26 6.34 26 8V18C26 19.66 24.66 21 23 21H18L13 25V21H9C7.34 21 6 19.66 6 18V8Z",
    fill: "#7c6cf0",
  }),
  // Dots inside bubble
  svg("circle", { cx: "12", cy: "13", r: "1.5", fill: "white" }),
  svg("circle", { cx: "16", cy: "13", r: "1.5", fill: "white" }),
  // Sparkle
  svg("path", {
    d: "M21 10l.8 1.6 1.6.8-1.6.8-.8 1.6-.8-1.6L18.6 12.4l1.6-.8L21 10z",
    fill: "white",
  }),
);

const centerHub = h(
  "div",
  {
    position: "absolute",
    width: "64px",
    height: "64px",
    borderRadius: "50%",
    background: "#fff",
    top: `${CY - 32}px`,
    left: `${CX - 32}px`,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
  },
  centerHubIcon,
);

// --- Satellite icon builder ---
function satelliteIcon(pos, bgColor, icon) {
  return h(
    "div",
    {
      position: "absolute",
      width: `${ICON_SIZE}px`,
      height: `${ICON_SIZE}px`,
      borderRadius: ICON_RADIUS,
      background: "#fff",
      top: `${pos.top}px`,
      left: `${pos.left}px`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      boxShadow: ICON_SHADOW,
    },
    icon,
  );
}

// --- Icon SVGs (simplified representations of the image's icons) ---

// Word (blue W)
const wordIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "4",
    y: "4",
    width: "20",
    height: "20",
    rx: "3",
    fill: "#2b579a",
  }),
  svg("path", {
    d: "M8 9l2.5 10 2.5-7 2.5 7 2.5-10",
    stroke: "white",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// Monograph / Red A (like the image's red icon)
const redAIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "4",
    y: "4",
    width: "20",
    height: "20",
    rx: "3",
    fill: "#e74c3c",
  }),
  svg("path", {
    d: "M10 19l4-12 4 12M11 16h6",
    stroke: "white",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// Play button (purple)
const playIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "4",
    y: "4",
    width: "20",
    height: "20",
    rx: "3",
    fill: "#7c3aed",
  }),
  svg("path", { d: "M12 10v8l6-4-6-4z", fill: "white" }),
);

// Shopping bag (green, Shopify-like)
const shopIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 10l2-4h8l2 4v12a2 2 0 01-2 2H10a2 2 0 01-2-2V10z",
    fill: "#96bf48",
    stroke: "#5e8e3e",
    strokeWidth: "0.5",
  }),
  svg("path", {
    d: "M11 10V8a3 3 0 016 0v2",
    stroke: "#5e8e3e",
    strokeWidth: "1.6",
    strokeLinecap: "round",
    fill: "none",
  }),
);

// Sharepoint (teal circles)
const sharepointIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", { cx: "12", cy: "12", r: "6", fill: "#038387" }),
  svg("circle", {
    cx: "18",
    cy: "16",
    r: "5",
    fill: "#0d6d6e",
    opacity: "0.7",
  }),
  svg("path", {
    d: "M10 10h1v4h2v-3h1v3h2v-4h1",
    stroke: "white",
    strokeWidth: "0.8",
    strokeLinecap: "round",
  }),
);

// YouTube (red play)
const youtubeIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "4",
    y: "7",
    width: "20",
    height: "14",
    rx: "4",
    fill: "#FF0000",
  }),
  svg("path", { d: "M12 11v6l5-3-5-3z", fill: "white" }),
);

// PowerPoint (orange/red P)
const pptIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", { cx: "14", cy: "14", r: "10", fill: "#d04423" }),
  svg("path", {
    d: "M11 9v10M11 9h3.5a3 3 0 010 6H11",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// Google Drive (triangle)
const driveIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", { d: "M10 22l-5-9L14 4l5 9", fill: "#0F9D58" }),
  svg("path", { d: "M14 4l5 9h9l-5-9", fill: "#FBBC04" }),
  svg("path", { d: "M19 13l-5 9h-9l5-9", fill: "#4285F4" }),
);

// Excel (green X)
const excelIcon = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "4",
    y: "4",
    width: "20",
    height: "20",
    rx: "3",
    fill: "#217346",
  }),
  svg("path", {
    d: "M10 9l8 10M18 9l-8 10",
    stroke: "white",
    strokeWidth: "2",
    strokeLinecap: "round",
  }),
);

// Build satellites
const satellites = [
  satelliteIcon(iconPositions[0], "#fff", wordIcon), // top
  satelliteIcon(iconPositions[1], "#fff", redAIcon), // top-right
  satelliteIcon(iconPositions[2], "#fff", playIcon), // right
  satelliteIcon(iconPositions[3], "#fff", shopIcon), // bottom-right
  satelliteIcon(iconPositions[4], "#fff", sharepointIcon), // bottom
  satelliteIcon(iconPositions[5], "#fff", youtubeIcon), // bottom-left
  satelliteIcon(iconPositions[6], "#fff", pptIcon), // left
  satelliteIcon(iconPositions[7], "#fff", driveIcon), // top-left
  satelliteIcon(iconPositions[8], "#fff", excelIcon), // near top-left
];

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
      width: "480px",
      height: "480px",
      display: "flex",
    },
    orbitRings,
    glowOuter,
    glowMid,
    glowInner,
    centerHub,
    ...satellites,
  ),
);

export default { element, width: 520, height: 520 };
