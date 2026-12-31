import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StarSky from "../../../components/StarSky";
import Navbar from "../../../components/Navbar";
import PosterStack from "../../../components/PosterStack";
import Gallery from "../../../components/Gallery";
import {
  coverImage,
  dateLabel,
  getArchiveItem,
  getArchiveItems,
  imageUrl,
  photos,
  posters,
} from "../../../lib/archive";
import { getDictionary } from "../../../lib/dictionaries";
import { alternates, fmt, hasLocale, localePath } from "../../../lib/i18n";

export const revalidate = 60;

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateStaticParams() {
  const items = await getArchiveItems();
  return items.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const item = await getArchiveItem(slug, lang);
  if (!item) return {};
  const cover = coverImage(item);
  const description = item.summary ?? undefined;
  return {
    title: item.title,
    description,
    alternates: alternates(lang, `/arkiv/${item.slug}`),
    openGraph: {
      title: item.title,
      description,
      url: localePath(lang, `/arkiv/${item.slug}`),
      images: cover
        ? [{ url: imageUrl(cover.path), width: cover.width, height: cover.height }]
        : undefined,
    },
  };
}

export default async function ArchiveItemPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const t = dict.archive;
  const item = await getArchiveItem(slug, lang);
  if (!item) notFound();

  const posterImages = posters(item);
  const photoImages = photos(item);
  const meta = [dateLabel(item, lang), item.location].filter(Boolean).join(" · ");
  const paragraphs = (item.body ?? "")
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarSky />
      <article className="relative z-10 pb-24 pt-28 text-white">
        <div className="mx-auto w-full max-w-lg px-6 text-base leading-relaxed">
          <Link href={localePath(lang, "/arkiv")} className="text-sm text-white/60 hover:text-white">
            {t.back}
          </Link>

          {posterImages.length > 0 && (
            <div className="mt-8">
              <PosterStack
                posters={posterImages.map((p) => imageUrl(p.path))}
                alt={[item.title, meta].filter(Boolean).join(", ")}
              />
            </div>
          )}

          <p className="mt-12 text-sm tracking-widest text-white/60 uppercase">
            {t.kind[item.kind]}
          </p>
          <h1 className="mt-2 text-2xl font-semibold tracking-wide uppercase">{item.title}</h1>
          {meta && <p className="mt-2 text-white/70">{meta}</p>}

          {paragraphs.map((p, i) => (
            <p key={i} className={`whitespace-pre-line ${i === 0 ? "mt-6" : "mt-4"}`}>
              {p}
            </p>
          ))}

          {item.links.length > 0 && (
            <ul className="mt-6 flex flex-wrap gap-3">
              {item.links.map((link) => (
                <li key={link.url}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block border border-white/50 px-5 py-2 text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          )}

          {item.program.length > 0 && (
            <>
              <h2 className="mb-4 mt-12 text-lg">{t.program}</h2>
              <ol className="space-y-4">
                {item.program.map((slot, i) => {
                  const pause = slot.title === "Paus" || slot.title === "Break";
                  const detail = [slot.kind, slot.who].filter(Boolean).join(" · ");
                  return (
                    <li
                      key={i}
                      className={`grid grid-cols-[3.25rem_1fr] gap-x-4 ${pause ? "text-white/40" : ""}`}
                    >
                      <span className={`tabular-nums ${pause ? "" : "text-white/60"}`}>
                        {slot.time}
                      </span>
                      <div>
                        <p>{slot.title}</p>
                        {detail && <p className="text-sm text-white/60">{detail}</p>}
                        {slot.note && <p className="text-sm text-white/60">{slot.note}</p>}
                      </div>
                    </li>
                  );
                })}
              </ol>
            </>
          )}
        </div>

        {photoImages.length > 0 && (
          <div className="mx-auto mt-16 w-full max-w-5xl px-6">
            <h2 className="mb-4 text-lg">{t.photos}</h2>
            <Gallery
              t={dict.images}
              images={photoImages.map((img, i) => ({
                src: imageUrl(img.path),
                width: img.width,
                height: img.height,
                alt: img.alt ?? fmt(dict.images.alt, { title: item.title, n: i + 1 }),
              }))}
            />
          </div>
        )}

        {item.credits && (
          <p className="mx-auto mt-10 w-full max-w-5xl px-6 text-sm whitespace-pre-line text-white/50">
            {item.credits}
          </p>
        )}
      </article>
      <Navbar lang={lang} active="archive" />
    </main>
  );
}
