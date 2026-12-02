import type { MetadataRoute } from "next";

import { usesDefaultSiteUrl } from "@/config/env";
import { siteConfig } from "@/config/site";
import { getAllBlogPosts, type BlogPostSummary } from "@/lib/blog";
import { getAllUseCases } from "@/lib/use-cases";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const useCases = await getAllUseCases();
  let blogPosts: BlogPostSummary[] = [];

  try {
    blogPosts = (await getAllBlogPosts()).posts;
  } catch {
    // Keep the local routes discoverable during a temporary CMS outage.
  }

  const routes = [
    "/",
    "/feature",
    "/feature/mechanical-actuation",
    "/feature/machine-agnostic-fitment",
    "/feature/two-hour-install",
    "/feature/manual-operation-preserved",
    "/feature/force-feedback-hydraulic-feel",
    "/feature/engine-audio",
    "/feature/remote-start-stop",
    "/feature/multi-machine-multi-site",
    "/feature/supervisor-takeover-safety",
    "/feature/camera-sensor-stack",
    "/feature/low-latency-link",
    "/feature/los-and-nlos",
    "/uses",
    ...useCases.map((useCase) => `/uses/${useCase.slug}`),
    "/blog",
    "/contact",
  ];

  if (!usesDefaultSiteUrl) routes.push("/privacy", "/terms");

  return [
    ...routes.map((route) => ({ url: `${siteConfig.url}${route}` })),
    ...blogPosts.map((post) => ({
      url: `${siteConfig.url}/blog/${post.slug}`,
      lastModified: post.updatedAt,
    })),
  ];
}
