import { ArrowRightIcon, CheckIcon, XIcon } from "lucide-react";

import { cn } from "@/lib/utils";

import styles from "@/components/rig/illustration.module.css";
import {
  excavatorAttrs,
  poseAt,
  RESOLVED_SECONDS,
} from "@/components/rig/rig-geometry";
import { ActuatorLoop, LinkedRig } from "@/components/rig/rig-loops.client";
import {
  Excavator,
  ExcavatorGround,
  StationFront,
  WearableUnit,
} from "@/components/rig/rig-parts";

const sections = [
  { id: "name", label: "Name" },
  { id: "logo", label: "Logo" },
  { id: "voice", label: "Voice" },
  { id: "words", label: "Words" },
  { id: "claims", label: "Claims" },
  { id: "colour", label: "Colour" },
  { id: "type", label: "Type" },
  { id: "illustration", label: "Illustration" },
  { id: "motion", label: "Motion" },
] as const;

const voiceRules = [
  {
    rule: "Start with the contractor's problem",
    why: "The reader owns excavators and can't staff them. Meet that first.",
    write: "You have the excavators. You can't fill the seats.",
    avoid: "Introducing the next generation of teleoperation.",
  },
  {
    rule: "Say what it does today",
    why: "The kit is installed and working now. Write in the present tense.",
    write: "It installs in about two hours.",
    avoid: "Paving the way to the autonomous jobsite of tomorrow.",
  },
  {
    rule: "Use the words used on site",
    why: "Joysticks, pedals, cab, seat, swing radius. Explain any technical term the first time.",
    write: "The kit moves the machine's own joysticks and pedals.",
    avoid: "Mechanical actuation enables bilateral telepresence.",
  },
  {
    rule: "One claim per sentence",
    why: "Short sentences are easier to trust and easier to check.",
    write: "The machine still works by hand.",
    avoid: "Seamlessly preserves full manual operability at all times.",
  },
  {
    rule: "Every number needs a source",
    why: "A figure we cannot back up costs more trust than it earns.",
    write: "About two hours per machine.",
    avoid: "Save $150,000 a year on every machine.",
  },
] as const;

const vocabulary = [
  {
    title: "Say",
    tone: "text-ink",
    words: [
      "remote operated excavator",
      "remote operation",
      "retrofit kit",
      "operator station",
      "wearable control unit",
      "force feedback",
      "any make, model or year",
      "joysticks and pedals",
      "operate by hand",
    ],
  },
  {
    title: "Use with care",
    tone: "text-ink-muted",
    words: [
      "teleoperation (explain it on first use)",
      "remote control excavator (add “full-size” or “hydraulic”, or the reader thinks of toys)",
      "teleremote (quarry readers only)",
    ],
  },
  {
    title: "Never",
    tone: "text-signal-strong",
    words: [
      "autonomous, self-driving, robot",
      "AI-powered",
      "data flywheel",
      "“Waymo for excavators”",
      "loaders, dozers or any other machine",
      "another company's customers, backers or quotes",
    ],
  },
] as const;

const claims = [
  {
    claim: "Fits any make, model or year",
    how: "Say why: the kit moves the joysticks and pedals directly, so it does not depend on the machine's electronics.",
  },
  {
    claim: "Installs in about two hours",
    how: "Always “about”. Add that it comes off again and leaves the machine as it was.",
  },
  {
    claim: "The operator feels the machine",
    how: "Call it force feedback. Pair it with engine sound at the operator station.",
  },
  {
    claim: "The machine still works by hand",
    how: "The kit never locks the controls. Anyone can climb in and operate normally.",
  },
] as const;

const unsourced = [
  "Price, or any saving in dollars",
  "Latency, range or connection figures",
  "Industry statistics without the original survey",
  "Customer names, logos or quotes",
] as const;

