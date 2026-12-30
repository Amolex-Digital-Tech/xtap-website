import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// Customers' profile pages are left out on purpose.
export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/demo", "/privacy"].map((p) => ({ url: `${site.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.5 }));
}
