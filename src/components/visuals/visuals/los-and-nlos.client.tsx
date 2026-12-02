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

const PAPER = BRAND.surface;
const SHADE = "color-mix(in srgb, var(--ink) 9%, var(--paper))";
const DEEP = "color-mix(in srgb, var(--ink) 22%, var(--paper))";
const KIT = TONES.human.solid;
const GROUND = 112;
const PULL = "1.2s cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * The view pulls back one step per phase. The machine stays at the left and
 * shrinks; each place the operator can work from slides in from the right.
 * The last phase holds the whole picture.
 */
const VIEW = [
  { machine: 0.22, sight: 226, rise: 98 },
  { machine: 0.16, sight: 175, rise: 88 },
  { machine: 0.12, sight: 105, rise: 70 },
  { machine: 0.085, sight: 66, rise: 52 },
  { machine: 0.085, sight: 66, rise: 52 },
];
const PLACES = [
  {
    key: "wearable",
    label: "Within sight",

    x: [262, 150, 100, 76, 76],
    top: -34,
  },
  {
    key: "trailer",
    label: "Site trailer",

    x: [440, 262, 166, 134, 134],
    top: -22,
  },
  {
    key: "office",
    label: "Office",

    x: [540, 450, 262, 194, 194],
    top: -36,
  },
  {
    key: "state",
    label: "Another state",

    x: [640, 580, 460, 272, 272],
    top: -30,
  },
] as const;
const STATE_LINE = [600, 540, 420, 232, 232];
const ACTIVE = [0, 1, 2, 3, 3];
const CAPTIONS = [
  { place: "Beside the machine", kit: "Wearable control unit" },
  { place: "Site trailer", kit: "Laptop and joysticks" },
  { place: "Office", kit: "Laptop and joysticks" },
  { place: "Another state", kit: "Laptop and joysticks" },
];
const POSES = [
  { boom: -30, arm: 80, bucket: 10 },
  { boom: -17, arm: 74, bucket: 25 },
  { boom: -15, arm: 112, bucket: 70 },
  { boom: -38, arm: 118, bucket: 90 },
  { boom: -34, arm: 84, bucket: 10 },
];

const round = (value: number) => Math.round(value * 100) / 100;

/** The link from the machine's antenna to wherever the operator is. */
function linkPath(phase: number) {
  const place = PLACES[ACTIVE[phase]];
  const scale = VIEW[phase].machine;
  const fromX = round(8 + scale * 172);
  const fromY = round(GROUND - scale * 264);
  const toX = place.x[phase];
  const toY = GROUND + place.top - 4;
  return `M ${fromX} ${fromY} Q ${round((fromX + toX) / 2)} ${phase === 0 ? 40 : 4} ${toX} ${toY}`;
}

function turn(degrees: number): React.CSSProperties {
  return {
    transform: `rotate(${degrees}deg)`,
    transformBox: "view-box",
    transformOrigin: "0px 0px",
    transition: "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)",
  };
}

/** The home page excavator, redrawn small. Geometry borrowed from rig-parts.tsx. */
function Excavator({
  boom,
  arm,
  bucket,
}: {
  boom: number;
  arm: number;
  bucket: number;
}) {
  return (
    <g
      className="[&_*]:[vector-effect:non-scaling-stroke]"
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
    >
      <g transform="translate(256 -92)">
        <g style={turn(boom)}>
          <path
            d="M -16 8 L -10 -16 L 116 -60 Q 150 -70 182 -58 L 294 -14 Q 306 -6 300 8 L 286 12 L 172 -24 Q 150 -31 126 -24 L 2 18 Z"
            fill={PAPER}
          />
          <g transform="translate(290 0)">
            <g style={turn(arm)}>
              <path
                d="M -40 -20 L -30 2 L -4 14 L 154 9 Q 168 6 166 -4 Q 164 -10 152 -11 L 8 -20 Z"
                fill={PAPER}
              />
              <g transform="translate(160 0)">
                <g style={turn(bucket)}>
                  <path
                    d="M -8 -8 L -4 -34 Q 44 -42 64 -8 L 74 28 L 62 24 Q 46 4 24 10 L 0 12 Z"
                    fill={SHADE}
                  />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>
      <rect fill={SHADE} height="60" rx="30" width="276" x="18" y="-60" />
      <rect fill={DEEP} height="14" rx="3" width="86" x="118" y="-73" />
      <path
        d="M 6 -72 L 6 -138 Q 6 -158 26 -159 L 150 -165 L 150 -72 Z"
        fill={PAPER}
      />
      <path
        d="M 150 -72 L 150 -226 Q 150 -236 160 -236 L 236 -236 Q 244 -236 247 -228 L 268 -156 L 268 -72 Z"
        fill={PAPER}
      />
      <path
        d="M 158 -110 L 158 -228 L 235 -228 L 259 -152 L 259 -110 Z"
        fill={SHADE}
        stroke={MUTED}
        strokeWidth="1"
      />
      {/* The kit: camera and antenna. */}
      <rect fill={KIT} height="11" rx="3" width="18" x="222" y="-247" />
      <path d="M 172 -236 L 172 -262" stroke={KIT} />
      <circle cx="172" cy="-264" fill={KIT} r="6" />
    </g>
  );
}

