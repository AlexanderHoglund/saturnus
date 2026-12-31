import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Golos_Text } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { getDictionary } from "../lib/dictionaries";
import { LOCALES, alternates, hasLocale, localePath } from "../lib/i18n";
import "../globals.css";

// The whole site is set in Golos Text; everything inherits it from <body>.
const siteFont = Golos_Text({
  variable: "--font-site",
  subsets: ["latin"],
});

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://saturnushuset.se";

// The link-preview images live in public/. (As file-based metadata under
// app/[lang] they broke the Vercel build.)
const SOCIAL_IMAGE = (url: string, alt: string) => ({ url, width: 1200, height: 630, alt });

type Props = { params: Promise<{ lang: string }> };

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const t = getDictionary(lang).meta;

  return {
    metadataBase: new URL(SITE_URL),
    title: {
      default: t.titleFull,
      template: `%s | ${t.title}`,
    },
    description: t.description,
    applicationName: t.title,
    keywords: [
      "Saturnushuset",
      "Saturnus",
      "Saturnusvänner",
      "en plats för kultur",
      "kultur Malmö",
      "Malmö",
      "PLX",
      "PLX Kulturförening",
      "Kulturföreningen PLX",
      "kultur",
      "konst",
      "musik",
      "scenkonst",
      "dans",
      "design",
      "Lantmannagatan",
      "Ystadsgatan",
    ],
    authors: [{ name: "PLX Kulturförening" }],
    creator: "PLX Kulturförening",
    publisher: "PLX Kulturförening",
    category: "culture",
    alternates: alternates(lang, "/"),
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      type: "website",
      locale: t.ogLocale,
      url: localePath(lang, "/"),
      siteName: t.title,
      title: t.titleFull,
      description: t.description,
      images: [SOCIAL_IMAGE("/opengraph-image.png", t.imageAlt)],
    },
    twitter: {
      card: "summary_large_image",
      title: t.titleFull,
      description: t.description,
      images: [SOCIAL_IMAGE("/twitter-image.png", t.imageAlt)],
    },
  };
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang).meta;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#saturnushuset`,
    name: "Saturnushuset",
    alternateName: t.tagline,
    url: SITE_URL,
    description: t.description,
    email: "info@saturnuskultur.se",
    sameAs: ["https://www.instagram.com/saturnushuset/"],
    foundingLocation: "Malmö",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Lantmannagatan / Ystadsgatan",
      addressLocality: "Malmö",
      addressCountry: "SE",
    },
    parentOrganization: {
      "@type": "Organization",
      name: "PLX Kulturförening",
      alternateName: ["Kulturföreningen PLX", "PLX"],
      areaServed: ["Malmö", "Stockholm", "Blekinge"],
    },
    knowsAbout: [
      "konst",
      "musik",
      "mat",
      "design",
      "scenkonst",
      "dans",
      "kultur",
    ],
  };

  return (
    <html lang={lang}>
      <body className={`${siteFont.variable} antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
