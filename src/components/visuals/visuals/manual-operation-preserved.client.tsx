"use client";

import { motion } from "framer-motion";

import {
  BRAND,
  EASE,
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

const PAPER = BRAND.surface;
const SHADE = `color-mix(in srgb, ${INK} 10%, ${PAPER})`;
const DEEP = `color-mix(in srgb, ${INK} 22%, ${PAPER})`;
const KIT = TONES.human.solid;
const KIT_DEEP = TONES.human.fg;

type Mode = "remote" | "seat";

/** Who is driving in each phase. The last phase is the held, resolved pose. */
const MODES: Mode[] = ["remote", "remote", "seat", "seat", "remote", "seat"];
/** The cab joystick's lean per phase, in degrees. It never stops working. */
const ANGLES = [-13, 11, -9, 15, -11, 12];
const LABEL: Record<Mode, string> = {
  remote: "Remote operator",
  seat: "Operator in the seat",
};

const PIVOT = { x: 224, y: -110 };
const MOTOR = { x: 196, y: -142 };
const MOVE = { duration: 0.9, ease: EASE };
const BARS_PER_PHASE = 5;

const r = (value: number) => Math.round(value * 100) / 100;

/** A point along the joystick, `distance` from its pivot. */
function along(angle: number, distance: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: r(PIVOT.x + distance * Math.sin(radians)),
    y: r(PIVOT.y - distance * Math.cos(radians)),
  };
}

const BARS = MODES.flatMap((mode, phase) =>
  Array.from({ length: BARS_PER_PHASE }, (_, step) => {
    const index = phase * BARS_PER_PHASE + step;
    return { mode, phase, step, height: 6 + ((index * 37) % 11) };
  }),
);

/** A limb in the home page's drawing style: an ink stroke with a lighter core. */
function Limb({ d, width }: { d: string; width: number }) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke={INK}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={width}
      />
      <path
        d={d}
        fill="none"
        stroke={SHADE}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth={width - 5}
      />
    </>
  );
}

