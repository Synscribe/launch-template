"use client";

import { useEffect, useRef } from "react";
import {
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "framer-motion";

import {
  BRAND,
  EASE,
  FAINT,
  INK,
  LiveBadge,
  MUTED,
  Plate,
  PlateHead,
  TONES,
  VisualFrame,
  useLoop,
} from "./_kit";

/* Drawing roles, matching the home page illustration: machine neutral, kit in signal. */
const PAPER = BRAND.surface;
const SHADE = "color-mix(in srgb, var(--ink) 9%, var(--paper))";
const DEEP = "color-mix(in srgb, var(--ink) 22%, var(--paper))";
const KIT = TONES.human.solid;
const KIT_DEEP = TONES.human.fg;

/** Stick angle per phase, in degrees. The last phase is the held pose. */
const ANGLES = [0, -14, 10, 16, -8, 12];

const STATION = { x: 74, y: 152 };
const CAB = { x: 290, y: 152 };
const MOTOR = { x: 216, y: 138 };
const CLAMP_RADIUS = 28;
const CRANK = 38;
const LINK = 50;
const SIGNAL = { x1: 106, y1: 163, x2: 197, y2: 142 };

const round = (value: number) => Math.round(value * 100) / 100;

/** Where the clamp sits on the cab stick at a given stick angle. */
function clampAt(angle: number) {
  const radians = (angle * Math.PI) / 180;
  return {
    x: CAB.x + CLAMP_RADIUS * Math.sin(radians),
    y: CAB.y - CLAMP_RADIUS * Math.cos(radians),
  };
}

/** The actuator's elbow: where the crank from the motor meets the link to the clamp. */
function elbowAt(angle: number) {
  const clamp = clampAt(angle);
  const dx = clamp.x - MOTOR.x;
  const dy = clamp.y - MOTOR.y;
  const distance = Math.hypot(dx, dy);
  const along = (CRANK ** 2 - LINK ** 2 + distance ** 2) / (2 * distance);
  const height = Math.sqrt(Math.max(CRANK ** 2 - along ** 2, 0));
  const ux = dx / distance;
  const uy = dy / distance;
  return {
    x: MOTOR.x + along * ux + height * uy,
    y: MOTOR.y + along * uy - height * ux,
  };
}

function gripPath(x: number, y: number) {
  return `M ${x - 5.5} ${y - 35} L ${x - 6.5} ${y - 59} Q ${x - 9.5} ${y - 77} ${x - 4.5} ${y - 89} Q ${x} ${y - 99} ${x + 9} ${y - 96} Q ${x + 15.5} ${y - 93} ${x + 12.5} ${y - 83.5} L ${x + 8.5} ${y - 67} L ${x + 6.5} ${y - 35} Z`;
}

/** A fixed travel scale above a stick, so the two tilts can be compared at a glance. */
function TravelScale({ x, y }: { x: number; y: number }) {
  const point = (degrees: number, radius: number) => {
    const radians = (degrees * Math.PI) / 180;
    return `${round(x + radius * Math.sin(radians))} ${round(y - radius * Math.cos(radians))}`;
  };
  return (
    <g fill="none" stroke={FAINT} strokeLinecap="round" strokeWidth="1.5">
      <path d={`M ${point(-22, 110)} A 110 110 0 0 1 ${point(22, 110)}`} />
      {[-16, -8, 0, 8, 16].map((degrees) => (
        <path
          d={`M ${point(degrees, 110)} L ${point(degrees, degrees === 0 ? 117 : 114)}`}
          key={degrees}
        />
      ))}
    </g>
  );
}

function Stick({
  angle,
  x,
  y,
  variant,
}: {
  angle: MotionValue<number>;
  x: number;
  y: number;
  variant: "station" | "cab";
}) {
  const station = variant === "station";
  const group = useRef<SVGGElement>(null);
  /* The SVG transform attribute carries its own pivot, so the stick turns about its base in every browser. */
  const turn = (degrees: number) => `rotate(${round(degrees)} ${x} ${y})`;
  useMotionValueEvent(angle, "change", (degrees) => {
    group.current?.setAttribute("transform", turn(degrees));
  });
  return (
    <g ref={group} transform={turn(angle.get())}>
      {station ? null : (
        <rect
          fill={SHADE}
          height="11"
          rx="4"
          stroke={INK}
          strokeWidth="2"
          width="20"
          x={x - 10}
          y={y - 22}
        />
      )}
      <rect
        fill={DEEP}
        height={station ? 32 : 16}
        rx="2"
        stroke={INK}
        strokeWidth="2"
        width="8"
        x={x - 4}
        y={y - 37}
      />
      <path
        d={gripPath(x, y)}
        fill={station ? KIT : DEEP}
        stroke={INK}
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <circle
        cx={x}
        cy={y - 110}
        fill={station ? KIT : INK}
        r="3.5"
        stroke={PAPER}
        strokeWidth="1.5"
      />
      {/* The clamp grips the cab stick. It is part of the kit, so it moves with the stick. */}
      {station ? null : (
        <rect
          fill={KIT}
          height="11"
          rx="3.5"
          stroke={INK}
          strokeWidth="2"
          width="22"
          x={x - 11}
          y={y - CLAMP_RADIUS - 5.5}
        />
      )}
    </g>
  );
}

/**
 * The operator tilts a stick at the station. In the cab, the kit's actuator swings its
 * crank and pushes the machine's own joystick to the same angle through a clamp.
 */
export default function MechanicalActuationVisual() {
  const { ref, phase, running } = useLoop(ANGLES.length, 1300);
  const angle = useMotionValue(ANGLES[phase]);

  useEffect(() => {
    if (!running) {
      angle.set(ANGLES[phase]);
      return;
    }
    const controls = animate(angle, ANGLES[phase], {
      duration: 0.95,
      ease: EASE,
    });
    return () => controls.stop();
  }, [angle, phase, running]);

  const clampX = useTransform(angle, (value) => round(clampAt(value).x));
  const clampY = useTransform(angle, (value) => round(clampAt(value).y));
  const elbowX = useTransform(angle, (value) => round(elbowAt(value).x));
  const elbowY = useTransform(angle, (value) => round(elbowAt(value).y));

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="human">IN SYNC</LiveBadge>}
          title="The cab's own joystick"
        />

        <svg aria-hidden="true" className="block w-full" viewBox="0 30 380 188">
          {/* Operator station: desk and joystick. */}
          <path
            d="M 20 174 H 128"
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="2"
          />
          <TravelScale x={STATION.x} y={STATION.y} />
          <Stick angle={angle} variant="station" x={STATION.x} y={STATION.y} />
          <path
            d={`M ${STATION.x - 27} 174 Q ${STATION.x - 27} 153 ${STATION.x} 152 Q ${STATION.x + 27} 153 ${STATION.x + 27} 174 Z`}
            fill={SHADE}
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <rect
            fill={DEEP}
            height="10"
            rx="4"
            stroke={INK}
            strokeWidth="2"
            width="18"
            x={STATION.x - 9}
            y={STATION.y - 7}
          />
          <text
            fill={MUTED}
            fontSize="11.5"
            fontWeight="600"
            textAnchor="middle"
            x={STATION.x}
            y="196"
          >
            Operator station
          </text>

          {/* The command from the station to the actuator. */}
          <line
            stroke={KIT}
            strokeDasharray="2 6"
            strokeLinecap="round"
            strokeWidth="2"
            {...SIGNAL}
          />
          {running ? (
            <motion.circle
              animate={{
                cx: SIGNAL.x2,
                cy: SIGNAL.y2,
                opacity: [0, 1, 1, 0],
              }}
              cx={SIGNAL.x1}
              cy={SIGNAL.y1}
              fill={KIT}
              initial={{ cx: SIGNAL.x1, cy: SIGNAL.y1, opacity: 0 }}
              key={phase}
              r="4"
              transition={{
                duration: 0.6,
                ease: EASE,
                times: [0, 0.15, 0.8, 1],
              }}
            />
          ) : null}

          {/* Cab armrest: the machine, neutral. */}
          <path
            d="M 168 230 L 168 172 Q 168 158 182 158 L 340 158 Q 356 158 360 172 L 372 230 Z"
            fill={PAPER}
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d="M 182 168 H 348"
            stroke={FAINT}
            strokeLinecap="round"
            strokeWidth="1.25"
          />
          <text
            fill={MUTED}
            fontSize="11.5"
            fontWeight="600"
            textAnchor="middle"
            x="268"
            y="196"
          >
            Cab joystick, unmodified
          </text>

          <TravelScale x={CAB.x} y={CAB.y} />

          {/* The machine's own joystick base. */}
          <rect
            fill={DEEP}
            height="5"
            rx="2"
            stroke={INK}
            strokeWidth="2"
            width="38"
            x={CAB.x - 19}
            y={CAB.y + 1}
          />
          <path
            d={`M ${CAB.x - 15} ${CAB.y + 1} L ${CAB.x - 11} ${CAB.y - 12} L ${CAB.x + 11} ${CAB.y - 12} L ${CAB.x + 15} ${CAB.y + 1} Z`}
            fill={SHADE}
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <Stick angle={angle} variant="cab" x={CAB.x} y={CAB.y} />

          {/* The kit: bracket, motor, crank and link to the clamp. */}
          <path
            d={`M ${MOTOR.x - 22} 158 V 151 H ${MOTOR.x + 22} V 158 Z`}
            fill={KIT}
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <path
            d={`M ${MOTOR.x - 13} 151 L ${MOTOR.x - 9} ${MOTOR.y} H ${MOTOR.x + 9} L ${MOTOR.x + 13} 151 Z`}
            fill={KIT}
            stroke={INK}
            strokeLinejoin="round"
            strokeWidth="2"
          />
          <circle
            cx={MOTOR.x}
            cy={MOTOR.y}
            fill={KIT}
            r="17"
            stroke={INK}
            strokeWidth="2"
          />
          <circle cx={MOTOR.x} cy={MOTOR.y} fill={KIT_DEEP} r="10.5" />
          <motion.line
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="9"
            x1={elbowX}
            x2={clampX}
            y1={elbowY}
            y2={clampY}
          />
          <motion.line
            stroke={KIT}
            strokeLinecap="round"
            strokeWidth="5.5"
            x1={elbowX}
            x2={clampX}
            y1={elbowY}
            y2={clampY}
          />
          <motion.line
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="12.5"
            x1={MOTOR.x}
            x2={elbowX}
            y1={MOTOR.y}
            y2={elbowY}
          />
          <motion.line
            stroke={KIT}
            strokeLinecap="round"
            strokeWidth="9"
            x1={MOTOR.x}
            x2={elbowX}
            y1={MOTOR.y}
            y2={elbowY}
          />
          <circle cx={MOTOR.x} cy={MOTOR.y} fill={PAPER} r="3" />
          <motion.circle cx={elbowX} cy={elbowY} fill={PAPER} r="2.6" />
          <motion.circle cx={clampX} cy={clampY} fill={PAPER} r="2.4" />
        </svg>

        <ul
          className="m-0 mt-3 flex list-none flex-wrap gap-x-4 gap-y-1.5 p-0 text-[11.5px] font-semibold"
          style={{ color: MUTED }}
        >
          <li className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full"
              style={{ background: KIT }}
            />
            <span>
              <span style={{ color: INK }}>Kit:</span> actuator and clamp
            </span>
          </li>
          <li className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-full border-[1.5px]"
              style={{ background: DEEP, borderColor: INK }}
            />
            <span>
              <span style={{ color: INK }}>Machine:</span> its own controls
            </span>
          </li>
        </ul>
      </Plate>
    </VisualFrame>
  );
}
