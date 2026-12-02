"use client";

import { motion } from "framer-motion";

import {
  EASE,
  FAINT,
  INK,
  INSET,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  SPRING,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

const STATION = { x: 46, y: 104 };
const SITES = [
  { label: "Site 1", x: 150, y: 20 },
  { label: "Site 2", x: 150, y: 112 },
];
const MACHINES = [
  { site: 0, label: "Excavator A", x: 196, y: 64 },
  { site: 0, label: "Excavator B", x: 270, y: 64 },
  { site: 1, label: "Excavator C", x: 196, y: 156 },
  { site: 1, label: "Excavator D", x: 270, y: 156 },
];
/** Which machine the operator is on, per phase. */
const ORDER = [0, 1, 3, 2, 0, 3];

function Excavator({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g
      fill="none"
      stroke={color}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="2"
    >
      <rect height="7" rx="3.5" width="28" x={x - 18} y={y - 2} />
      <path d={`M ${x - 14} ${y - 2} v -11 h 12 v 11`} />
      <path
        d={`M ${x - 2} ${y - 9} L ${x + 9} ${y - 20} L ${x + 16} ${y - 6}`}
      />
    </g>
  );
}

/** One station, four machines on two sites: the operator's link hops between them. */
export default function MultiMachineMultiSiteVisual() {
  const { ref, phase } = useLoop(ORDER.length, 1250);
  const active = ORDER[phase];
  const target = MACHINES[active];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="system">ONE STATION</LiveBadge>}
          title="Machines across your sites"
        />

        <svg
          aria-hidden="true"
          className="w-full"
          style={{ height: 190 }}
          viewBox="0 0 320 190"
        >
          {SITES.map((site) => (
            <g key={site.label}>
              <rect
                fill={INSET}
                height="70"
                rx="12"
                width="160"
                x={site.x}
                y={site.y}
              />
              <text
                fill={MUTED}
                fontSize="10"
                fontWeight="700"
                x={site.x + 10}
                y={site.y + 15}
              >
                {site.label}
              </text>
            </g>
          ))}

          {MACHINES.map((machine) => (
            <line
              key={`line-${machine.label}`}
              stroke={FAINT}
              strokeDasharray="2 5"
              x1={STATION.x + 22}
              x2={machine.x - 20}
              y1={STATION.y}
              y2={machine.y}
            />
          ))}
          <motion.line
            animate={{ x2: target.x - 20, y2: target.y }}
            stroke={TONES.system.fg}
            strokeLinecap="round"
            strokeWidth="2.4"
            transition={{ duration: 0.6, ease: EASE }}
            x1={STATION.x + 22}
            x2={target.x - 20}
            y1={STATION.y}
            y2={target.y}
          />

          {MACHINES.map((machine, index) => (
            <g key={machine.label}>
              <Excavator
                color={index === active ? INK : MUTED}
                x={machine.x}
                y={machine.y}
              />
              <text
                fill={index === active ? INK : MUTED}
                fontSize="9.5"
                fontWeight="600"
                textAnchor="middle"
                x={machine.x}
                y={machine.y + 20}
              >
                {machine.label}
              </text>
            </g>
          ))}

          <rect
            fill={INK}
            height="44"
            rx="10"
            width="44"
            x={STATION.x - 22}
            y={STATION.y - 22}
          />
          <path
            d={`M ${STATION.x - 10} ${STATION.y + 10} h 20 M ${STATION.x} ${STATION.y + 10} V ${STATION.y - 6}`}
            stroke="#fff"
            strokeLinecap="round"
            strokeWidth="3"
          />
          <motion.circle
            key={`hop-${phase}`}
            animate={{ scale: 1, opacity: 1 }}
            cx={STATION.x}
            cy={STATION.y - 9}
            fill={TONES.human.solid}
            initial={{ scale: 0.4, opacity: 0.4 }}
            r="4.5"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
            transition={SPRING}
          />
          <text
            fill={MUTED}
            fontSize="10"
            fontWeight="700"
            textAnchor="middle"
            x={STATION.x}
            y={STATION.y + 38}
          >
            Operator
          </text>
        </svg>

        <p className="m-0 text-[12px] font-semibold" style={{ color: MUTED }}>
          Now running{" "}
          <span style={{ color: INK }}>
            {target.label}, {SITES[target.site].label}
          </span>
        </p>
      </Plate>
    </VisualFrame>
  );
}
