function h(type, style, ...children) {
  const props = { style };
  if (children.length === 1) props.children = children[0];
  else if (children.length > 1) props.children = children;
  return { type, props };
}

// --- Layout constants ---
const W = 480;
const H = 420;
const CIRCLE_D = 180;
const CIRCLE_R = CIRCLE_D / 2;

// Circle centers forming a triangle with heavy overlap
const CX = W / 2;
const CY = H / 2;
const SPREAD = 58;

const circles = [
  {
    cx: CX - SPREAD,
    cy: CY - SPREAD + 10,
    color: [59, 130, 246],
    label: "Speed",
    labelX: CX - SPREAD - 70,
    labelY: CY - SPREAD - 72,
  },
  {
    cx: CX + SPREAD,
    cy: CY - SPREAD + 10,
    color: [124, 58, 237],
    label: "Security",
    labelX: CX + SPREAD + 20,
    labelY: CY - SPREAD - 72,
  },
  {
    cx: CX,
    cy: CY + SPREAD + 10,
    color: [34, 197, 94],
    label: "Scale",
    labelX: CX - 24,
    labelY: CY + SPREAD + CIRCLE_R + 8,
  },
];

const FONT = '"Plus Jakarta Sans", sans-serif';

// --- Circle elements ---
const circleElements = circles.map(({ cx, cy, color }) =>
  h("div", {
    position: "absolute",
    width: `${CIRCLE_D}px`,
    height: `${CIRCLE_D}px`,
    borderRadius: "50%",
    left: `${cx - CIRCLE_R}px`,
    top: `${cy - CIRCLE_R}px`,
    backgroundImage: `radial-gradient(circle, rgba(${color.join(",")},0.22) 0%, rgba(${color.join(",")},0.05) 70%)`,
    border: `1.5px solid rgba(${color.join(",")},0.18)`,
  }),
);

// --- Label pills ---
const labelElements = circles.map(({ label, labelX, labelY, color }) =>
  h(
    "div",
    {
      position: "absolute",
      left: `${labelX}px`,
      top: `${labelY}px`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "4px 12px",
      borderRadius: "20px",
      background: "white",
      boxShadow: `0 1px 6px rgba(0,0,0,0.07), 0 0 0 1px rgba(${color.join(",")},0.1)`,
      fontFamily: FONT,
      fontSize: "11px",
      fontWeight: 600,
      color: `rgb(${color.join(",")})`,
    },
    label,
  ),
);

// --- Tiny center dot to mark the sweet spot ---
const centerDot = h("div", {
  position: "absolute",
  width: "8px",
  height: "8px",
  borderRadius: "50%",
  left: `${CX - 4}px`,
  top: `${CY - 4 + 7}px`,
  background: "rgba(255,255,255,0.9)",
  boxShadow: "0 0 8px rgba(0,0,0,0.1)",
});

const element = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    height: "100%",
    fontFamily: FONT,
  },
  h(
    "div",
    {
      position: "relative",
      width: `${W}px`,
      height: `${H}px`,
      display: "flex",
    },
    ...circleElements,
    ...labelElements,
    centerDot,
  ),
);

export default { element, width: W, height: H };
