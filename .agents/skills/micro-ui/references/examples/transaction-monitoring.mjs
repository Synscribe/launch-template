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

const importIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "16",
    height: "16",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 3v10M5 10l3 3 3-3",
    stroke: "#2563eb",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const exportIcon = svg(
  "svg",
  {
    viewBox: "0 0 16 16",
    fill: "none",
    width: "16",
    height: "16",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 13V3M5 6l3-3 3 3",
    stroke: "#16a34a",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const liveDot = h("div", {
  display: "flex",
  width: "6px",
  height: "6px",
  background: "#16a34a",
  borderRadius: "50%",
});

const liveBadge = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "6px",
    fontSize: "11px",
    fontWeight: 600,
    color: "#16a34a",
    background: "#f0fdf4",
    padding: "5px 12px",
    borderRadius: "100px",
  },
  liveDot,
  h("span", { display: "flex" }, "LIVE"),
);

const cardHeader = h(
  "div",
  {
    display: "flex",
    alignItems: "flex-start",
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
    "Transaction Monitoring",
  ),
  liveBadge,
);

function feedItem(icon, iconBg, title, meta) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "10px 12px",
      borderRadius: "10px",
    },
    h(
      "div",
      {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "32px",
        height: "32px",
        borderRadius: "8px",
        background: iconBg,
        flexShrink: 0,
      },
      icon,
    ),
    h(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        flex: 1,
      },
      h(
        "span",
        {
          fontSize: "14px",
          fontWeight: 600,
          lineHeight: 1.3,
          color: "#1a1a1a",
        },
        title,
      ),
      h(
        "span",
        {
          fontSize: "11px",
          color: "#9ca3af",
          fontWeight: 500,
          marginTop: "2px",
        },
        meta,
      ),
    ),
    h(
      "span",
      {
        flexShrink: 0,
        fontSize: "11px",
        fontWeight: 600,
        padding: "4px 12px",
        borderRadius: "100px",
        background: "#f0fdf4",
        color: "#16a34a",
      },
      "Eligible",
    ),
  );
}

const feed = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    gap: "4px",
  },
  feedItem(
    importIcon,
    "#eff6ff",
    "Import #4821 — Steel coils",
    "ERP · Just now",
  ),
  feedItem(
    exportIcon,
    "#f0fdf4",
    "Export #4820 — Fabricated parts",
    "ABI · 2m ago",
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
  feed,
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

export default { element, width: 520, height: 340 };
