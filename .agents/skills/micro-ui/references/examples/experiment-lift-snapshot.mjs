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

const starIcon = svg(
  "svg",
  {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M6 1L7.545 4.13l3.455.505-2.5 2.435.59 3.44L6 8.635 2.91 10.51l.59-3.44L1 4.635l3.455-.505L6 1z",
    fill: "#f43f5e",
  }),
);

const liftArrowIcon = svg(
  "svg",
  {
    width: "12",
    height: "12",
    viewBox: "0 0 12 12",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", { d: "M6 2L10 7H2L6 2z", fill: "#fff" }),
);

function metricGroup(caption, value, isSmall) {
  return h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      marginBottom: "12px",
    },
    h(
      "span",
      {
        display: "flex",
        fontSize: "10px",
        fontWeight: 600,
        textTransform: "uppercase",
        letterSpacing: "0.04em",
        color: "#9ca3af",
        marginBottom: "3px",
      },
      caption,
    ),
    h(
      "span",
      {
        display: "flex",
        fontWeight: 700,
        fontSize: isSmall ? "15px" : "22px",
        lineHeight: 1.2,
        color: isSmall ? "#6b7280" : "#1a1a1a",
      },
      value,
    ),
  );
}

const controlPanel = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    borderRadius: "14px",
    padding: "16px",
    background: "#fafaf9",
  },
  h(
    "span",
    {
      display: "flex",
      alignItems: "center",
      gap: "5px",
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      color: "#9ca3af",
      marginBottom: "14px",
    },
    "Control",
  ),
  metricGroup("Conversion", "2.4%", false),
  metricGroup("Revenue", "$12,340", true),
);

const winnerPanel = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    flex: 1,
    borderRadius: "14px",
    padding: "16px",
    background: "#fff1f2",
    border: "1.5px solid rgba(244,63,94,0.15)",
  },
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "5px",
      fontSize: "11px",
      fontWeight: 600,
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      color: "#f43f5e",
      marginBottom: "14px",
    },
    h("span", { display: "flex" }, "Variant B"),
    h("div", { display: "flex", alignItems: "center" }, starIcon),
  ),
  metricGroup("Conversion", "3.8%", false),
  metricGroup("Revenue", "$19,120", true),
);

const liftBadge = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "4px",
    background: "#16a34a",
    color: "#fff",
    fontSize: "13px",
    fontWeight: 700,
    padding: "5px 10px",
    borderRadius: "100px",
    boxShadow: "0 2px 8px rgba(22,163,74,0.25), 0 0 0 3px #fff",
    position: "absolute",
    top: "50%",
    left: "50%",
    marginTop: "-14px",
    marginLeft: "-42px",
  },
  liftArrowIcon,
  "+58.3%",
);

const comparison = h(
  "div",
  {
    display: "flex",
    gap: "10px",
    position: "relative",
  },
  controlPanel,
  winnerPanel,
  liftBadge,
);

const eyebrow = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "10px",
    fontWeight: 700,
    letterSpacing: "0.06em",
    textTransform: "uppercase",
    color: "#f43f5e",
    marginBottom: "6px",
  },
  h("div", {
    display: "flex",
    width: "6px",
    height: "6px",
    borderRadius: "50%",
    background: "#f43f5e",
  }),
  "A/B TEST \u00b7 VARIANT B WINNING",
);

const card = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "28px 28px 24px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  eyebrow,
  h(
    "span",
    {
      display: "flex",
      fontSize: "18px",
      fontWeight: 700,
      color: "#1a1a1a",
      marginBottom: "20px",
    },
    "Homepage Hero CTA",
  ),
  comparison,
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

export default { element, width: 480, height: 340 };
