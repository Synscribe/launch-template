/**
 * Pure geometry for the RemoteOperative illustration rig.
 *
 * One pose drives everything: the excavator joints, the hydraulic cylinders,
 * the joysticks in the cab, the kit actuators clamped to them, and the
 * operator's joysticks at the station. The same functions render the static
 * server markup and feed the animation loop, so the two can never disagree.
 */

export type Point = { x: number; y: number };

export type Pose = {
  /** Boom angle in SVG degrees. Negative raises the boom. */
  boom: number;
  /** Arm angle relative to the boom. Larger pulls the arm in. */
  arm: number;
  /** Bucket angle relative to the arm. Larger curls the bucket. */
  bucket: number;
  /** Left joystick deflection, -1 to 1. Drives the arm. */
  stickL: number;
  /** Right joystick deflection, -1 to 1. Drives the boom and bucket. */
  stickR: number;
  /** How hard the machine is working, 0 to 1. Drives the feedback line. */
  load: number;
  /** Whether the bucket is carrying material, 0 to 1. */
  dirt: number;
};

export type PartAttrs = Record<string, string | number>;
export type RigAttrs = Record<string, PartAttrs>;

const RAD = Math.PI / 180;
const round = (value: number) => Math.round(value * 100) / 100;
const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

function rotate(point: Point, degrees: number): Point {
  const cos = Math.cos(degrees * RAD);
  const sin = Math.sin(degrees * RAD);
  return {
    x: point.x * cos - point.y * sin,
    y: point.x * sin + point.y * cos,
  };
}

function add(a: Point, b: Point): Point {
  return { x: a.x + b.x, y: a.y + b.y };
}

/* ── excavator ───────────────────────────────────────────────────────── */

export const EXCAVATOR = {
  boomPivot: { x: 256, y: -92 },
  boomLength: 290,
  armLength: 160,
  /** Boom cylinder: fixed end on the house, moving end under the boom. */
  boomCylinder: {
    base: { x: 288, y: -60 },
    onBoom: { x: 118, y: -22 },
    barrel: 82,
  },
  /** Arm cylinder, in the boom's frame. */
  armCylinder: {
    base: { x: 150, y: -62 },
    onArm: { x: -34, y: -12 },
    barrel: 108,
  },
  /** Bucket cylinder, in the arm's frame. */
  bucketCylinder: {
    base: { x: 24, y: -17 },
    onBucket: { x: -2, y: -30 },
    barrel: 96,
  },
} as const;

/** Rod and barrel lines for one hydraulic cylinder. */
function cylinder(base: Point, end: Point, barrel: number) {
  const dx = end.x - base.x;
  const dy = end.y - base.y;
  const length = Math.hypot(dx, dy) || 1;
  const barrelEnd = {
    x: base.x + (dx / length) * barrel,
    y: base.y + (dy / length) * barrel,
  };
  return {
    rod: {
      x1: round(base.x),
      y1: round(base.y),
      x2: round(end.x),
      y2: round(end.y),
    },
    barrel: {
      x1: round(base.x),
      y1: round(base.y),
      x2: round(barrelEnd.x),
      y2: round(barrelEnd.y),
    },
  };
}

/* ── joystick and actuator ───────────────────────────────────────────── */

export type ActuatorSpec = {
  /** Joystick pivot. */
  pivot: Point;
  /** Motor shaft. */
  motor: Point;
  /** Distance from the pivot to the clamp on the joystick. */
  clampRadius: number;
  /** Crank length, motor to elbow. */
  crank: number;
  /** Link length, elbow to clamp. */
  link: number;
};

export const MAX_STICK_DEGREES = 16;

/** Two-link solution: where the elbow sits for a given joystick angle. */
function actuator(spec: ActuatorSpec, degrees: number) {
  const clamp_ = add(
    spec.pivot,
    rotate({ x: 0, y: -spec.clampRadius }, degrees),
  );
  const dx = clamp_.x - spec.motor.x;
  const dy = clamp_.y - spec.motor.y;
  const distance = clamp(
    Math.hypot(dx, dy),
    Math.abs(spec.crank - spec.link) + 0.01,
    spec.crank + spec.link - 0.01,
  );
  const along =
    (spec.crank ** 2 - spec.link ** 2 + distance ** 2) / (2 * distance);
  const height = Math.sqrt(Math.max(spec.crank ** 2 - along ** 2, 0));
  const ux = dx / distance;
  const uy = dy / distance;
  const foot = { x: spec.motor.x + ux * along, y: spec.motor.y + uy * along };
  // Two mirror solutions exist. Keep the elbow above the line.
  const a = { x: foot.x + uy * height, y: foot.y - ux * height };
  const b = { x: foot.x - uy * height, y: foot.y + ux * height };
  const elbow = a.y < b.y ? a : b;
  return { clamp: clamp_, elbow };
}

