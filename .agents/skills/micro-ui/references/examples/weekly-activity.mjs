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

const clockIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "18",
    height: "18",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 2v4l2.5 2.5",
    stroke: "#2563eb",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("circle", {
    cx: "8",
    cy: "8",
    r: "6",
    stroke: "#2563eb",
    strokeWidth: "1.5",
    fill: "none",
  }),
);

const trendIcon = svg(
  "svg",
  {
    viewBox: "0 0 14 14",
    fill: "none",
    width: "14",
    height: "14",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M2 10l4-4 2.5 2.5L12 4M12 4v3M12 4H9",
    stroke: "#16a34a",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const cardHeader = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    marginBottom: "24px",
  },
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "36px",
      height: "36px",
      borderRadius: "10px",
      background: "#eff6ff",
      flexShrink: 0,
    },
    clockIcon,
  ),
  h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
    },
    h(
      "span",
      {
        fontSize: "18px",
        fontWeight: 700,
        lineHeight: 1.3,
        color: "#1a1a1a",
      },
      "Weekly Activity",
    ),
    h(
      "span",
      {
        fontSize: "12px",
        fontWeight: 500,
        color: "#9ca3af",
        marginTop: "1px",
      },
      "Last 7 days",
    ),
  ),
);

const heroStat = h(
  "div",
  {
    display: "flex",
    alignItems: "baseline",
    justifyContent: "space-between",
    background: "#fafaf9",
    borderRadius: "14px",
    padding: "20px",
    marginBottom: "24px",
  },
  h(
    "div",
    { display: "flex", alignItems: "baseline" },
    h(
      "span",
      {
        fontSize: "36px",
        fontWeight: 800,
        lineHeight: 1,
        color: "#1a1a1a",
      },
      "8,420",
    ),
    h(
      "span",
      {
        fontSize: "14px",
        fontWeight: 500,
        color: "#9ca3af",
        marginLeft: "4px",
      },
      "steps avg",
    ),
  ),
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "4px",
      fontSize: "14px",
      fontWeight: 600,
      color: "#16a34a",
    },
    trendIcon,
    h("span", { display: "flex" }, "+12.3%"),
  ),
);

const CIRC = 94.2;

function dayRing(label, fillColor, offset, isToday) {
  const ringBg = svg("circle", {
    cx: "18",
    cy: "18",
    r: "15",
    fill: "none",
    stroke: offset >= CIRC ? "#f3f4f6" : "#e5e7eb",
    strokeWidth: "3",
  });

  const ringFillAttrs = {
    cx: "18",
    cy: "18",
    r: "15",
    fill: "none",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeDasharray: String(CIRC),
    strokeDashoffset: String(offset),
  };

  if (offset >= CIRC) {
    ringFillAttrs.stroke = "none";
  } else {
    ringFillAttrs.stroke = fillColor;
  }

  const ringFill = svg("circle", ringFillAttrs);

  const ringSvg = svg(
    "svg",
    {
      viewBox: "0 0 36 36",
      width: "36",
      height: "36",
      xmlns: "http://www.w3.org/2000/svg",
      style: "transform: rotate(-90deg)",
    },
    ringBg,
    ringFill,
  );

  return h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "8px",
    },
    h(
      "div",
      {
        display: "flex",
        width: "36px",
        height: "36px",
      },
      ringSvg,
    ),
    h(
      "span",
      {
        fontSize: "11px",
        fontWeight: 600,
        color: isToday ? "#2563eb" : "#9ca3af",
      },
      label,
    ),
  );
}

const weeklyRow = h(
  "div",
  {
    display: "flex",
    justifyContent: "space-between",
    padding: "0 8px",
  },
  dayRing("S", "#16a34a", 0, false),
  dayRing("M", "#16a34a", 0, false),
  dayRing("T", "#16a34a", 0, false),
  dayRing("W", "#2563eb", 28, true),
  dayRing("T", "#2563eb", CIRC, false),
  dayRing("F", "#2563eb", CIRC, false),
  dayRing("S", "#2563eb", CIRC, false),
);

const card = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "32px",
    transform: "rotate(1deg)",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  cardHeader,
  heroStat,
  weeklyRow,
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

export default { element, width: 520, height: 420 };
