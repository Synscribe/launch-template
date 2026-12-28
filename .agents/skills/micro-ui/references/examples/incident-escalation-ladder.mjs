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

const alertIcon = svg(
  "svg",
  {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 2L1.5 13h13L8 2z",
    stroke: "#d97706",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M8 6.5v3M8 11.5v.01",
    stroke: "#d97706",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const escalateIcon = svg(
  "svg",
  {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 12V4M5 7l3-3 3 3",
    stroke: "#dc2626",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M3 14h10",
    stroke: "#dc2626",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const resolvedIcon = svg(
  "svg",
  {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", {
    cx: "8",
    cy: "8",
    r: "6",
    stroke: "#16a34a",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M5.5 8l2 2 3.5-3.5",
    stroke: "#16a34a",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

function timelineDot(borderColor, bgColor) {
  return h("div", {
    display: "flex",
    width: "10px",
    height: "10px",
    borderRadius: "50%",
    border: `2px solid ${borderColor}`,
    background: bgColor,
    flexShrink: 0,
  });
}

function timelineLine() {
  return h("div", {
    display: "flex",
    width: "2px",
    flex: 1,
    background: "#f4f4f5",
    marginTop: "4px",
  });
}

function timelineStep(
  time,
  dotBorderColor,
  dotBg,
  icon,
  label,
  labelColor,
  chip,
) {
  const railChildren = [timelineDot(dotBorderColor, dotBg)];
  if (chip !== undefined || label !== "Resolved") {
    railChildren.push(timelineLine());
  }

  const contentChildren = [
    h(
      "div",
      { display: "flex", alignItems: "center", gap: "8px" },
      h(
        "div",
        {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "20px",
          height: "20px",
          flexShrink: 0,
        },
        icon,
      ),
      h(
        "span",
        {
          display: "flex",
          fontSize: "14px",
          fontWeight: 600,
          lineHeight: 1.3,
          color: labelColor || "#18181b",
        },
        label,
      ),
    ),
  ];

  if (chip) {
    contentChildren.push(chip);
  }

  return h(
    "div",
    {
      display: "flex",
      alignItems: "flex-start",
      gap: "16px",
      paddingBottom:
        chip !== undefined || label !== "Resolved" ? "20px" : "0px",
    },
    h(
      "div",
      {
        display: "flex",
        fontSize: "12px",
        fontWeight: 600,
        color: "#a1a1aa",
        width: "40px",
        flexShrink: 0,
        paddingTop: "5px",
        justifyContent: "flex-end",
      },
      time,
    ),
    h(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        flexShrink: 0,
        width: "12px",
        paddingTop: "6px",
      },
      ...railChildren,
    ),
    h(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        flex: 1,
        paddingTop: "2px",
      },
      ...contentChildren,
    ),
  );
}

const responderChip = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "12px",
    fontWeight: 500,
    color: "#18181b",
    background: "#fafafa",
    padding: "3px 10px 3px 3px",
    borderRadius: "100px",
    border: "1px solid #f4f4f5",
    marginTop: "6px",
  },
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      fontSize: "9px",
      fontWeight: 700,
      color: "#fff",
      background: "#2563eb",
      flexShrink: 0,
    },
    "MT",
  ),
  "Mike T.",
);

const header = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "6px",
  },
  h(
    "span",
    {
      display: "flex",
      fontSize: "12px",
      fontWeight: 600,
      color: "#71717a",
      letterSpacing: "0.02em",
    },
    "INC-4821",
  ),
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "5px",
      fontSize: "11px",
      fontWeight: 700,
      color: "#dc2626",
      background: "#fef2f2",
      padding: "4px 10px",
      borderRadius: "100px",
      letterSpacing: "0.03em",
    },
    h("div", {
      display: "flex",
      width: "6px",
      height: "6px",
      background: "#dc2626",
      borderRadius: "50%",
    }),
    "SEV-1 CRITICAL",
  ),
);

const timeline = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
  },
  timelineStep(
    "09:14",
    "#d97706",
    "#fffbeb",
    alertIcon,
    "Alert triggered",
    null,
    undefined,
  ),
  timelineStep(
    "09:22",
    "#dc2626",
    "#fef2f2",
    escalateIcon,
    "Escalated to L2",
    null,
    responderChip,
  ),
  timelineStep(
    "09:48",
    "#16a34a",
    "#f0fdf4",
    resolvedIcon,
    "Resolved",
    "#16a34a",
    undefined,
  ),
);

const card = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "28px 32px 32px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  header,
  h(
    "span",
    {
      display: "flex",
      fontSize: "17px",
      fontWeight: 700,
      lineHeight: 1.3,
      marginBottom: "24px",
      color: "#18181b",
    },
    "Database connection pool exhaustion",
  ),
  timeline,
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
    color: "#18181b",
  },
  card,
);

export default { element, width: 480, height: 380 };
