/**
 * The drawn parts of the illustration system. Server-safe: no hooks, no state.
 *
 * Each moving element carries a `data-rig` name and takes its attributes from
 * rig-geometry.ts, so a still on the server and a frame of the animation are
 * the same drawing.
 */

import {
  CAB_ACTUATORS,
  CLOSEUP_ACTUATOR,
  STATION,
  type RigAttrs,
} from "./rig-geometry";
import styles from "./illustration.module.css";

function part(attrs: RigAttrs, name: string) {
  return { "data-rig": name, ...attrs[name] };
}

/* ── excavator, side view, facing right. Ground is y = 0. ────────────── */

function Cylinder({ attrs, name }: { attrs: RigAttrs; name: string }) {
  return (
    <>
      <line className={styles.rod} {...part(attrs, `${name}-rod`)} />
      <line className={styles.barrel} {...part(attrs, `${name}-barrel`)} />
      <line className={styles.barrelCore} {...part(attrs, `${name}-barrel`)} />
    </>
  );
}

function CabActuator({
  attrs,
  name,
  spec,
  faint = false,
}: {
  attrs: RigAttrs;
  name: string;
  spec: (typeof CAB_ACTUATORS)[keyof typeof CAB_ACTUATORS];
  faint?: boolean;
}) {
  const { pivot, motor } = spec;
  return (
    <g opacity={faint ? 0.55 : 1}>
      {/* The machine's own joystick: neutral. */}
      <g {...part(attrs, `${name}-stick`)}>
        <line
          className={styles.line}
          strokeWidth={3}
          x1={pivot.x}
          y1={pivot.y}
          x2={pivot.x}
          y2={pivot.y - 27}
        />
        <line
          className={styles.line}
          strokeWidth={7}
          x1={pivot.x}
          y1={pivot.y - 27}
          x2={pivot.x}
          y2={pivot.y - 40}
        />
      </g>
      {/* The kit: signal colour. */}
      <line
        className={styles.kitLink}
        strokeWidth={5.5}
        {...part(attrs, `${name}-crank`)}
      />
      <line
        className={styles.kitLink}
        strokeWidth={3.5}
        {...part(attrs, `${name}-link`)}
      />
      <circle className={styles.kit} cx={motor.x} cy={motor.y} r={7.5} />
      <circle
        className={styles.kitPin}
        r={2.4}
        {...part(attrs, `${name}-elbow`)}
      />
      <circle
        className={styles.kit}
        r={3.4}
        {...part(attrs, `${name}-clamp`)}
      />
    </g>
  );
}

