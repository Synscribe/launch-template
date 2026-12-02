import { ArrowDownIcon, ArrowRightIcon } from "lucide-react";

const controlSteps = [
  {
    eyebrow: "Operator station",
    title: "The operator moves a joystick",
    description:
      "The command starts with the same hand movement used in the cab.",
    highlighted: false,
  },
  {
    eyebrow: "Remote link",
    title: "The movement reaches the machine",
    description: "The control link carries the operator's input to the cab.",
    highlighted: false,
  },
  {
    eyebrow: "Inside the cab",
    title: "The actuator moves the real control",
    description:
      "A clamp-on actuator pushes the machine's own joystick or pedal.",
    highlighted: true,
  },
  {
    eyebrow: "Original machine",
    title: "The hydraulics respond normally",
    description:
      "The pilot and main hydraulic circuits keep doing the work they were built to do.",
    highlighted: false,
  },
] as const;

export function HydraulicControlPath() {
  return (
    <figure
      aria-labelledby="control-path-title"
      className="rounded-[2rem] border-2 border-ink bg-paper p-5 shadow-[0_24px_80px_rgba(23,20,12,0.08)] sm:p-8"
    >
      <figcaption className="max-w-2xl">
        <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
          Control path
        </p>
        <h3
          className="mt-3 font-display text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl"
          id="control-path-title"
        >
          Remote control enters at the joystick
        </h3>
        <p className="mt-4 text-base leading-7 text-ink-muted">
          The kit changes who moves the control. The excavator&apos;s hydraulic
          system still receives the movement through its original joystick or
          pedal.
        </p>
      </figcaption>

      <ol className="mt-8 grid gap-3 lg:grid-cols-4">
        {controlSteps.map((step, index) => (
          <li
            className={`relative flex min-h-56 flex-col rounded-[1.35rem] border-2 p-5 ${
              step.highlighted
                ? "border-signal bg-signal text-white"
                : "border-ink/20 bg-canvas/45"
            }`}
            key={step.title}
          >
            <div className="flex items-center justify-between gap-4">
              <span
                className={`text-[11px] font-bold tracking-[0.14em] uppercase ${
                  step.highlighted ? "text-white/75" : "text-ink-faint"
                }`}
              >
                {step.eyebrow}
              </span>
              <span
                className={`grid size-8 place-items-center rounded-full border text-sm font-bold ${
                  step.highlighted
                    ? "border-white/50 text-white"
                    : "border-ink/25 text-ink"
                }`}
              >
                {index + 1}
              </span>
            </div>
            <p className="mt-auto pt-10 text-xl leading-6 font-bold tracking-tight">
              {step.title}
            </p>
            <p
              className={`mt-3 text-sm leading-6 ${
                step.highlighted ? "text-white/85" : "text-ink-muted"
              }`}
            >
              {step.description}
            </p>

            {index < controlSteps.length - 1 ? (
              <>
                <ArrowDownIcon
                  aria-hidden="true"
                  className="absolute -bottom-5 left-1/2 z-10 size-7 -translate-x-1/2 rounded-full border-2 border-ink bg-canvas p-1 text-ink lg:hidden"
                />
                <ArrowRightIcon
                  aria-hidden="true"
                  className="absolute top-1/2 -right-5 z-10 hidden size-7 -translate-y-1/2 rounded-full border-2 border-ink bg-canvas p-1 text-ink lg:block"
                />
              </>
            ) : null}
          </li>
        ))}
      </ol>
    </figure>
  );
}
