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

const tiers = [
  {
    width: 340,
    bg: "#dbeafe",
    border: "#93c5fd",
    value: "10,000",
    label: "Visitors",
    color: "#2563eb",
  },
  {
    width: 260,
    bg: "#ede9fe",
    border: "#c4b5fd",
    value: "3,200",
    label: "Signups",
    color: "#7c3aed",
  },
  {
    width: 180,
    bg: "#fef3c7",
    border: "#fcd34d",
    value: "840",
    label: "Activated",
    color: "#d97706",
  },
  {
    width: 100,
    bg: "#dcfce7",
    border: "#86efac",
    value: "320",
    label: "Converted",
    color: "#16a34a",
  },
];

const barHeight = 36;
const gap = 12;
const totalBarsHeight = tiers.length * barHeight + (tiers.length - 1) * gap;
const startY = (400 - totalBarsHeight) / 2;

function dashedLines() {
  const lines = [];
  for (let i = 0; i < tiers.length - 1; i++) {
    const currentW = tiers[i].width;
    const nextW = tiers[i + 1].width;
    const y1 = startY + i * (barHeight + gap) + barHeight;
    const y2 = y1 + gap;
    const cx = 520 / 2;

    // Left dashed line
    lines.push(
      svg("line", {
        x1: String(cx - currentW / 2),
        y1: String(y1),
        x2: String(cx - nextW / 2),
        y2: String(y2),
        stroke: "#d4d4d8",
        strokeWidth: "1",
        strokeDasharray: "3,3",
      }),
    );
    // Right dashed line
    lines.push(
      svg("line", {
        x1: String(cx + currentW / 2),
        y1: String(y1),
        x2: String(cx + nextW / 2),
        y2: String(y2),
        stroke: "#d4d4d8",
        strokeWidth: "1",
        strokeDasharray: "3,3",
      }),
    );
  }
  return svg(
    "svg",
    {
      width: "520",
      height: "400",
      viewBox: "0 0 520 400",
      xmlns: "http://www.w3.org/2000/svg",
      style: { position: "absolute", top: 0, left: 0 },
    },
    ...lines,
  );
}

function tierRow(tier, index) {
  const y = startY + index * (barHeight + gap);

  return h(
    "div",
    {
      display: "flex",
      position: "absolute",
      top: `${y}px`,
      left: "0px",
      width: "520px",
      alignItems: "center",
      justifyContent: "center",
    },
    // Bar
    h("div", {
      display: "flex",
      width: `${tier.width}px`,
      height: `${barHeight}px`,
      background: tier.bg,
      border: `1.5px solid ${tier.border}`,
      borderRadius: "10px",
    }),
    // Label pill
    h(
      "div",
      {
        display: "flex",
        position: "absolute",
        left: `${520 / 2 + tier.width / 2 + 16}px`,
        alignItems: "center",
        gap: "4px",
        background: "#fff",
        padding: "4px 12px",
        borderRadius: "100px",
        boxShadow: "0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)",
        whiteSpace: "nowrap",
      },
      h(
        "span",
        {
          display: "flex",
          fontSize: "13px",
          fontWeight: 700,
          color: tier.color,
        },
        tier.value,
      ),
      h(
        "span",
        {
          display: "flex",
          fontSize: "12px",
          fontWeight: 500,
          color: "#71717a",
        },
        tier.label,
      ),
    ),
  );
}

const element = h(
  "div",
  {
    display: "flex",
    position: "relative",
    width: "520px",
    height: "400px",
    fontFamily: '"Plus Jakarta Sans", sans-serif',
  },
  dashedLines(),
  ...tiers.map((t, i) => tierRow(t, i)),
);

export default { element, width: 520, height: 400 };
