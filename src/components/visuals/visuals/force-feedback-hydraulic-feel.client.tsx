"use client";

import { AnimatePresence, motion } from "framer-motion";

import {
  BRAND,
  EASE,
  FAINT,
  INK,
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
const DEEP = `color-mix(in srgb, ${INK} 24%, ${PAPER})`;
const KIT = TONES.human.solid;
const KIT_DEEP = TONES.human.fg;

/**
 * One pass of the bucket. `top` is the arm's upper end, `joint` is where the
 * bucket hangs. The last phase is the held pose: bucket against the rock.
 */
const POSES = [
  { top: { x: 308, y: -10 }, joint: { x: 300, y: 72 } },
  { top: { x: 300, y: 28 }, joint: { x: 278, y: 109 } },
  { top: { x: 290, y: 36 }, joint: { x: 254, y: 112 } },
  { top: { x: 282, y: 39 }, joint: { x: 240, y: 112 } },
  { top: { x: 282, y: 39 }, joint: { x: 240, y: 112 } },
];
/** Lean of the operator's joystick. Pushed forward to dig, shoved back at the rock. */
const STICK = [0, 17, 19, 3, 5];
const RESISTANCE = [0, 2, 3, 8, 8];
const SEGMENTS = 8;
const CAPTION = [
  "Bucket lowers into the ground",
  "Soil: light resistance",
  "Soil: light resistance",
  "Rock. The joystick pushes back",
  "Rock. The joystick pushes back",
];

const BOOM_FROM = { x: 196, y: -34 };
const PIVOT = { x: 62, y: 124 };
const STRIKE = { x: 212, y: 108 };
const GROUND = 100;

const GLIDE = { duration: 1.1, ease: EASE };
const JOLT = { type: "spring", stiffness: 520, damping: 9, mass: 0.6 } as const;
const KICK = { type: "spring", stiffness: 420, damping: 7, mass: 0.7 } as const;

const r = (value: number) => Math.round(value * 100) / 100;

/** A point along the operator's joystick, `distance` from its pivot. */
function along(angle: number, distance: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: r(PIVOT.x + distance * Math.sin(radians)),
    y: r(PIVOT.y - distance * Math.cos(radians)),
  };
}

