"use client";

import { motion } from "framer-motion";

import {
  BRAND,
  CheckIcon,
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

const round = (value: number) => Math.round(value * 100) / 100;

/* The link runs from the laptop to the antenna on the machine. */
const FROM = { x: 58, y: 62 };
const TO = { x: 257.5, y: 57 };
const LIFT = 24;
const SPREAD = 12;
const WAVES = 3;

function spine(t: number) {
  return {
    x: FROM.x + (TO.x - FROM.x) * t,
    y: FROM.y + (TO.y - FROM.y) * t - LIFT * Math.sin(Math.PI * t),
  };
}

/** One strand of the braid: it leaves the station, twists round the others, and lands on the antenna. */
function strand(index: number) {
  const steps = 72;
  let d = "";
  for (let step = 0; step <= steps; step += 1) {
    const t = step / steps;
    const point = spine(t);
    const open = Math.pow(Math.sin(Math.PI * t), 0.7);
    const offset =
      SPREAD *
      open *
      Math.sin(2 * Math.PI * WAVES * t + (index * 2 * Math.PI) / 3);
    d += `${step === 0 ? "M" : " L"} ${round(point.x)} ${round(point.y + offset)}`;
  }
  return d;
}

const PROBE = Array.from({ length: 13 }, (_, step) => spine(step / 12));
const PROBE_X = [...PROBE, ...PROBE.slice(0, -1).reverse()].map((point) =>
  round(point.x),
);
const PROBE_Y = [...PROBE, ...PROBE.slice(0, -1).reverse()].map((point) =>
  round(point.y),
);

const STREAMS = [
  {
    label: "Controls",
    color: KIT,
    d: strand(0),
    toMachine: true,
    from: 3,
  },
  { label: "Video", color: INK, d: strand(1), toMachine: false, from: 4 },
  {
    label: "Force feedback",
    color: TONES.human.fg,
    d: strand(2),
    toMachine: false,
    from: 5,
  },
];

/** The home page excavator, redrawn small. Geometry borrowed from rig-parts.tsx. */
function Excavator() {
  return (
    <g
      className="[&_*]:[vector-effect:non-scaling-stroke]"
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      transform="translate(236 90) scale(0.125)"
    >
      <g transform="translate(256 -92) rotate(-24)">
        <path
          d="M -16 8 L -10 -16 L 116 -60 Q 150 -70 182 -58 L 294 -14 Q 306 -6 300 8 L 286 12 L 172 -24 Q 150 -31 126 -24 L 2 18 Z"
          fill={PAPER}
        />
        <g transform="translate(290 0) rotate(92)">
          <path
            d="M -40 -20 L -30 2 L -4 14 L 154 9 Q 168 6 166 -4 Q 164 -10 152 -11 L 8 -20 Z"
            fill={PAPER}
          />
          <g transform="translate(160 0) rotate(40)">
            <path
              d="M -8 -8 L -4 -34 Q 44 -42 64 -8 L 74 28 L 62 24 Q 46 4 24 10 L 0 12 Z"
              fill={SHADE}
            />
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
      <path d="M 172 -236 L 172 -262" stroke={KIT} />
    </g>
  );
}

/** The operator station: a laptop with a joystick on each side. */
function Station() {
  return (
    <g
      stroke={INK}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.4"
      transform="translate(4 0)"
    >
      <rect fill={DEEP} height="27" rx="3" width="38" x="14" y="50" />
      <path d="M 20 70 L 28 62 L 34 67 L 46 57" fill="none" stroke={PAPER} />
      <path d="M 10 80 L 56 80 L 60 86 L 6 86 Z" fill={SHADE} />
      <path d="M 3 90 L 2 78" />
      <path d="M 63 90 L 64 78" />
      <circle cx="2" cy="76" fill={KIT} r="3" />
      <circle cx="64" cy="76" fill={KIT} r="3" />
    </g>
  );
}

/** Link quality is checked first, then controls, video and force feedback run together on the one link. */
export default function LowLatencyLinkVisual() {
  const { ref, phase, cycle, running } = useLoop(6, 1300);
  const checked = phase >= 2;
  const bars = phase === 0 ? 1 : phase === 1 ? 3 : 4;

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={!checked} tone={checked ? "human" : "neutral"}>
              {checked ? "LINK CHECKED" : "CHECKING LINK"}
            </LiveBadge>
          }
          title="One link for everything"
        />

        <svg
          aria-hidden="true"
          className="block w-full"
          style={{ height: "auto" }}
          viewBox="0 0 320 112"
        >
          <path
            d="M 0 90 L 320 90"
            stroke={FAINT}
            strokeLinecap="round"
            strokeWidth="1.5"
          />
          <Station />
          <Excavator />

          {STREAMS.map((stream) => {
            const on = phase >= stream.from;
            return (
              <g key={stream.label}>
                <path
                  d={stream.d}
                  fill="none"
                  stroke={FAINT}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.5"
                />
                <g
                  style={{
                    opacity: on ? 1 : 0,
                    transition: "opacity 0.5s ease",
                  }}
                >
                  <path
                    d={stream.d}
                    fill="none"
                    stroke={stream.color}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2.2"
                  />
                  {/* Beads move in step on all three strands. */}
                  <motion.path
                    animate={
                      running
                        ? {
                            strokeDashoffset: stream.toMachine
                              ? [0, -24]
                              : [0, 24],
                          }
                        : { strokeDashoffset: 0 }
                    }
                    d={stream.d}
                    fill="none"
                    initial={{ strokeDashoffset: 0 }}
                    stroke={stream.color}
                    strokeDasharray="0.1 23.9"
                    strokeLinecap="round"
                    strokeWidth="6.5"
                    transition={{
                      duration: 0.8,
                      ease: "linear",
                      repeat: running ? Infinity : 0,
                    }}
                  />
                </g>
              </g>
            );
          })}

          {/* The link check: a probe goes out to the machine and comes back. */}
          {running ? (
            <motion.circle
              animate={{
                cx: PROBE_X,
                cy: PROBE_Y,
                opacity: [0, 1, 1, 0],
              }}
              fill={PAPER}
              initial={{ cx: PROBE_X[0], cy: PROBE_Y[0], opacity: 0 }}
              key={cycle}
              r="5"
              stroke={KIT}
              strokeWidth="2.6"
              transition={{
                cx: { duration: 2.4, ease: "easeInOut" },
                cy: { duration: 2.4, ease: "easeInOut" },
                opacity: { duration: 2.5, times: [0, 0.06, 0.94, 1] },
              }}
            />
          ) : null}

          <circle cx={FROM.x} cy={FROM.y} fill={KIT} r="3.2" />
          <circle cx={TO.x} cy={TO.y} fill={KIT} r="3.2" />

          <text
            fill={MUTED}
            fontSize="9.5"
            fontWeight="600"
            textAnchor="middle"
            x="37"
            y="106"
          >
            Station
          </text>
          <text
            fill={MUTED}
            fontSize="9.5"
            fontWeight="600"
            textAnchor="middle"
            x="270"
            y="106"
          >
            Machine
          </text>
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 text-[10.5px] font-bold whitespace-nowrap">
          {STREAMS.map((stream) => {
            const on = phase >= stream.from;
            return (
              <span
                className="flex items-center gap-1.5 transition-opacity duration-500"
                key={stream.label}
                style={{ opacity: on ? 1 : 0.4 }}
              >
                <i
                  className="h-[3px] w-[14px] rounded-full"
                  style={{ background: stream.color }}
                />
                {stream.label}
                <svg
                  aria-hidden="true"
                  height="8"
                  style={{
                    transform: stream.toMachine ? undefined : "scaleX(-1)",
                  }}
                  viewBox="0 0 12 8"
                  width="12"
                >
                  <path
                    d="M 1 4 L 10 4 M 7 1 L 10 4 L 7 7"
                    fill="none"
                    stroke={stream.color}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.6"
                  />
                </svg>
              </span>
            );
          })}
        </div>

        <div
          className="mt-3 flex items-center gap-2.5 rounded-xl px-2.5 py-2.5 whitespace-nowrap"
          style={{ background: INSET }}
        >
          <span className="flex h-[18px] items-end gap-[3px]">
            {[0, 1, 2, 3].map((bar) => (
              <i
                className="w-[5px] rounded-[2px] transition-colors duration-300"
                key={bar}
                style={{
                  backgroundColor: bar < bars ? INK : FAINT,
                  height: `${6 + bar * 4}px`,
                  transitionDelay: `${bar * 0.12}s`,
                }}
              />
            ))}
          </span>
          <span className="relative h-[16px] min-w-0 flex-1 text-[11.5px] leading-[16px] font-bold">
            <span
              className="absolute inset-0 transition-opacity duration-300"
              style={{ color: MUTED, opacity: checked ? 0 : 1 }}
            >
              Checking link quality
            </span>
            <span
              className="absolute inset-0 transition-opacity duration-300"
              style={{ opacity: checked ? 1 : 0 }}
            >
              Link quality: good
            </span>
          </span>
          <span
            className="flex items-center gap-1.5 rounded-full py-1 pr-2.5 pl-2 text-[10.5px] font-bold"
            style={{
              background: INK,
              color: PAPER,
              opacity: checked ? 1 : 0,
              transform: `scale(${checked ? 1 : 0.8})`,
              transition:
                "opacity 0.3s ease 0.15s, transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) 0.15s",
            }}
          >
            <CheckIcon color="currentColor" size={10} />
            Ready to start
          </span>
        </div>
      </Plate>
    </VisualFrame>
  );
}
