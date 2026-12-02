import { ArrowDownIcon, ArrowRightIcon, CheckIcon } from "lucide-react";

const outcomes = [
  {
    title: "Older machines stay eligible",
    description: "Fit does not depend on an electronic control layer.",
  },
  {
    title: "Cab operation stays available",
    description: "Use the original controls by hand whenever needed.",
  },
  {
    title: "Removal returns it to stock",
    description: "Unclamp the hardware. There is no conversion to undo.",
  },
  {
    title: "Resistance has a path back",
    description:
      "The physical connection can carry resistance toward the remote station.",
  },
] as const;

export function ActuationOutcomeMap() {
  return (
    <figure
      aria-labelledby="outcome-map-title"
      className="grid gap-5 rounded-[2rem] border-2 border-ink bg-canvas p-5 sm:p-7 lg:grid-cols-[0.78fr_auto_1.22fr] lg:items-stretch lg:gap-7"
    >
      <figcaption className="sr-only" id="outcome-map-title">
        Mechanical actuation and four practical results
      </figcaption>

      <div className="flex min-h-44 flex-col justify-center rounded-[1.35rem] border-2 border-ink bg-night px-6 py-7 text-paper sm:px-8">
        <p className="text-xs font-bold tracking-[0.16em] text-paper/60 uppercase">
          One physical change
        </p>
        <p className="mt-3 text-2xl leading-7 font-bold tracking-tight">
          Move the machine&apos;s own joystick
        </p>
      </div>

      <div
        aria-hidden="true"
        className="grid place-items-center self-center justify-self-center rounded-full border-2 border-ink bg-paper p-3"
      >
        <ArrowDownIcon className="size-6 lg:hidden" strokeWidth={2.5} />
        <ArrowRightIcon className="hidden size-6 lg:block" strokeWidth={2.5} />
      </div>

      <ul className="grid gap-4 sm:grid-cols-2">
        {outcomes.map((outcome) => (
          <li
            className="rounded-[1.35rem] border-2 border-ink bg-paper p-5"
            key={outcome.title}
          >
            <span className="grid size-8 place-items-center rounded-full bg-signal text-white">
              <CheckIcon
                aria-hidden="true"
                className="size-4"
                strokeWidth={3}
              />
            </span>
            <p className="mt-4 text-lg leading-6 font-bold tracking-tight">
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
