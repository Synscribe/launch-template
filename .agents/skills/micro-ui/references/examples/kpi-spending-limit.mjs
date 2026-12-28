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

const backCard1 = h("div", {
  position: "absolute",
  width: "420px",
  height: "100%",
  background: "#fff",
  borderRadius: "20px",
  left: "-6px",
  top: "-14px",
  boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.03)",
});

const backCard2 = h("div", {
  position: "absolute",
  width: "420px",
  height: "100%",
  background: "#fff",
  borderRadius: "20px",
  left: "-3px",
  top: "-7px",
  boxShadow: "0 1px 2px rgba(0,0,0,0.05), 0 4px 12px rgba(0,0,0,0.04)",
});

const progressBar = h(
  "div",
  {
    width: "100%",
    height: "8px",
    borderRadius: "4px",
    display: "flex",
    overflow: "hidden",
    marginBottom: "20px",
    background: "#f3f4f6",
  },
  h("div", {
    width: "40%",
    height: "100%",
    background: "#312e81",
    flexShrink: 0,
  }),
  h("div", {
    width: "20%",
    height: "100%",
    background: "#6366f1",
    flexShrink: 0,
  }),
);

const statsRow = h(
  "div",
  { display: "flex", marginBottom: "20px" },
  h(
    "div",
    { display: "flex", flexDirection: "column", marginRight: "32px" },
    h(
      "span",
      {
        fontSize: "22px",
        fontWeight: 800,
        lineHeight: "1.2",
        color: "#1a1a1a",
      },
      "40%",
    ),
    h(
      "span",
      { fontSize: "11px", fontWeight: 500, color: "#9ca3af", marginTop: "2px" },
      "Used",
    ),
  ),
  h(
    "div",
    { display: "flex", flexDirection: "column" },
    h(
      "span",
      {
        fontSize: "22px",
        fontWeight: 800,
        lineHeight: "1.2",
        color: "#1a1a1a",
      },
      "60%",
    ),
    h(
      "span",
      { fontSize: "11px", fontWeight: 500, color: "#9ca3af", marginTop: "2px" },
      "Free",
    ),
  ),
);

const divider = h("div", {
  borderTop: "1.5px dashed #d1d5db",
  marginBottom: "18px",
  width: "100%",
});

function legendDot(color) {
  return h("div", {
    width: "8px",
    height: "8px",
    borderRadius: "50%",
    background: color,
    flexShrink: 0,
  });
}

const legend = h(
  "div",
  { display: "flex", flexDirection: "column", gap: "10px" },
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      fontSize: "12px",
      fontWeight: 500,
      lineHeight: "1.3",
    },
    legendDot("#312e81"),
    h(
      "span",
      { marginLeft: "8px", display: "flex" },
      h("span", {}, "Running (20%) "),
      h("span", { color: "#9ca3af", fontWeight: 400 }, "average of 12 Minutes"),
    ),
  ),
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      fontSize: "12px",
      fontWeight: 500,
      lineHeight: "1.3",
      color: "#9ca3af",
    },
    legendDot("#6366f1"),
    h("span", { marginLeft: "8px" }, "Swimming (20%)"),
  ),
);

const mainCard = h(
  "div",
  {
    position: "relative",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "32px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.06), 0 4px 12px rgba(0,0,0,0.05), 0 12px 28px rgba(0,0,0,0.04), 0 24px 48px rgba(0,0,0,0.03)",
    display: "flex",
    flexDirection: "column",
  },
  // Title
  h(
    "div",
    {
      fontSize: "18px",
      fontWeight: 700,
      lineHeight: "1.3",
      marginBottom: "6px",
      display: "flex",
    },
    h(
      "span",
      { background: "#fef3c7", padding: "1px 5px", borderRadius: "4px" },
      "Spending",
    ),
    h("span", { marginLeft: "5px" }, "Limit"),
  ),
  // Subtitle
  h(
    "div",
    {
      fontSize: "12px",
      fontWeight: 400,
      color: "#9ca3af",
      lineHeight: "1.4",
      marginBottom: "24px",
    },
    "New users by First user primary channel group",
  ),
  progressBar,
  statsRow,
  divider,
  legend,
);

const stack = h(
  "div",
  {
    position: "relative",
    width: "420px",
    display: "flex",
    flexDirection: "column",
  },
  backCard1,
  backCard2,
  mainCard,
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
  stack,
);

export default { element, width: 470, height: 380 };
