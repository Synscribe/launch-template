/** Minimal `cn` for the bench — _kit imports it via the `@/lib/utils` alias. */
export function cn(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
