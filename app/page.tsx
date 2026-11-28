import StarSky from "./components/StarSky";
import Navbar from "./components/Navbar";
import Exhibition from "./components/Exhibition";
import { dateLabel, getArchiveItem, imageUrl, photos } from "./lib/archive";

export const revalidate = 60;

// The front page's temporary exhibition borrows its images from this archive
// item in Supabase. Change the slug to hang a different exhibition.
const EXHIBITION_SLUG = "david-neman-fotografering";

export default async function Home() {
  // If Supabase can't be reached the front page still renders, without images.
  const item = await getArchiveItem(EXHIBITION_SLUG).catch(() => null);
  const images = item
    ? photos(item).map((img, i) => ({
        src: imageUrl(img.path),
        alt: img.alt ?? `${item.title}, bild ${i + 1}`,
      }))
    : [];
  const caption = item ? [item.credits, dateLabel(item)].filter(Boolean).join(" · ") : "";

  return (
    <main className="relative min-h-screen overflow-hidden">
      <StarSky />
      <Exhibition images={images} caption={caption} />
      <Navbar />
    </main>
  );
}
