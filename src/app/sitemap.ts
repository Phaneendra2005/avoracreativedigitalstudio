import type { MetadataRoute } from "next";
import { STUDIO_CONFIG, isSiteUrlConfigured } from "@/config/studio";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!isSiteUrlConfigured()) {
    return [];
  }

  return [
    {
      url: `${STUDIO_CONFIG.siteUrl}/`,
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
