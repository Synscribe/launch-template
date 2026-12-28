import Link from "next/link";

export type LegalSection = {
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  /** Text shown after the list. */
  closing?: string;
};

type LegalTemplateProps = {
  title: string;
  introduction: string;
  sections: readonly LegalSection[];
  contact: string;
};

export function LegalTemplate({
  title,
  introduction,
  sections,
  contact,
}: LegalTemplateProps) {
  return (
    <main id="main-content" className="bg-paper">
      <article className="mx-auto w-full max-w-3xl px-5 pt-14 pb-20 sm:px-8 sm:pt-16 sm:pb-28 lg:pt-20">
        <h1 className="font-display text-5xl tracking-[-0.045em] sm:text-7xl">
          {title}
        </h1>
        <p className="mt-8 text-lg leading-8 text-ink-muted">{introduction}</p>

        <div className="mt-14 space-y-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold tracking-tight">
                {section.title}
              </h2>
              {section.paragraphs?.map((paragraph) => (
                <p className="mt-4 leading-7 text-ink-muted" key={paragraph}>
                  {paragraph}
                </p>
              ))}
              {section.items ? (
                <ul className="mt-4 list-disc space-y-2 pl-5 leading-7 text-ink-muted">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              ) : null}
              {section.closing ? (
                <p className="mt-4 leading-7 text-ink-muted">
                  {section.closing}
                </p>
              ) : null}
            </section>
          ))}

          <section>
            <h2 className="text-2xl font-semibold tracking-tight">
              Contact us
            </h2>
            <p className="mt-4 leading-7 text-ink-muted">
              {contact}{" "}
              <Link className="underline underline-offset-3" href="/contact">
                Contact us through this website
              </Link>
              .
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
