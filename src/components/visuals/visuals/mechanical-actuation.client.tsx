"use client";

import { motion } from "framer-motion";

import {
  EASE,
  FAINT,
  INK,
  INSET,
  LiveBadge,
  MUTED,
  Pill,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/** Stick angle per phase. The last phase is the resolved, held pose. */
const ANGLES = [0, -16, 10, 22, -12, 18];
const STICK = 46;

function tip(pivotX: number, pivotY: number, angle: number, length: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: Math.round((pivotX + length * Math.sin(radians)) * 100) / 100,
    y: Math.round((pivotY - length * Math.cos(radians)) * 100) / 100,
  };
}

function Joystick({
  angle,
  x,
  y,
  knob,
}: {
  angle: number;
  x: number;
  y: number;
  knob: string;
}) {
  return (
    <g>
      <rect fill={INSET} height="10" rx="5" width="54" x={x - 27} y={y} />
      <motion.g
        animate={{ rotate: angle }}
        style={{ transformBox: "view-box", transformOrigin: `${x}px ${y}px` }}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <line
          stroke={INK}
          strokeLinecap="round"
          strokeWidth="5"
          x1={x}
          x2={x}
          y1={y}
          y2={y - STICK}
        />
        <circle cx={x} cy={y - STICK - 6} fill={knob} r="9" />
      </motion.g>
    </g>
  );
}

/** The operator moves a stick at the station, and the kit moves the cab's own stick to match. */
export default function MechanicalActuationVisual() {
  const { ref, phase } = useLoop(6, 1250);
  const angle = ANGLES[phase];
  const cabPivot = { x: 238, y: 126 };
  const clamp = tip(cabPivot.x, cabPivot.y, angle, 30);
  const base = { x: 292, y: 118 };

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="human">IN SYNC</LiveBadge>}
          title="The cab's own joystick"
        />

        <svg
          aria-hidden="true"
          className="w-full"
          style={{ height: 170 }}
          viewBox="0 0 320 170"
        >
          <text fill={MUTED} fontSize="10.5" fontWeight="600" x="18" y="18">
            Operator station
          </text>
          <text fill={MUTED} fontSize="10.5" fontWeight="600" x="186" y="18">
            Cab, unmodified
          </text>
          <line
            stroke={FAINT}
            strokeDasharray="2 5"
            x1="160"
            x2="160"
            y1="10"
            y2="150"
          />

          <Joystick angle={angle} knob={TONES.human.solid} x={82} y={126} />

          <line
            stroke={TONES.human.solid}
            strokeDasharray="3 6"
            strokeWidth="1.6"
            x1="112"
            x2="208"
            y1="84"
            y2="84"
          />
          <motion.circle
            key={phase}
            animate={{ cx: 204, opacity: [0, 1, 1, 0] }}
            cy="84"
            fill={TONES.human.solid}
            initial={{ cx: 116, opacity: 0 }}
            r="3.5"
            transition={{ duration: 0.7, ease: EASE, times: [0, 0.15, 0.8, 1] }}
          />

          <Joystick angle={angle} knob={INK} x={cabPivot.x} y={cabPivot.y} />

          {/* The kit: actuator body on the armrest, arm to a clamp on the stick. */}
          <rect
            fill={TONES.human.solid}
            height="16"
            rx="4"
            width="22"
            x={base.x - 6}
            y={base.y - 4}
          />
          <motion.line
            animate={{ x2: clamp.x, y2: clamp.y }}
            stroke={TONES.human.solid}
            strokeLinecap="round"
            strokeWidth="4"
            transition={{ duration: 0.8, ease: EASE }}
            x1={base.x}
            x2={clamp.x}
            y1={base.y + 4}
            y2={clamp.y}
          />
          <motion.circle
            animate={{ cx: clamp.x, cy: clamp.y }}
            cx={clamp.x}
            cy={clamp.y}
            fill="none"
            r="6"
            stroke={TONES.human.solid}
            strokeWidth="3"
            transition={{ duration: 0.8, ease: EASE }}
          />
          <text
            fill={TONES.human.fg}
            fontSize="10"
            fontWeight="700"
            x="250"
            y="156"
          >
            Kit
          </text>
        </svg>

        <div className="mt-2 flex flex-wrap gap-1.5">
          <Pill tone="human">Moves the real controls</Pill>
          <Pill tone="neutral">No wiring changes</Pill>
          <Pill tone="neutral">Nothing reprogrammed</Pill>
        </div>
      </Plate>
    </VisualFrame>
  );
}
