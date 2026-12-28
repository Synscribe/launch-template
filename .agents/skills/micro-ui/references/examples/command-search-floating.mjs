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
    width: "18",
    height: "18",
    viewBox: "0 0 18 18",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("circle", {
    cx: "7.5",
    cy: "7.5",
    r: "5.5",
    stroke: "#9ca3af",
    strokeWidth: "1.5",
  }),
  svg("path", {
    d: "M11.5 11.5L16 16",
    stroke: "#9ca3af",
    strokeWidth: "1.5",
    strokeLinecap: "round",
  }),
);

const searchBar = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    background: "#fff",
    borderRadius: "12px",
    padding: "14px 16px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)",
  },
  searchIcon,
  h(
    "span",
    { flex: 1, fontSize: "14px", fontWeight: 400, color: "#9ca3af" },
    "Search docs, snippets, APIs...",
  ),
  h(
    "span",
    {
      fontSize: "11px",
      fontWeight: 500,
      color: "#6b7280",
      background: "#f3f4f6",
      padding: "4px 8px",
      borderRadius: "6px",
      flexShrink: 0,
    },
    "⌘K",
  ),
);

function pill(label, variant) {
  const styles = {
    indigo: { background: "#eef2ff", color: "#4f46e5", fontWeight: 600 },
    mint: { background: "#ecfdf5", color: "#10b981", fontWeight: 600 },
    active: { background: "#111827", color: "#fff", fontWeight: 600 },
    outline: {
      background: "#fff",
      color: "#6b7280",
      border: "1px solid #e5e7eb",
    },
  };
  return h(
    "span",
    {
      display: "flex",
      fontSize: "12px",
      fontWeight: 500,
      padding: "6px 14px",
      borderRadius: "100px",
      ...styles[variant],
    },
    label,
  );
}

const filterPills = h(
  "div",
  { display: "flex", gap: "8px", padding: "0 4px" },
  pill("Docs", "indigo"),
  pill("API", "mint"),
  pill("Guides", "active"),
  pill("All", "outline"),
);

function resultIcon(variant) {
  const bgMap = {
    doc: { background: "#eef2ff", color: "#4f46e5" },
    api: { background: "#ecfdf5", color: "#10b981" },
    guide: { background: "#f3f4f6", color: "#6b7280" },
  };
  const iconPaths = {
    doc: [
      svg("path", {
        d: "M4 2h6l4 4v8a1 1 0 01-1 1H4a1 1 0 01-1-1V3a1 1 0 011-1z",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      svg("path", {
        d: "M10 2v4h4",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
    api: [
      svg("path", {
        d: "M4 6l4-4 4 4M4 10l4 4 4-4",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
    guide: [
      svg("path", {
        d: "M3 3h10v10H3z",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
      svg("path", {
        d: "M3 7h10M7 3v10",
        stroke: "currentColor",
        strokeWidth: "1.5",
        strokeLinecap: "round",
        strokeLinejoin: "round",
      }),
    ],
  };
  const s = bgMap[variant];
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "32px",
      height: "32px",
      borderRadius: "8px",
      flexShrink: 0,
      ...s,
    },
    svg(
      "svg",
      {
        width: "16",
        height: "16",
        viewBox: "0 0 16 16",
        fill: "none",
        xmlns: "http://www.w3.org/2000/svg",
        color: s.color,
      },
      ...iconPaths[variant],
    ),
  );
}

function matchTag(pct, variant) {
  const styles = {
    high: { background: "#eef2ff", color: "#4f46e5" },
    mid: { background: "#ecfdf5", color: "#10b981" },
    low: { background: "#f3f4f6", color: "#6b7280" },
  };
  return h(
    "span",
    {
      display: "flex",
      flexShrink: 0,
      fontSize: "11px",
      fontWeight: 600,
      padding: "4px 10px",
      borderRadius: "100px",
      ...styles[variant],
    },
    pct,
  );
}

function resultRow(iconVariant, title, snippet, pct, tagVariant, selected) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      gap: "12px",
      padding: "12px 14px",
      borderRadius: "10px",
      borderLeft: selected ? "3px solid #4f46e5" : "3px solid transparent",
      background: selected ? "#fafafe" : "transparent",
    },
    resultIcon(iconVariant),
    h(
      "div",
      { display: "flex", flexDirection: "column", flex: 1 },
      h("span", { fontSize: "13px", fontWeight: 600, lineHeight: 1.3 }, title),
      h(
        "span",
        {
          fontSize: "12px",
          color: "#6b7280",
          marginTop: "2px",
          lineHeight: 1.3,
        },
        snippet,
      ),
    ),
    matchTag(pct, tagVariant),
  );
}

const resultStack = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    background: "#fff",
    borderRadius: "14px",
    padding: "6px",
    gap: "2px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.04), 0 4px 12px rgba(0,0,0,0.06)",
  },
  resultRow(
    "doc",
    "Authentication Flow",
    "Configure OAuth2 with refresh tokens...",
    "98%",
    "high",
    true,
  ),
  resultRow(
    "api",
    "Rate Limiting Guide",
    "Implement sliding window rate limits...",
    "94%",
    "mid",
    false,
  ),
  resultRow(
    "guide",
    "Webhook Events",
    "Subscribe to real-time event streams...",
    "87%",
    "low",
    false,
  ),
);

const shortcuts = h(
  "div",
  {
    display: "flex",
    justifyContent: "center",
    background: "#fff",
    borderRadius: "10px",
    padding: "10px 16px",
    boxShadow: "0 1px 2px rgba(0,0,0,0.03), 0 2px 8px rgba(0,0,0,0.04)",
  },
  h(
    "span",
    { fontSize: "11px", fontWeight: 400, color: "#9ca3af" },
    "↑↓ navigate · ↵ open · esc close",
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
    color: "#111827",
  },
  h(
    "div",
    { display: "flex", flexDirection: "column", gap: "12px", width: "480px" },
    searchBar,
    filterPills,
    resultStack,
    shortcuts,
  ),
);

export default { element, width: 560, height: 460 };