/* Each place is drawn standing on the ground at (0, 0). Orange marks the kit. */

function Wearable() {
  return (
    <g>
      <path d="M 0 -24 L 0 -12 M 0 -12 L -5 0 M 0 -12 L 5 0" fill="none" />
      <path d="M -7 -15 L 0 -21 L 7 -15" fill="none" />
      <circle cx="0" cy="-29" fill={PAPER} r="5" />
      <path d="M -6 -30 Q 0 -40 6 -30 Z" fill={INK} />
      <rect
        fill={KIT}
        height="6"
        rx="1.5"
        stroke="none"
        width="12"
        x="-6"
        y="-18"
      />
    </g>
  );
}

function Trailer() {
  return (
    <g>
      <rect fill={PAPER} height="18" rx="2" width="36" x="-18" y="-22" />
      <rect fill={SHADE} height="7" rx="1" width="9" x="-13" y="-18" />
      <rect
        fill={KIT}
        height="7"
        rx="1"
        stroke="none"
        width="10"
        x="2"
        y="-18"
      />
      <path d="M 18 -6 L 24 -6" fill="none" />
      <circle cx="-8" cy="-2.5" fill={PAPER} r="2.5" />
      <circle cx="8" cy="-2.5" fill={PAPER} r="2.5" />
    </g>
  );
}

function Office() {
  return (
    <g>
      <rect fill={PAPER} height="36" rx="1.5" width="26" x="-13" y="-36" />
      {[-30, -21, -12].map((y) =>
        [-8, 2].map((x) => (
          <rect
            fill={y === -21 && x === 2 ? KIT : SHADE}
            height="5"
            key={`${x}-${y}`}
            stroke="none"
            width="6"
            x={x}
            y={y}
          />
        )),
      )}
    </g>
  );
}

function House() {
  return (
    <g>
      <path d="M -15 0 L -15 -17 L 0 -30 L 15 -17 L 15 0 Z" fill={PAPER} />
      <rect
        fill={KIT}
        height="7"
        rx="1"
        stroke="none"
        width="10"
        x="-5"
        y="-15"
      />
    </g>
  );
}

const DRAWINGS = {
  wearable: Wearable,
  trailer: Trailer,
  office: Office,
  state: House,
};