const swatches = [
  {
    token: "--canvas",
    name: "Canvas",
    hex: "#ffc61a",
    role: "Page background. Machine yellow.",
    className: "bg-canvas",
    dark: false,
  },
  {
    token: "--paper",
    name: "Paper",
    hex: "#fff6d6",
    role: "Cards and light drawings. Pale yellow.",
    className: "bg-paper",
    dark: false,
  },
  {
    token: "--ink",
    name: "Ink",
    hex: "#17140c",
    role: "Text, and the stock machine in every drawing.",
    className: "bg-ink",
    dark: true,
  },
  {
    token: "--signal",
    name: "Signal",
    hex: "#e8430a",
    role: "The kit, and the primary button. Nothing else.",
    className: "bg-signal",
    dark: true,
  },
  {
    token: "--tint",
    name: "Tint",
    hex: "#ffe58a",
    role: "Soft highlights on cards and badges.",
    className: "bg-tint",
    dark: false,
  },
  {
    token: "--night",
    name: "Night",
    hex: "#17140c",
    role: "Dark sections and the stage behind animation.",
    className: "bg-night",
    dark: true,
  },
] as const;

const illustrationRules = [
  "The stock machine is neutral. Everything the kit adds is signal orange.",
  "Force feedback is yellow on a dark stage and black on a light one. It always travels from the machine back to the operator.",
  "Draw a working excavator people recognise. No concept vehicles.",
  "Show the seat empty and the machine's own joysticks unmodified.",
  "Label in small capitals, using the words used on site.",
  "No glow, holograms or robots. No readouts we cannot source.",
] as const;

const motionRules = [
  {
    title: "One movement, both ends",
    text: "The operator's joystick and the machine's joystick always move together. That shared movement is the product.",
  },
  {
    title: "Stick first, machine follows",
    text: "A joint moves while its joystick is pushed and holds when the joystick centres, the way hydraulic controls behave.",
  },
  {
    title: "Text never waits for motion",
    text: "Headings and paragraphs are plain HTML beside the drawing. Nothing appears only after an animation.",
  },
  {
    title: "A composed still",
    text: "With reduced motion on, or without JavaScript, each drawing holds a finished mid-dig frame.",
  },
] as const;

/* ── Logo concepts. Each is a 48 × 48 mark built from the brand tokens. ── */

type MarkProps = { className?: string };

/** A: one joystick, tilted, with signal arcs leaving the knob. */
function MarkSignalStick({ className }: MarkProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48">
      <rect fill="var(--night)" height="48" rx="13" width="48" />
      <rect fill="var(--canvas)" height="5" rx="2.5" width="22" x="9" y="35" />
      <path d="M15 35l3-5h6l3 5z" fill="var(--canvas)" />
      <path
        d="M21 31l5-14"
        stroke="var(--canvas)"
        strokeLinecap="round"
        strokeWidth="3.5"
      />
      <circle cx="27" cy="15" fill="var(--signal)" r="5" />
      <path
        d="M31.5 8.1A8 8 0 0 1 35 15M33.5 4.2A12.5 12.5 0 0 1 39.5 15"
        fill="none"
        stroke="var(--signal)"
        strokeLinecap="round"
        strokeWidth="2.5"
      />
    </svg>
  );
}

/** B: the excavator's own pilot grip, with an orange thumb button. */
function MarkGrip({ className }: MarkProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48">
      <rect fill="var(--canvas)" height="48" rx="13" width="48" />
      <rect fill="var(--ink)" height="5" rx="2.5" width="24" x="12" y="36" />
      <path d="M17 36l3-4h8l3 4z" fill="var(--ink)" />
      <g transform="rotate(14 24 33)">
        <rect fill="var(--ink)" height="10" rx="1.5" width="4" x="22" y="23" />
        <rect
          fill="var(--ink)"
          height="20"
          rx="6.5"
          width="13"
          x="17.5"
          y="6"
        />
        <circle cx="24" cy="11.5" fill="var(--signal)" r="2.8" />
        <rect
          fill="var(--canvas)"
          height="5"
          rx="1"
          width="2"
          x="19.5"
          y="16"
        />
      </g>
    </svg>
  );
}

/** C: the pair of joysticks every excavator cab has, both pushed. */
function MarkTwinSticks({ className }: MarkProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48">
      <rect fill="var(--night)" height="48" rx="13" width="48" />
      <rect fill="var(--canvas)" height="5" rx="2.5" width="32" x="8" y="35" />
      <path
        d="M17 35l-4-17M31 35l4-17"
        stroke="var(--canvas)"
        strokeLinecap="round"
        strokeWidth="3.5"
      />
      <circle cx="12.5" cy="15" fill="var(--signal)" r="5" />
      <circle cx="35.5" cy="15" fill="var(--signal)" r="5" />
    </svg>
  );
}

