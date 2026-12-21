/**
 * Synscribe reads these tags to see which launch site (`utm_source`) and which
 * page on it (`utm_content`) sent a visitor.
 */
export function synscribeAttributionUrl(
  siteUrl: string,
  pathname: string,
): string {
  const url = new URL("https://www.synscribe.com/");
  url.searchParams.set(
    "utm_source",
    new URL(siteUrl).hostname.replace(/^www\./, ""),
  );
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "powered_by_synscribe");
  url.searchParams.set("utm_content", pathname);
  return url.toString();
}
