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

const tagIcon = svg(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "2",
    y: "4",
    width: "14",
    height: "3",
    rx: "1.5",
    fill: "#6366f1",
  }),
  svg("rect", {
    x: "2",
    y: "9",
    width: "10",
    height: "3",
    rx: "1.5",
    fill: "#a5b4fc",
  }),
  svg("rect", {
    x: "2",
    y: "14",
    width: "6",
    height: "2",
    rx: "1",
    fill: "#c7d2fe",
  }),
);

const tag = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "7px",
    background: "#fff",
    borderRadius: "100px",
    padding: "7px 14px 7px 10px",
    fontSize: "13px",
    fontWeight: 600,
    color: "#1a1a1a",
    boxShadow: "0 1px 2px rgba(0,0,0,0.03), 0 2px 8px rgba(0,0,0,0.04)",
  },
  tagIcon,
  "Comment on Stripe",
);

const avatarEl = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "32px",
    height: "32px",
    borderRadius: "50%",
    background: "#6366f1",
    color: "#fff",
    fontSize: "14px",
    fontWeight: 700,
    flexShrink: 0,
  },
  "L",
);

const cardHeaderEl = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    marginBottom: "10px",
  },
  avatarEl,
  h(
    "span",
    { fontSize: "13px", fontWeight: 700, color: "#1a1a1a" },
    "Lucas Muller",
  ),
);

const messageEl = h(
  "div",
  {
    display: "flex",
    fontSize: "14px",
    fontWeight: 500,
    color: "#444",
    lineHeight: 1.5,
    marginBottom: "14px",
  },
  h("span", { color: "#6366f1", fontWeight: 600 }, "@Andy"),
  h("span", { marginLeft: "4px" }, "when can we review the proposal?"),
);

function reaction(emoji, count) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "4px",
      background: "#fff",
      border: "1px solid #e5e5e5",
      borderRadius: "100px",
      padding: "4px 10px 4px 6px",
      fontSize: "12px",
      fontWeight: 600,
      color: "#555",
    },
    h("span", { fontSize: "13px" }, emoji),
    String(count),
  );
}

const plusIcon = svg(
  "svg",
  {
    width: "14",
    height: "14",
    viewBox: "0 0 14 14",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M7 3v8M3 7h8",
    stroke: "#999",
    strokeWidth: "1.5",
    strokeLinecap: "round",
  }),
);

const reactionAdd = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    width: "28px",
    height: "28px",
    background: "#fff",
    border: "1px solid #e5e5e5",
    borderRadius: "50%",
  },
  plusIcon,
);

const reactions = h(
  "div",
  { display: "flex", alignItems: "center", gap: "6px" },
  reaction("📌", 8),
  reaction("⭐", 3),
  reaction("🚀", 7),
  reactionAdd,
);

const mainCard = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    borderRadius: "16px",
    padding: "18px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)",
  },
  cardHeaderEl,
  messageEl,
  reactions,
);

const cardShadow = h("div", {
  display: "flex",
  position: "absolute",
  bottom: "0",
  left: "16px",
  right: "16px",
  height: "100%",
  background: "#fff",
  borderRadius: "16px",
  boxShadow: "0 1px 2px rgba(0,0,0,0.03), 0 2px 8px rgba(0,0,0,0.04)",
});

const cardStack = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    position: "relative",
    width: "100%",
    paddingBottom: "8px",
  },
  cardShadow,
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
  h(
    "div",
    {
      display: "flex",
      flexDirection: "column",
      gap: "12px",
      alignItems: "center",
      width: "420px",
    },
    tag,
    cardStack,
  ),
);

export default { element, width: 500, height: 320 };
