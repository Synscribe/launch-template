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

const chainLinkIcon = svg(
  "svg",
  {
    width: "18",
    height: "18",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M6.5 9.5a3 3 0 0 0 4.24 0l2-2a3 3 0 0 0-4.24-4.24l-1 1",
    stroke: "#6b7280",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
  svg("path", {
    d: "M9.5 6.5a3 3 0 0 0-4.24 0l-2 2a3 3 0 0 0 4.24 4.24l1-1",
    stroke: "#6b7280",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const plusIcon = svg(
  "svg",
  {
    width: "16",
    height: "16",
    viewBox: "0 0 16 16",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 3v10M3 8h10",
    stroke: "#9ca3af",
    strokeWidth: "1.5",
    strokeLinecap: "round",
  }),
);

const geminiIcon = svg(
  "svg",
  {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M10 2C10 6.418 6.418 10 2 10C6.418 10 10 13.582 10 18C10 13.582 13.582 10 18 10C13.582 10 10 6.418 10 2Z",
    fill: "#4285F4",
  }),
);

const replitIcon = svg(
  "svg",
  {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("rect", {
    x: "3",
    y: "3",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "#F26522",
  }),
  svg("rect", {
    x: "11",
    y: "3",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "#F26522",
    opacity: "0.5",
  }),
  svg("rect", {
    x: "3",
    y: "11",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "#F26522",
    opacity: "0.5",
  }),
  svg("rect", {
    x: "11",
    y: "11",
    width: "6",
    height: "6",
    rx: "1.5",
    fill: "#F26522",
    opacity: "0.3",
  }),
);

function integrationRow(icon, title, subtitle) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      padding: "12px 0",
    },
    h(
      "div",
      {
        width: "40px",
        height: "40px",
        borderRadius: "10px",
        background: "#f3f4f6",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      },
      icon,
    ),
    h(
      "div",
      {
        display: "flex",
        flexDirection: "column",
        marginLeft: "14px",
        flex: 1,
      },
      h("div", { fontSize: "14px", fontWeight: 600, lineHeight: "1.3" }, title),
      h(
        "div",
        {
          fontSize: "12px",
          fontWeight: 400,
          color: "#9ca3af",
          lineHeight: "1.3",
          marginTop: "2px",
        },
        subtitle,
      ),
    ),
    h(
      "div",
      {
        width: "36px",
        height: "36px",
        borderRadius: "8px",
        border: "1.5px solid #e5e7eb",
        background: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        marginLeft: "14px",
      },
      plusIcon,
    ),
  );
}

const card = h(
  "div",
  {
    width: "420px",
    background: "#fff",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow:
      "0 1px 2px rgba(0,0,0,0.03), 0 4px 8px rgba(0,0,0,0.04), 0 12px 32px rgba(0,0,0,0.06), 0 32px 64px rgba(0,0,0,0.06)",
    display: "flex",
    flexDirection: "column",
  },
  // Header
  h(
    "div",
    {
      background: "#f4f4f4",
      padding: "16px 24px",
      display: "flex",
      alignItems: "center",
    },
    chainLinkIcon,
    h(
      "span",
      {
        fontSize: "13px",
        fontWeight: 600,
        color: "#6b7280",
        marginLeft: "8px",
      },
      "Integrations",
    ),
  ),
  // Body
  h(
    "div",
    {
      padding: "20px 24px",
      display: "flex",
      flexDirection: "column",
    },
    integrationRow(geminiIcon, "Gemini", "The AI model that thinks"),
    // Dashed divider
    h("div", {
      borderTop: "1.5px dashed #e5e7eb",
      width: "100%",
    }),
    integrationRow(replitIcon, "Replit", "The AI model that builds"),
  ),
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

export default { element, width: 460, height: 300 };