/** The bucket bites soil, stops dead on a rock, and the operator's joystick is pushed back. */
export default function ForceFeedbackVisual() {
  const { ref, phase, cycle, running } = useLoop(POSES.length, 1600);
  const pose = POSES[phase];
  const hit = phase >= 3;
  const move = phase === 3 ? JOLT : GLIDE;
  const lean = phase === 3 ? KICK : { duration: 0.9, ease: EASE };
  const shaft = along(STICK[phase], 32);
  const grip = along(STICK[phase], 58);
  const arm = {
    x1: pose.top.x,
    y1: pose.top.y,
    x2: pose.joint.x,
    y2: pose.joint.y,
  };

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="human">FORCE FEEDBACK</LiveBadge>}
          title="Feel the dig"
        />

        <svg aria-hidden="true" className="block w-full" viewBox="0 0 320 172">
          {/* The dig site: ground, soil and one buried rock. */}
          <path
            d={`M 132 ${GROUND} L 320 ${GROUND} L 320 172 L 132 172 Z`}
            fill={INK}
            fillOpacity="0.05"
          />
          <line
            stroke={INK}
            strokeLinecap="round"
            strokeOpacity="0.45"
            strokeWidth="2"
            x1="132"
            x2="320"
            y1={GROUND}
            y2={GROUND}
          />
          {[
            [148, 150],
            [176, 160],
            [236, 136],
            [262, 152],
            [292, 128],
            [304, 158],
            [250, 118],
            [152, 118],
          ].map(([x, y]) => (
            <path
              d={`M ${x} ${y} l 6 -3`}
              key={`${x}-${y}`}
              stroke={INK}
              strokeLinecap="round"
              strokeOpacity="0.3"
              strokeWidth="1.5"
            />
          ))}
          <path
            d="M 160 122 L 172 107 L 196 103 L 210 109 L 216 130 L 204 146 L 172 148 L 157 136 Z"
            fill={DEEP}
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M 174 116 L 186 112 M 180 134 L 196 138"
            stroke={INK}
            strokeLinecap="round"
            strokeOpacity="0.45"
            strokeWidth="1.5"
          />
          <text
            fill={INK}
            fontSize="9.5"
            fontWeight="700"
            textAnchor="middle"
            x="186"
            y="163"
          >
            Rock
          </text>

          {/* The way back: resistance returns from the machine to the operator. */}
          <path
            d="M 204 118 C 176 196 104 176 78 136"
            fill="none"
            stroke={hit ? KIT : FAINT}
            strokeDasharray="3 6"
            strokeLinecap="round"
            strokeWidth="1.8"
          />
          {running &&
            hit &&
            [0, 1, 2].map((index) => (
              <motion.circle
                key={`${cycle}-${index}`}
                animate={{
                  cx: [204, 172, 112, 78],
                  cy: [118, 163, 164, 136],
                  opacity: [0, 1, 1, 0],
                }}
                fill={KIT}
                initial={{ cx: 204, cy: 118, opacity: 0 }}
                r="4"
                transition={{
                  duration: 0.95,
                  ease: "linear",
                  delay: index * 0.32,
                  repeat: Infinity,
                  repeatDelay: 0.1,
                }}
              />
            ))}

          {/* Boom end, arm and bucket. */}
          <motion.line
            animate={{ x2: pose.top.x, y2: pose.top.y }}
            initial={false}
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="15"
            transition={move}
            x1={BOOM_FROM.x}
            y1={BOOM_FROM.y}
          />
          <motion.line
            animate={{ x2: pose.top.x, y2: pose.top.y }}
            initial={false}
            stroke={PAPER}
            strokeLinecap="round"
            strokeWidth="11"
            transition={move}
            x1={BOOM_FROM.x}
            y1={BOOM_FROM.y}
          />
          <motion.line
            animate={arm}
            initial={false}
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="12"
            transition={move}
          />
          <motion.line
            animate={arm}
            initial={false}
            stroke={PAPER}
            strokeLinecap="round"
            strokeWidth="8"
            transition={move}
          />
          <motion.circle
            animate={{ cx: pose.top.x, cy: pose.top.y }}
            fill={PAPER}
            initial={false}
            r="3"
            stroke={INK}
            strokeWidth="1.8"
            transition={move}
          />
          <motion.g
            animate={{ x: pose.joint.x, y: pose.joint.y }}
            initial={false}
            transition={move}
          >
            <path
              d="M 7 -4 L -7 -6 L -25 13 L -17 16 Q -6 23 8 12 Z"
              fill={SHADE}
              stroke={INK}
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <circle fill={PAPER} r="3" stroke={INK} strokeWidth="1.8" />
          </motion.g>

          {/* The strike. */}
          <motion.g
            animate={{ opacity: hit ? 1 : 0 }}
            initial={false}
            transition={{ duration: 0.18, delay: hit ? 0.1 : 0 }}
          >
            <path
              d={`M ${STRIKE.x + 2} ${STRIKE.y - 14} l 2 -11 M ${STRIKE.x - 8} ${STRIKE.y - 12} l -7 -9 M ${STRIKE.x - 14} ${STRIKE.y - 3} l -10 -3`}
              stroke={KIT}
              strokeLinecap="round"
              strokeWidth="2.6"
            />
          </motion.g>

          {/* The operator's joystick. */}
          <text fill={INK} fontSize="10" fontWeight="700" x="6" y="16">
            Operator&apos;s joystick
          </text>
          <text
            fill={INK}
            fontSize="10"
            fontWeight="700"
            textAnchor="end"
            x="314"
            y="164"
          >
            The bucket, on site
          </text>

          <motion.g
            animate={{ opacity: phase >= 1 ? 1 : 0 }}
            initial={false}
            transition={{ duration: 0.35 }}
          >
            <path
              d="M 8 72 L 30 72 M 24 66 L 31 72 L 24 78"
              fill="none"
              stroke={INK}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.4"
            />
            <text fill={MUTED} fontSize="9" fontWeight="700" x="6" y="92">
              Your push
            </text>
          </motion.g>

          <motion.g
            animate={{ opacity: hit ? 1 : 0, x: hit ? 0 : 14 }}
            initial={false}
            transition={hit ? { ...SPRING, delay: 0.1 } : { duration: 0.25 }}
          >
            <path
              d="M 124 72 L 96 72 M 105 63 L 95 72 L 105 81"
              fill="none"
              stroke={KIT}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="4.5"
            />
            <text
              fill={KIT_DEEP}
              fontSize="9"
              fontWeight="700"
              textAnchor="end"
              x="128"
              y="96"
            >
              Push-back
            </text>
          </motion.g>

          <rect
            fill={DEEP}
            height="10"
            rx="5"
            stroke={INK}
            strokeWidth="2"
            width="56"
            x={PIVOT.x - 28}
            y={PIVOT.y}
          />
          <motion.line
            animate={{ x2: shaft.x, y2: shaft.y }}
            initial={false}
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="5"
            transition={lean}
            x1={PIVOT.x}
            y1={PIVOT.y}
          />
          <motion.line
            animate={{ x1: shaft.x, y1: shaft.y, x2: grip.x, y2: grip.y }}
            initial={false}
            stroke={KIT_DEEP}
            strokeLinecap="round"
            strokeWidth="15"
            transition={lean}
          />
          <motion.line
            animate={{ x1: shaft.x, y1: shaft.y, x2: grip.x, y2: grip.y }}
            initial={false}
            stroke={KIT}
            strokeLinecap="round"
            strokeWidth="11.5"
            transition={lean}
          />
        </svg>

        <div
          className="mt-2 flex items-center gap-3 rounded-xl px-3 py-2.5"
          style={{ background: TONES.human.tint }}
        >
          <span
            className="relative block h-[17px] min-w-0 flex-1 text-[12px] font-semibold"
            style={{ color: TONES.human.fg }}
          >
            <AnimatePresence initial={false} mode="wait">
              <motion.span
                key={CAPTION[phase]}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                className="absolute left-0 whitespace-nowrap"
                exit={{ opacity: 0, y: -6, filter: "blur(6px)" }}
                initial={{ opacity: 0, y: 6, filter: "blur(6px)" }}
                transition={{ duration: 0.35, ease: EASE }}
              >
                {CAPTION[phase]}
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="flex flex-none items-end gap-[3px]">
            {Array.from({ length: SEGMENTS }, (_, index) => (
              <span
                className="w-[5px] rounded-full transition-colors duration-200"
                key={index}
                style={{
                  height: 6 + index * 1.5,
                  backgroundColor:
                    index < RESISTANCE[phase] ? KIT : "rgba(255,255,255,0.7)",
                  transitionDelay: `${index * 25}ms`,
                }}
              />
            ))}
          </span>
        </div>
        <p
          className="mt-2.5 mb-0 text-[11.5px] font-medium"
          style={{ color: MUTED }}
        >
          Resistance comes back through the machine&apos;s own controls.
        </p>
      </Plate>
    </VisualFrame>
  );
}
