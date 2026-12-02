"use client";

import { motion } from "framer-motion";
import { HeadphonesIcon } from "lucide-react";

import {
  BRAND,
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
const POSE = "transform 1s cubic-bezier(0.22, 1, 0.36, 1)";

/** What the machine is doing in each phase, and how loud the engine is. */
const MOMENTS = [
  { boom: -34, arm: 84, bucket: 10, level: 0.2, shake: 0 }, // idle
  { boom: -17, arm: 74, bucket: 25, level: 0.5, shake: 0.3 }, // digging
  { boom: -16, arm: 88, bucket: 40, level: 0.8, shake: 0.7 }, // loading up
  { boom: -15, arm: 100, bucket: 55, level: 1, shake: 1 }, // peak load
  { boom: -15, arm: 104, bucket: 60, level: 0.9, shake: 1 }, // tracks slip
  { boom: -36, arm: 118, bucket: 92, level: 0.5, shake: 0 }, // bucket out
];

/** The sound clip under the scene: four stretches the operator can tell apart by ear. */
const SEGMENTS = [
  { label: "Idle", from: 0, to: 10, loud: false },
  { label: "Digging", from: 10, to: 22, loud: false },
  { label: "Engine loads up", from: 22, to: 38, loud: true },
  { label: "Tracks slip", from: 38, to: 48, loud: true },
];
const BARS = 48;
/** How far the playhead has travelled by the end of each phase. */
const PLAYED = [10, 22, 30, 38, 48, 48];
const ACTIVE_SEGMENT = [0, 1, 2, 2, 3, -1];

function barHeight(index: number) {
  const noise = ((index * 37) % 17) / 17;
  let value: number;
  if (index < 10) value = 0.14 + noise * 0.08;
  else if (index < 22) value = 0.34 + noise * 0.2;
  else if (index < 38) value = 0.5 + ((index - 22) / 16) * 0.42 + noise * 0.08;
  else value = index % 2 === 0 ? 0.92 - noise * 0.1 : 0.3 + noise * 0.15;
  return Math.round(value * 100) / 100;
}

function segmentOf(index: number) {
  return SEGMENTS.findIndex((item) => index >= item.from && index < item.to);
}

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
      transform="translate(4 118) scale(0.3)"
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
      {/* The kit: camera, antenna and the microphone by the engine. */}
      <rect fill={KIT} height="11" rx="3" width="18" x="222" y="-247" />
      <path d="M 172 -236 L 172 -262" stroke={KIT} />
      <circle cx="172" cy="-264" fill={KIT} r="5" />
      <circle cx="70" cy="-120" fill={KIT} r="9" />
    </g>
  );
}

