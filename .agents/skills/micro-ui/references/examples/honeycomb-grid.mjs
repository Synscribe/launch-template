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

// Hexagon geometry: flat-top hex, radius 28
const R = 28;
const W = R * 2; // 56
const H = Math.round(R * Math.sqrt(3)); // 48

function hexPoints(cx, cy, r) {
  const pts = [];
  for (let i = 0; i < 6; i++) {
    const angle = (Math.PI / 180) * (60 * i);
    pts.push(
      `${(cx + r * Math.cos(angle)).toFixed(1)},${(cy + r * Math.sin(angle)).toFixed(1)}`,
    );
  }
  return pts.join(" ");
}

// Grid layout: flat-top hex -> offset columns
// col spacing = W * 0.75, row spacing = H
// odd columns shift down by H/2
const cols = 6;
const rows = 4;
const colSpacing = W * 0.75; // 42
const rowSpacing = H; // 48

const gridOriginX = 50;
const gridOriginY = 44;

function hexCenter(col, row) {
  const x = gridOriginX + col * colSpacing;
  const y =
    gridOriginY + row * rowSpacing + (col % 2 === 1 ? rowSpacing / 2 : 0);
  return { x, y };
}

// Build hex cells: [col, row]
const allCells = [];
for (let c = 0; c < cols; c++) {
  const maxRow = c % 2 === 1 ? rows - 1 : rows;
  for (let r = 0; r < maxRow; r++) {
    allCells.push({ col: c, row: r });
  }
}

// Accent cells: specific positions get filled colors
const accentMap = {
  "1,1": { fill: "#dbeafe", stroke: "#93c5fd", icon: "gear" },
  "2,2": { fill: "#ede9fe", stroke: "#c4b5fd", icon: "shield" },
  "3,0": { fill: "#dcfce7", stroke: "#86efac", icon: "bolt" },
  "4,2": { fill: "#fef3c7", stroke: "#fcd34d", icon: null },
};

// Glow cells
const glowCells = new Set(["1,1", "3,0"]);

// Icons
const gearIcon = svg(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
    stroke: "#3b82f6",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z",
    stroke: "#3b82f6",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const shieldIcon = svg(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z",
    stroke: "#7c3aed",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "m9 12 2 2 4-4",
    stroke: "#7c3aed",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const boltIcon = svg(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M13 2 3 14h9l-1 8 10-12h-9l1-8Z",
    stroke: "#16a34a",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const iconMap = { gear: gearIcon, shield: shieldIcon, bolt: boltIcon };

// Build the SVG hexagons
const hexPolygons = allCells.map((cell) => {
  const key = `${cell.col},${cell.row}`;
  const { x, y } = hexCenter(cell.col, cell.row);
  const accent = accentMap[key];

  return svg("polygon", {
    points: hexPoints(x, y, R),
    fill: accent ? accent.fill : "#fafafa",
    stroke: accent ? accent.stroke : "#e5e7eb",
    strokeWidth: accent ? "1.5" : "1",
    opacity: accent ? "1" : "0.85",
  });
});

const hexSvg = svg(
  "svg",
  {
    viewBox: "0 0 480 400",
    width: "480",
    height: "400",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    style: {
      position: "absolute",
      top: "0",
      left: "0",
      width: "480px",
      height: "400px",
    },
  },
  ...hexPolygons,
);

// Icon overlays positioned absolutely over the accent hex centers
function iconOverlay(col, row, icon) {
  const { x, y } = hexCenter(col, row);
  const isGlow = glowCells.has(`${col},${row}`);
  const accent = accentMap[`${col},${row}`];
  return h(
    "div",
    {
      position: "absolute",
      left: `${x - 14}px`,
      top: `${y - 14}px`,
      width: "28px",
      height: "28px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "50%",
      boxShadow: isGlow
        ? `0 0 16px 4px ${accent.fill}, 0 0 32px 8px ${accent.fill}`
        : "none",
    },
    icon,
  );
}

const iconOverlays = [
  iconOverlay(1, 1, iconMap.gear),
  iconOverlay(2, 2, iconMap.shield),
  iconOverlay(3, 0, iconMap.bolt),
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
      height: "400px",
      display: "flex",
    },
    hexSvg,
    ...iconOverlays,
  ),
);

export default { element, width: 480, height: 400 };
