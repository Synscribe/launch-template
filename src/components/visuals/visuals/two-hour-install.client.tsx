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
  SPRING,
  TONES,
  TickDot,
  VisualFrame,
  useLoop,
} from "./_kit";

const PAPER = BRAND.surface;
const SHADE = `color-mix(in srgb, ${INK} 10%, ${PAPER})`;
const DEEP = `color-mix(in srgb, ${INK} 22%, ${PAPER})`;
const KIT = TONES.human.solid;
const KIT_DEEP = TONES.human.fg;

/**
 * The four things that go on the machine. `home` is where the part ends up in
 * the cab drawing, `tray` is its slot in the kit case. Both are in the cab's
 * own coordinates (the home page excavator's cab, y up is negative).
 */
const PARTS = [
  {
    id: "joysticks",
    label: "Joystick actuators",
    home: { x: 212, y: -146 },
    tray: { x: 352, y: -196 },
  },
  {
    id: "pedals",
    label: "Pedal actuators",
    home: { x: 249, y: -116 },
    tray: { x: 410, y: -196 },
  },
  {
    id: "cameras",
    label: "Cameras",
    home: { x: 232, y: -242 },
    tray: { x: 352, y: -136 },
  },
  {
    id: "link",
    label: "Operator link",
    home: { x: 172, y: -251 },
    tray: { x: 410, y: -136 },
  },
] as const;

const STATUS = [
  "Stock machine",
  "Clamping on",
  "Clamping on",
  "Clamping on",
  "Clamping on",
  "Ready to operate",
];
const PROGRESS = [0, 0.22, 0.45, 0.68, 0.9, 1];

function PartShape({ id }: { id: (typeof PARTS)[number]["id"] }) {
  if (id === "joysticks") {
    return (
      <g>
        <line
          stroke={KIT}
          strokeLinecap="round"
          strokeWidth="5.5"
          x1="198"
          x2="224"
          y1="-140"
          y2="-150"
        />
        <circle
          cx="198"
          cy="-140"
          fill={KIT}
          r="8.5"
          stroke={KIT_DEEP}
          strokeWidth="1.8"
        />
        <circle
          cx="224"
          cy="-150"
          fill={PAPER}
          r="5.5"
          stroke={KIT}
          strokeWidth="3.4"
        />
      </g>
    );
  }
  if (id === "pedals") {
    return (
      <g>
        <rect
          fill={KIT}
          height="12"
          rx="3"
          stroke={KIT_DEEP}
          strokeWidth="1.8"
          width="16"
          x="241"
          y="-124"
        />
        <line
          stroke={KIT}
          strokeLinecap="round"
          strokeWidth="4"
          x1="249"
          x2="249"
          y1="-112"
          y2="-106"
        />
      </g>
    );
  }
  if (id === "cameras") {
    return (
      <g>
        <rect
          fill={KIT}
          height="13"
          rx="3.5"
          stroke={KIT_DEEP}
          strokeWidth="1.8"
          width="22"
          x="220"
          y="-249"
        />
        <circle cx="243" cy="-242.5" fill={KIT_DEEP} r="4.2" />
      </g>
    );
  }
  return (
    <g>
      <line
        stroke={KIT}
        strokeLinecap="round"
        strokeWidth="3"
        x1="172"
        x2="172"
        y1="-237"
        y2="-262"
      />
      <circle cx="172" cy="-265" fill={KIT} r="4.5" />
    </g>
  );
}