/** D: a stick pushed to the edge of its gate, which doubles as the O. */
function MarkGate({ className }: MarkProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48">
      <rect fill="var(--night)" height="48" rx="13" width="48" />
      <circle
        cx="24"
        cy="24"
        fill="none"
        r="14.5"
        stroke="var(--canvas)"
        strokeWidth="4"
      />
      <path
        d="M24 28l5-11"
        stroke="var(--canvas)"
        strokeLinecap="round"
        strokeWidth="3.5"
      />
      <circle cx="24" cy="28" fill="var(--canvas)" r="3.5" />
      <circle cx="30" cy="15" fill="var(--signal)" r="5" />
    </svg>
  );
}

const logoConcepts = [
  {
    id: "A",
    name: "Signal stick",
    note: "One joystick sending a signal. Says remote and controls in one shape, and stays clear as a 16px favicon.",
    Mark: MarkSignalStick,
  },
  {
    id: "B",
    name: "Pilot grip",
    note: "The grip an operator holds in the cab, thumb button in orange. The most recognisable to people who run excavators.",
    Mark: MarkGrip,
  },
  {
    id: "C",
    name: "Twin sticks",
    note: "Both joysticks pushed at once, the way an excavator is actually driven. Symmetrical and bold, less specific to remote.",
    Mark: MarkTwinSticks,
  },
  {
    id: "D",
    name: "Gate",
    note: "A stick pushed against its gate, which reads as the O in Operative. The most abstract, and the easiest to pair with the name.",
    Mark: MarkGate,
  },
] as const;

function BrandMark({ className }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 48 48">
      <rect fill="var(--night)" height="48" rx="13" width="48" />
      <path
        d="M31 36V13"
        fill="none"
        stroke="var(--canvas)"
        strokeLinecap="round"
        strokeWidth="5"
      />
      <path
        d="M13 33l8-14 10 5"
        fill="none"
        stroke="var(--signal)"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      />
      <circle cx="13" cy="33" fill="var(--signal)" r="5" />
    </svg>
  );
}

function SectionHeading({
  eyebrow,
  id,
  title,
  children,
}: {
  eyebrow: string;
  id: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="max-w-3xl">
      <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
        {eyebrow}
      </p>
      <h2
        className="mt-4 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl"
        id={id}
      >
        {title}
      </h2>
      {children ? (
        <p className="mt-5 text-lg leading-8 text-ink-muted">{children}</p>
      ) : null}
    </div>
  );
}

function Stage({
  night = false,
  caption,
  title,
  children,
  className,
}: {
  night?: boolean;
  caption: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn("min-w-0", className)}>
      <div
        className={cn(
          styles.stage,
          styles.grid,
          night && styles.stageNight,
          "p-4 sm:p-6",
        )}
      >
        {children}
      </div>
      <figcaption className="mt-4">
        <p className="font-semibold tracking-tight">{title}</p>
        <p className="mt-1 text-sm leading-6 text-ink-muted">{caption}</p>
      </figcaption>
    </figure>
  );
}

