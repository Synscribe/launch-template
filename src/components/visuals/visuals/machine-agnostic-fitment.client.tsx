"use client";

import { AnimatePresence, motion } from "framer-motion";

import {
  BRAND,
  EASE,
  INK,
  INSET,
  LiveBadge,
  MUTED,
  Pill,
  Plate,
  PlateHead,
  SPRING,
  TONES,
  TickDot,
  VisualFrame,
  useLoop,
} from "./_kit";

const PAPER = BRAND.surface;
const SHADE = `color-mix(in srgb, ${INK} 12%, ${PAPER})`;
const KIT = TONES.human.solid;
const KIT_DEEP = TONES.human.fg;

/** The cab is the fixed point of the drawing: bottom-left corner of the cab. */
const AX = 132;
const AY = 98;
const MORPH = { duration: 0.95, ease: EASE };

type Machine = {
  make: string;
  year: string;
  house: number;
  houseH: number;
  track: number;
  trackH: number;
  boom: number;
  boomDeg: number;
  arm: number;
  armDeg: number;
  bucket: number;
};

/** Example machines from a mixed fleet. Proportions are schematic, not to scale. */
const FLEET: Machine[] = [
  {
    make: "Komatsu",
    year: "2008",
    house: 58,
    houseH: 26,
    track: 86,
    trackH: 15,
    boom: 82,
    boomDeg: 42,
    arm: 50,
    armDeg: 74,
    bucket: 1,
  },
  {
    make: "Caterpillar",
    year: "2021",
    house: 76,
    houseH: 31,
    track: 108,
    trackH: 18,
    boom: 102,
    boomDeg: 39,
    arm: 60,
    armDeg: 72,
    bucket: 1.25,
  },
  {
    make: "Volvo",
    year: "2014",
    house: 40,
    houseH: 21,
    track: 66,
    trackH: 12,
    boom: 62,
    boomDeg: 47,
    arm: 40,
    armDeg: 78,
    bucket: 0.8,
  },
  {
    make: "Kobelco",
    year: "2005",
    house: 66,
    houseH: 28,
    track: 96,
    trackH: 16,
    boom: 92,
    boomDeg: 35,
    arm: 52,
    armDeg: 80,
    bucket: 1.1,
  },
];

const r = (value: number) => Math.round(value * 100) / 100;
const RAD = Math.PI / 180;

function roundedRect(x: number, y: number, w: number, h: number, rx: number) {
  const k = Math.min(rx, w / 2, h / 2);
  return [
    `M ${r(x + k)} ${r(y)}`,
    `L ${r(x + w - k)} ${r(y)}`,
    `Q ${r(x + w)} ${r(y)} ${r(x + w)} ${r(y + k)}`,
    `L ${r(x + w)} ${r(y + h - k)}`,
    `Q ${r(x + w)} ${r(y + h)} ${r(x + w - k)} ${r(y + h)}`,
    `L ${r(x + k)} ${r(y + h)}`,
    `Q ${r(x)} ${r(y + h)} ${r(x)} ${r(y + h - k)}`,
    `L ${r(x)} ${r(y + k)}`,
    `Q ${r(x)} ${r(y)} ${r(x + k)} ${r(y)} Z`,
  ].join(" ");
}

/** Everything that changes from one machine to the next, as plain numbers. */
function geometry(m: Machine) {
  const trackX = AX + 6 - m.track / 2;
  const trackY = AY + 5;
  const pivot = { x: AX + 26, y: AY - 12 };
  const elbow = {
    x: r(pivot.x + m.boom * Math.cos(m.boomDeg * RAD)),
    y: r(pivot.y - m.boom * Math.sin(m.boomDeg * RAD)),
  };
  const tip = {
    x: r(elbow.x + m.arm * Math.cos(m.armDeg * RAD)),
    y: r(elbow.y + m.arm * Math.sin(m.armDeg * RAD)),
  };
  const s = m.bucket;
  const b = (dx: number, dy: number) =>
    `${r(tip.x + dx * s)} ${r(tip.y + dy * s)}`;
  return {
    ground: r(trackY + m.trackH),
    house: roundedRect(AX - m.house, AY - m.houseH, m.house + 8, m.houseH, 5),
    vent: {
      x: r(AX - m.house * 0.62),
      y1: r(AY - m.houseH + 6),
      y2: r(AY - 6),
    },
    track: roundedRect(trackX, trackY, m.track, m.trackH, m.trackH / 2),
    wheelA: r(trackX + m.trackH / 2),
    wheelB: r(trackX + m.track - m.trackH / 2),
    wheelY: r(trackY + m.trackH / 2),
    wheelR: r(m.trackH / 2 - 3.5),
    pivot,
    elbow,
    tip,
    ram: {
      x: r(pivot.x + m.boom * 0.46 * Math.cos(m.boomDeg * RAD)),
      y: r(pivot.y - m.boom * 0.46 * Math.sin(m.boomDeg * RAD)),
    },
    bucket: `M ${b(5, -3)} L ${b(-5, -4)} L ${b(-17, 9)} L ${b(-11, 11)} Q ${b(-3, 16)} ${b(6, 8)} Z`,
  };
}