/** One cab, one joystick that never stops: the kit drives it, then a person in the seat does. */
export default function ManualOperationPreservedVisual() {
  const { ref, phase, running } = useLoop(MODES.length, 1350);
  const mode = MODES[phase];
  const seat = mode === "seat";
  const angle = ANGLES[phase];
  const shaft = along(angle, 44);
  const grip = along(angle, 60);
  const hand = along(angle, 54);
  const clamp = along(angle, 34);

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={false} tone="human">
              NO LOCK-OUT
            </LiveBadge>
          }
          title="Still works by hand"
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
            {/* The remote link, arriving at the kit's antenna. */}
            <motion.g
              animate={{ opacity: seat ? 0.4 : 1 }}
              initial={false}
              transition={{ duration: 0.4 }}
            >
              <path
                d="M 316 58 Q 236 4 153 15"
                fill="none"
                stroke={KIT}
                strokeDasharray="5 7"
                strokeLinecap="round"
                strokeWidth="2.2"
              >
                {running && !seat && (
                  <animate
                    attributeName="stroke-dashoffset"
                    dur="0.9s"
                    from="24"
                    repeatCount="indefinite"
                    to="0"
                  />
                )}
              </path>
              <text
                fill={KIT_DEEP}
                fontSize="9.5"
                fontWeight="700"
                textAnchor="end"
                x="308"
                y="76"
              >
                Remote link
              </text>
            </motion.g>

            <g transform="translate(30 200) scale(0.7)">
              {/* The stock machine. */}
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

              {/* The person in the seat. Steps in, takes the same joystick. */}
              <motion.g
                animate={{ opacity: seat ? 1 : 0, x: seat ? 0 : -12 }}
                initial={false}
                transition={{ duration: 0.5, ease: EASE }}
              >
                <Limb d="M 190 -143 L 224 -141 L 238 -116" width={17} />
                <Limb d="M 188 -146 L 185 -192" width={25} />
                <circle
                  cx="189"
                  cy="-217"
                  fill={PAPER}
                  r="12.5"
                  stroke={INK}
                  strokeWidth="2.6"
                />
                <path
                  d="M 176 -219 Q 177 -232 189 -232 Q 201 -232 202 -219 L 207 -219"
                  fill={KIT}
                  stroke={INK}
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                />
                <Limb d="M 187 -190 L 204 -160" width={14} />
                <motion.line
                  animate={{ x2: hand.x, y2: hand.y }}
                  initial={false}
                  stroke={INK}
                  strokeLinecap="round"
                  strokeWidth="13"
                  transition={MOVE}
                  x1="204"
                  y1="-160"
                />
                <motion.line
                  animate={{ x2: hand.x, y2: hand.y }}
                  initial={false}
                  stroke={SHADE}
                  strokeLinecap="round"
                  strokeWidth="8"
                  transition={MOVE}
                  x1="204"
                  y1="-160"
                />
              </motion.g>

              {/* The machine's own joystick. */}
              <motion.line
                animate={{ x2: shaft.x, y2: shaft.y }}
                initial={false}
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="3.6"
                transition={MOVE}
                x1={PIVOT.x}
                y1={PIVOT.y}
              />
              <motion.line
                animate={{
                  x1: shaft.x,
                  y1: shaft.y,
                  x2: grip.x,
                  y2: grip.y,
                }}
                initial={false}
                stroke={INK}
                strokeLinecap="round"
                strokeWidth="9"
                transition={MOVE}
              />

              {/* The kit: always clamped on, driving only when the remote operator is. */}
              <motion.g
                animate={{ opacity: seat ? 0.5 : 1 }}
                initial={false}
                transition={{ duration: 0.4 }}
              >
                <motion.line
                  animate={{ x2: clamp.x, y2: clamp.y }}
                  initial={false}
                  stroke={KIT}
                  strokeLinecap="round"
                  strokeWidth="5.5"
                  transition={MOVE}
                  x1={MOTOR.x}
                  y1={MOTOR.y}
                />
                <circle
                  cx={MOTOR.x}
                  cy={MOTOR.y}
                  fill={KIT}
                  r="8.5"
                  stroke={KIT_DEEP}
                  strokeWidth="1.8"
                />
                <motion.circle
                  animate={{ cx: clamp.x, cy: clamp.y }}
                  fill={PAPER}
                  initial={false}
                  r="5.5"
                  stroke={KIT}
                  strokeWidth="3.4"
                  transition={MOVE}
                />
              </motion.g>
              <motion.circle
                animate={{ cx: hand.x, cy: hand.y, opacity: seat ? 1 : 0 }}
                fill={PAPER}
                initial={false}
                r="7.5"
                stroke={INK}
                strokeWidth="2.6"
                transition={MOVE}
              />

              {/* Camera and antenna: kit. */}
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
          </svg>
        </div>

        <div
          className="relative mt-3 grid grid-cols-2 rounded-full p-1 text-[11.5px] font-semibold"
          style={{ background: INSET }}
        >
          <motion.span
            animate={{ x: seat ? "100%" : "0%" }}
            className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full transition-colors duration-300"
            initial={false}
            style={{ backgroundColor: seat ? INK : KIT }}
            transition={SPRING}
          />
          {(["remote", "seat"] as const).map((key) => (
            <span
              className="relative z-10 py-2 text-center transition-colors duration-300"
              key={key}
              style={{ color: mode === key ? "#fff" : MUTED }}
            >
              {LABEL[key]}
            </span>
          ))}
        </div>

        <div className="mt-3.5 flex h-[18px] items-end gap-[3px]">
          {BARS.map((bar, index) => (
            <motion.span
              animate={{ scaleY: bar.phase <= phase ? 1 : 0.12 }}
              className="flex-1 origin-bottom rounded-full"
              initial={false}
              key={index}
              style={{
                height: bar.height,
                background: bar.mode === "seat" ? INK : KIT,
                opacity: bar.phase <= phase ? 1 : 0.28,
                transition: "opacity 300ms",
              }}
              transition={{
                duration: 0.45,
                ease: EASE,
                delay: bar.phase === phase ? bar.step * 0.2 : 0,
              }}
            />
          ))}
        </div>
        <div className="mt-2 flex items-center justify-between text-[11.5px] font-semibold">
          <span>The machine keeps working</span>
          <span style={{ color: MUTED }}>Nothing to undo</span>
        </div>
      </Plate>
    </VisualFrame>
  );
}
