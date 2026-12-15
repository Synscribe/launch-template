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

const personIcon = svg(
  "svg",
  {
    width: "10",
    height: "10",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", { cx: "8", cy: "5", r: "3", fill: "#fff" }),
  svg("path", {
    d: "M2 14c0-3.3 2.7-6 6-6s6 2.7 6 6",
    stroke: "#fff",
    strokeWidth: "2",
    fill: "none",
  }),
);

function dealAvatar(bg) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "20px",
      height: "20px",
      borderRadius: "50%",
      background: bg,
    },
    personIcon,
  );
}

function dealCard(name, amount, avatarBg) {
  return h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      background: "#fafaf9",
      borderRadius: "10px",
      padding: "10px",
    },
    h(
      "span",
      {
        fontSize: "12px",
        fontWeight: 600,
        lineHeight: 1.3,
        marginBottom: "6px",
        color: "#27272a",
      },
      name,
    ),
    h(
      "div",
      {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      },
      h(
        "span",
        { fontSize: "12px", fontWeight: 700, color: "#3f3f46" },
        amount,
      ),
      dealAvatar(avatarBg),
    ),
  );
}

function kanbanCol(title, count, card) {
  return h(
    "div",
    { display: "flex", flexDirection: "column", flex: 1 },
    h(
      "div",
      {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: "8px",
        padding: "0 2px",
      },
      h(
        "span",
        {
          fontSize: "11px",
          fontWeight: 700,
          color: "#9ca3af",
          textTransform: "uppercase",
          letterSpacing: "0.04em",
        },
        title,
      ),
      h(
        "div",
        {
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "11px",
          fontWeight: 700,
          color: "#6b7280",
          background: "#f3f4f6",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
        },
        String(count),
      ),
    ),
    card,
  );
}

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
    { fontSize: "18px", fontWeight: 800, color: "#1a1a1a" },
    "Deal Pipeline",
  ),
  h(
    "span",
    { fontSize: "14px", fontWeight: 600, color: "#6b7280" },
    "$145,000",
  ),
);

const kanban = h(
  "div",
  { display: "flex", gap: "10px" },
  kanbanCol("Lead", 1, dealCard("Acme Corp", "$45k", "#64748b")),
  kanbanCol("Proposal", 1, dealCard("Meridian", "$62k", "#2563eb")),
  kanbanCol("Won", 1, dealCard("BluePeak", "$38k", "#52525b")),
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
  kanban,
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
