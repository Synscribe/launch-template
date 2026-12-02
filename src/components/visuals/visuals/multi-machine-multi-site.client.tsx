"use client";

import { useEffect, useRef } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  type MotionValue,
} from "framer-motion";

import {
  BRAND,
  EASE,
  FAINT,
  INK,
  INSET,
  LINE,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/* Drawing roles, matching the home page illustration: machine yellow, kit in signal. */
const PAPER = BRAND.surface;
const SHADE = "color-mix(in srgb, var(--ink) 9%, var(--paper))";
const PANEL = "color-mix(in srgb, var(--ink) 5%, var(--paper))";
const DEEP = "color-mix(in srgb, var(--ink) 22%, var(--paper))";
const KIT = TONES.human.solid;

const SCALE = 0.35;
const GROUND = 112;
const BUS = 160;
const STATION = { x: 190, y: 186 };
const SITES = [
  { label: "Jobsite 1", x: 6 },
  { label: "Jobsite 2", x: 194 },
];
const MACHINES = [
  { label: "Excavator 1", site: 0, x: 14 },
  { label: "Excavator 2", site: 0, x: 100 },
  { label: "Excavator 3", site: 1, x: 202 },
  { label: "Excavator 4", site: 1, x: 288 },
];
/** Which machine the operator is on, per phase. Each hop crosses to the other jobsite. */
const ORDER = [0, 2, 1, 3, 0, 2];

/** Where a machine's link lands: under its cab. */
const anchor = (x: number) => x + 34;

/** From the station up to the shared run, along it, then up to one machine. */
function linkPath(x: number) {
  const end = anchor(x);
  const turn = end < STATION.x ? -8 : 8;
  return `M ${STATION.x} ${STATION.y} V ${BUS + 8} Q ${STATION.x} ${BUS} ${STATION.x + turn} ${BUS} H ${end - turn} Q ${end} ${BUS} ${end} ${BUS - 8} V ${GROUND + 5}`;
}

/**
 * Side view, facing right, ground at y = 0, about 220 × 122 units.
 * Copied from remote-start-stop.client.tsx, with the boom, arm and bucket grouped so they can move.
 */
function Excavator({
  paint,
  line,
  swing,
}: {
  paint: string;
  line: number;
  /** Boom angle in degrees. Written to the SVG transform attribute, which carries its own pivot. */
  swing: MotionValue<number>;
}) {
  const boom = useRef<SVGGElement>(null);
  const turn = (degrees: number) =>
    `rotate(${Math.round(degrees * 100) / 100} 124 -38)`;
  useMotionValueEvent(swing, "change", (degrees) => {
    boom.current?.setAttribute("transform", turn(degrees));
  });
  const outline = {
    stroke: INK,
    strokeLinejoin: "round" as const,
    strokeWidth: line,
  };
  return (
    <g>
      <g ref={boom} transform={turn(swing.get())}>
        <path
          d="M 118 -40 L 152 -110 Q 157 -118 166 -114 L 192 -100 L 188 -92 L 164 -104 L 130 -34 Z"
          fill={paint}
          {...outline}
        />
        <path
          d="M 140 -34 L 168 -88"
          stroke={INK}
          strokeLinecap="round"
          strokeWidth={line * 1.3}
        />
        <path
          d="M 182 -100 L 194 -102 L 212 -48 L 204 -45 Z"
          fill={paint}
          {...outline}
        />
        <path
          d="M 200 -48 L 214 -50 L 220 -30 Q 210 -18 196 -28 Q 202 -36 200 -48 Z"
          fill={DEEP}
          {...outline}
        />
      </g>
      <rect
        fill={SHADE}
        height="26"
        rx="13"
        width="124"
        x="8"
        y="-26"
        {...outline}
      />
      <rect
        fill={PAPER}
        height="12"
        rx="6"
        stroke={INK}
        strokeWidth={line * 0.6}
        width="104"
        x="18"
        y="-19"
      />
      <rect fill={DEEP} height="6" width="40" x="50" y="-32" {...outline} />
      <rect
        fill={SHADE}
        height="14"
        rx="1.5"
        width="6"
        x="49.5"
        y="-88"
        {...outline}
      />
      <path
        d="M 6 -32 L 6 -62 Q 6 -72 16 -72 L 72 -75 L 72 -32 Z"
        fill={paint}
        {...outline}
      />
      <path
        d="M 72 -32 L 72 -100 Q 72 -106 78 -106 L 108 -106 Q 113 -106 115 -101 L 124 -68 L 124 -32 Z"
        fill={paint}
        {...outline}
      />
      <path
        d="M 79 -58 L 79 -99 L 106 -99 L 116 -67 L 116 -58 Z"
        fill={PAPER}
        stroke={INK}
        strokeLinejoin="round"
        strokeOpacity="0.55"
        strokeWidth={line * 0.6}
      />
    </g>
  );
}

/**
 * One station at the bottom, four excavators on two jobsites above. The live link
 * redraws to one machine at a time, and only that machine is painted and moving.
 */
export default function MultiMachineMultiSiteVisual() {
  const { ref, phase, running } = useLoop(ORDER.length, 1350);
  const active = ORDER[phase];
  const target = MACHINES[active];
  const status = `${target.label}, ${SITES[target.site].label}`;

  /* The machine being operated works its boom once per phase, and is back at rest before the hop. */
  const dig = useMotionValue(0);
  const still = useMotionValue(0);
  useEffect(() => {
    if (!running) {
      dig.set(0);
      return;
    }
    const controls = animate(dig, [0, -5, 0, 3, 0], {
      duration: 1.25,
      ease: "easeInOut",
    });
    return () => controls.stop();
  }, [dig, phase, running]);

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="human">ONE STATION</LiveBadge>}
          title="Several jobsites"
        />

        <svg aria-hidden="true" className="block w-full" viewBox="0 0 380 228">
          {SITES.map((site) => (
            <g key={site.label}>
              <rect
                fill={PANEL}
                height="128"
                rx="14"
                stroke={LINE}
                width="180"
                x={site.x}
                y="6"
              />
              <text
                fill={INK}
                fontSize="12"
                fontWeight="700"
                x={site.x + 14}
                y="27"
              >
                {site.label}
              </text>
              <path
                d={`M ${site.x + 8} ${GROUND} H ${site.x + 172}`}
                stroke={INK}
                strokeLinecap="round"
                strokeOpacity="0.3"
                strokeWidth="1.5"
              />
            </g>
          ))}

          {/* Every machine has a kit, so every machine has a path back to the station. */}
          {MACHINES.map((machine) => (
            <path
              d={linkPath(machine.x)}
              fill="none"
              key={machine.label}
              stroke={FAINT}
              strokeDasharray="1.5 5"
              strokeLinecap="round"
              strokeWidth="1.75"
            />
          ))}
          {running ? (
            <motion.path
              animate={{ pathLength: 1 }}
              d={linkPath(target.x)}
              fill="none"
              initial={{ pathLength: 0 }}
              key={phase}
              stroke={KIT}
              strokeLinecap="round"
              strokeWidth="2.6"
              transition={{ duration: 0.75, ease: EASE }}
            />
          ) : (
            <path
              d={linkPath(target.x)}
              fill="none"
              stroke={KIT}
              strokeLinecap="round"
              strokeWidth="2.6"
            />
          )}

          {MACHINES.map((machine, index) => {
            const on = index === active;
            const place = `translate(${machine.x} ${GROUND}) scale(${SCALE})`;
            return (
              <g key={machine.label}>
                <g opacity="0.5" transform={place}>
                  <Excavator
                    line={4.6}
                    paint={PAPER}
                    swing={on ? dig : still}
                  />
                </g>
                <g
                  style={{
                    opacity: on ? 1 : 0,
                    transition: "opacity 0.45s ease",
                  }}
                >
                  <g transform={place}>
                    <Excavator
                      swing={on ? dig : still}
                      line={4.6}
                      paint={INSET}
                    />
                  </g>
                </g>
                <circle
                  cx={anchor(machine.x)}
                  cy={GROUND + 5}
                  fill={on ? KIT : PAPER}
                  r="3.6"
                  stroke={on ? INK : FAINT}
                  strokeWidth="1.5"
                  style={{ transition: "fill 0.3s ease, stroke 0.3s ease" }}
                />
                <text
                  fontSize="10.5"
                  fontWeight="700"
                  style={{
                    fill: on ? INK : MUTED,
                    transition: "fill 0.3s ease",
                  }}
                  x={machine.x + 2}
                  y="60"
                >
                  {machine.label}
                </text>
              </g>
            );
          })}

          {/* The operator station: a laptop and two joysticks. */}
          {[-44, 44].map((offset) => (
            <g key={offset}>
              <path
                d={`M ${STATION.x + offset - 9} 220 H ${STATION.x + offset + 9}`}
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="4"
              />
              <path
                d={`M ${STATION.x + offset} 218 L ${STATION.x + offset + offset / 11} 201`}
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="3"
              />
              <circle
                cx={STATION.x + offset + offset / 11}
                cy="198"
                fill={KIT}
                r="5"
                stroke={INK}
                strokeWidth="1.5"
              />
            </g>
          ))}
          <rect
            fill={INK}
            height="30"
            rx="5"
            width="46"
            x={STATION.x - 23}
            y={STATION.y}
          />
          <rect
            fill={PAPER}
            height="20"
            rx="2"
            width="36"
            x={STATION.x - 18}
            y={STATION.y + 5}
          />
          <path
            d={`M ${STATION.x - 12} ${STATION.y + 20} l 6 -6 l 5 3 l 8 -8 l 5 4`}
            fill="none"
            stroke={INK}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeOpacity="0.55"
            strokeWidth="1.5"
          />
          <path
            d={`M ${STATION.x - 30} 220 H ${STATION.x + 30}`}
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="4"
          />
          <circle
            cx={STATION.x}
            cy={STATION.y}
            fill={KIT}
            r="3.6"
            stroke={INK}
            strokeWidth="1.5"
          />
        </svg>

        <p
          className="m-0 mt-3 flex items-center justify-center gap-1.5 text-[12.5px] font-semibold"
          style={{ color: MUTED }}
        >
          <span className="flex-none">Now operating</span>
          <span
            className="relative block h-[18px] w-[150px] overflow-hidden"
            style={{ color: INK }}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                className="absolute inset-0 leading-[18px] whitespace-nowrap"
                exit={{ filter: "blur(6px)", opacity: 0, y: -6 }}
                initial={{ filter: "blur(6px)", opacity: 0, y: 6 }}
                key={status}
                transition={{ duration: 0.25, ease: EASE }}
              >
                {status}
              </motion.span>
            </AnimatePresence>
          </span>
        </p>
      </Plate>
    </VisualFrame>
  );
}
