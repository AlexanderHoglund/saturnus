import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StarSky from "../../components/StarSky";
import Navbar from "../../components/Navbar";
import FriendsForm from "../../components/FriendsForm";
import { getDictionary } from "../../lib/dictionaries";
import { alternates, hasLocale } from "../../lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).friends;
  return {
    title: t.title,
    description: t.description,
    alternates: alternates(lang, "/saturnusvanner"),
  };
}

export default async function Saturnusvanner({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).friends;

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarSky />
      <section className="relative z-10 mx-auto w-full max-w-lg px-6 pb-24 pt-28 text-base leading-relaxed text-white">
        <h1 className="text-2xl font-semibold tracking-wide">{t.heading}</h1>
        <p className="mt-6">{t.lead}</p>
        <p className="mt-4 text-white/70">{t.body}</p>

        <FriendsForm lang={lang} t={t.form} />
      </section>
      <Navbar lang={lang} active="friends" />
    </main>
  );
}