/** Engine sound at the station: the operator hears the engine load up and the tracks slip. */
export default function EngineAudioVisual() {
  const { ref, phase, running } = useLoop(MOMENTS.length, 1300);
  const moment = MOMENTS[phase];
  const slipping = phase === 4;
  const played = PLAYED[phase];
  const active = ACTIVE_SEGMENT[phase];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={<LiveBadge tone="human">LIVE AUDIO</LiveBadge>}
          title="Engine sound at the station"
        />

        <svg
          aria-hidden="true"
          className="w-full"
          style={{ height: "auto" }}
          viewBox="0 0 320 128"
        >
          <path
            d="M 0 118 L 320 118"
            stroke={FAINT}
            strokeLinecap="round"
            strokeWidth="1.5"
          />

          {/* Exhaust works harder as the engine loads up. */}
          <g
            style={{
              opacity: 0.25 + moment.level * 0.75,
              transition: "opacity 0.6s ease",
            }}
          >
            {[0, 1, 2].map((puff) => (
              <motion.circle
                animate={
                  running
                    ? {
                        cx: [38.8, 33 - puff * 4],
                        cy: [62, 26],
                        opacity: [0, 0.7, 0],
                        r: [1.5, 6],
                      }
                    : {
                        cx: 37 - puff * 5,
                        cy: 54 - puff * 10,
                        opacity: 0.5,
                        r: 2.5 + puff * 1.5,
                      }
                }
                fill={DEEP}
                initial={{
                  cx: 37 - puff * 5,
                  cy: 54 - puff * 10,
                  opacity: 0.5,
                  r: 2.5 + puff * 1.5,
                }}
                key={puff}
                transition={{
                  delay: puff * 0.5,
                  duration: 1.5,
                  ease: "easeOut",
                  repeat: running ? Infinity : 0,
                }}
              />
            ))}
          </g>

          {/* The whole machine shudders under load. */}
          <motion.g
            animate={
              running && moment.shake > 0
                ? {
                    x: [0, -moment.shake, moment.shake * 0.6, 0],
                    y: [0, moment.shake * 0.5, 0, 0],
                  }
                : { x: 0, y: 0 }
            }
            transition={{
              duration: 0.16,
              ease: "linear",
              repeat: running && moment.shake > 0 ? Infinity : 0,
            }}
          >
            <Excavator
              arm={moment.arm}
              boom={moment.boom}
              bucket={moment.bucket}
            />
          </motion.g>

          {/* Tracks spin without moving the machine. */}
          <g
            style={{
              opacity: slipping ? 1 : 0,
              transition: "opacity 0.3s ease",
            }}
          >
            <motion.rect
              animate={
                running && slipping
                  ? { strokeDashoffset: [0, -18] }
                  : { strokeDashoffset: 0 }
              }
              fill="none"
              height="18"
              rx="9"
              stroke={KIT}
              strokeDasharray="3 6"
              initial={{ strokeDashoffset: 0 }}
              strokeLinecap="round"
              strokeWidth="2.5"
              transition={{
                duration: 0.3,
                ease: "linear",
                repeat: running && slipping ? Infinity : 0,
              }}
              width="82.8"
              x="9.4"
              y="100"
            />
          </g>
          {[0, 1, 2].map((fleck) => (
            <motion.circle
              animate={
                running && slipping
                  ? {
                      cx: [10, -2 - fleck * 2, -6 - fleck * 2],
                      cy: [114, 98 - fleck * 5, 116],
                      opacity: [0, 1, 0],
                    }
                  : { cx: 10, cy: 114, opacity: 0 }
              }
              fill={INK}
              initial={{ cx: 10, cy: 114, opacity: 0 }}
              key={fleck}
              r="1.6"
              transition={{
                delay: fleck * 0.14,
                duration: 0.5,
                ease: "easeOut",
                repeat: running && slipping ? Infinity : 0,
              }}
            />
          ))}

          {/* Sound travelling to the operator: quiet at idle, loud under load. */}
          {[0, 1, 2, 3].map((wave) => (
            <motion.g
              animate={
                running
                  ? { x: [0, 38], opacity: [0, 1, 1, 0] }
                  : { x: 4 + wave * 11, opacity: 1 }
              }
              initial={{ x: 4 + wave * 11, opacity: 1 }}
              key={wave}
              transition={{
                delay: wave * 0.5,
                duration: 2,
                ease: "linear",
                repeat: running ? Infinity : 0,
                times: [0, 0.15, 0.8, 1],
              }}
            >
              <path
                d="M 214 54 Q 221 62 214 70"
                fill="none"
                stroke={MUTED}
                strokeLinecap="round"
                strokeWidth="1.6"
                style={{
                  opacity: 1 - moment.level,
                  transition: "opacity 0.6s ease",
                }}
              />
              <path
                d="M 212 44 Q 228 62 212 80"
                fill="none"
                stroke={KIT}
                strokeLinecap="round"
                strokeWidth="2.6"
                style={{
                  opacity: moment.level,
                  transition: "opacity 0.6s ease",
                }}
              />
            </motion.g>
          ))}

          {/* The operator's headset. */}
          <circle cx="288" cy="62" fill={INK} r="21" />
          <motion.circle
            animate={
              running
                ? { r: [21, 21 + moment.level * 9], opacity: [0.7, 0] }
                : { r: 26, opacity: 0.4 }
            }
            cx="288"
            cy="62"
            fill="none"
            initial={{ r: 26, opacity: 0.4 }}
            stroke={KIT}
            strokeWidth="2"
            transition={{
              duration: 0.9,
              ease: "easeOut",
              repeat: running ? Infinity : 0,
            }}
          />
          <HeadphonesIcon
            color={PAPER}
            height={22}
            strokeWidth={2}
            width={22}
            x={277}
            y={51}
          />
          <text
            fill={MUTED}
            fontSize="9.5"
            fontWeight="600"
            textAnchor="middle"
            x="288"
            y="100"
          >
            Operator
          </text>
        </svg>

        {/* The sound clip: a playhead crosses each stretch as the machine does it. */}
        <div
          className="relative mt-3 flex h-[58px] items-center gap-[2px] rounded-2xl px-3"
          style={{ background: INSET }}
        >
          {Array.from({ length: BARS }, (_, index) => {
            const segment = segmentOf(index);
            const lit = index < played;
            const live = running && segment === active;
            const from = phase > 0 ? PLAYED[phase - 1] : 0;
            const delay =
              lit && index >= from
                ? Math.round(((index - from) / (played - from)) * 110) / 100
                : 0;
            return (
              <motion.b
                animate={live && lit ? { scaleY: [1, 0.55, 1] } : { scaleY: 1 }}
                className="flex-1 rounded-full"
                key={index}
                style={{
                  backgroundColor: lit
                    ? SEGMENTS[segment].loud
                      ? KIT
                      : INK
                    : FAINT,
                  height: `${Math.round(barHeight(index) * 44)}px`,
                  transition: `background-color 0.25s ease ${delay}s`,
                }}
                transition={{
                  delay: live ? delay : 0,
                  duration: 0.4 + ((index * 53) % 30) / 100,
                  ease: "easeInOut",
                  repeat: live && lit ? Infinity : 0,
                }}
              />
            );
          })}
        </div>
        <div className="mt-2 flex px-3 text-[10px] font-bold">
          {SEGMENTS.map((segment, index) => (
            <span
              className="text-center leading-tight transition-colors duration-300"
              key={segment.label}
              style={{
                color:
                  active === index || active === -1
                    ? segment.loud
                      ? TONES.human.fg
                      : INK
                    : index < active
                      ? MUTED
                      : FAINT,
                flex: segment.to - segment.from,
              }}
            >
              {segment.label}
            </span>
          ))}
        </div>
      </Plate>
    </VisualFrame>
  );
}
