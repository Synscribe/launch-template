import { CheckIcon } from "lucide-react";
import type { Metadata } from "next";

import { isContactDeliveryConfigured } from "@/lib/contact-delivery";
import { createPageMetadata } from "@/lib/seo";
import {
  TURNSTILE_CONTACT_ACTION,
  turnstileConfiguration,
} from "@/lib/turnstile";

import { ContactForm } from "./_components/contact-form";

export const dynamic = "force-dynamic";

export const metadata: Metadata = createPageMetadata({
  title: "Book a Demo",
  description:
    "Book a demo of the RemoteOperative excavator retrofit kit. Tell us the make, model and year of your machine and we will show you what an install involves.",
  path: "/contact",
});

const usefulDetails = [
  "The make, model and year of your excavator",
  "How many machines you want to fit",
  "The kind of work you want to run remotely",
];

/** Reads one short value from the home page's "Check your excavator" form. */
function shortValue(value: string | string[] | undefined) {
  const text = Array.isArray(value) ? value[0] : value;
  return (text ?? "").replace(/\s+/g, " ").trim().slice(0, 60);
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const params = await searchParams;
  const excavator = [params.year, params.make, params.model]
    .map(shortValue)
    .filter(Boolean)
    .join(" ");
  const initialMessage = excavator ? `My excavator: ${excavator}.\n\n` : "";

  const deliveryConfigured = isContactDeliveryConfigured();
  const turnstile = turnstileConfiguration();

  return (
    <main
      className="overflow-hidden"
      data-contact-delivery={deliveryConfigured ? "configured" : "missing"}
      data-turnstile={turnstile.enabled ? "configured" : "disabled"}
      id="main-content"
    >
      <section className="pt-14 pb-12 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-28">
        <div className="mx-auto grid w-full max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
          <div>
            <p className="text-sm font-semibold tracking-[0.16em] text-signal-strong uppercase">
              Book a demo
            </p>
            <h1 className="mt-5 max-w-2xl text-balance font-display text-5xl leading-[0.96] tracking-[-0.035em] sm:text-6xl">
              Tell us about your excavator.
            </h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-ink-muted">
              We will show you the kit and the operator station, and tell you
              what an install on your machine involves.
            </p>
            {excavator ? (
              <p className="mt-5 max-w-xl rounded-2xl border-2 border-ink bg-paper px-5 py-4 text-base leading-7 font-semibold">
                Your {excavator} is already in the message. Add your name and
                email, and we will tell you what an install involves.
              </p>
            ) : null}

            <div className="mt-10 hidden border-t border-ink/15 pt-7 lg:block">
              <p className="text-sm font-semibold">It helps to include:</p>
              <ul className="mt-5 space-y-4">
                {usefulDetails.map((detail) => (
                  <li
                    className="flex items-start gap-3 text-sm leading-6 text-ink-muted"
                    key={detail}
                  >
                    <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-tint text-ink">
                      <CheckIcon className="size-3" aria-hidden="true" />
                    </span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="self-start overflow-hidden rounded-[var(--radius-card)] border border-ink/10 bg-paper p-5 shadow-[var(--shadow-card)] sm:p-8 lg:p-10">
            <ContactForm
              deliveryConfigured={deliveryConfigured}
              initialMessage={initialMessage}
              turnstileAction={
                turnstile.enabled ? TURNSTILE_CONTACT_ACTION : undefined
              }
              turnstileSiteKey={
                turnstile.enabled ? turnstile.siteKey : undefined
              }
            />
          </div>
        </div>
      </section>
    </main>
  );
}
