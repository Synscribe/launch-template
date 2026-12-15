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

// Company icon (briefcase)
const companyIconSvg = svg(
  "svg",
  {
    viewBox: "0 0 20 20",
    fill: "none",
    width: "20",
    height: "20",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "3",
    y: "5",
    width: "14",
    height: "12",
    rx: "2",
    stroke: "#ffffff",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M7 5V3.5A1.5 1.5 0 0 1 8.5 2h3A1.5 1.5 0 0 1 13 3.5V5",
    stroke: "#ffffff",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M3 10h14",
    stroke: "#ffffff",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// Arrow icon for pay button
const arrowIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "16",
    height: "16",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M3 8h10M9 4l4 4-4 4",
    stroke: "#ffffff",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// Skeleton placeholder bar
const skeleton = (width, height, borderRadius, marginBottom) =>
  h("div", {
    display: "flex",
    width,
    height: `${height}px`,
    background: "#f3f4f6",
    borderRadius: borderRadius || "6px",
    marginBottom: marginBottom || "0px",
  });

// Back layer (deepest)
const layerBack = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    top: "12px",
    left: "56px",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "32px",
    transform: "rotate(3.5deg)",
    opacity: 0.55,
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  skeleton("100%", 40, "10px", "28px"),
  skeleton("70%", 12, "6px", "12px"),
  skeleton("50%", 12, "6px", "28px"),
  skeleton("100%", 44, "12px"),
);

// Middle layer
const layerMid = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    top: "6px",
    left: "36px",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "32px",
    transform: "rotate(1.8deg)",
    opacity: 0.75,
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  skeleton("100%", 40, "10px", "28px"),
  skeleton("65%", 12, "6px", "12px"),
  skeleton("45%", 12, "6px", "28px"),
  skeleton("100%", 44, "12px"),
);

// Front layer (main invoice)
const companyIcon = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "40px",
    height: "40px",
    background: "#7c3aed",
    borderRadius: "10px",
    flexShrink: 0,
  },
  companyIconSvg,
);

const companyInfo = h(
  "div",
  { display: "flex", flexDirection: "column", flex: 1 },
  h("span", { fontSize: "15px", fontWeight: 700 }, "Matango Inc"),
  h(
    "span",
    { fontSize: "12px", fontWeight: 500, color: "#9ca3af", marginTop: "1px" },
    "Invoice MI-1033",
  ),
);

const invoiceStatus = h(
  "span",
  {
    fontSize: "11px",
    fontWeight: 600,
    color: "#a16207",
    background: "#fefce8",
    padding: "4px 10px",
    borderRadius: "100px",
  },
  "Pending",
);

const invoiceHeader = h(
  "div",
  { display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px" },
  companyIcon,
  companyInfo,
  invoiceStatus,
);

const detailRow = (label, value, isAmount) =>
  h(
    "div",
    { display: "flex", alignItems: "center", justifyContent: "space-between" },
    h("span", { fontSize: "13px", fontWeight: 500, color: "#6b7280" }, label),
    h(
      "span",
      {
        fontSize: isAmount ? "22px" : "13px",
        fontWeight: isAmount ? 800 : 600,
        color: "#1a1a1a",
      },
      value,
    ),
  );

const divider = h("div", {
  display: "flex",
  height: "1px",
  background: "#f3f4f6",
});

const invoiceDetails = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    gap: "16px",
    marginBottom: "28px",
  },
  detailRow("Amount due", "$11,000.00", true),
  divider,
  detailRow("Due date", "Jul 30, 2024"),
  detailRow("Issued", "Jul 1, 2024"),
);

const payBtn = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    width: "100%",
    fontSize: "14px",
    fontWeight: 700,
    color: "#fff",
    background: "#1a1a1a",
    padding: "14px 24px",
    borderRadius: "12px",
    letterSpacing: "-0.01em",
  },
  "Pay",
  arrowIcon,
);

const layerFront = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    position: "absolute",
    top: "0px",
    left: "0px",
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    padding: "32px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  invoiceHeader,
  invoiceDetails,
  payBtn,
);

// Credit card
const cardChip = h("div", {
  display: "flex",
  width: "36px",
  height: "26px",
  background: "#e5e7eb",
  borderRadius: "5px",
});

const cardNumber = h(
  "span",
  {
    fontSize: "14px",
    fontWeight: 600,
    color: "#6b7280",
    letterSpacing: "0.08em",
  },
  "•••• •••• •••• 9460",
);

const cardBrand = h(
  "div",
  { display: "flex" },
  h("div", {
    display: "flex",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: "#ef4444",
    opacity: 0.8,
  }),
  h("div", {
    display: "flex",
    width: "24px",
    height: "24px",
    borderRadius: "50%",
    background: "#f59e0b",
    opacity: 0.8,
    marginLeft: "-8px",
  }),
);

const cardBottom = h(
  "div",
  { display: "flex", alignItems: "center", justifyContent: "space-between" },
  h(
    "span",
    {
      fontSize: "11px",
      fontWeight: 600,
      color: "#9ca3af",
      textTransform: "uppercase",
      letterSpacing: "0.06em",
    },
    "J. Tanaka",
  ),
  cardBrand,
);

const creditCard = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    position: "absolute",
    bottom: "24px",
    right: "-10px",
    width: "260px",
    height: "160px",
    background: "#fff",
    borderRadius: "16px",
    padding: "20px 24px",
    transform: "rotate(-2deg)",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  cardChip,
  cardNumber,
  cardBottom,
);

// Scene container
const scene = h(
  "div",
  {
    display: "flex",
    position: "relative",
    width: "520px",
    height: "440px",
  },
  layerBack,
  layerMid,
  layerFront,
  creditCard,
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
  scene,
);

export default { element, width: 600, height: 500 };
