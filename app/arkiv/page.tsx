import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import StarSky from "../components/StarSky";
import Navbar from "../components/Navbar";
import { KIND_LABEL, coverImage, dateLabel, getArchiveItems, imageUrl } from "../lib/archive";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Arkiv",
  description: "Tidigare event och projekt från Saturnushuset och PLX Kulturförening.",
  alternates: { canonical: "/arkiv" },
};

export default async function Arkiv() {
  const items = await getArchiveItems();

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarSky />
      <section
        className="relative z-10 mx-auto w-full max-w-5xl px-6 pb-24 pt-28 text-white"
      >
        <h1 className="text-2xl font-semibold tracking-wide">ARKIV</h1>
        <p className="mt-2 text-white/70">Tidigare event och projekt.</p>

        {items.length === 0 ? (
          <p className="mt-12 text-white/50">Här finns inget ännu.</p>
        ) : (
          <ul className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item, i) => {
              const cover = coverImage(item);
              const meta = [KIND_LABEL[item.kind], dateLabel(item)].filter(Boolean).join(" · ");
              return (
                <li key={item.id}>
                  <Link href={`/arkiv/${item.slug}`} className="group block">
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
      <Navbar active="arkiv" />
    </main>
  );
}
