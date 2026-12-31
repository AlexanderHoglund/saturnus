import type { MetadataRoute } from "next";
import { getArchiveItems } from "./lib/archive";
import { LOCALES, localePath } from "./lib/i18n";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://saturnushuset.se";

export const revalidate = 3600;

type Page = {
  path: string;
  changeFrequency: "monthly" | "yearly";
  priority: number;
};

const url = (lang: (typeof LOCALES)[number], path: string) =>
  `${SITE_URL}${localePath(lang, path)}`;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const items = await getArchiveItems().catch(() => []);

  const pages: Page[] = [
    { path: "/", changeFrequency: "monthly", priority: 1 },
    { path: "/thebuilding", changeFrequency: "monthly", priority: 0.8 },
    { path: "/arkiv", changeFrequency: "monthly", priority: 0.8 },
    { path: "/saturnusvanner", changeFrequency: "monthly", priority: 0.8 },
    ...items.map((item) => ({
      path: `/arkiv/${item.slug}`,
      changeFrequency: "yearly" as const,
      priority: 0.6,
    })),
  ];

  // One entry per page and language, each pointing at its translations.
  return pages.flatMap((page) =>
    LOCALES.map((lang) => ({
      url: url(lang, page.path),
      changeFrequency: page.changeFrequency,
      priority: page.priority,
      alternates: {
        languages: Object.fromEntries(LOCALES.map((l) => [l, url(l, page.path)])),
      },
    })),
  );
}
