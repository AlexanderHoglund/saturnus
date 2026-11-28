import type { MetadataRoute } from "next";
import { getArchiveItems } from "./lib/archive";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://saturnushuset.se";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await getArchiveItems().catch(() => []);

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "monthly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/thebuilding`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/arkiv`,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...items.map((item) => ({
      url: `${SITE_URL}/arkiv/${item.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];
}
