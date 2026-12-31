import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import StarSky from "../../components/StarSky";
import { getDictionary } from "../../lib/dictionaries";
import { alternates, hasLocale } from "../../lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).building;
  return {
    title: t.title,
    description: t.description,
    alternates: alternates(lang, "/thebuilding"),
  };
}

export default async function TheBuilding({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden">
      <StarSky />
      <Image
        src="/saturnushuset_white.png"
        alt="Saturnushuset"
        width={9646}
        height={2806}
        priority
        className="relative z-10 h-auto w-[90vw] max-w-[1600px] drop-shadow-[0_0_30px_rgba(180,200,255,0.15)]"
      />
    </main>
  );
}