export function Excavator({ attrs }: { attrs: RigAttrs }) {
  return (
    <g>
      {/* Boom, arm and bucket sit behind the cab. */}
      <g {...part(attrs, "boom")}>
        <path
          className={styles.body}
          d="M -16 8 L -10 -16 L 116 -60 Q 150 -70 182 -58 L 294 -14 Q 306 -6 300 8 L 286 12 L 172 -24 Q 150 -31 126 -24 L 2 18 Z"
        />
        <Cylinder attrs={attrs} name="arm" />
        <g {...part(attrs, "arm")}>
          <path
            className={styles.body}
            d="M -40 -20 L -30 2 L -4 14 L 154 9 Q 168 6 166 -4 Q 164 -10 152 -11 L 8 -20 Z"
          />
          <Cylinder attrs={attrs} name="bucket" />
          <g {...part(attrs, "bucket")}>
            <path
              className={styles.earth}
              d="M 20 11 Q 40 44 72 28 Q 48 6 20 11 Z"
              {...part(attrs, "dirt")}
            />
            <path
              className={styles.shade}
              d="M -8 -8 L -4 -34 Q 44 -42 64 -8 L 74 28 L 62 24 Q 46 4 24 10 L 0 12 Z"
            />
          </g>
          <circle className={styles.body} cx={160} cy={0} r={5} />
        </g>
        <circle className={styles.body} cx={290} cy={0} r={6} />
      </g>
      <Cylinder attrs={attrs} name="boom" />

      {/* Undercarriage. */}
      <rect
        className={styles.shade}
        x={18}
        y={-60}
        width={276}
        height={60}
        rx={30}
      />
      <rect
        className={styles.body}
        x={30}
        y={-48}
        width={252}
        height={36}
        rx={18}
      />
      <circle className={styles.shade} cx={48} cy={-30} r={13} />
      <circle className={styles.shade} cx={264} cy={-30} r={13} />
      {[90, 125, 160, 195, 230].map((x) => (
        <circle className={styles.thin} cx={x} cy={-17} key={x} r={6} />
      ))}
      <rect
        className={styles.deep}
        x={118}
        y={-73}
        width={86}
        height={14}
        rx={3}
      />

      {/* House and counterweight. */}
      <path
        className={styles.body}
        d="M 6 -72 L 6 -138 Q 6 -158 26 -159 L 150 -165 L 150 -72 Z"
      />
      <path className={styles.thin} d="M 30 -72 L 30 -159" />
      {[46, 58, 70, 82, 94].map((x) => (
        <path className={styles.thin} d={`M ${x} -140 L ${x} -100`} key={x} />
      ))}
      <rect
        className={styles.shade}
        x={112}
        y={-183}
        width={9}
        height={20}
        rx={2}
      />

      {/* Cab, with the side cut away. */}
      <path
        className={styles.body}
        d="M 150 -72 L 150 -226 Q 150 -236 160 -236 L 236 -236 Q 244 -236 247 -228 L 268 -156 L 268 -72 Z"
      />
      <path
        className={styles.glass}
        d="M 158 -110 L 158 -228 L 235 -228 L 259 -152 L 259 -110 Z"
      />

      {/* The empty seat. */}
      <path
        className={styles.shade}
        d="M 162 -126 L 160 -196 Q 160 -206 168 -206 L 171 -206 Q 177 -206 178 -198 L 181 -134 L 196 -134 Q 200 -134 200 -130 L 200 -126 Z"
      />
      <rect
        className={styles.deep}
        x={168}
        y={-126}
        width={22}
        height={16}
        rx={2}
      />
      <rect
        className={styles.deep}
        x={204}
        y={-126}
        width={46}
        height={7}
        rx={3}
      />

      <CabActuator
        attrs={attrs}
        faint
        name="cab-far"
        spec={CAB_ACTUATORS.far}
      />
      <CabActuator attrs={attrs} name="cab-near" spec={CAB_ACTUATORS.near} />

      {/* Pedal actuator, camera and antenna: kit. */}
      <rect
        className={styles.kit}
        x={243}
        y={-121}
        width={12}
        height={9}
        rx={2}
      />
      <rect
        className={styles.kit}
        x={222}
        y={-247}
        width={18}
        height={11}
        rx={3}
      />
      <circle className={styles.kitDeep} cx={241} cy={-241.5} r={3.5} />
      <path className={styles.kitLine} d="M 172 -236 L 172 -262" />
      <circle className={styles.kit} cx={172} cy={-264} r={3.5} />
    </g>
  );
}

export function ExcavatorGround() {
  return (
    <path
      className={styles.ground}
      d="M -40 0 L 420 0 Q 440 2 452 22 Q 520 46 610 40 Q 650 30 664 0 L 760 0"
    />
  );
}

/* ── operator station, side view. Floor is y = 0. ────────────────────── */

function StationStick({
  attrs,
  name,
  faint = false,
}: {
  attrs: RigAttrs;
  name: "near" | "far";
  faint?: boolean;
}) {
  const { pivot } = STATION[name];
  return (
    <g opacity={faint ? 0.5 : 1}>
      <path
        className={styles.shade}
        d={`M ${pivot.x - 22} -150 L ${pivot.x - 13} ${pivot.y} L ${pivot.x + 13} ${pivot.y} L ${pivot.x + 22} -150 Z`}
      />
      <g {...part(attrs, `station-${name}`)}>
        <line
          className={styles.line}
          strokeWidth={4}
          x1={pivot.x}
          y1={pivot.y}
          x2={pivot.x}
          y2={pivot.y - 16}
        />
        <line
          className={styles.kitLink}
          strokeWidth={9}
          x1={pivot.x}
          y1={pivot.y - 17}
          x2={pivot.x}
          y2={pivot.y - 40}
        />
      </g>
    </g>
  );
}

