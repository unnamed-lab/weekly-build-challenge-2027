import type { MetadataRoute } from "next";
import { CHALLENGES } from "@/lib/challenges";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/challenges`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/schedule`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${SITE_URL}/how-it-works`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/standards`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/showcase`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/share`, changeFrequency: "monthly", priority: 0.6 },
  ];

  const challengeRoutes: MetadataRoute.Sitemap = CHALLENGES.map((challenge) => ({
    url: `${SITE_URL}/challenges/${challenge.slug}`,
    lastModified: new Date(`${challenge.startDate}T00:00:00Z`),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...challengeRoutes];
}
