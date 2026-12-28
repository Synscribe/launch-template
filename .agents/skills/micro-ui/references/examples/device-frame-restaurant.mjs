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

const searchIcon = svg(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", {
    cx: "11",
    cy: "11",
    r: "8",
    stroke: "#9ca3af",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("line", {
    x1: "21",
    y1: "21",
    x2: "16.65",
    y2: "16.65",
    stroke: "#9ca3af",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const checkIcon = svg(
  "svg",
  {
    width: "10",
    height: "10",
    viewBox: "0 0 24 24",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("polyline", {
    points: "20 6 9 17 4 12",
    stroke: "#fff",
    strokeWidth: "3",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

function badge(label, variant) {
  const isGreen = variant === "green";
  return h(
    "span",
    {
      display: "flex",
      fontSize: "10px",
      fontWeight: 600,
      padding: "3px 8px",
      borderRadius: "999px",
      lineHeight: 1,
      background: isGreen ? "#dcfce7" : "#fee2e2",
      color: isGreen ? "#16a34a" : "#ef4444",
    },
    label,
  );
}

function ingredientRow(name, badgeLabel, badgeVariant) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "8px 0",
      borderTop: "1px solid #f3f4f6",
    },
    h(
      "span",
      { display: "flex", fontSize: "12px", fontWeight: 600, color: "#374151" },
      name,
    ),
    badge(badgeLabel, badgeVariant),
  );
}

function checkbox() {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "16px",
      height: "16px",
      background: "#3b82f6",
      borderRadius: "4px",
      flexShrink: 0,
    },
    checkIcon,
  );
}

function tableRow(item, qty, price) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      padding: "6px 0",
      borderTop: "1px solid #f3f4f6",
    },
    h("div", { display: "flex", width: "24px", flexShrink: 0 }, checkbox()),
    h(
      "span",
      {
        display: "flex",
        flex: 1,
        fontSize: "11px",
        fontWeight: 500,
        color: "#374151",
        marginLeft: "8px",
      },
      item,
    ),
    h(
      "span",
      {
        display: "flex",
        fontSize: "11px",
        fontWeight: 500,
        color: "#374151",
        width: "48px",
        justifyContent: "flex-end",
      },
      qty,
    ),
    h(
      "span",
      {
        display: "flex",
        fontSize: "11px",
        fontWeight: 600,
        color: "#111827",
        width: "40px",
        justifyContent: "flex-end",
      },
      price,
    ),
  );
}

function activityRow(initials, bgColor, role, desc, time) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      padding: "8px 0",
      borderTop: "1px solid #f3f4f6",
    },
    h("div", {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "32px",
      height: "32px",
      borderRadius: "50%",
      background: bgColor,
      flexShrink: 0,
    }),
    h(
      "div",
      { display: "flex", flexDirection: "column", flex: 1 },
      h(
        "span",
        {
          display: "flex",
          fontSize: "12px",
          fontWeight: 600,
          color: "#111827",
        },
        role,
      ),
      h(
        "span",
        {
          display: "flex",
          fontSize: "11px",
          color: "#9ca3af",
          fontWeight: 400,
        },
        desc,
      ),
    ),
    h(
      "span",
      {
        display: "flex",
        fontSize: "10px",
        color: "#9ca3af",
        fontWeight: 500,
        flexShrink: 0,
      },
      time,
    ),
  );
}

// Chrome bar dots
const dots = h(
  "div",
  { display: "flex", gap: "6px", flexShrink: 0 },
  h("div", {
    display: "flex",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#ef4444",
  }),
  h("div", {
    display: "flex",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#fbbf24",
  }),
  h("div", {
    display: "flex",
    width: "12px",
    height: "12px",
    borderRadius: "50%",
    background: "#22c55e",
  }),
);

const chromeBar = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    background: "#f3f4f6",
    padding: "12px 16px",
  },
  dots,
  h(
    "div",
    {
      display: "flex",
      flex: 1,
      background: "#e5e7eb",
      borderRadius: "8px",
      padding: "6px 12px",
      fontSize: "12px",
      fontWeight: 500,
      color: "#6b7280",
      justifyContent: "center",
    },
    "restaurant.app",
  ),
);

// Ingredients card
const ingredientsCard = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "16px",
    flex: 1,
  },
  h(
    "span",
    {
      display: "flex",
      fontSize: "13px",
      fontWeight: 700,
      marginBottom: "10px",
      color: "#111827",
    },
    "Ingredients",
  ),
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "6px",
      background: "#f9fafb",
      border: "1px solid #e5e7eb",
      borderRadius: "8px",
      padding: "6px 10px",
      marginBottom: "12px",
    },
    searchIcon,
    h(
      "span",
      { display: "flex", fontSize: "11px", color: "#9ca3af", fontWeight: 400 },
      "Search items...",
    ),
  ),
  ingredientRow("Peach", "All Set", "green"),
  ingredientRow("Grapes", "Needs Refill", "red"),
);

// Table header
const tableHeader = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    paddingBottom: "8px",
  },
  h("div", { display: "flex", width: "24px" }),
  h(
    "span",
    {
      display: "flex",
      flex: 1,
      fontSize: "10px",
      fontWeight: 600,
      color: "#9ca3af",
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      marginLeft: "8px",
    },
    "Item",
  ),
  h(
    "span",
    {
      display: "flex",
      fontSize: "10px",
      fontWeight: 600,
      color: "#9ca3af",
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      width: "48px",
      justifyContent: "flex-end",
    },
    "Qty",
  ),
  h(
    "span",
    {
      display: "flex",
      fontSize: "10px",
      fontWeight: 600,
      color: "#9ca3af",
      textTransform: "uppercase",
      letterSpacing: "0.04em",
      width: "40px",
      justifyContent: "flex-end",
    },
    "Price",
  ),
);

// Order items card
const orderCard = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "16px",
    flex: 1,
  },
  h(
    "span",
    {
      display: "flex",
      fontSize: "13px",
      fontWeight: 700,
      marginBottom: "10px",
      color: "#111827",
    },
    "Order Items",
  ),
  tableHeader,
  tableRow("Salmon", "0.1 kg", "$0.1"),
  tableRow("Basil", "0.1 kg", "$0.1"),
);

// Activity card
const activityCard = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    border: "1px solid #e5e7eb",
    borderRadius: "12px",
    padding: "16px",
  },
  h(
    "span",
    {
      display: "flex",
      fontSize: "13px",
      fontWeight: 700,
      marginBottom: "10px",
      color: "#111827",
    },
    "Activity",
  ),
  activityRow(
    "",
    "#c084fc",
    "Manager",
    "Updated inventory counts",
    "45 mins ago",
  ),
  activityRow("", "#60a5fa", "Owner", "Approved new supplier", "45 mins ago"),
);

// Content area (2-column top row + full-width bottom)
const contentArea = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    padding: "20px",
    gap: "16px",
  },
  h("div", { display: "flex", gap: "16px" }, ingredientsCard, orderCard),
  activityCard,
);

// Browser frame
const browser = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    width: "460px",
    background: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.04), 0 4px 8px rgba(0,0,0,0.04), 0 12px 24px rgba(0,0,0,0.06), 0 24px 48px rgba(0,0,0,0.08)",
  },
  chromeBar,
  contentArea,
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
  browser,
);

export default { element, width: 520, height: 480 };