function actuatorAttrs(
  prefix: string,
  spec: ActuatorSpec,
  deflection: number,
): RigAttrs {
  const degrees = deflection * MAX_STICK_DEGREES;
  const { clamp: clampPoint, elbow } = actuator(spec, degrees);
  return {
    [`${prefix}-stick`]: {
      transform: `rotate(${round(degrees)} ${spec.pivot.x} ${spec.pivot.y})`,
    },
    [`${prefix}-crank`]: {
      x1: spec.motor.x,
      y1: spec.motor.y,
      x2: round(elbow.x),
      y2: round(elbow.y),
    },
    [`${prefix}-link`]: {
      x1: round(elbow.x),
      y1: round(elbow.y),
      x2: round(clampPoint.x),
      y2: round(clampPoint.y),
    },
    [`${prefix}-elbow`]: { cx: round(elbow.x), cy: round(elbow.y) },
    [`${prefix}-clamp`]: { cx: round(clampPoint.x), cy: round(clampPoint.y) },
  };
}

/** Actuators inside the excavator cab, in the excavator's own coordinates. */
export const CAB_ACTUATORS = {
  far: {
    pivot: { x: 238, y: -131 },
    motor: { x: 212, y: -145 },
    clampRadius: 18,
    crank: 18,
    link: 26,
  },
  near: {
    pivot: { x: 224, y: -126 },
    motor: { x: 198, y: -140 },
    clampRadius: 18,
    crank: 18,
    link: 26,
  },
} as const satisfies Record<string, ActuatorSpec>;

/** The large actuator drawing used for the close-up. */
export const CLOSEUP_ACTUATOR: ActuatorSpec = {
  pivot: { x: 330, y: 240 },
  motor: { x: 190, y: 214 },
  clampRadius: 52,
  crank: 78,
  link: 96,
};

/* ── operator station ────────────────────────────────────────────────── */

export const STATION = {
  near: { pivot: { x: 190, y: -162 }, grip: 23 },
  far: { pivot: { x: 206, y: -166 }, grip: 23 },
  elbow: { x: 124, y: -158 },
} as const;

/* ── the dig cycle ───────────────────────────────────────────────────── */

type Keyframe = {
  boom: number;
  arm: number;
  bucket: number;
  /** Seconds taken to reach the next keyframe. */
  seconds: number;
};

const CYCLE: Keyframe[] = [
  { boom: -30, arm: 80, bucket: 10, seconds: 1.3 }, // reach out
  { boom: -17, arm: 74, bucket: 25, seconds: 0.35 }, // bucket in the ground
  { boom: -17, arm: 74, bucket: 25, seconds: 1.9 }, // pull the arm in, curl
  { boom: -15, arm: 120, bucket: 85, seconds: 0.3 },
  { boom: -15, arm: 120, bucket: 85, seconds: 1.5 }, // lift
  { boom: -42, arm: 125, bucket: 96, seconds: 0.35 },
  { boom: -42, arm: 125, bucket: 96, seconds: 1.5 }, // reach and dump
  { boom: -40, arm: 84, bucket: -6, seconds: 0.4 },
  { boom: -40, arm: 84, bucket: -6, seconds: 1.0 }, // return
];

export const CYCLE_SECONDS = CYCLE.reduce(
  (total, frame) => total + frame.seconds,
  0,
);

/** A composed still: mid-dig, both joysticks deflected, feedback flowing. */
export const RESOLVED_SECONDS = 2.55;

function segmentAt(seconds: number) {
  let elapsed = ((seconds % CYCLE_SECONDS) + CYCLE_SECONDS) % CYCLE_SECONDS;
  for (let index = 0; index < CYCLE.length; index += 1) {
    const from = CYCLE[index];
    if (elapsed <= from.seconds) {
      return {
        index,
        from,
        to: CYCLE[(index + 1) % CYCLE.length],
        progress: elapsed / from.seconds,
      };
    }
    elapsed -= from.seconds;
  }
  return { index: 0, from: CYCLE[0], to: CYCLE[1], progress: 0 };
}

