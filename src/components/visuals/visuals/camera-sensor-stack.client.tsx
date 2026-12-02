"use client";

import { motion } from "framer-motion";

import {
  EASE,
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

/** Top-down machine centre, and the views the operator sees. Placements are illustrative. */
const CENTER = { x: 160, y: 98 };
const VIEWS = [
  { label: "Bucket and arm", from: -32, to: 32, reach: 82 },
  { label: "Left track", from: 238, to: 292, reach: 62 },
  { label: "Right track", from: 68, to: 122, reach: 62 },
  { label: "Behind", from: 152, to: 208, reach: 66 },
];

function wedge(from: number, to: number, reach: number) {
  const point = (angle: number) => {
    const radians = ((angle - 90) * Math.PI) / 180;
    const round = (value: number) => Math.round(value * 100) / 100;
    return `${round(CENTER.x + reach * Math.cos(radians))} ${round(CENTER.y + reach * Math.sin(radians))}`;
  };
  return `M ${CENTER.x} ${CENTER.y} L ${point(from)} A ${reach} ${reach} 0 0 1 ${point(to)} Z`;
}

/** View cones open around a top-down excavator, one camera at a time. */
export default function CameraSensorStackVisual() {
  const { ref, phase, cycle } = useLoop(VIEWS.length + 2, 1150);
  const lit = Math.min(phase, VIEWS.length);

  return (
    <VisualFrame innerRef={ref}>
      <Plate>
        <PlateHead
          badge={
            <LiveBadge tone="positive">{`${lit} OF ${VIEWS.length} VIEWS`}</LiveBadge>
          }
          title="What the operator sees"
        />

        <svg
          aria-hidden="true"
          className="w-full"
          style={{ height: 190 }}
          viewBox="0 0 320 190"
        >
          {VIEWS.map((view, index) => (
            <motion.path
              animate={{
                opacity: index < lit ? 1 : 0,
                scale: index < lit ? 1 : 0.4,
              }}
              d={wedge(view.from, view.to, view.reach)}
              initial={{ opacity: 0, scale: 0.4 }}
              fill={TONES.positive.tint}
              key={`${cycle}-${view.label}`}
              stroke={TONES.positive.fg}
              strokeOpacity="0.4"
              style={{
                transformBox: "view-box",
                transformOrigin: `${CENTER.x}px ${CENTER.y}px`,
              }}
              transition={{ duration: 0.7, ease: EASE }}
            />
          ))}

          {/* Top-down excavator: tracks, house and boom. */}
          <rect
            fill={INSET}
            height="64"
            rx="5"
            stroke={INK}
            strokeWidth="1.5"
            width="11"
            x={CENTER.x - 26}
            y={CENTER.y - 30}
          />
          <rect
            fill={INSET}
            height="64"
            rx="5"
            stroke={INK}
            strokeWidth="1.5"
            width="11"
            x={CENTER.x + 15}
            y={CENTER.y - 30}
          />
          <rect
            fill="#fff"
            height="40"
            rx="7"
            stroke={INK}
            strokeWidth="1.8"
            width="34"
            x={CENTER.x - 17}
            y={CENTER.y - 16}
          />
          <rect
            fill={INK}
            height="12"
            rx="2"
            width="12"
            x={CENTER.x - 13}
            y={CENTER.y - 12}
          />
          <path
            d={`M ${CENTER.x + 4} ${CENTER.y - 16} V ${CENTER.y - 52}`}
            stroke={INK}
            strokeLinecap="round"
            strokeWidth="5"
          />
          <rect
            fill={INK}
            height="7"
            rx="2"
            width="16"
            x={CENTER.x - 4}
            y={CENTER.y - 60}
          />

          {VIEWS.map((view, index) => {
            const radians = (((view.from + view.to) / 2 - 90) * Math.PI) / 180;
            const x = Math.round(
              CENTER.x + (view.reach - 14) * Math.cos(radians),
            );
            const y = Math.round(
              CENTER.y + (view.reach - 14) * Math.sin(radians),
            );
            return (
              <motion.circle
                animate={{ opacity: index < lit ? 1 : 0.25 }}
                cx={x}
                cy={y}
                fill={TONES.positive.fg}
                initial={false}
                key={`dot-${view.label}`}
                r="3.5"
                transition={{ duration: 0.4 }}
              />
            );
          })}
        </svg>

        <div className="flex flex-wrap gap-1.5">
          {VIEWS.map((view, index) => (
            <Pill active={index < lit} key={view.label} tone="positive">
              {view.label}
            </Pill>
          ))}
        </div>
        <p className="mt-2 mb-0 text-[11px]" style={{ color: MUTED }}>
          Several angles give depth a single forward camera cannot.
        </p>
      </Plate>
    </VisualFrame>
  );
}
