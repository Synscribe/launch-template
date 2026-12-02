"use client";

/**
 * The two moving illustrations. Each renders its resolved still on the server,
 * then advances the same drawing frame by frame once it is on screen.
 *
 * Attributes are written straight to the DOM, so a 60fps loop never re-renders
 * React. Off screen, and under reduced motion, nothing moves and the composed
 * still stays in place.
 */

import { useAnimationFrame, useInView, useReducedMotion } from "framer-motion";
import { useRef, type CSSProperties, type RefObject } from "react";

import {
  ActuatorCloseup,
  Excavator,
  ExcavatorGround,
  StationProfile,
} from "./rig-parts";
import {
  closeupAttrs,
  excavatorAttrs,
  poseAt,
  RESOLVED_SECONDS,
  stationAttrs,
  type Pose,
  type RigAttrs,
} from "./rig-geometry";
import styles from "./illustration.module.css";

type PartIndex = Map<string, Element[]>;

function indexParts(root: Element): PartIndex {
  const index: PartIndex = new Map();
  for (const element of root.querySelectorAll("[data-rig]")) {
    const name = element.getAttribute("data-rig") ?? "";
    const group = index.get(name);
    if (group) group.push(element);
    else index.set(name, [element]);
  }
  return index;
}

function write(index: PartIndex, attrs: RigAttrs) {
  for (const [name, values] of Object.entries(attrs)) {
    const elements = index.get(name);
    if (!elements) continue;
    for (const element of elements) {
      for (const [attribute, value] of Object.entries(values)) {
        element.setAttribute(attribute, String(value));
      }
    }
  }
}

/** Runs `frame` with a clock that only advances while the drawing is visible. */
function useRigClock(
  ref: RefObject<SVGSVGElement | null>,
  startSeconds: number,
  frame: (seconds: number, index: PartIndex) => void,
) {
  const inView = useInView(ref, { margin: "-10% 0px -10% 0px" });
  const reduce = useReducedMotion();
  const clock = useRef(startSeconds);
  const parts = useRef<PartIndex | null>(null);

  useAnimationFrame((_, delta) => {
    const root = ref.current;
    if (!root || !inView || reduce) return;
    parts.current ??= indexParts(root);
    // A long gap means the tab was hidden. Resume, do not jump.
    clock.current += Math.min(delta, 64) / 1000;
    frame(clock.current, parts.current);
  });
}

function degrees(value: number) {
  return `${Math.round(value)}°`;
}

function linkAttrs(pose: Pose, seconds: number): RigAttrs {
  const command = Math.max(Math.abs(pose.stickL), Math.abs(pose.stickR));
  return {
    command: {
      "stroke-dashoffset": Math.round(-seconds * 90),
      opacity: Math.round((0.25 + 0.75 * command) * 100) / 100,
    },
    feedback: {
      "stroke-dashoffset": Math.round(seconds * 90),
      opacity: Math.round((0.15 + 0.85 * pose.load) * 100) / 100,
    },
  };
}

/**
 * Where each part of the linked scene sits. "wide" puts the operator beside the
 * machine. "stacked" puts the operator above it, for narrow screens.
 */
const LINKED_LAYOUTS = {
  wide: {
    viewBox: "0 44 1200 556",
    labelSize: 11,
    room: { x: 40, y: 214, width: 410, height: 306, rx: 14 },
    station: "translate(70 520)",
    machine: "translate(500 520)",
    command: "M 262 310 C 262 96 672 40 672 238",
    feedback: "M 282 322 C 282 136 652 80 652 250",
    // Arrowheads: the command arrives at the machine, feedback at the operator.
    commandHead: "666,236 678,236 672,247",
    feedbackHead: "276,312 288,312 282,323",
    commandLabel: { x: 376, y: 96 },
    feedbackLabel: { x: 420, y: 196 },
    seat: { leader: "M 668 346 L 610 300 L 520 300", x: 668, y: 346 },
    seatLabel: { x: 520, y: 290 },
    readout: { label: 1010, value: 1150, y: 84, gap: 20 },
  },
  // The machine fills the frame. The operator is a small inset above the cab,
  // and the two lines run straight down to the antenna, side by side.
  stacked: {
    viewBox: "0 0 800 780",
    labelSize: 14,
    room: { x: 100, y: 56, width: 246, height: 184, rx: 10 },
    station: "translate(118 240) scale(0.6)",
    machine: "translate(34 700) scale(1.1)",
    command: "M 208 240 L 208 372",
    feedback: "M 238 254 L 238 386",
    commandHead: "201,370 215,370 208,384",
    feedbackHead: "231,256 245,256 238,242",
    commandLabel: { x: 194, y: 318, textAnchor: "end" },
    feedbackLabel: { x: 254, y: 318 },
    seat: { leader: "M 219 509 L 180 464 L 40 464", x: 219, y: 509 },
    seatLabel: { x: 40, y: 452 },
    readout: { label: 590, value: 760, y: 76, gap: 24 },
  },
} as const;

