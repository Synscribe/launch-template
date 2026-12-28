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

// Header icon (sunrise/alarm)
const headerIconSvg = svg(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    width: "18",
    height: "18",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M2 4l2 2",
    stroke: "#6366f1",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M22 4l-2 2",
    stroke: "#6366f1",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M12 2v2",
    stroke: "#6366f1",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M4.93 10.93l1.41 1.41",
    stroke: "#6366f1",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M17.66 12.34l1.41-1.41",
    stroke: "#6366f1",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M2 18h20",
    stroke: "#6366f1",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M7 18a5 5 0 0 1 10 0",
    stroke: "#6366f1",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const headerIcon = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "36px",
    height: "36px",
    borderRadius: "10px",
    background: "#eef2ff",
    flexShrink: 0,
  },
  headerIconSvg,
);

const headerText = h(
  "div",
  { display: "flex", flexDirection: "column" },
  h("span", { fontSize: "18px", fontWeight: 700 }, "Sleep Quality"),
  h(
    "span",
    { fontSize: "12px", fontWeight: 500, color: "#9ca3af", marginTop: "1px" },
    "Last night",
  ),
);

const cardHeader = h(
  "div",
  { display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" },
  headerIcon,
  headerText,
);

// Stat trio
const trioItem = (value, label, color) =>
  h(
    "div",
    { display: "flex", flexDirection: "column", alignItems: "center", flex: 1 },
    h(
      "span",
      {
        fontSize: "22px",
        fontWeight: 700,
        lineHeight: 1,
        color: color || "#1a1a1a",
      },
      value,
    ),
    h(
      "span",
      { fontSize: "11px", fontWeight: 500, color: "#9ca3af", marginTop: "6px" },
      label,
    ),
  );

const trioSep = h("div", {
  display: "flex",
  width: "1px",
  alignSelf: "stretch",
  background: "#f3f4f6",
});

const statTrio = h(
  "div",
  { display: "flex", gap: "12px", marginBottom: "24px" },
  trioItem("+7%", "vs. last week", "#16a34a"),
  trioSep,
  trioItem("7:18", "Time asleep"),
  h("div", {
    display: "flex",
    width: "1px",
    alignSelf: "stretch",
    background: "#f3f4f6",
  }),
  trioItem("83%", "Quality"),
);

// Sleep bar segments
const totalFlex = 8 + 12 + 5 + 10 + 2 + 6 + 14 + 8 + 10 + 1 + 6 + 8;
const barWidth = 356 - 32; // padding 16px each side

const sleepSeg = (flex, color) =>
  h("div", {
    display: "flex",
    width: `${Math.round((flex / totalFlex) * barWidth)}px`,
    height: "28px",
    background: color,
  });

const sleepBar = h(
  "div",
  {
    display: "flex",
    height: "28px",
    borderRadius: "8px",
    overflow: "hidden",
    gap: "1px",
    marginBottom: "8px",
  },
  sleepSeg(8, "#a5b4fc"),
  sleepSeg(12, "#4338ca"),
  sleepSeg(5, "#a5b4fc"),
  sleepSeg(10, "#818cf8"),
  sleepSeg(2, "#fbbf24"),
  sleepSeg(6, "#a5b4fc"),
  sleepSeg(14, "#4338ca"),
  sleepSeg(8, "#818cf8"),
  sleepSeg(10, "#a5b4fc"),
  sleepSeg(1, "#fbbf24"),
  sleepSeg(6, "#818cf8"),
  sleepSeg(8, "#a5b4fc"),
);

const sleepAxis = h(
  "div",
  { display: "flex", justifyContent: "space-between" },
  h("span", { fontSize: "10px", fontWeight: 500, color: "#9ca3af" }, "10 PM"),
  h("span", { fontSize: "10px", fontWeight: 500, color: "#9ca3af" }, "12 AM"),
  h("span", { fontSize: "10px", fontWeight: 500, color: "#9ca3af" }, "2 AM"),
  h("span", { fontSize: "10px", fontWeight: 500, color: "#9ca3af" }, "4 AM"),
  h("span", { fontSize: "10px", fontWeight: 500, color: "#9ca3af" }, "6 AM"),
);

const timelineHeader = h(
  "div",
  {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "12px",
  },
  h(
    "span",
    { fontSize: "13px", fontWeight: 500, color: "#6b7280" },
    "Sleep stages",
  ),
  h(
    "span",
    { fontSize: "13px", fontWeight: 600, color: "#1a1a1a" },
    "10:42 PM – 6:00 AM",
  ),
);

const timelineSection = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    background: "#fafaf9",
    borderRadius: "14px",
    padding: "16px",
  },
  timelineHeader,
  sleepBar,
  sleepAxis,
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
    padding: "32px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  cardHeader,
  statTrio,
  timelineSection,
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

export default { element, width: 520, height: 400 };