export default function BrandPage() {
  const still = excavatorAttrs(poseAt(RESOLVED_SECONDS));

  return (
    <main className="bg-canvas" id="main-content">
      <header className="border-b border-ink/10 px-5 py-16 sm:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
            Internal brand guide
          </p>
          <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.96] tracking-[-0.035em] sm:text-7xl">
            How RemoteOperative sounds and looks
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
            The voice, colours, type and drawings that every page is built from.
            Agree them here first, then build the home page with the same parts.
          </p>
          <nav aria-label="Brand guide sections" className="mt-10">
            <ul className="flex flex-wrap gap-2 text-sm">
              {sections.map((section) => (
                <li key={section.id}>
                  <a
                    className="inline-flex rounded-full border border-ink/15 bg-paper px-4 py-2 font-medium text-ink-muted transition-colors hover:border-ink/40 hover:text-ink"
                    href={`#${section.id}`}
                  >
                    {section.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </header>

      {/* The hero drawing, first, because it sets the tone for everything else. */}
      <section className="bg-night px-5 py-14 text-paper sm:px-8 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold tracking-[0.18em] text-signal uppercase">
                The central image
              </p>
              <h2 className="mt-4 font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-5xl">
                Your machine, your operator, a different room
              </h2>
            </div>
            <p className="max-w-sm text-base leading-7 text-paper/70">
              An ordinary excavator digs with nobody in the cab. The operator
              moves a joystick at a desk, and the kit moves the machine&apos;s
              own joystick the same way.
            </p>
          </div>
          <div
            className={cn(
              styles.stage,
              styles.stageNight,
              styles.grid,
              "mt-10 p-3 sm:p-6",
            )}
          >
            <LinkedRig />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-24 px-5 py-20 sm:px-8 lg:space-y-32 lg:py-28">
        {/* Name */}
        <section
          aria-labelledby="name-title"
          className="scroll-mt-24"
          id="name"
        >
          <SectionHeading
            eyebrow="Name"
            id="name-title"
            title="One word, two capitals"
          >
            Write RemoteOperative as a single word with a capital R and a
            capital O. The name sits close to everyday phrases such as “remote
            operator”, so the exact spelling is how people and search engines
            tell it apart.
          </SectionHeading>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.3fr_1fr]">
            <div className="flex min-h-56 flex-col justify-between rounded-[1.5rem] border border-ink/10 bg-paper p-8">
              <div className="flex items-center gap-3 sm:gap-4">
                <BrandMark className="size-11 shrink-0 sm:size-14" />
                <span className="min-w-0 text-[1.7rem] font-semibold tracking-[-0.035em] sm:text-5xl">
                  RemoteOperative
                </span>
              </div>
              <p className="mt-8 text-sm leading-6 text-ink-muted">
                Proposed mark: the joystick in ink, and the kit&apos;s actuator
                arm in signal orange. It is a proposal for review, not an
                approved logo.
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-ink/10 bg-paper p-8">
              <ul className="space-y-4 text-base">
                <li className="flex items-center gap-3">
                  <CheckIcon
                    aria-hidden="true"
                    className="size-5 shrink-0 text-tint-strong"
                  />
                  <span className="font-semibold">RemoteOperative</span>
                </li>
                {[
                  "Remote Operative",
                  "Remote-Operative",
                  "remoteoperative",
                  "RO",
                ].map((wrong) => (
                  <li className="flex items-center gap-3" key={wrong}>
                    <XIcon
                      aria-hidden="true"
                      className="size-5 shrink-0 text-signal-strong"
                    />
                    <span className="text-ink-muted line-through">{wrong}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <dl className="mt-5 grid gap-5 md:grid-cols-2">
            <div className="rounded-[1.5rem] border border-ink/10 bg-paper p-8">
              <dt className="text-xs font-bold tracking-[0.14em] text-ink-faint uppercase">
                What it is, in one sentence
              </dt>
              <dd className="mt-4 font-display text-2xl leading-[1.2] tracking-[-0.02em]">
                RemoteOperative is a remote operated excavator retrofit kit for
                contractors that fits any make, model or year and installs in
                about two hours.
              </dd>
            </div>
            <div className="rounded-[1.5rem] border border-ink/10 bg-paper p-8">
              <dt className="text-xs font-bold tracking-[0.14em] text-ink-faint uppercase">
                Short line
              </dt>
              <dd className="mt-4 font-display text-2xl leading-[1.2] tracking-[-0.02em]">
                Your machine, your operator, a different room.
              </dd>
            </div>
          </dl>
        </section>

        {/* Logo concepts */}
        <section
          aria-labelledby="logo-title"
          className="scroll-mt-24"
          id="logo"
        >
          <SectionHeading
            eyebrow="Logo concepts"
            id="logo-title"
            title="Four joystick marks to choose from"
          >
            Each mark is drawn from the brand colours: black and yellow for the
            machine, orange for the part we add. They are shown large, at
            favicon size, and beside the name.
          </SectionHeading>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {logoConcepts.map(({ id, name, note, Mark }) => (
              <li
                className="flex flex-col gap-6 rounded-[1.5rem] border border-ink/10 bg-paper p-7"
                key={id}
              >
                <div className="flex items-end gap-5">
                  <Mark className="size-28 shrink-0" />
                  <div className="flex items-end gap-3 pb-1">
                    <Mark className="size-8" />
                    <Mark className="size-4" />
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
                  <div className="flex min-w-0 items-center gap-2.5 rounded-xl bg-canvas px-4 py-3">
                    <Mark className="size-7 shrink-0" />
                    <span className="truncate font-semibold tracking-tight">
                      RemoteOperative
                    </span>
                  </div>
                  <div className="flex min-w-0 items-center gap-2.5 rounded-xl bg-night px-4 py-3 text-paper">
                    <Mark className="size-7 shrink-0" />
                    <span className="truncate font-semibold tracking-tight">
                      RemoteOperative
                    </span>
                  </div>
                </div>
                <div>
                  <p className="text-xl font-bold tracking-tight">
                    {id}. {name}
                  </p>
                  <p className="mt-2 text-base leading-7 text-ink-muted">
                    {note}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Voice */}
        <section
          aria-labelledby="voice-title"
          className="scroll-mt-24"
          id="voice"
        >
          <SectionHeading
            eyebrow="Voice"
            id="voice-title"
            title="Plain words from someone who has been on site"
          >
            The reader runs an excavation business. They are practical, short of
            time, and wary of technology that promises the future. Write the way
            a good equipment dealer talks: direct, specific, and honest about
            what the kit does.
          </SectionHeading>
          <ol className="mt-10 divide-y divide-ink/10 border-y border-ink/10">
            {voiceRules.map((item, index) => (
              <li
                className="grid gap-6 py-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-12"
                key={item.rule}
              >
                <div>
                  <p className="font-mono text-xs font-semibold tracking-[0.1em] text-ink-faint">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="mt-2 text-xl font-semibold tracking-tight">
                    {item.rule}
                  </h3>
                  <p className="mt-2 text-base leading-7 text-ink-muted">
                    {item.why}
                  </p>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-tint-strong/50 bg-tint/25 p-5">
                    <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] uppercase">
                      <CheckIcon aria-hidden="true" className="size-4" />
                      Write
                    </p>
                    <p className="mt-3 text-lg leading-7 font-medium">
                      {item.write}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-ink/10 bg-paper p-5">
                    <p className="flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-signal-strong uppercase">
                      <XIcon aria-hidden="true" className="size-4" />
                      Avoid
                    </p>
                    <p className="mt-3 text-lg leading-7 text-ink-muted">
                      {item.avoid}
                    </p>
                  </div>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-12 rounded-[1.75rem] border border-ink/10 bg-paper p-8 sm:p-12">
            <p className="text-xs font-bold tracking-[0.14em] text-ink-faint uppercase">
              The voice in use
            </p>
            <p className="mt-8 text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
              Retrofit kit for hydraulic excavators
            </p>
            <p className="mt-4 max-w-4xl font-display text-4xl leading-[1] tracking-[-0.035em] text-balance sm:text-6xl">
              Remote operated excavator retrofit for the machine you already own
            </p>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-muted">
              RemoteOperative is a retrofit kit and software that lets your
              operator run a hydraulic excavator from a site trailer, an office,
              or another state. It fits any make, model or year, installs in
              about two hours, and the machine still works by hand.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-signal px-6 py-3 text-base font-semibold text-white">
                Book a demo
                <ArrowRightIcon aria-hidden="true" className="size-4" />
              </span>
              <span className="text-base font-semibold underline decoration-ink/30 underline-offset-4">
                See how it works
              </span>
            </div>
            <p className="mt-10 border-t border-ink/10 pt-6 text-sm leading-6 text-ink-muted">
              Buttons name the action and where it goes. “Book a demo” is the
              one primary action on every page. Supporting labels: “See how it
              works” and “Check my excavator”.
            </p>
          </div>
        </section>

        {/* Words */}
        <section
          aria-labelledby="words-title"
          className="scroll-mt-24"
          id="words"
        >
          <SectionHeading
            eyebrow="Words"
            id="words-title"
            title="The words we use"
          >
            The category has no settled language. Contractors say “remote
            control”, quarries say “teleremote”, engineers say “teleoperation”.
            We use the contractor&apos;s words.
          </SectionHeading>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {vocabulary.map((group) => (
              <div
                className="rounded-[1.5rem] border border-ink/10 bg-paper p-7"
                key={group.title}
              >
                <h3
                  className={cn(
                    "text-xs font-bold tracking-[0.14em] uppercase",
                    group.tone,
                  )}
                >
                  {group.title}
                </h3>
                <ul className="mt-5 space-y-3 text-base leading-6">
                  {group.words.map((word) => (
                    <li className="border-t border-ink/10 pt-3" key={word}>
                      {word}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Claims */}
        <section
          aria-labelledby="claims-title"
          className="scroll-mt-24"
          id="claims"
        >
          <SectionHeading
            eyebrow="Claims"
            id="claims-title"
            title="What we can say, and how"
          >
            Four claims are confirmed. Everything else waits for a source.
          </SectionHeading>
          <div className="mt-10 grid gap-5 lg:grid-cols-[1.6fr_1fr]">
            <ul className="grid gap-5 sm:grid-cols-2">
              {claims.map((item) => (
                <li
                  className="rounded-[1.5rem] border border-ink/10 bg-paper p-7"
                  key={item.claim}
                >
                  <h3 className="font-display text-2xl leading-[1.15] tracking-[-0.02em]">
                    {item.claim}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-ink-muted">
                    {item.how}
                  </p>
                </li>
              ))}
            </ul>
            <div className="rounded-[1.5rem] bg-night p-7 text-paper">
              <h3 className="text-xs font-bold tracking-[0.14em] text-signal uppercase">
                Do not publish without a source
              </h3>
              <ul className="mt-5 space-y-3 text-base leading-6">
                {unsourced.map((item) => (
                  <li className="border-t border-paper/15 pt-3" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm leading-6 text-paper/65">
                Use a TODO_CLIENT placeholder in the source and leave the
                section off the page until the real value arrives.
              </p>
            </div>
          </div>
        </section>

        {/* Colour */}
        <section
          aria-labelledby="colour-title"
          className="scroll-mt-24"
          id="colour"
        >
          <SectionHeading
            eyebrow="Colour"
            id="colour-title"
            title="Orange means the kit"
          >
            Machine yellow and black carry the page, the way they carry a job
            site. Orange is kept for the thing we add to the machine and for the
            main button. A hazard stripe marks the edge of a dark section.
          </SectionHeading>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {swatches.map((swatch) => (
              <li
                className="overflow-hidden rounded-[1.5rem] border border-ink/10 bg-paper"
                key={swatch.token}
              >
                <div
                  className={cn(
                    "flex h-28 items-end justify-between border-b border-ink/10 p-5 font-mono text-xs font-semibold",
                    swatch.className,
                    swatch.dark ? "text-paper" : "text-ink",
                  )}
                >
                  <span>{swatch.token}</span>
                  <span>{swatch.hex}</span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold tracking-tight">
                    {swatch.name}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-ink-muted">
                    {swatch.role}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* Type */}
        <section
          aria-labelledby="type-title"
          className="scroll-mt-24"
          id="type"
        >
          <SectionHeading
            eyebrow="Type"
            id="type-title"
            title="Three voices in type"
          >
            A heavy sans for headings, a plain sans for reading, and a monospace
            for labels on drawings.
          </SectionHeading>
          <div className="mt-10 divide-y divide-ink/10 rounded-[1.5rem] border border-ink/10 bg-paper">
            <div className="grid gap-4 p-8 lg:grid-cols-[14rem_1fr]">
              <p className="text-sm leading-6 text-ink-muted">
                <span className="block font-semibold text-ink">Display</span>
                Archivo Black. Headings only. Tight tracking, sentence case.
              </p>
              <p className="font-display text-4xl leading-[1.02] tracking-[-0.035em] sm:text-6xl">
                Works on the excavator you already own
              </p>
            </div>
            <div className="grid gap-4 p-8 lg:grid-cols-[14rem_1fr]">
              <p className="text-sm leading-6 text-ink-muted">
                <span className="block font-semibold text-ink">Body</span>
                Archivo. Paragraphs, buttons and navigation.
              </p>
              <p className="max-w-2xl text-lg leading-8">
                The kit moves the joysticks and pedals directly, so it does not
                depend on the machine&apos;s electronics. One kit fits a mixed
                fleet: any make, any model, any year.
              </p>
            </div>
            <div className="grid gap-4 p-8 lg:grid-cols-[14rem_1fr]">
              <p className="text-sm leading-6 text-ink-muted">
                <span className="block font-semibold text-ink">Label</span>
                System monospace. Small capitals on drawings and step numbers.
              </p>
              <p className="font-mono text-sm font-semibold tracking-[0.08em] uppercase">
                Actuator · Clamp · Machine joystick · Empty seat
              </p>
            </div>
          </div>
        </section>

        {/* Illustration */}
        <section
          aria-labelledby="illustration-title"
          className="scroll-mt-24"
          id="illustration"
        >
          <SectionHeading
            eyebrow="Illustration"
            id="illustration-title"
            title="One machine, drawn the same way everywhere"
          >
            Every drawing comes from the same set of parts, so the excavator on
            the home page is the excavator in a diagram and in a social image.
            The parts move, because each one is drawn around its real pivot.
          </SectionHeading>

          <ul className="mt-10 grid gap-x-10 gap-y-4 text-base leading-7 md:grid-cols-2">
            {illustrationRules.map((rule) => (
              <li className="flex gap-3 border-t border-ink/10 pt-4" key={rule}>
                <span
                  aria-hidden="true"
                  className="mt-2.5 size-2 shrink-0 rounded-full bg-signal"
                />
                {rule}
              </li>
            ))}
          </ul>

          <div className="mt-14 grid gap-x-7 gap-y-12 lg:grid-cols-2">
            <Stage
              caption="An ordinary machine. The kit is the only colour: actuators on the joysticks, a pedal actuator, a camera and an antenna."
              title="The excavator, kit fitted"
            >
              <svg
                aria-label="Side view of a tracked excavator with an empty cab. Small orange actuators sit on the joysticks."
                className={styles.svg}
                role="img"
                viewBox="-50 -340 800 400"
              >
                <ExcavatorGround />
                <Excavator attrs={still} />
              </svg>
            </Stage>
            <Stage
              caption="The same drawing on the night stage, used behind animation."
              night
              title="The excavator, night stage"
            >
              <svg
                aria-label="The same excavator drawn in light lines on a dark background."
                className={styles.svg}
                role="img"
                viewBox="-50 -340 800 400"
              >
                <ExcavatorGround />
                <Excavator attrs={still} />
              </svg>
            </Stage>
            <Stage
              caption="A motor on a bracket turns a two-part arm clamped to the machine's own joystick. Nothing on the machine is cut or rewired."
              className="lg:col-span-2"
              night
              title="The actuator"
            >
              <div className="mx-auto max-w-3xl">
                <ActuatorLoop />
              </div>
            </Stage>
            <Stage
              caption="Operator option one. Set up on any desk, in a site trailer or an office."
              title="Laptop and joysticks"
            >
              <svg
                aria-label="A laptop showing the view from the cab camera, with a joystick on each side."
                className={styles.svg}
                role="img"
                viewBox="0 0 520 320"
              >
                <StationFront />
              </svg>
            </Stage>
            <Stage
              caption="Operator option two. Strap it on and operate standing up, within sight of the machine."
              title="Wearable control unit"
            >
              <svg
                aria-label="A person in a hard hat wearing a control unit on a harness at the waist, with a hand on each of its two joysticks."
                className={styles.svg}
                role="img"
                viewBox="0 0 520 420"
              >
                <WearableUnit />
              </svg>
            </Stage>
          </div>
        </section>

        {/* Motion */}
        <section
          aria-labelledby="motion-title"
          className="scroll-mt-24"
          id="motion"
        >
          <SectionHeading
            eyebrow="Motion"
            id="motion-title"
            title="Motion shows the link"
          >
            Animation has one job: to show that a hand moving in one place moves
            a joystick in another. Anything that does not serve that is left
            still.
          </SectionHeading>
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {motionRules.map((rule) => (
              <li
                className="rounded-[1.5rem] border border-ink/10 bg-paper p-7"
                key={rule.title}
              >
                <h3 className="text-lg font-semibold tracking-tight">
                  {rule.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-ink-muted">
                  {rule.text}
                </p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