const GEOMETRY = FLEET.map(geometry);

/** A boom or arm section: an ink line with a paper core, so it reads as an outline. */
function Beam({
  from,
  to,
  width,
}: {
  from: { x: number; y: number };
  to: { x: number; y: number };
  width: number;
}) {
  const target = { x1: from.x, y1: from.y, x2: to.x, y2: to.y };
  return (
    <>
      <motion.line
        animate={target}
        initial={false}
        stroke={INK}
        strokeLinecap="round"
        strokeWidth={width}
        transition={MORPH}
      />
      <motion.line
        animate={target}
        initial={false}
        stroke={PAPER}
        strokeLinecap="round"
        strokeWidth={width - 4}
        transition={MORPH}
      />
    </>
  );
}

/** The machine reshapes from one make and year to the next. The kit in the cab never changes. */
export default function MachineAgnosticFitmentVisual() {
  const { ref, phase, cycle, running } = useLoop(FLEET.length, 2000);
  const machine = FLEET[phase];
  const g = GEOMETRY[phase];

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge pulse={false} tone="human">
              SAME KIT
            </LiveBadge>
          }
          title="Any make, model or year"
        />

        <div
          className="overflow-hidden rounded-2xl"
          style={{ background: INSET }}
        >
          <svg
            aria-hidden="true"
            className="block w-full"
            viewBox="22 6 270 126"
          >
            <motion.line
              animate={{ y1: g.ground, y2: g.ground }}
              initial={false}
              stroke={INK}
              strokeLinecap="round"
              strokeOpacity="0.35"
              strokeWidth="2"
              transition={MORPH}
              x1="34"
              x2="280"
            />

            {/* Boom, arm and bucket sit behind the cab. */}
            <motion.line
              animate={{ x2: g.ram.x, y2: g.ram.y }}
              initial={false}
              stroke={INK}
              strokeLinecap="round"
              strokeWidth="4"
              transition={MORPH}
              x1={AX + 40}
              y1={AY - 3}
            />
            <Beam from={g.pivot} to={g.elbow} width={11} />
            <Beam from={g.elbow} to={g.tip} width={8} />
            <motion.path
              animate={{ d: g.bucket }}
              fill={SHADE}
              initial={false}
              stroke={INK}
              strokeLinejoin="round"
              strokeWidth="2"
              transition={MORPH}
            />
            <motion.circle
              animate={{ cx: g.elbow.x, cy: g.elbow.y }}
              fill={PAPER}
              initial={false}
              r="2.6"
              stroke={INK}
              strokeWidth="1.6"
              transition={MORPH}
            />

            {/* Undercarriage. */}
            <motion.path
              animate={{ d: g.track }}
              fill={SHADE}
              initial={false}
              stroke={INK}
              strokeLinejoin="round"
              strokeWidth="2"
              transition={MORPH}
            />
            {[g.wheelA, g.wheelB].map((cx, index) => (
              <motion.circle
                animate={{ cx, cy: g.wheelY, r: g.wheelR }}
                fill={PAPER}
                initial={false}
                key={index}
                stroke={INK}
                strokeWidth="1.6"
                transition={MORPH}
              />
            ))}
            <rect
              fill={INK}
              height="6"
              rx="1.5"
              width="30"
              x={AX - 10}
              y={AY - 0.5}
            />

            {/* House and counterweight. */}
            <motion.path
              animate={{ d: g.house }}
              fill={PAPER}
              initial={false}
              stroke={INK}
              strokeLinejoin="round"
              strokeWidth="2"
              transition={MORPH}
            />
            <motion.line
              animate={{
                x1: g.vent.x,
                x2: g.vent.x,
                y1: g.vent.y1,
                y2: g.vent.y2,
              }}
              initial={false}
              stroke={INK}
              strokeLinecap="round"
              strokeOpacity="0.4"
              strokeWidth="1.4"
              transition={MORPH}
            />

            {/* The cab: the same on every machine, and where the kit goes. */}
            <path
              d={`M ${AX} ${AY} L ${AX} ${AY - 42} Q ${AX} ${AY - 46} ${AX + 4} ${AY - 46} L ${AX + 24} ${AY - 46} Q ${AX + 28} ${AY - 46} ${AX + 29} ${AY - 43} L ${AX + 36} ${AY - 20} L ${AX + 36} ${AY} Z`}
              fill={PAPER}
              stroke={INK}
              strokeLinejoin="round"
              strokeWidth="2"
            />
            <path
              d={`M ${AX + 4} ${AY - 14} L ${AX + 4} ${AY - 42} L ${AX + 24} ${AY - 42} L ${AX + 32} ${AY - 19} L ${AX + 32} ${AY - 14} Z`}
              fill={INK}
              fillOpacity="0.06"
            />
            <path
              d={`M ${AX + 6} ${AY - 6} L ${AX + 6} ${AY - 30} Q ${AX + 6} ${AY - 33} ${AX + 9} ${AY - 33} L ${AX + 10} ${AY - 12} L ${AX + 17} ${AY - 12} L ${AX + 17} ${AY - 6} Z`}
              fill={SHADE}
              stroke={INK}
              strokeLinejoin="round"
              strokeWidth="1.4"
            />
            <line
              stroke={INK}
              strokeLinecap="round"
              strokeWidth="2.4"
              x1={AX + 25}
              x2={AX + 25}
              y1={AY - 8}
              y2={AY - 24}
            />

            {/* The kit: joystick actuator, camera and antenna. It does not change. */}
            {running && (
              <motion.circle
                key={`ping-${cycle}-${phase}`}
                animate={{ r: 40, opacity: 0 }}
                cx={AX + 18}
                cy={AY - 26}
                fill="none"
                initial={{ r: 12, opacity: 0.9 }}
                stroke={KIT}
                strokeWidth="2"
                transition={{ duration: 1.1, ease: EASE, delay: 0.55 }}
              />
            )}
            <line
              stroke={KIT}
              strokeLinecap="round"
              strokeWidth="3"
              x1={AX + 15}
              x2={AX + 25}
              y1={AY - 15}
              y2={AY - 21}
            />
            <circle
              cx={AX + 15}
              cy={AY - 15}
              fill={KIT}
              r="4"
              stroke={KIT_DEEP}
              strokeWidth="1.2"
            />
            <circle
              cx={AX + 25}
              cy={AY - 21}
              fill={PAPER}
              r="3"
              stroke={KIT}
              strokeWidth="2.2"
            />
            <rect
              fill={KIT}
              height="7"
              rx="2"
              stroke={KIT_DEEP}
              strokeWidth="1.2"
              width="13"
              x={AX + 15}
              y={AY - 53.5}
            />
            <circle cx={AX + 29} cy={AY - 50} fill={KIT_DEEP} r="2.4" />
            <line
              stroke={KIT}
              strokeLinecap="round"
              strokeWidth="2"
              x1={AX + 7}
              x2={AX + 7}
              y1={AY - 46}
              y2={AY - 60}
            />
            <circle cx={AX + 7} cy={AY - 62} fill={KIT} r="2.6" />

            <path
              d={`M 74 22 L ${AX + 2} ${AY - 60}`}
              fill="none"
              stroke={KIT_DEEP}
              strokeDasharray="2 4"
              strokeLinecap="round"
              strokeWidth="1.3"
            />
            <text
              fill={KIT_DEEP}
              fontSize="10.5"
              fontWeight="700"
              x="34"
              y="25"
            >
              The kit
            </text>
            <text fill={INK} fontSize="9.5" fontWeight="600" x="34" y="37">
              stays the same
            </text>
          </svg>
        </div>

        <div className="mt-3 flex items-center gap-4">
          <div className="min-h-[44px] min-w-0 flex-1">
            <AnimatePresence initial={false} mode="wait">
              <motion.div
                key={`${cycle}-${phase}`}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -8, filter: "blur(7px)" }}
                initial={{ opacity: 0, y: 8, filter: "blur(7px)" }}
                transition={{ duration: 0.45, ease: EASE }}
              >
                <p
                  className="m-0 text-[11px] font-semibold"
                  style={{ color: MUTED }}
                >
                  {machine.year}
                </p>
                <p className="m-0 text-[22px] leading-tight font-extrabold tracking-[-0.02em]">
                  {machine.make}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
          <motion.div
            key={`stamp-${cycle}-${phase}`}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center gap-2 text-[12px] font-bold"
            initial={running ? { scale: 0.5, opacity: 0 } : false}
            style={{ color: TONES.human.fg }}
            transition={{ ...SPRING, delay: 0.7 }}
          >
            <TickDot on tone="human" />
            Kit fits
          </motion.div>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {FLEET.map((item, index) => (
            <Pill active={index <= phase} key={item.make} tone="human">
              {item.year} {item.make}
            </Pill>
          ))}
        </div>
      </Plate>
    </VisualFrame>
  );
}