export function StationProfile({ attrs }: { attrs: RigAttrs }) {
  const { elbow } = STATION;
  return (
    <g>
      {/* Chair. */}
      <path className={styles.line} strokeWidth={6} d="M 50 -104 L 42 -206" />
      <rect
        className={styles.shade}
        x={42}
        y={-104}
        width={76}
        height={10}
        rx={5}
      />
      <path className={styles.line} d="M 80 -94 L 80 -12 M 50 -8 L 110 -8" />
      <circle className={styles.body} cx={50} cy={-6} r={5} />
      <circle className={styles.body} cx={110} cy={-6} r={5} />

      {/* Desk and laptop. */}
      <path className={styles.line} d="M 164 -142 L 164 0 M 372 -142 L 372 0" />
      <rect
        className={styles.deep}
        x={146}
        y={-150}
        width={244}
        height={8}
        rx={2}
      />
      <rect
        className={styles.shade}
        x={262}
        y={-157}
        width={86}
        height={7}
        rx={2}
      />
      <path className={styles.line} strokeWidth={5} d="M 345 -157 L 366 -228" />

      <StationStick attrs={attrs} faint name="far" />

      {/* The operator. */}
      <path className={styles.limb} strokeWidth={24} d="M 78 -114 L 148 -110" />
      <path
        className={styles.limbFill}
        strokeWidth={20}
        d="M 78 -114 L 148 -110"
      />
      <path
        className={styles.limb}
        strokeWidth={20}
        d="M 148 -110 L 152 -24 L 172 -14"
      />
      <path
        className={styles.limbFill}
        strokeWidth={16}
        d="M 148 -110 L 152 -24 L 172 -14"
      />
      <path className={styles.limb} strokeWidth={34} d="M 78 -118 L 88 -196" />
      <path
        className={styles.limbFill}
        strokeWidth={30}
        d="M 78 -118 L 88 -196"
      />
      <circle className={styles.body} cx={98} cy={-236} r={17} />

      <StationStick attrs={attrs} name="near" />

      <path
        className={styles.limb}
        strokeWidth={16}
        d={`M 90 -198 L ${elbow.x} ${elbow.y}`}
      />
      <path
        className={styles.limbFill}
        strokeWidth={12}
        d={`M 90 -198 L ${elbow.x} ${elbow.y}`}
      />
      <line
        className={styles.limb}
        strokeWidth={14}
        {...part(attrs, "forearm")}
      />
      <line
        className={styles.limbFill}
        strokeWidth={10}
        {...part(attrs, "forearm")}
      />
      <circle className={styles.body} r={7} {...part(attrs, "hand")} />
    </g>
  );
}

/* ── actuator close-up. Its own 560 × 400 frame. ─────────────────────── */