/** The view pulls back from an operator beside the machine to one in another state. */
export default function LosAndNlosVisual() {
  const { ref, phase, running } = useLoop(VIEW.length, 1600);
  const view = VIEW[phase];
  const active = ACTIVE[phase];
  const inSight = active === 0;
  const caption = CAPTIONS[active];
  const pose = POSES[phase];
  const link = linkPath(phase);
  const sightX = round(8 + view.machine * 250);

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={false} tone={inSight ? "positive" : "human"}>
              {inSight ? "WITHIN SIGHT" : "OUT OF SIGHT"}
            </LiveBadge>
          }
          title="Where the operator works"
        />

        <svg
          aria-hidden="true"
          className="block w-full"
          style={{ height: "auto" }}
          viewBox="0 0 320 130"
        >
          <defs>
            <clipPath id="los-above-ground">
              <rect height={GROUND} width="320" x="0" y="0" />
            </clipPath>
          </defs>

          {/* How far the operator can see the machine from. It shrinks as the view pulls back. */}
          <g clipPath="url(#los-above-ground)">
            <circle
              className="[vector-effect:non-scaling-stroke]"
              cx="0"
              cy="0"
              fill={TONES.positive.tint}
              r="100"
              stroke={MUTED}
              strokeDasharray="3 5"
              strokeLinecap="round"
              strokeWidth="1.5"
              style={{
                transform: `translate(${sightX}px, ${GROUND}px) scale(${round(view.sight / 100)}, ${round(view.rise / 100)})`,
                transition: `transform ${PULL}`,
              }}
            />
          </g>

          <path
            d={`M 0 ${GROUND} L 320 ${GROUND}`}
            stroke={FAINT}
            strokeLinecap="round"
            strokeWidth="1.5"
          />

          {/* The state line arrives with the last step. */}
          <g
            style={{
              transform: `translateX(${STATE_LINE[phase]}px)`,
              transition: `transform ${PULL}`,
            }}
          >
            <path
              d={`M 0 22 L 0 ${GROUND}`}
              stroke={MUTED}
              strokeDasharray="2 4"
              strokeLinecap="round"
              strokeWidth="1.4"
            />
          </g>

          <g
            style={{
              transform: `translate(8px, ${GROUND}px) scale(${view.machine})`,
              transition: `transform ${PULL}`,
            }}
          >
            <Excavator arm={pose.arm} boom={pose.boom} bucket={pose.bucket} />
          </g>

          {/* Within sight: the operator watches the machine directly. */}
          <g
            style={{
              opacity: phase === 0 ? 1 : 0,
              transition: "opacity 0.35s ease",
            }}
          >
            <path
              d="M 122 70 L 251 82"
              stroke={INK}
              strokeDasharray="1 6"
              strokeLinecap="round"
              strokeWidth="2"
            />
            <text
              fill={MUTED}
              fontSize="9.5"
              fontWeight="600"
              textAnchor="middle"
              x="196"
              y="66"
            >
              Line of sight
            </text>
          </g>

          {/* Out of sight: video and controls travel over the link instead. */}
          <g
            style={{
              opacity: phase === 0 ? 0 : 1,
              transition: "opacity 0.5s ease",
            }}
          >
            <motion.path
              animate={{ d: link }}
              fill="none"
              initial={{ d: link }}
              stroke={KIT}
              strokeLinecap="round"
              strokeWidth="2.4"
              transition={{ duration: 1.2, ease: EASE }}
            />
            <motion.path
              animate={
                running
                  ? { d: link, strokeDashoffset: [0, -20] }
                  : { d: link, strokeDashoffset: 0 }
              }
              fill="none"
              initial={{ d: link, strokeDashoffset: 0 }}
              stroke={PAPER}
              strokeDasharray="4 16"
              strokeLinecap="round"
              strokeWidth="1.4"
              transition={{
                d: { duration: 1.2, ease: EASE },
                strokeDashoffset: {
                  duration: 0.7,
                  ease: "linear",
                  repeat: running ? Infinity : 0,
                },
              }}
            />
          </g>

          {PLACES.map((place, index) => {
            const Drawing = DRAWINGS[place.key];
            const reached = index <= active;
            return (
              <g
                key={place.key}
                style={{
                  transform: `translate(${place.x[phase]}px, ${GROUND}px)`,
                  transition: `transform ${PULL}`,
                }}
              >
                <g
                  stroke={INK}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                >
                  <Drawing />
                </g>
                <text
                  fill={index === active ? INK : MUTED}
                  fontSize="9.5"
                  fontWeight="700"
                  style={{
                    opacity: reached ? 1 : 0,
                    transition: "opacity 0.4s ease 0.5s",
                  }}
                  textAnchor="middle"
                  x="0"
                  y="13"
                >
                  {place.label}
                </text>
              </g>
            );
          })}
        </svg>

        <div
          className="mt-1 flex min-h-[52px] items-center rounded-xl px-3 py-2.5"
          style={{ background: INSET }}
        >
          <AnimatePresence initial={false} mode="wait">
            <motion.div
              animate={{ opacity: 1, filter: "blur(0px)" }}
              className="flex w-full items-center justify-between gap-3"
              exit={{ opacity: 0, filter: "blur(6px)" }}
              initial={{ opacity: 0, filter: "blur(6px)" }}
              key={caption.place}
              transition={{ duration: 0.4, ease: EASE }}
            >
              <span className="text-[14px] font-bold" style={{ color: INK }}>
                {caption.place}
              </span>
              <span
                className="rounded-full px-2.5 py-1 text-[10.5px] font-bold"
                style={{ background: INK, color: PAPER }}
              >
                {caption.kit}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>
      </Plate>
    </VisualFrame>
  );
}
