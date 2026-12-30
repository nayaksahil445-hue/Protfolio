import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site-config";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-30");

  return [
    {
      url: siteConfig.url,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      images: [
        `${siteConfig.url}/hero-portrait.png`,
        `${siteConfig.url}/profile.jpg`,
      ],
    },
    {
      url: `${siteConfig.url}/resume.pdf`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
  ];
}