export function ActuatorCloseup({
  attrs,
  labels = true,
}: {
  attrs: RigAttrs;
  labels?: boolean;
}) {
  const { motor, pivot } = CLOSEUP_ACTUATOR;
  return (
    <g>
      {/* Seat edge and armrest console: the machine, neutral. */}
      <path
        className={styles.shade}
        d="M -10 306 Q 36 262 104 272 L 104 400 L -10 400 Z"
      />
      <path
        className={styles.body}
        d="M 96 400 L 96 270 Q 96 250 116 250 L 452 250 Q 480 250 488 276 L 524 400 Z"
      />
      <path className={styles.thin} d="M 116 266 L 468 266" />

      {/* Mounting bracket and motor: the kit. */}
      <path
        className={styles.kit}
        d="M 146 250 L 146 238 L 238 238 L 238 250 Z"
      />
      <path
        className={styles.kit}
        d="M 166 238 L 174 200 L 206 200 L 214 238 Z"
      />

      {/* The machine's own joystick. */}
      <rect
        className={styles.deep}
        x={296}
        y={243}
        width={68}
        height={8}
        rx={3}
      />
      <path
        className={styles.shade}
        d="M 303 243 L 310 216 L 350 216 L 357 243 Z"
      />
      <path
        className={styles.thin}
        d="M 306 234 L 354 234 M 308 225 L 352 225"
      />
      <g {...part(attrs, "closeup-stick")}>
        <rect
          className={styles.shade}
          x={313}
          y={198}
          width={34}
          height={20}
          rx={7}
        />
        <rect
          className={styles.deep}
          x={322}
          y={166}
          width={16}
          height={34}
          rx={3}
        />
        <path
          className={styles.deep}
          d="M 319 170 L 317 122 Q 311 86 321 62 Q 330 42 348 48 Q 361 54 355 73 L 347 106 L 343 170 Z"
        />
        <path className={styles.thin} d="M 326 78 Q 332 66 344 68" />
        {/* The clamp grips the joystick without modifying it. */}
        <rect
          className={styles.kit}
          x={314}
          y={179}
          width={32}
          height={18}
          rx={5}
        />
      </g>

      <circle className={styles.kit} cx={motor.x} cy={motor.y} r={36} />
      <circle className={styles.kitDeep} cx={motor.x} cy={motor.y} r={25} />
      <line
        className={styles.kitLink}
        strokeWidth={13}
        {...part(attrs, "closeup-link")}
      />
      <line
        className={styles.kitLink}
        strokeWidth={20}
        {...part(attrs, "closeup-crank")}
      />
      <circle className={styles.kitPin} cx={motor.x} cy={motor.y} r={7} />
      <circle
        className={styles.kitPin}
        r={6}
        {...part(attrs, "closeup-elbow")}
      />
      <circle
        className={styles.kitPin}
        r={5.5}
        {...part(attrs, "closeup-clamp")}
      />

      {labels ? (
        <g aria-hidden="true">
          <path className={styles.leader} d="M 166 190 L 118 132 L 40 132" />
          <circle className={styles.leaderDot} cx={166} cy={190} r={2.5} />
          <text className={styles.labelKit} x={40} y={122}>
            Actuator
          </text>

          <path className={styles.leader} d="M 348 184 L 408 110 L 548 110" />
          <circle className={styles.leaderDot} cx={348} cy={184} r={2.5} />
          <text className={styles.labelKit} x={408} y={100}>
            Clamp
          </text>

          <path className={styles.leader} d="M 358 232 L 408 204 L 548 204" />
          <circle className={styles.leaderDot} cx={358} cy={232} r={2.5} />
          <text className={styles.label} x={408} y={194}>
            Machine joystick
          </text>
          <text className={styles.label} x={408} y={222}>
            Unmodified
          </text>

          <path className={styles.leader} d="M 192 252 L 192 322 L 300 322" />
          <circle className={styles.leaderDot} cx={192} cy={252} r={2.5} />
          <text className={styles.labelKit} x={202} y={340}>
            Mounting bracket
          </text>

          <text className={styles.label} x={pivot.x + 92} y={340}>
            Armrest
          </text>
        </g>
      ) : null}
    </g>
  );
}

/* ── operator option 1: laptop and joysticks. 520 × 320. ─────────────── */

function DeskJoystick({ x, tilt }: { x: number; tilt: number }) {
  return (
    <g>
      <path
        className={styles.shade}
        d={`M ${x - 44} 270 Q ${x - 44} 238 ${x} 236 Q ${x + 44} 238 ${x + 44} 270 Z`}
      />
      <rect
        className={styles.deep}
        x={x - 14}
        y={222}
        width={28}
        height={16}
        rx={6}
      />
      <g transform={`rotate(${tilt} ${x} 232)`}>
        <rect
          className={styles.deep}
          x={x - 5}
          y={196}
          width={10}
          height={30}
          rx={3}
        />
        <path
          className={styles.kit}
          d={`M ${x - 9} 200 L ${x - 11} 150 Q ${x - 14} 124 ${x - 2} 116 Q ${x + 14} 112 ${x + 15} 128 L ${x + 11} 200 Z`}
        />
      </g>
    </g>
  );
}

