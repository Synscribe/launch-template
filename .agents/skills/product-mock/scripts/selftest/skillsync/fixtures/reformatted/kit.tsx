export type Role = "positive" | "system" | "human" | "neutral";

export const BRAND = { surface: "#faf9f2", radius: 10, blurPx: 18 };

export function Panel({
  value,
  role,
}: {
  value: string;
  role: Role;
}) {
  return <div style={{ background: BRAND.surface }}>{value}</div>;
}
