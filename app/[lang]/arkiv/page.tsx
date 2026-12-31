import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import StarSky from "../../components/StarSky";
import Navbar from "../../components/Navbar";
import { coverImage, dateLabel, getArchiveItems, imageUrl } from "../../lib/archive";
import { getDictionary } from "../../lib/dictionaries";
import { alternates, hasLocale, localePath } from "../../lib/i18n";

export const revalidate = 60;

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).archive;
  return {
    title: t.title,
    description: t.description,
    alternates: alternates(lang, "/arkiv"),
  };
}

export default async function Arkiv({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).archive;
  const items = await getArchiveItems(lang);

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarSky />
      <section
        className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-24 pt-28 text-white"
      >
        <h1 className="text-2xl font-semibold tracking-wide">{t.heading}</h1>
        <p className="mt-2 text-white/70">{t.lead}</p>

        {items.length === 0 ? (
          <p className="mt-12 text-white/50">{t.empty}</p>
        ) : (
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => {
              const cover = coverImage(item);
              const meta = [t.kind[item.kind], dateLabel(item, lang)].filter(Boolean).join(" · ");
              return (
                <li key={item.id}>
                  <Link href={localePath(lang, `/arkiv/${item.slug}`)} className="group block">
                    <div className="relative aspect-4/5 w-full overflow-hidden bg-white/5">
                      {cover && (
                        <Image
                          src={imageUrl(cover.path)}
                          alt={cover.alt ?? ""}
                          fill
                          priority={i < 3}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px"
                          className="object-cover transition-opacity duration-300 group-hover:opacity-80"
                        />
                      )}
                    </div>
                    <h2 className="mt-4 text-lg font-semibold tracking-wide uppercase group-hover:underline">
                      {item.title}
                    </h2>
                    {meta && <p className="mt-1 text-sm text-white/60">{meta}</p>}
                    {item.summary && <p className="mt-2 text-white/80">{item.summary}</p>}
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
      <Navbar lang={lang} active="archive" />
    </main>
  );
}
