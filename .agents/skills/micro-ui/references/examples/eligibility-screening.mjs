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

const checkSvg = svg(
  "svg",
  {
    viewBox: "0 0 14 14",
    fill: "none",
    width: "14",
    height: "14",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M3 7.5l2.8 2.8L11 4",
    stroke: "#ffffff",
    strokeWidth: "2.2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const checkIconDone = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "28px",
    height: "28px",
    borderRadius: "50%",
    background: "#16a34a",
    flexShrink: 0,
  },
  checkSvg,
);

const checkIconPending = h("div", {
  display: "flex",
  width: "28px",
  height: "28px",
  borderRadius: "50%",
  background: "transparent",
  border: "2px solid #d1d5db",
  flexShrink: 0,
});

const manufacturingRow = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 12px",
    borderRadius: "10px",
  },
  checkIconDone,
  h(
    "span",
    {
      fontSize: "14px",
      fontWeight: 500,
      flex: 1,
      color: "#1a1a1a",
    },
    "Manufacturing",
  ),
  h(
    "span",
    {
      fontSize: "13px",
      fontWeight: 700,
      color: "#16a34a",
      background: "#f0fdf4",
      padding: "3px 10px",
      borderRadius: "100px",
    },
    "$24,800",
  ),
);

const unusedRow = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 12px",
    borderRadius: "10px",
  },
  checkIconPending,
  h(
    "span",
    {
      fontSize: "14px",
      fontWeight: 500,
      flex: 1,
      color: "#9ca3af",
    },
    "Unused Merchandise",
  ),
);

const checklist = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    gap: "2px",
    marginBottom: "20px",
  },
  manufacturingRow,
  unusedRow,
);

const cardHeader = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "24px",
  },
  h(
    "span",
    {
      fontSize: "18px",
      fontWeight: 700,
      lineHeight: 1.3,
      color: "#1a1a1a",
    },
    "Eligibility Screening",
  ),
  h(
    "span",
    {
      fontSize: "11px",
      fontWeight: 600,
      letterSpacing: "0.02em",
      color: "#6b7280",
      background: "#f3f4f6",
      padding: "4px 10px",
      borderRadius: "100px",
      whiteSpace: "nowrap",
    },
    "FREE",
  ),
);

const refundSection = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    background: "#f0fdf4",
    borderRadius: "14px",
    padding: "16px",
  },
  h(
    "span",
    {
      fontSize: "13px",
      fontWeight: 500,
      color: "#6b7280",
    },
    "Estimated refund",
  ),
  h(
    "span",
    {
      fontSize: "22px",
      fontWeight: 800,
      color: "#16a34a",
    },
    "$45,270",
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
    padding: "32px",
    transform: "rotate(-1deg)",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  cardHeader,
  checklist,
  refundSection,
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