export function StationFront() {
  return (
    <g>
      <path className={styles.ground} d="M 10 270 L 510 270" />
      <rect
        className={styles.body}
        x={150}
        y={58}
        width={220}
        height={148}
        rx={9}
      />
      <rect
        className={styles.deep}
        x={161}
        y={69}
        width={198}
        height={126}
        rx={4}
      />
      {/* What the operator sees: the boom and bucket from the cab camera. */}
      <path className={styles.ground} d="M 161 158 L 359 158" />
      <path className={styles.line} d="M 300 69 L 262 112 L 268 150" />
      <path
        className={styles.shade}
        d="M 262 148 L 276 146 L 284 166 L 258 170 Z"
      />
      <path
        className={styles.thin}
        d="M 180 176 L 230 166 L 300 178 L 340 168"
      />
      <circle className={styles.kitDeep} cx={174} cy={82} r={3.5} />
      <text className={styles.label} x={184} y={86}>
        Cab camera
      </text>
      <path
        className={styles.shade}
        d="M 132 268 L 154 208 L 366 208 L 388 268 Z"
      />
      <path
        className={styles.thin}
        d="M 166 222 L 354 222 M 160 236 L 360 236 M 154 250 L 366 250"
      />
      <DeskJoystick tilt={-9} x={66} />
      <DeskJoystick tilt={7} x={454} />
    </g>
  );
}

/* ── operator option 2: the wearable control unit. 520 × 420. ────────── */

export function WearableUnit() {
  return (
    <g>
      {/* Legs, torso, head and hard hat. */}
      <path
        className={styles.shade}
        d="M 190 322 L 184 430 L 252 430 L 260 350 L 268 430 L 336 430 L 330 322 Z"
      />
      <rect
        className={styles.body}
        x={246}
        y={104}
        width={28}
        height={34}
        rx={8}
      />
      <path
        className={styles.body}
        d="M 192 156 Q 260 122 328 156 L 338 328 L 182 328 Z"
      />
      <path
        className={styles.thin}
        d="M 228 142 L 222 328 M 292 142 L 298 328 M 186 262 L 334 262"
      />
      <circle className={styles.body} cx={260} cy={84} r={30} />
      <path
        className={styles.shade}
        d="M 224 74 Q 224 36 260 36 Q 296 36 296 74 Z"
      />
      <rect
        className={styles.shade}
        x={214}
        y={70}
        width={92}
        height={9}
        rx={4}
      />

      {/* Harness and control unit: the kit. */}
      <path
        className={styles.kitLine}
        strokeWidth={7}
        d="M 222 143 L 214 286 M 298 143 L 306 286"
      />
      <rect
        className={styles.kit}
        x={194}
        y={284}
        width={132}
        height={58}
        rx={11}
      />
      <rect
        className={styles.kitDeep}
        x={206}
        y={312}
        width={108}
        height={20}
        rx={5}
      />
      <circle className={styles.kitPin} cx={260} cy={299} r={7} />
      <path className={styles.line} strokeWidth={5} d="M 224 286 L 220 262" />
      <path className={styles.line} strokeWidth={5} d="M 296 286 L 300 262" />

      {/* Arms, with a hand on each stick. */}
      <path
        className={styles.limb}
        strokeWidth={32}
        d="M 198 168 L 166 256 L 214 262"
      />
      <path
        className={styles.limbFill}
        strokeWidth={28}
        d="M 198 168 L 166 256 L 214 262"
      />
      <path
        className={styles.limb}
        strokeWidth={32}
        d="M 322 168 L 354 256 L 306 262"
      />
      <path
        className={styles.limbFill}
        strokeWidth={28}
        d="M 322 168 L 354 256 L 306 262"
      />
      <circle className={styles.body} cx={219} cy={260} r={13} />
      <circle className={styles.body} cx={301} cy={260} r={13} />
    </g>
  );
}
