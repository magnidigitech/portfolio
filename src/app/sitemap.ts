import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://venkatavivek.com",
      lastModified: "2026-12-12",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
