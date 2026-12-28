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

const cursorSvg = svg(
  "svg",
  {
    viewBox: "0 0 16 20",
    fill: "none",
    width: "16",
    height: "20",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M1 1L1 14.5L4.5 11L8.5 18.5L11 17L7 9.5L12 9.5L1 1Z",
    fill: "#166534",
    stroke: "#166534",
    strokeWidth: "1.2",
    strokeLinejoin: "round",
  }),
);

const starSvg = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "16",
    height: "16",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 1L9.2 5.2L13.5 4.5L10.5 7.5L14 10.5L9.5 10L8 14.5L6.5 10L2 10.5L5.5 7.5L2.5 4.5L6.8 5.2L8 1Z",
    fill: "#9ca3af",
    stroke: "#9ca3af",
    strokeWidth: "0.5",
    strokeLinejoin: "round",
  }),
);

const hl = (text, bg) =>
  h(
    "span",
    {
      display: "flex",
      padding: "2px 6px",
      borderRadius: "4px",
      fontWeight: 600,
      background: bg,
    },
    text,
  );

const promptText = h(
  "div",
  {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "baseline",
    fontSize: "15px",
    fontWeight: 500,
    lineHeight: 1.7,
    color: "#374151",
    marginBottom: "24px",
  },
  h("span", { display: "flex" }, "A "),
  hl("bright", "#fef3c7"),
  h("span", { display: "flex" }, ", high-resolution "),
  hl("3D illustration", "#dcfce7"),
  h("span", { display: "flex" }, " of a "),
  hl("cheerful", "#dbeafe"),
  h("span", { display: "flex" }, " cartoon girl character centered against a "),
  hl("smooth blue background", "#ede9fe"),
  h("span", { display: "flex" }, "."),
  h(
    "div",
    {
      display: "flex",
      marginLeft: "8px",
      marginTop: "4px",
    },
    cursorSvg,
  ),
);

const actionBtn = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "10px 20px",
    background: "#f3f4f6",
    borderRadius: "999px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#374151",
  },
  starSvg,
  h("span", { display: "flex" }, "Add more details"),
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
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  promptText,
  actionBtn,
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

export default { element, width: 520, height: 360 };