/**
 * The pose at a moment in the dig cycle.
 *
 * Joystick deflection follows joint speed, the way a real hydraulic control
 * does: push the stick and the joint moves, centre it and the joint holds.
 */
export function poseAt(seconds: number): Pose {
  const { index, from, to, progress } = segmentAt(seconds);
  const eased = progress * progress * (3 - 2 * progress);
  const rate = (6 * progress * (1 - progress)) / from.seconds;
  const mix = (a: number, b: number) => a + (b - a) * eased;

  const boomSpeed = (to.boom - from.boom) * rate;
  const armSpeed = (to.arm - from.arm) * rate;
  const bucketSpeed = (to.bucket - from.bucket) * rate;
  const bell = 4 * progress * (1 - progress);

  // Material is in the bucket from the end of the curl until the dump.
  let dirt = 0;
  if (index === 2) dirt = clamp((progress - 0.55) / 0.3, 0, 1);
  else if (index >= 3 && index <= 5) dirt = 1;
  else if (index === 6) dirt = clamp(1 - (progress - 0.45) / 0.25, 0, 1);

  return {
    boom: mix(from.boom, to.boom),
    arm: mix(from.arm, to.arm),
    bucket: mix(from.bucket, to.bucket),
    stickL: clamp(-armSpeed / 34, -1, 1),
    stickR: clamp(boomSpeed / 22 - bucketSpeed / 110, -1, 1),
    load: index === 2 ? bell : index === 4 ? bell * 0.45 : 0,
    dirt,
  };
}

/* ── pose to attributes ──────────────────────────────────────────────── */

export function excavatorAttrs(pose: Pose): RigAttrs {
  const { boomPivot, boomLength, armLength } = EXCAVATOR;

  const boomCylinder = cylinder(
    EXCAVATOR.boomCylinder.base,
    add(boomPivot, rotate(EXCAVATOR.boomCylinder.onBoom, pose.boom)),
    EXCAVATOR.boomCylinder.barrel,
  );
  const armCylinder = cylinder(
    EXCAVATOR.armCylinder.base,
    add({ x: boomLength, y: 0 }, rotate(EXCAVATOR.armCylinder.onArm, pose.arm)),
    EXCAVATOR.armCylinder.barrel,
  );
  const bucketCylinder = cylinder(
    EXCAVATOR.bucketCylinder.base,
    add(
      { x: armLength, y: 0 },
      rotate(EXCAVATOR.bucketCylinder.onBucket, pose.bucket),
    ),
    EXCAVATOR.bucketCylinder.barrel,
  );

  return {
    boom: {
      transform: `translate(${boomPivot.x} ${boomPivot.y}) rotate(${round(pose.boom)})`,
    },
    arm: { transform: `translate(${boomLength} 0) rotate(${round(pose.arm)})` },
    bucket: {
      transform: `translate(${armLength} 0) rotate(${round(pose.bucket)})`,
    },
    "boom-rod": boomCylinder.rod,
    "boom-barrel": boomCylinder.barrel,
    "arm-rod": armCylinder.rod,
    "arm-barrel": armCylinder.barrel,
    "bucket-rod": bucketCylinder.rod,
    "bucket-barrel": bucketCylinder.barrel,
    dirt: { opacity: round(pose.dirt) },
    ...actuatorAttrs("cab-far", CAB_ACTUATORS.far, pose.stickR),
    ...actuatorAttrs("cab-near", CAB_ACTUATORS.near, pose.stickL),
  };
}

export function closeupAttrs(deflection: number): RigAttrs {
  return actuatorAttrs("closeup", CLOSEUP_ACTUATOR, deflection);
}

export function stationAttrs(pose: Pose): RigAttrs {
  const stick = (
    name: "near" | "far",
    deflection: number,
  ): [PartAttrs, Point] => {
    const { pivot, grip } = STATION[name];
    const degrees = deflection * MAX_STICK_DEGREES;
    return [
      { transform: `rotate(${round(degrees)} ${pivot.x} ${pivot.y})` },
      add(pivot, rotate({ x: 0, y: -grip }, degrees)),
    ];
  };
  const [near, hand] = stick("near", pose.stickL);
  const [far] = stick("far", pose.stickR);
  return {
    "station-near": near,
    "station-far": far,
    forearm: {
      x1: STATION.elbow.x,
      y1: STATION.elbow.y,
      x2: round(hand.x),
      y2: round(hand.y),
    },
    hand: { cx: round(hand.x), cy: round(hand.y) },
  };
}