/** Kit parts leave the case and clamp onto a stock cab. The loop's reset is the removal. */
export default function TwoHourInstallVisual() {
  const { ref, phase, cycle, running } = useLoop(6, 1350);
  const fitted = (index: number) => phase >= index + 1;
  const ready = phase >= 5;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="human">ABOUT 2 HOURS</LiveBadge>}
          title="Clamps on, on site"
        />

        <div
          className="overflow-hidden rounded-2xl"
          style={{ background: INSET }}
        >
          <svg
            aria-hidden="true"
            className="block w-full"
            viewBox="0 0 320 168"
          >
            <text
              fill={INK}
              fontSize="10"
              fontWeight="700"
              textAnchor="middle"
              x="261"
              y="158"
            >
              Kit case
            </text>
            <text fill={INK} fontSize="10" fontWeight="700" x="14" y="20">
              Your machine
            </text>

            <g transform="translate(-6 200) scale(0.7)">
              {/* Undercarriage, house and cab: the stock machine. */}
              <rect
                fill={SHADE}
                height="60"
                rx="30"
                stroke={INK}
                strokeWidth="2.6"
                width="276"
                x="18"
                y="-60"
              />
              <rect
                fill={DEEP}
                height="14"
                rx="3"
                stroke={INK}
                strokeWidth="2.6"
                width="86"
                x="118"
                y="-73"
              />
              <path
                d="M 6 -72 L 6 -138 Q 6 -158 26 -159 L 150 -165 L 150 -72 Z"
                fill={PAPER}
                stroke={INK}
                strokeLinejoin="round"
                strokeWidth="2.6"
              />
              {[46, 58, 70, 82, 94].map((x) => (
                <path
                  d={`M ${x} -140 L ${x} -100`}
                  key={x}
                  stroke={INK}
                  strokeLinecap="round"
                  strokeOpacity="0.4"
                  strokeWidth="1.8"
                />
              ))}
              <path
                d="M 150 -72 L 150 -226 Q 150 -236 160 -236 L 236 -236 Q 244 -236 247 -228 L 268 -156 L 268 -72 Z"
                fill={PAPER}
                stroke={INK}
                strokeLinejoin="round"
                strokeWidth="2.6"
              />
              <path
                d="M 158 -110 L 158 -228 L 235 -228 L 259 -152 L 259 -110 Z"
                fill={INK}
                fillOpacity="0.05"
              />
              <path
                d="M 162 -126 L 160 -196 Q 160 -206 168 -206 L 171 -206 Q 177 -206 178 -198 L 181 -134 L 196 -134 Q 200 -134 200 -130 L 200 -126 Z"
                fill={SHADE}
                stroke={INK}
                strokeLinejoin="round"
                strokeWidth="2.2"
              />
              <rect
                fill={DEEP}
                height="16"
                rx="2"
                stroke={INK}
                strokeWidth="2.2"
                width="22"
                x="168"
                y="-126"
              />
              <rect
                fill={DEEP}
                height="7"
                rx="3"
                stroke={INK}
                strokeWidth="2.2"
                width="46"
                x="208"
                y="-108"
              />
              {/* The machine's own joystick. */}
              <line
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="3.4"
                x1="224"
                x2="224"
                y1="-110"
                y2="-156"
              />
              <line
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="8"
                x1="224"
                x2="224"
                y1="-156"
                y2="-170"
              />

              {/* The kit case and its four slots. */}
              <rect
                fill={PAPER}
                height="150"
                rx="14"
                stroke={INK}
                strokeWidth="2.6"
                width="130"
                x="316"
                y="-236"
              />
              {PARTS.map((part) => (
                <rect
                  fill="none"
                  height="44"
                  key={part.id}
                  rx="8"
                  stroke={FAINT}
                  strokeDasharray="4 5"
                  strokeWidth="2"
                  width="44"
                  x={part.tray.x - 22}
                  y={part.tray.y - 22}
                />
              ))}
              <path
                d="M 356 -236 L 356 -248 Q 356 -254 362 -254 L 400 -254 Q 406 -254 406 -248 L 406 -236"
                fill="none"
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="2.6"
              />

              {/* Where each part clamps on. */}
              {PARTS.map((part, index) => (
                <g key={part.id}>
                  <circle
                    cx={part.home.x}
                    cy={part.home.y}
                    fill="none"
                    r="17"
                    stroke={INK}
                    strokeDasharray="3 5"
                    strokeOpacity={fitted(index) ? 0 : 0.45}
                    strokeWidth="1.8"
                    style={{ transition: "stroke-opacity 300ms" }}
                  />
                  {running && fitted(index) && (
                    <motion.circle
                      key={`${cycle}-${part.id}`}
                      animate={{ r: 34, opacity: 0 }}
                      cx={part.home.x}
                      cy={part.home.y}
                      fill="none"
                      initial={{ r: 12, opacity: 0.9 }}
                      stroke={KIT}
                      strokeWidth="3"
                      transition={{ duration: 0.8, ease: EASE, delay: 0.3 }}
                    />
                  )}
                </g>
              ))}

              {/* The parts themselves: in the case, then on the machine. */}
              {PARTS.map((part, index) => (
                <motion.g
                  animate={{
                    x: fitted(index) ? 0 : part.tray.x - part.home.x,
                    y: fitted(index) ? 0 : part.tray.y - part.home.y,
                  }}
                  initial={false}
                  key={part.id}
                  transition={
                    fitted(index)
                      ? { type: "spring", stiffness: 190, damping: 17 }
                      : { ...SPRING, delay: index * 0.07 }
                  }
                >
                  <PartShape id={part.id} />
                </motion.g>
              ))}
            </g>
          </svg>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-x-3 gap-y-2">
          {PARTS.map((part, index) => (
            <span
              className="flex items-center gap-2 text-[11.5px] font-semibold transition-colors duration-500"
              key={part.id}
              style={{ color: fitted(index) ? INK : MUTED }}
            >
              <TickDot on={fitted(index)} tone="human" />
              {part.label}
            </span>
          ))}
        </div>

        <div className="mt-3.5">
          <div
            className="h-[6px] overflow-hidden rounded-full"
            style={{ background: INSET }}
          >
            <motion.div
              animate={{ scaleX: PROGRESS[phase] }}
              className="h-full origin-left rounded-full"
              initial={false}
              style={{ background: ready ? INK : KIT }}
              transition={
                phase === 0
                  ? { duration: 0.5, ease: EASE }
                  : { duration: 1.3, ease: "linear" }
              }
            />
          </div>
          <div className="mt-2 flex items-center justify-between text-[11.5px] font-semibold">
            <span className="relative block h-[17px] min-w-0 flex-1">
              <AnimatePresence initial={false} mode="wait">
                <motion.span
                  key={STATUS[phase]}
                  animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  className="absolute left-0 whitespace-nowrap"
                  exit={{ opacity: 0, y: -6, filter: "blur(6px)" }}
                  initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
                  transition={{ duration: 0.4, ease: EASE }}
                >
                  {STATUS[phase]}
                </motion.span>
              </AnimatePresence>
            </span>
            <span style={{ color: MUTED }}>Unclamps back to stock</span>
          </div>
        </div>
      </Plate>
    </VisualFrame>
  );
}
