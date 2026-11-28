// Arkivet (tidigare event och projekt) redigeras i Supabase:
//   tabeller  archive_items, archive_images
//   bilder    storage-bucket "archive"
// Nyckeln nedan är den publika (publishable) nyckeln — den ger bara läsrätt
// till publicerade poster via RLS och är avsedd att ligga i klientkod.

export const SUPABASE_URL =
  process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://btmwicibvosccszfhzno.supabase.co";
const SUPABASE_KEY =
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

const SELECT =
  "id,slug,kind,title,date,date_text,location,summary,body,program,links,credits," +
  "images:archive_images(id,path,width,height,alt,role,sort_order)";

async function query(params: string): Promise<ArchiveItem[]> {
  const res = await fetch(`${SUPABASE_URL}/rest/v1/archive_items?select=${SELECT}&${params}`, {
    headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` },
    next: { revalidate: REVALIDATE_SECONDS },
  });
  if (!res.ok) {
    throw new Error(`Supabase archive query failed: ${res.status} ${await res.text()}`);
  }
  const items = (await res.json()) as ArchiveItem[];
  for (const item of items) {
    item.program = Array.isArray(item.program) ? item.program : [];
    item.links = Array.isArray(item.links) ? item.links : [];
    item.images = (item.images ?? []).sort((a, b) => a.sort_order - b.sort_order);
  }
  return items;
}

/** All published items, newest first. */
export function getArchiveItems(): Promise<ArchiveItem[]> {
  return query("published=is.true&order=date.desc.nullslast,created_at.desc");
}

export async function getArchiveItem(slug: string): Promise<ArchiveItem | null> {
  const items = await query(`published=is.true&slug=eq.${encodeURIComponent(slug)}&limit=1`);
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

export function dateLabel(item: ArchiveItem): string | null {
  if (item.date_text) return item.date_text;
  if (!item.date) return null;
  return new Intl.DateTimeFormat("sv-SE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${item.date}T00:00:00Z`));
}

export const KIND_LABEL: Record<ArchiveItem["kind"], string> = {
  event: "Event",
  projekt: "Projekt",
};
