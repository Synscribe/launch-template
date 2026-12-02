import { CheckIcon } from "lucide-react";

const outcomes = [
  {
    title: "Older machines remain usable",
    description:
      "Fit does not depend on a compatible electronic control layer.",
  },
  {
    title: "The cab stays available",
    description:
      "A local operator can still use the original controls by hand.",
  },
  {
    title: "The retrofit is reversible",
    description:
      "Remove the clamp-on hardware and the machine returns to stock condition.",
  },
  {
    title: "Hydraulic feel has a path",
    description:
      "The physical connection lets resistance at the control travel back toward the operator station.",
  },
] as const;

export function ActuationOutcomeMap() {
  return (
    <figure
      aria-labelledby="outcome-map-title"
      className="rounded-[2rem] border-2 border-ink bg-canvas p-5 sm:p-8"
    >
      <figcaption className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-bold tracking-[0.18em] text-signal-strong uppercase">
          One mechanism, four practical results
        </p>
        <h3
          className="mt-3 font-display text-3xl leading-[1.02] tracking-[-0.03em] sm:text-4xl"
          id="outcome-map-title"
        >
          Moving the real control changes what you can retrofit
        </h3>
      </figcaption>

      <div className="mx-auto mt-8 max-w-sm rounded-[1.35rem] border-2 border-ink bg-night px-6 py-5 text-center text-paper">
        <p className="text-[11px] font-bold tracking-[0.14em] text-paper/65 uppercase">
          Mechanical actuation
        </p>
        <p className="mt-2 text-xl leading-6 font-bold">
          The actuator moves the machine&apos;s own joystick
        </p>
      </div>

      <div aria-hidden="true" className="mx-auto h-8 w-0.5 bg-ink" />

      <ul className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:before:absolute lg:before:top-0 lg:before:right-[12.5%] lg:before:left-[12.5%] lg:before:h-0.5 lg:before:bg-ink">
        {outcomes.map((outcome) => (
          <li
            className="relative rounded-[1.35rem] border-2 border-ink bg-paper p-5 lg:before:absolute lg:before:-top-4 lg:before:left-1/2 lg:before:h-4 lg:before:w-0.5 lg:before:-translate-x-1/2 lg:before:bg-ink"
            key={outcome.title}
          >
            <span className="grid size-9 place-items-center rounded-full bg-signal text-white">
              <CheckIcon
                aria-hidden="true"
                className="size-5"
                strokeWidth={3}
              />
            </span>
            <p className="mt-5 text-lg leading-6 font-bold tracking-tight">
              {outcome.title}
            </p>
            <p className="mt-2 text-sm leading-6 text-ink-muted">
              {outcome.description}
            </p>
          </li>
        ))}
      </ul>
    </figure>
  );
}
