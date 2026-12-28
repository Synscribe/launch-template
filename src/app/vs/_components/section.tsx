/** The heading size every section on a comparison page uses. */
export const sectionTitle =
  "text-balance font-display text-[clamp(2.2rem,4.2vw,3.7rem)] leading-[1.02] tracking-[-0.04em]";

/** The small label above every section heading. */
export function Eyebrow({
  children,
  dark = false,
}: {
  children: string;
  dark?: boolean;
}) {
  return (
    <p
      className={`mb-5 text-xs font-bold tracking-[0.18em] uppercase ${dark ? "text-mint" : "text-signal-strong"}`}
    >
      {children}
    </p>
  );
}
