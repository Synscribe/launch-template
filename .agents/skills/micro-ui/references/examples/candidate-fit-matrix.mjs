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

function avatar(initials, bg) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "30px",
      height: "30px",
      borderRadius: "50%",
      background: bg,
      fontSize: "11px",
      fontWeight: 700,
      color: "#fff",
    },
    initials,
  );
}

function fitPill(label, variant) {
  const styles = {
    strong: { background: "#f5f3ff", color: "#7c3aed" },
    good: { background: "#eff6ff", color: "#2563eb" },
    weak: { background: "#fff7ed", color: "#f97316" },
  };
  const s = styles[variant];
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "52px",
      height: "22px",
      borderRadius: "6px",
      fontSize: "10px",
      fontWeight: 600,
      letterSpacing: "0.01em",
      ...s,
    },
    label,
  );
}

function matrixCell(child) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      padding: "6px 0",
      borderTop: "1px solid #f5f5f4",
      flex: 1,
    },
    child,
  );
}

function colHeader(initials, bg, name) {
  return h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "5px",
      paddingBottom: "10px",
      flex: 1,
    },
    avatar(initials, bg),
    h("span", { fontSize: "10.5px", fontWeight: 600, color: "#78716c" }, name),
  );
}

const technicalIcon = svg(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M5.5 2L2 8l3.5 6M10.5 2L14 8l-3.5 6",
    stroke: "#a8a29e",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const cultureIcon = svg(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", {
    cx: "8",
    cy: "8",
    r: "5.5",
    stroke: "#a8a29e",
    strokeWidth: "1.5",
  }),
  svg("path", {
    d: "M5.5 9.5s1 1.5 2.5 1.5 2.5-1.5 2.5-1.5",
    stroke: "#a8a29e",
    strokeWidth: "1.3",
    strokeLinecap: "round",
  }),
  svg("circle", { cx: "6", cy: "6.5", r: "0.8", fill: "#a8a29e" }),
  svg("circle", { cx: "10", cy: "6.5", r: "0.8", fill: "#a8a29e" }),
);

function rowLabel(icon, label) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      fontSize: "12px",
      fontWeight: 600,
      color: "#1c1917",
      padding: "6px 0",
      borderTop: "1px solid #f5f5f4",
      width: "90px",
      flexShrink: 0,
    },
    icon,
    label,
  );
}

const matrixHeaderRow = h(
  "div",
  { display: "flex", alignItems: "flex-end" },
  h("div", { display: "flex", width: "90px", flexShrink: 0 }),
  colHeader("AK", "#7c3aed", "A. Kim"),
  colHeader("JM", "#2563eb", "J. Mora"),
  colHeader("SR", "#0d9488", "S. Rao"),
);

const technicalRow = h(
  "div",
  { display: "flex", alignItems: "center" },
  rowLabel(technicalIcon, "Technical"),
  matrixCell(fitPill("Strong", "strong")),
  matrixCell(fitPill("Good", "good")),
  matrixCell(fitPill("Strong", "strong")),
);

const cultureRow = h(
  "div",
  { display: "flex", alignItems: "center" },
  rowLabel(cultureIcon, "Culture"),
  matrixCell(fitPill("Strong", "strong")),
  matrixCell(fitPill("Strong", "strong")),
  matrixCell(fitPill("Good", "good")),
);

const checkIcon = svg(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M3 8l3 3 7-7",
    stroke: "#7c3aed",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const shortlist = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    background: "#fafaf9",
    borderRadius: "10px",
    padding: "10px 14px",
  },
  checkIcon,
  h(
    "span",
    { fontSize: "11px", fontWeight: 600, color: "#78716c", marginRight: "2px" },
    "Recommended:",
  ),
  h("span", { fontSize: "11px", fontWeight: 600, color: "#1c1917" }, "A. Kim"),
  h("span", { fontSize: "11px", fontWeight: 400, color: "#7c3aed" }, "(3.8)"),
  h("span", { fontSize: "11px", color: "#a8a29e", margin: "0 2px" }, ","),
  h("span", { fontSize: "11px", fontWeight: 600, color: "#1c1917" }, "S. Rao"),
  h("span", { fontSize: "11px", fontWeight: 400, color: "#7c3aed" }, "(3.2)"),
);

const cardHeader = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: "20px",
  },
  h(
    "span",
    { fontSize: "16px", fontWeight: 700, lineHeight: 1.2, color: "#1c1917" },
    "Senior Frontend Engineer",
  ),
  h(
    "span",
    {
      fontSize: "11px",
      fontWeight: 600,
      color: "#7c3aed",
      background: "#f5f3ff",
      padding: "3px 10px",
      borderRadius: "100px",
    },
    "3 candidates",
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
    padding: "28px 28px 24px",
    transform: "rotate(-1deg)",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  cardHeader,
  h(
    "div",
    { display: "flex", flexDirection: "column", marginBottom: "20px" },
    matrixHeaderRow,
    technicalRow,
    cultureRow,
  ),
  shortlist,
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
    color: "#1c1917",
  },
  card,
);

export default { element, width: 520, height: 380 };
