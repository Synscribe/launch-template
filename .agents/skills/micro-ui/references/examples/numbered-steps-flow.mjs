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

const anchorIconSvg = svg(
  "svg",
  {
    width: "20",
    height: "20",
    viewBox: "0 0 20 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", { d: "M10 2L12.5 7.5L10 17L7.5 7.5L10 2Z", fill: "#f97316" }),
  svg("path", { d: "M10 7L6 10L3 9L10 7Z", fill: "#fb923c" }),
  svg("path", { d: "M10 7L14 10L17 9L10 7Z", fill: "#fb923c" }),
  svg("path", { d: "M8.5 14L6.5 17H8L9 14.5L8.5 14Z", fill: "#fdba74" }),
  svg("path", { d: "M11.5 14L13.5 17H12L11 14.5L11.5 14Z", fill: "#fdba74" }),
);

const arrowSvg = svg(
  "svg",
  {
    width: "16",
    height: "20",
    viewBox: "0 0 16 20",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
  },
  svg("path", {
    d: "M8 0V14",
    stroke: "#d1d5db",
    strokeWidth: "1.5",
    strokeLinecap: "round",
  }),
  svg("path", {
    d: "M3 11L8 17L13 11",
    stroke: "#d1d5db",
    strokeWidth: "1.5",
    strokeLinecap: "round",
    strokeLinejoin: "round",
  }),
);

const arrowConnector = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: "6px 0",
  },
  arrowSvg,
);

const anchorCard = h(
  "div",
  {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    width: "280px",
    background: "#fff",
    borderRadius: "14px",
    padding: "16px 20px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.06)",
    marginBottom: "4px",
  },
  h(
    "div",
    {
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "36px",
      height: "36px",
      background: "#fff7ed",
      borderRadius: "10px",
      flexShrink: 0,
    },
    anchorIconSvg,
  ),
  h(
    "div",
    { display: "flex", flexDirection: "column" },
    h(
      "span",
      { fontSize: "15px", fontWeight: 700, lineHeight: 1.2, color: "#1a1a1a" },
      "Launchdir",
    ),
    h(
      "span",
      { fontSize: "12px", fontWeight: 400, color: "#6b7280", lineHeight: 1.3 },
      "Directory listing service",
    ),
  ),
);

function stepCard(number, numberStyle, title, desc) {
  return h(
    "div",
    {
      display: "flex",
      alignItems: "flex-start",
      gap: "14px",
      width: "340px",
      background: "#fff",
      borderRadius: "14px",
      padding: "16px 20px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 4px 12px rgba(0,0,0,0.06)",
    },
    h(
      "div",
      {
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "28px",
        height: "28px",
        borderRadius: "50%",
        fontSize: "13px",
        fontWeight: 700,
        flexShrink: 0,
        marginTop: "1px",
        ...numberStyle,
      },
      String(number),
    ),
    h(
      "div",
      { display: "flex", flexDirection: "column" },
      h(
        "span",
        {
          fontSize: "14px",
          fontWeight: 700,
          lineHeight: 1.3,
          marginBottom: "2px",
          color: "#1a1a1a",
        },
        title,
      ),
      h(
        "span",
        {
          fontSize: "12px",
          fontWeight: 400,
          color: "#6b7280",
          lineHeight: 1.4,
        },
        desc,
      ),
    ),
  );
}

const steps = [
  {
    number: 1,
    style: { background: "#f97316", color: "#fff" },
    title: "Submit your details",
    desc: "Fill out a short form in less than 10 minutes",
  },
  {
    number: 2,
    style: { background: "#fb923c", color: "#fff" },
    title: "We find the right platforms",
    desc: "Our team matches you to the best directories",
  },
  {
    number: 3,
    style: { background: "#fdba74", color: "#fff" },
    title: "We handle the listings",
    desc: "Your startup gets listed across platforms",
  },
  {
    number: 4,
    style: {
      background: "#ffedd5",
      color: "#f97316",
      border: "1.5px solid #fed7aa",
    },
    title: "You track your progress",
    desc: "Receive a detailed report with live links",
  },
];

const stepElements = steps.flatMap((s, i) => {
  const card = stepCard(s.number, s.style, s.title, s.desc);
  return i < steps.length - 1 ? [card, arrowConnector] : [card];
});

const element = h(
  "div",
  {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    width: "100%",
    height: "100%",
    fontFamily: '"Plus Jakarta Sans", sans-serif',
    color: "#1a1a1a",
  },
  anchorCard,
  arrowConnector,
  ...stepElements,
);

export default { element, width: 420, height: 640 };
