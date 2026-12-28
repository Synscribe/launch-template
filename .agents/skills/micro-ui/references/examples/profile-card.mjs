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

// SVG icons
const editIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "16",
    height: "16",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M11.5 1.5l3 3M2 11l8.5-8.5 3 3L5 14H2v-3z",
    stroke: "#6b7280",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const settingsIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "16",
    height: "16",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", {
    cx: "8",
    cy: "8",
    r: "2",
    stroke: "#6b7280",
    strokeWidth: "1.5",
  }),
  svg("path", {
    d: "M13.4 10a1.2 1.2 0 0 0 .24 1.32l.04.04a1.44 1.44 0 1 1-2.04 2.04l-.04-.04a1.2 1.2 0 0 0-1.32-.24 1.2 1.2 0 0 0-.72 1.1v.12a1.44 1.44 0 1 1-2.88 0v-.06A1.2 1.2 0 0 0 5.9 13.4a1.2 1.2 0 0 0-1.32.24l-.04.04a1.44 1.44 0 1 1-2.04-2.04l.04-.04A1.2 1.2 0 0 0 2.78 10.28a1.2 1.2 0 0 0-1.1-.72H1.56a1.44 1.44 0 1 1 0-2.88h.06A1.2 1.2 0 0 0 2.6 5.9a1.2 1.2 0 0 0-.24-1.32l-.04-.04A1.44 1.44 0 1 1 4.36 2.5l.04.04a1.2 1.2 0 0 0 1.32.24h.06a1.2 1.2 0 0 0 .72-1.1V1.56a1.44 1.44 0 0 1 2.88 0v.06a1.2 1.2 0 0 0 .72 1.1 1.2 1.2 0 0 0 1.32-.24l.04-.04a1.44 1.44 0 1 1 2.04 2.04l-.04.04a1.2 1.2 0 0 0-.24 1.32v.06a1.2 1.2 0 0 0 1.1.72h.12a1.44 1.44 0 0 1 0 2.88h-.06a1.2 1.2 0 0 0-1.1.72z",
    stroke: "#6b7280",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const userIcon = svg(
  "svg",
  {
    viewBox: "0 0 24 24",
    fill: "none",
    width: "24",
    height: "24",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", {
    cx: "12",
    cy: "8",
    r: "4",
    stroke: "#9ca3af",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M4 21v-1a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v1",
    stroke: "#9ca3af",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const phoneIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "14",
    height: "14",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M14.5 11.2v2a1.33 1.33 0 0 1-1.45 1.33A13.2 13.2 0 0 1 7.3 11.87a13 13 0 0 1-4-4A13.2 13.2 0 0 1 .67 2.12 1.33 1.33 0 0 1 2 .67h2a1.33 1.33 0 0 1 1.33 1.15 8.56 8.56 0 0 0 .47 1.87 1.33 1.33 0 0 1-.3 1.4L4.5 6.1a10.67 10.67 0 0 0 4 4l1.01-1a1.33 1.33 0 0 1 1.41-.3 8.56 8.56 0 0 0 1.87.47A1.33 1.33 0 0 1 14 10.6v.6z",
    stroke: "#ffffff",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const messageIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "14",
    height: "14",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M14 10.67a1.33 1.33 0 0 1-1.33 1.33H4.67L1.33 15V3.33A1.33 1.33 0 0 1 2.67 2h10a1.33 1.33 0 0 1 1.33 1.33v7.34z",
    stroke: "#1a1a1a",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

// Floating action buttons (left side)
const fab = (icon) =>
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "36px",
      height: "36px",
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.08)",
    },
    icon,
  );

const floatingActions = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
    position: "absolute",
    left: "0px",
    top: "50%",
    transform: "translateY(-50%)",
  },
  fab(editIcon),
  fab(settingsIcon),
);

// Color dots (right side)
const colorDot = (color, selected) => {
  if (selected) {
    return h(
      "div",
      {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "16px",
        height: "16px",
        borderRadius: "50%",
        background: color,
      },
      h("div", {
        display: "flex",
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        background: "#fff",
      }),
    );
  }
  return h("div", {
    display: "flex",
    width: "16px",
    height: "16px",
    borderRadius: "50%",
    background: color,
  });
};

const colorDots = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    position: "absolute",
    right: "0px",
    top: "50%",
    transform: "translateY(-50%)",
  },
  colorDot("#1a1a1a", true),
  colorDot("#6366f1", false),
  colorDot("#f59e0b", false),
  colorDot("#10b981", false),
);

// Shadow card behind
const shadowCard = h("div", {
  display: "flex",
  position: "absolute",
  top: "52px",
  left: "68px",
  width: "380px",
  height: "280px",
  background: "#fff",
  borderRadius: "20px",
  boxShadow:
    "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
});

// Avatar
const avatar = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "48px",
    height: "48px",
    borderRadius: "50%",
    background: "#f3f4f6",
    flexShrink: 0,
  },
  userIcon,
);

// Profile header
const profileHeader = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    marginBottom: "24px",
  },
  avatar,
  h("span", { fontSize: "18px", fontWeight: 700 }, "Fatima Uma"),
);

// Info rows
const infoRow = (label, value) =>
  h(
    "div",
    { display: "flex", justifyContent: "space-between", alignItems: "center" },
    h("span", { fontSize: "13px", fontWeight: 500, color: "#9ca3af" }, label),
    h("span", { fontSize: "13px", fontWeight: 600, color: "#1a1a1a" }, value),
  );

const infoRows = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    gap: "14px",
    marginBottom: "24px",
  },
  infoRow("Home town", "Singapore"),
  infoRow("Bookings", "3 times"),
);

// Action buttons
const btnPrimary = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "10px 24px",
    borderRadius: "100px",
    fontSize: "13px",
    fontWeight: 600,
    background: "#1a1a1a",
    color: "#fff",
  },
  phoneIcon,
  "Call",
);

const btnSecondary = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    padding: "10px 24px",
    borderRadius: "100px",
    fontSize: "13px",
    fontWeight: 600,
    background: "#f3f4f6",
    color: "#1a1a1a",
  },
  messageIcon,
  "Message",
);

const actions = h(
  "div",
  { display: "flex", gap: "10px" },
  btnPrimary,
  btnSecondary,
);

// Main card
const card = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "380px",
    background: "#fff",
    borderRadius: "20px",
    padding: "28px 28px 24px",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
  },
  profileHeader,
  infoRows,
  actions,
);

// Container with relative positioning for floating elements
const container = h(
  "div",
  {
    display: "flex",
    position: "relative",
    padding: "40px 60px",
  },
  shadowCard,
  card,
  floatingActions,
  colorDots,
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
  container,
);

export default { element, width: 560, height: 420 };
