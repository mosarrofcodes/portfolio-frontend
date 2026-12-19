import type { MetadataRoute } from "next";
import { PROFILE } from "@/config/profile";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: PROFILE.siteUrl,
      lastModified: "2026-12-20",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
