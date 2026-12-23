import type { MetadataRoute } from "next";
import { residences } from "@/data/residences";
import { getSiteUrl } from "@/lib/utils";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const staticRoutes = ["", "/residences", "/architecture", "/about", "/contact"];

  return [
    ...staticRoutes.map((route) => ({
      url: `${baseUrl}${route}`,
      changeFrequency: "monthly" as const,
      priority: route === "" ? 1 : 0.8,
    })),
    ...residences.map((residence) => ({
      url: `${baseUrl}/residences/${residence.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.75,
    })),
  ];
}
