import type { Metadata } from "next";
import { notFound } from "next/navigation";

import {
  isVisualReviewEnabled,
  VISUAL_REVIEW_ENV,
} from "@/app/dev/_lib/visual-review";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Brand guide",
  robots: "noindex, nofollow, noarchive",
};

/**
 * The brand guide is an internal review page. It exists only when the server
 * receives the same explicit allow value as the /dev workspace, and it stays
 * out of navigation and the sitemap.
 */
export default function BrandLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!isVisualReviewEnabled(process.env[VISUAL_REVIEW_ENV])) notFound();

  return children;
}
