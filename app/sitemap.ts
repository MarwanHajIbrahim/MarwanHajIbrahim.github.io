import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://living-smart.pl",
      lastModified: new Date("2026-05-13"),
      changeFrequency: "monthly",
      priority: 1
    },
    {
      url: "https://living-smart.pl/wycena/",
      lastModified: new Date("2026-08-22"),
      changeFrequency: "monthly",
      priority: 0.9
    }
  ];
}
