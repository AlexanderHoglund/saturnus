// Arkivet (tidigare event och projekt) redigeras i Supabase:
//   tabeller  archive_items, archive_images
//   bilder    storage-bucket "archive"
// Nyckeln nedan är den publika (publishable) nyckeln — den ger bara läsrätt
// till publicerade poster via RLS och är avsedd att ligga i klientkod.

import type { Locale } from "./i18n";

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://btmwicibvosccszfhzno.supabase.co";
export const SUPABASE_KEY =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ??
  "sb_publishable_U7u7-_ybS2mmUXSPPdTh4Q_BJ50m9MT";

// How long a rendered archive page is reused before Supabase is asked again.
const REVALIDATE_SECONDS = 60;

export type ProgramSlot = {
  time?: string;
  title: string;
  kind?: string;
  who?: string;
  note?: string;
};

export type ArchiveLink = { label: string; url: string };

export type ArchiveImage = {
  id: string;
  path: string;
  width: number;
  height: number;
  alt: string | null;
  role: "poster" | "photo";
  sort_order: number;
};

export type ArchiveItem = {
  id: string;
  slug: string;
  kind: "event" | "projekt";
  title: string;
  date: string | null;
  date_text: string | null;
  location: string | null;
  summary: string | null;
  body: string | null;
  program: ProgramSlot[];
  links: ArchiveLink[];
  credits: string | null;
  images: ArchiveImage[];
};

// Engelska versioner ligger i kolumnerna *_en. Är en sådan tom visas svenskan.
// Titeln översätts inte.
type Translations = {
  date_text_en: string | null;
  summary_en: string | null;
  body_en: string | null;
  program_en: ProgramSlot[] | null;
  links_en: ArchiveLink[] | null;
  credits_en: string | null;
};

const SELECT =
  "id,slug,kind,title,date,date_text,location,summary,body,program,links,credits," +
  "date_text_en,summary_en,body_en,program_en,links_en,credits_en," +
  "images:archive_images(id,path,width,height,alt,role,sort_order)";

async function query(params: string, lang: Locale): Promise<ArchiveItem[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/archive_items?select=${SELECT}&${params}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) {
    throw new Error(`Supabase archive query failed: ${res.status} ${await res.text()}`);
  }
  const rows = (await res.json()) as (ArchiveItem & Translations)[];
  const items = rows.map((row) => localize(row, lang));
  for (const item of items) {
    item.program = Array.isArray(item.program) ? item.program : [];
    item.links = Array.isArray(item.links) ? item.links : [];
    item.images = (item.images ?? []).sort((a, b) => a.sort_order - b.sort_order);
  }
  return items;
}

function localize(row: ArchiveItem & Translations, lang: Locale): ArchiveItem {
  const { date_text_en, summary_en, body_en, program_en, links_en, credits_en, ...item } = row;
  if (lang === "sv") return item;
  const list = <T,>(en: T[] | null, sv: T[]) => (Array.isArray(en) && en.length > 0 ? en : sv);
  return {
    ...item,
    // Swedish free-text dates are only kept when there is no real date to format.
    date_text: date_text_en || (item.date ? null : item.date_text),
    summary: summary_en || item.summary,
    body: body_en || item.body,
    program: list(program_en, item.program),
    links: list(links_en, item.links),
    credits: credits_en || item.credits,
  };
}

/** All published items, newest first. */
export function getArchiveItems(lang: Locale = "sv"): Promise<ArchiveItem[]> {
  return query("published=is.true&order=date.desc.nullslast,created_at.desc", lang);
}

export async function getArchiveItem(slug: string, lang: Locale = "sv"): Promise<ArchiveItem | null> {
  const items = await query(
    `published=is.true&slug=eq.${encodeURIComponent(slug)}&limit=1`,
    lang,
  );
  return items[0] ?? null;
}

export function imageUrl(path: string): string {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  return `${SUPABASE_URL}/storage/v1/object/public/archive/${encoded}`;
}

export const posters = (item: ArchiveItem) => item.images.filter((i) => i.role === "poster");
export const photos = (item: ArchiveItem) => item.images.filter((i) => i.role === "photo");

/** The image that represents the item in lists and link previews. */
export function coverImage(item: ArchiveItem): ArchiveImage | undefined {
  return posters(item)[0] ?? item.images[0];
}

export function dateLabel(item: ArchiveItem, lang: Locale = "sv"): string | null {
  if (item.date_text) return item.date_text;
  if (!item.date) return null;
  return new Intl.DateTimeFormat(lang === "sv" ? "sv-SE" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${item.date}T00:00:00Z`));
}