/** The operator and the empty cab, with one movement shared by both. */
export function LinkedRig({
  layout = "wide",
  className,
}: {
  layout?: keyof typeof LINKED_LAYOUTS;
  className?: string;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const still = poseAt(RESOLVED_SECONDS);
  const stillLink = linkAttrs(still, 0);
  const place = LINKED_LAYOUTS[layout];

  useRigClock(ref, RESOLVED_SECONDS, (seconds, index) => {
    const pose = poseAt(seconds);
    write(index, excavatorAttrs(pose));
    write(index, stationAttrs(pose));
    write(index, linkAttrs(pose, seconds));
    const readout = (name: string, value: number) => {
      const element = index.get(name)?.[0];
      if (element) element.textContent = degrees(value);
    };
    readout("read-boom", -pose.boom);
    readout("read-arm", pose.arm);
    readout("read-bucket", pose.bucket);
  });

  return (
    <svg
      aria-label="An operator at a desk moves two joysticks. In the excavator's empty cab, actuators move the machine's own joysticks the same way, and the boom, arm and bucket dig."
      className={className ? `${styles.svg} ${className}` : styles.svg}
      ref={ref}
      role="img"
      style={{ "--ill-label-size": `${place.labelSize}px` } as CSSProperties}
      viewBox={place.viewBox}
    >
      {/* The operator's room. */}
      <rect className={styles.thin} {...place.room} />
      <text className={styles.label} x={place.room.x + 4} y={place.room.y - 14}>
        Operator station
      </text>
      <g transform={place.station}>
        <StationProfile attrs={stationAttrs(still)} />
      </g>

      {/* The link between them. */}
      <path className={styles.track} d={place.command} />
      <path
        className={styles.command}
        d={place.command}
        data-rig="command"
        opacity={stillLink.command.opacity}
      />
      <path className={styles.track} d={place.feedback} />
      <path
        className={styles.feedback}
        d={place.feedback}
        data-rig="feedback"
        opacity={stillLink.feedback.opacity}
      />
      <polygon className={styles.commandHead} points={place.commandHead} />
      <polygon className={styles.feedbackHead} points={place.feedbackHead} />
      <text className={styles.labelKit} {...place.commandLabel}>
        Command
      </text>
      <text className={styles.labelFeedback} {...place.feedbackLabel}>
        Force feedback
      </text>

      {/* The machine. */}
      <g transform={place.machine}>
        <ExcavatorGround />
        <Excavator attrs={excavatorAttrs(still)} />
      </g>
      <path className={styles.leader} d={place.seat.leader} />
      <circle
        className={styles.leaderDot}
        cx={place.seat.x}
        cy={place.seat.y}
        r={2.5}
      />
      <text className={styles.label} {...place.seatLabel}>
        Empty seat
      </text>

      {/* Live joint angles. */}
      <g aria-hidden="true">
        {(
          [
            ["Boom", "read-boom", -still.boom],
            ["Arm", "read-arm", still.arm],
            ["Bucket", "read-bucket", still.bucket],
          ] as const
        ).map(([label, name, value], row) => (
          <g key={name}>
            <text
              className={styles.label}
              x={place.readout.label}
              y={place.readout.y + row * place.readout.gap}
            >
              {label}
            </text>
            <text
              className={styles.readout}
              data-rig={name}
              textAnchor="end"
              x={place.readout.value}
              y={place.readout.y + row * place.readout.gap}
            >
              {degrees(value)}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

const CLOSEUP_STILL = 0.7;

function closeupDeflection(seconds: number) {
  return Math.max(-1, Math.min(1, 1.35 * Math.sin(seconds * 1.5)));
}

/** The actuator moving the machine's own joystick. */
export function ActuatorLoop() {
  const ref = useRef<SVGSVGElement>(null);

  useRigClock(ref, Math.asin(CLOSEUP_STILL / 1.35) / 1.5, (seconds, index) => {
    write(index, closeupAttrs(closeupDeflection(seconds)));
  });

  return (
    <svg
      aria-label="A motor on a bracket turns a two-part arm that is clamped to the excavator's joystick, tilting the joystick forward and back."
      className={styles.svg}
      ref={ref}
      role="img"
      viewBox="0 0 560 400"
    >
      <ActuatorCloseup attrs={closeupAttrs(CLOSEUP_STILL)} />
    </svg>
  );
}
