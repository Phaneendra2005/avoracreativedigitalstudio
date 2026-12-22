import type { MetadataRoute } from "next";
import { STUDIO_CONFIG, isSiteUrlConfigured } from "@/config/studio";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(isSiteUrlConfigured()
      ? { sitemap: `${STUDIO_CONFIG.siteUrl}/sitemap.xml` }
      : {}),
  };
}
