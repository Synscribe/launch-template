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

const constellationLines = svg(
  "svg",
  {
    viewBox: "0 0 360 300",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    width: "360",
    height: "300",
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      width: "360px",
      height: "300px",
    },
  },
  svg("line", {
    x1: "180",
    y1: "150",
    x2: "64",
    y2: "54",
    stroke: "#e5e7eb",
    strokeWidth: "1",
  }),
  svg("line", {
    x1: "180",
    y1: "150",
    x2: "80",
    y2: "240",
    stroke: "#e5e7eb",
    strokeWidth: "1",
  }),
  svg("line", {
    x1: "180",
    y1: "150",
    x2: "286",
    y2: "50",
    stroke: "#e5e7eb",
    strokeWidth: "1",
  }),
  svg("line", {
    x1: "180",
    y1: "150",
    x2: "294",
    y2: "234",
    stroke: "#e5e7eb",
    strokeWidth: "1",
  }),
);

const centerIconSvg = svg(
  "svg",
  {
    width: "28",
    height: "28",
    viewBox: "0 0 28 28",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M17.5 7C17.5 7 16.2 7 14.8 7C12 7 10.5 9.2 10.5 11.5C10.5 13.8 12.2 15.2 14 15.2C15.8 15.2 17.2 14 17.2 12.2C17.2 10.4 15.8 9.5 14.5 9.5C13.2 9.5 12.5 10.2 12.5 10.2",
    stroke: "white",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M10.5 21C10.5 21 11.8 21 13.2 21C16 21 17.5 18.8 17.5 16.5C17.5 14.2 15.8 12.8 14 12.8C12.2 12.8 10.8 14 10.8 15.8C10.8 17.6 12.2 18.5 13.5 18.5C14.8 18.5 15.5 17.8 15.5 17.8",
    stroke: "white",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const centerIcon = h(
  "div",
  {
    position: "absolute",
    width: "56px",
    height: "56px",
    background: "#1a1a1a",
    borderRadius: "14px",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  centerIconSvg,
);

const satelliteStyle = {
  position: "absolute",
  width: "44px",
  height: "44px",
  background: "#fff",
  borderRadius: "12px",
  boxShadow: "0 2px 8px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.06)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

// Top-left: Spreadsheet (green)
const satTL = h(
  "div",
  { ...satelliteStyle, top: "32px", left: "42px" },
  svg(
    "svg",
    {
      width: "22",
      height: "22",
      viewBox: "0 0 22 22",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
    },
    svg("rect", {
      x: "3",
      y: "3",
      width: "16",
      height: "16",
      rx: "2",
      stroke: "#22c55e",
      strokeWidth: "1.6",
    }),
    svg("line", {
      x1: "3",
      y1: "8",
      x2: "19",
      y2: "8",
      stroke: "#22c55e",
      strokeWidth: "1.4",
    }),
    svg("line", {
      x1: "3",
      y1: "13",
      x2: "19",
      y2: "13",
      stroke: "#22c55e",
      strokeWidth: "1.4",
    }),
    svg("line", {
      x1: "9",
      y1: "3",
      x2: "9",
      y2: "19",
      stroke: "#22c55e",
      strokeWidth: "1.4",
    }),
  ),
);

// Bottom-left: Database (blue)
const satBL = h(
  "div",
  { ...satelliteStyle, bottom: "38px", left: "58px" },
  svg(
    "svg",
    {
      width: "22",
      height: "22",
      viewBox: "0 0 22 22",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
    },
    svg("ellipse", {
      cx: "11",
      cy: "6.5",
      rx: "7",
      ry: "2.8",
      stroke: "#3b82f6",
      strokeWidth: "1.6",
    }),
    svg("path", {
      d: "M4 6.5V15.5C4 16.9 7.1 18 11 18C14.9 18 18 16.9 18 15.5V6.5",
      stroke: "#3b82f6",
      strokeWidth: "1.6",
    }),
    svg("path", {
      d: "M4 11C4 12.4 7.1 13.5 11 13.5C14.9 13.5 18 12.4 18 11",
      stroke: "#3b82f6",
      strokeWidth: "1.6",
    }),
  ),
);

// Top-right: Chat (indigo)
const satTR = h(
  "div",
  { ...satelliteStyle, top: "28px", right: "52px" },
  svg(
    "svg",
    {
      width: "22",
      height: "22",
      viewBox: "0 0 22 22",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
    },
    svg("path", {
      d: "M4 5C4 4.2 4.6 3.5 5.5 3.5H16.5C17.4 3.5 18 4.2 18 5V13C18 13.8 17.4 14.5 16.5 14.5H12L8 18V14.5H5.5C4.6 14.5 4 13.8 4 13V5Z",
      stroke: "#6366f1",
      strokeWidth: "1.6",
      strokeLinejoin: "round",
    }),
    svg("circle", { cx: "8.5", cy: "9", r: "1", fill: "#6366f1" }),
    svg("circle", { cx: "11", cy: "9", r: "1", fill: "#6366f1" }),
    svg("circle", { cx: "13.5", cy: "9", r: "1", fill: "#6366f1" }),
  ),
);

// Bottom-right: Dollar/accounting (green)
const satBR = h(
  "div",
  { ...satelliteStyle, bottom: "44px", right: "44px" },
  svg(
    "svg",
    {
      width: "22",
      height: "22",
      viewBox: "0 0 22 22",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
    },
    svg("circle", {
      cx: "11",
      cy: "11",
      r: "7.5",
      stroke: "#16a34a",
      strokeWidth: "1.6",
    }),
    svg("path", {
      d: "M11 6.5V15.5",
      stroke: "#16a34a",
      strokeWidth: "1.4",
      strokeLinecap: "round",
    }),
    svg("path", {
      d: "M13.2 8.5H9.8C9 8.5 8.5 9.1 8.5 9.75C8.5 10.4 9 11 9.8 11H12.2C13 11 13.5 11.6 13.5 12.25C13.5 12.9 13 13.5 12.2 13.5H8.8",
      stroke: "#16a34a",
      strokeWidth: "1.4",
      strokeLinecap: "round",
      strokeLinejoin: "round",
    }),
  ),
);

// Order: lines first, then center, then satellites (later paints on top)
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
      width: "360px",
      height: "300px",
      display: "flex",
    },
    constellationLines,
    centerIcon,
    satTL,
    satBL,
    satTR,
    satBR,
  ),
);

export default { element, width: 400, height: 340 };
