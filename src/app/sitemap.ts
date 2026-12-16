import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://venkatavivek.com",
      lastModified: "2026-12-16",
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: "https://venkatavivek.com/case-studies/bridges",
      lastModified: "2026-12-16",
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];
}
