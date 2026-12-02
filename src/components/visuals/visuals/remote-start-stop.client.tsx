"use client";

import { AnimatePresence, motion } from "framer-motion";

import {
  BRAND,
  EASE,
  FAINT,
  INK,
  INSET,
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
const DEEP = "color-mix(in srgb, var(--ink) 22%, var(--paper))";
const KIT = TONES.human.solid;

/**
 * The loop starts with the engine running, so it wraps without a jump:
 * stop sent, engine off, start sent, then three phases of running.
 */
const STATUS = [
  "Stop sent from the station",
  "Engine off",
  "Start sent from the station",
  "Engine running",
  "Engine running",
  "Engine running",
];

const BUTTON = { x: 56, y: 92 };
const MACHINE = { x: 170, y: 144, scale: 0.9 };
const ANTENNA = { x: 245.6, y: 34.2 };
const STACK = { x: 217.25, y: 64 };
const LINK = { x1: 88, y1: 82, x2: 240, y2: 36 };

/**
 * Side view, facing right, ground at y = 0, about 220 × 122 units.
 * Copied into multi-machine-multi-site.client.tsx; promote it to the kit if a third visual needs it.
 */
function Excavator({ paint, line }: { paint: string; line: number }) {
  const outline = {
    stroke: INK,
    strokeLinejoin: "round" as const,
    strokeWidth: line,
  };
  return (
    <g>
      <path
        d="M 118 -40 L 152 -110 Q 157 -118 166 -114 L 192 -100 L 188 -92 L 164 -104 L 130 -34 Z"
        fill={paint}
        {...outline}
      />
      <path
        d="M 140 -34 L 168 -88"
        stroke={INK}
        strokeLinecap="round"
        strokeWidth={line * 1.4}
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
        height="14"
        rx="7"
        width="106"
        x="17"
        y="-20"
        {...outline}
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
        d="M 20 -62 V -44 M 28 -62 V -44 M 36 -62 V -44 M 44 -62 V -44"
        stroke={INK}
        strokeLinecap="round"
        strokeOpacity="0.45"
        strokeWidth={line * 0.7}
      />
      <path
        d="M 72 -32 L 72 -100 Q 72 -106 78 -106 L 108 -106 Q 113 -106 115 -101 L 124 -68 L 124 -32 Z"
        fill={paint}
        {...outline}
      />
      <path
        d="M 78 -56 L 78 -100 L 107 -100 L 117 -67 L 117 -56 Z"
        fill={PAPER}
        stroke={INK}
        strokeLinejoin="round"
        strokeOpacity="0.55"
        strokeWidth={line * 0.7}
      />
    </g>
  );
}

/** A station button sends one pulse to the machine, and the engine wakes or winds down. */
export default function RemoteStartStopVisual() {
  const { ref, phase, running } = useLoop(STATUS.length, 1350);
  const engineOn = phase !== 1 && phase !== 2;
  const buttonOn = phase >= 2;
  const sending = phase === 0 || phase === 2;
  const place = `translate(${MACHINE.x} ${MACHINE.y}) scale(${MACHINE.scale})`;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={engineOn} tone={engineOn ? "human" : "neutral"}>
              {engineOn ? "RUNNING" : "OFF"}
            </LiveBadge>
          }
          title="Engine start and stop"
        />

        <svg aria-hidden="true" className="block w-full" viewBox="0 20 380 152">
          {/* Ground under the machine, and the walk the operator no longer makes. */}
          <path
            d="M 156 144 H 374"
            stroke={INK}
            strokeLinecap="round"
            strokeOpacity="0.3"
            strokeWidth="2"
          />
          <path
            d="M 56 140 V 160 H 106 M 212 160 H 262 V 150"
            fill="none"
            stroke={FAINT}
            strokeDasharray="1 5"
            strokeLinecap="round"
            strokeWidth="1.75"
          />
          <text
            fill={MUTED}
            fontSize="11"
            fontWeight="600"
            textAnchor="middle"
            x="159"
            y="164"
          >
            No walk to the cab
          </text>

          {/* The command link from the station to the kit's antenna. */}
          <line
            stroke={KIT}
            strokeDasharray="2 6"
            strokeLinecap="round"
            strokeWidth="2"
            {...LINK}
          />
          {running && sending ? (
            <motion.circle
              animate={{ cx: LINK.x2, cy: LINK.y2, opacity: [0, 1, 1, 0] }}
              cx={LINK.x1}
              cy={LINK.y1}
              fill={KIT}
              initial={{ cx: LINK.x1, cy: LINK.y1, opacity: 0 }}
              key={phase}
              r="4.5"
              transition={{
                delay: 0.25,
                duration: 0.85,
                ease: EASE,
                times: [0, 0.12, 0.85, 1],
              }}
            />
          ) : null}

          {/* Exhaust: the sign that the engine is running. */}
          {engineOn && running
            ? [0, 0.6, 1.2].map((delay) => (
                <motion.circle
                  animate={{
                    cx: STACK.x - 11,
                    cy: STACK.y - 30,
                    opacity: [0, 0.75, 0],
                    r: 7.5,
                  }}
                  cx={STACK.x}
                  cy={STACK.y}
                  fill={FAINT}
                  initial={{ cx: STACK.x, cy: STACK.y, opacity: 0, r: 2.5 }}
                  key={delay}
                  r="2.5"
                  transition={{
                    delay,
                    duration: 1.8,
                    ease: "easeOut",
                    repeat: Infinity,
                  }}
                />
              ))
            : null}
          {engineOn && !running ? (
            <g fill={FAINT}>
              <circle cx={STACK.x - 3} cy={STACK.y - 7} opacity="0.6" r="4" />
              <circle cx={STACK.x - 9} cy={STACK.y - 19} opacity="0.4" r="6" />
              <circle cx={STACK.x - 15} cy={STACK.y - 32} opacity="0.2" r="8" />
            </g>
          ) : null}

          {/* The machine: pale while off, machine yellow once the engine runs. */}
          <motion.g
            animate={
              running && phase === 3 ? { x: [0, -1.6, 1.2, -0.7, 0] } : { x: 0 }
            }
            initial={{ x: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <g transform={place}>
              <Excavator line={2.2} paint={PAPER} />
            </g>
            <g
              style={{
                opacity: engineOn ? 1 : 0,
                transition: "opacity 0.6s ease",
              }}
            >
              <g transform={place}>
                <Excavator line={2.2} paint={INSET} />
              </g>
            </g>
            {/* The kit on the cab roof: antenna and camera. */}
            <path
              d={`M ${ANTENNA.x} 49 V ${ANTENNA.y + 3}`}
              stroke={KIT}
              strokeLinecap="round"
              strokeWidth="2.2"
            />
            <circle
              cx={ANTENNA.x}
              cy={ANTENNA.y}
              fill={KIT}
              r="3.6"
              stroke={INK}
              strokeWidth="1.5"
            />
            <rect
              fill={KIT}
              height="6.5"
              rx="2"
              stroke={INK}
              strokeWidth="1.5"
              width="13"
              x="256"
              y="42"
            />
          </motion.g>

          {/* The station's power button. */}
          {running && sending ? (
            <motion.circle
              animate={{ opacity: 0, r: 44 }}
              cx={BUTTON.x}
              cy={BUTTON.y}
              fill="none"
              initial={{ opacity: 0.7, r: 30 }}
              key={`ring-${phase}`}
              r="30"
              stroke={KIT}
              strokeWidth="2"
              transition={{ duration: 0.9, ease: EASE }}
            />
          ) : null}
          <motion.g
            animate={{ scale: running && sending ? [1, 0.9, 1] : 1 }}
            initial={{ scale: 1 }}
            key={`press-${sending ? phase : "rest"}`}
            style={{
              transformBox: "fill-box",
              transformOrigin: "center",
            }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <circle
              cx={BUTTON.x}
              cy={BUTTON.y}
              fill={PAPER}
              r="30"
              stroke={INK}
              strokeWidth="2"
            />
            <circle
              cx={BUTTON.x}
              cy={BUTTON.y}
              fill={KIT}
              r="24"
              style={{
                opacity: buttonOn ? 1 : 0,
                transition: "opacity 0.35s ease",
              }}
            />
            <g
              fill="none"
              strokeLinecap="round"
              strokeWidth="3.2"
              style={{
                stroke: buttonOn ? "#fff" : INK,
                transition: "stroke 0.35s ease",
              }}
            >
              <path
                d={`M ${BUTTON.x - 7.5} ${BUTTON.y - 7.5} A 11 11 0 1 0 ${BUTTON.x + 7.5} ${BUTTON.y - 7.5}`}
              />
              <path d={`M ${BUTTON.x} ${BUTTON.y - 13} V ${BUTTON.y - 1}`} />
            </g>
          </motion.g>
          <text
            fill={MUTED}
            fontSize="11.5"
            fontWeight="600"
            textAnchor="middle"
            x={BUTTON.x}
            y="38"
          >
            Operator station
          </text>
        </svg>

        <div
          className="mt-3 flex h-9 items-center gap-2.5 rounded-full px-3.5 text-[12.5px] font-semibold"
          style={{ background: SHADE }}
        >
          <span
            className="size-2 flex-none rounded-full"
            style={{
              background: engineOn ? KIT : FAINT,
              transition: "background-color 0.4s ease",
            }}
          />
          <span className="relative block h-[18px] flex-1 overflow-hidden">
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
                className="absolute inset-0 leading-[18px]"
                exit={{ filter: "blur(6px)", opacity: 0, y: -6 }}
                initial={{ filter: "blur(6px)", opacity: 0, y: 6 }}
                key={STATUS[phase]}
                transition={{ duration: 0.28, ease: EASE }}
              >
                {STATUS[phase]}
              </motion.span>
            </AnimatePresence>
          </span>
        </div>
      </Plate>
    </VisualFrame>
  );
}
