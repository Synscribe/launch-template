"use client";

import { motion } from "framer-motion";

import {
  BRAND,
  FAINT,
  INK,
  LINE,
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
const POSE = "transform 1.1s cubic-bezier(0.22, 1, 0.36, 1)";

/** The dig the operator is running, then the pose the supervisor holds it in. */
const POSES = [
  { boom: -30, arm: 80, bucket: 10 },
  { boom: -17, arm: 74, bucket: 25 },
  { boom: -15, arm: 104, bucket: 60 },
  { boom: -38, arm: 112, bucket: 84 },
  { boom: -38, arm: 112, bucket: 84 },
  { boom: -38, arm: 112, bucket: 84 },
];
/** Where the person on foot is in each phase. The zone edge is at x = 278. */
const WALK = [340, 292, 256, 256, 256, 256];

const LINKS = {
  operator: "M 80 178 C 80 148 90 146 91 122",
  supervisor: "M 240 178 C 240 138 106 158 99 122",
};

function turn(degrees: number): React.CSSProperties {
  return {
    transform: `rotate(${degrees}deg)`,
    transformBox: "view-box",
    transformOrigin: "0px 0px",
    transition: POSE,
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
      strokeWidth="1.5"
      transform="translate(56 118) scale(0.26)"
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
      <rect fill={PAPER} height="36" rx="18" width="252" x="30" y="-48" />
      <rect fill={DEEP} height="14" rx="3" width="86" x="118" y="-73" />
      <path
        d="M 6 -72 L 6 -138 Q 6 -158 26 -159 L 150 -165 L 150 -72 Z"
        fill={PAPER}
      />
      <rect fill={SHADE} height="20" rx="2" width="9" x="112" y="-183" />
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
      <circle cx="172" cy="-264" fill={KIT} r="5" />
    </g>
  );
}

function Seat({
  name,
  where,
  inControl,
  idle,
  button = false,
  pressing = false,
}: {
  name: string;
  where: string;
  inControl: boolean;
  /** What the seat shows while the other person has the machine. */
  idle: string;
  /** Draw the idle state as a button the person can press. */
  button?: boolean;
  pressing?: boolean;
}) {
  return (
    <div
      className="relative rounded-xl border px-3 py-2.5"
      style={{ background: PAPER, borderColor: LINE }}
    >
      {/* The ring around whoever has the machine. */}
      <span
        className="pointer-events-none absolute -inset-px rounded-xl border-2 transition-opacity duration-500"
        style={{ borderColor: KIT, opacity: inControl ? 1 : 0 }}
      />
      <span className="block text-[12.5px] leading-tight font-semibold">
        {name}
      </span>
      <span
        className="block text-[10.5px] font-medium"
        style={{ color: MUTED }}
      >
        {where}
      </span>
      <span className="relative mt-2 block h-[24px]">
        {(
          [
            {
              key: "idle",
              on: !inControl && !pressing,
              label: idle,
              style: button
                ? { border: `1.5px solid ${FAINT}`, color: MUTED }
                : { color: MUTED },
            },
            {
              key: "press",
              on: pressing,
              label: idle,
              style: { background: INK, color: PAPER },
            },
            {
              key: "in",
              on: inControl,
              label: "In control",
              style: { background: KIT, color: "#fff" },
            },
          ] as const
        ).map((layer) => (
          <span
            className="absolute inset-0 flex items-center justify-center rounded-full text-[10.5px] font-bold"
            key={layer.key}
            style={{
              ...layer.style,
              opacity: layer.on ? 1 : 0,
              transform: `scale(${layer.key === "press" ? 0.93 : 1})`,
              transition: "opacity 0.35s ease",
            }}
          >
            {layer.label}
          </span>
        ))}
      </span>
    </div>
  );
}

/** A person walks into the detection zone, and the supervisor takes the machine from the operator mid-dig. */
export default function SupervisorTakeoverVisual() {
  const { ref, phase, running } = useLoop(6, 1300);
  const detected = phase >= 2;
  const pressing = phase === 3;
  const supervisor = phase >= 4;
  const pose = POSES[phase];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge tone={supervisor || detected ? "human" : "system"}>
              {supervisor
                ? "SUPERVISOR IN CONTROL"
                : detected
                  ? "PERSON DETECTED"
                  : "OPERATING"}
            </LiveBadge>
          }
          title="Excavator 2"
        />

        <svg
          aria-hidden="true"
          className="-mb-px block w-full"
          style={{ height: "auto" }}
          viewBox="0 0 320 178"
        >
          <defs>
            <clipPath id="supervisor-zone-clip">
              <rect height="118" width="320" x="0" y="0" />
            </clipPath>
          </defs>

          {/* The detection zone around the machine. */}
          <g clipPath="url(#supervisor-zone-clip)">
            <ellipse
              cx="150"
              cy="118"
              fill={TONES.positive.tint}
              opacity="0.55"
              rx="128"
              ry="110"
            />
            <ellipse
              cx="150"
              cy="118"
              fill={TONES.human.tint}
              rx="128"
              ry="110"
              style={{
                opacity: detected ? 0.9 : 0,
                transition: "opacity 0.4s ease 0.3s",
              }}
            />
            <ellipse
              cx="150"
              cy="118"
              fill="none"
              rx="128"
              ry="110"
              stroke={detected ? KIT : FAINT}
              strokeDasharray="3 5"
              strokeLinecap="round"
              strokeWidth="1.6"
            />
            {/* A sweep that keeps looking while the machine works. */}
            <motion.ellipse
              animate={
                running
                  ? { rx: [24, 128], ry: [20, 110], opacity: [0.5, 0] }
                  : { rx: 70, ry: 65, opacity: 0.25 }
              }
              cx="150"
              cy="118"
              fill="none"
              initial={{ rx: 70, ry: 65, opacity: 0.25 }}
              stroke={detected ? KIT : MUTED}
              strokeWidth="1.4"
              transition={{
                duration: 2.2,
                ease: "easeOut",
                repeat: running ? Infinity : 0,
              }}
            />
          </g>
          <text
            fill={MUTED}
            fontSize="9.5"
            fontWeight="600"
            textAnchor="middle"
            x="150"
            y="24"
          >
            Detection zone
          </text>

          <path
            d="M 0 118 L 320 118"
            stroke={FAINT}
            strokeLinecap="round"
            strokeWidth="1.5"
          />

          <Excavator arm={pose.arm} boom={pose.boom} bucket={pose.bucket} />

          {/* A person on foot walks in from the right. */}
          <g
            style={{
              transform: `translateX(${WALK[phase]}px)`,
              transition:
                phase === 0
                  ? "none"
                  : "transform 1.2s cubic-bezier(0.4, 0, 0.3, 1)",
            }}
          >
            <g
              fill="none"
              stroke={INK}
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.7"
              transform="translate(0 118) scale(1.35) translate(0 -118)"
            >
              <path d="M 0 97 L 0 107 M 0 107 L -3.5 118 M 0 107 L 3.5 118 M -5 104 L 0 99 L 5 104" />
              <circle cx="0" cy="92" fill={PAPER} r="4" />
              <path d="M -5 91 Q 0 83 5 91 Z" fill={INK} />
            </g>

            <g
              style={{
                opacity: detected ? 1 : 0,
                transform: `scale(${detected ? 1 : 1.5})`,
                transformBox: "fill-box",
                transformOrigin: "50% 50%",
                transition:
                  "opacity 0.25s ease 0.3s, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) 0.3s",
              }}
            >
              <path
                d="M -15 76 L -15 68 L -7 68 M 7 68 L 15 68 L 15 76 M 15 113 L 15 121 L 7 121 M -7 121 L -15 121 L -15 113"
                fill="none"
                stroke={KIT}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.4"
              />
            </g>
            <g
              style={{
                opacity: detected ? 1 : 0,
                transform: `translateY(${detected ? 0 : 6}px)`,
                transition:
                  "opacity 0.4s ease 0.42s, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.42s",
              }}
            >
              <rect fill={KIT} height="17" rx="8.5" width="86" x="-43" y="44" />
              <text
                fill="#fff"
                fontSize="9.5"
                fontWeight="700"
                textAnchor="middle"
                x="0"
                y="56"
              >
                Person detected
              </text>
            </g>
          </g>

          {/* Who the machine is listening to. */}
          {(["operator", "supervisor"] as const).map((who) => {
            const live = (who === "supervisor") === supervisor;
            return (
              <g key={who}>
                <path
                  d={LINKS[who]}
                  fill="none"
                  stroke={FAINT}
                  strokeDasharray="2 5"
                  strokeLinecap="round"
                  strokeWidth="1.6"
                />
                <g
                  style={{
                    opacity: live ? 1 : 0,
                    transition: "opacity 0.45s ease",
                  }}
                >
                  <motion.path
                    animate={
                      running
                        ? { strokeDashoffset: [0, -22] }
                        : { strokeDashoffset: 0 }
                    }
                    d={LINKS[who]}
                    fill="none"
                    stroke={KIT}
                    strokeDasharray="7 4"
                    initial={{ strokeDashoffset: 0 }}
                    strokeLinecap="round"
                    strokeWidth="2.6"
                    transition={{
                      duration: 0.7,
                      ease: "linear",
                      repeat: running ? Infinity : 0,
                    }}
                  />
                </g>
              </g>
            );
          })}
          <circle cx="95" cy="122" fill={KIT} r="4" />
          <motion.circle
            animate={
              supervisor && running
                ? { r: [4, 20], opacity: [0.8, 0] }
                : { r: 4, opacity: 0 }
            }
            cx="95"
            cy="122"
            fill="none"
            initial={{ r: 4, opacity: 0 }}
            key={supervisor ? "taken" : "running"}
            stroke={KIT}
            strokeWidth="2"
            transition={{ duration: 0.8, ease: "easeOut" }}
          />
        </svg>

        <div className="grid grid-cols-2 gap-3">
          <Seat
            idle="Standing by"
            inControl={!supervisor}
            name="Operator"
            where="Site trailer"
          />
          <Seat
            button
            idle="Take control"
            inControl={supervisor}
            name="Supervisor"
            pressing={pressing}
            where="Office"
          />
        </div>
      </Plate>
    </VisualFrame>
  );
}
