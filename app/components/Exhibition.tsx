"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import type { Dictionary } from "../lib/dictionaries";

const INTERVAL_MS = 5000;

export type ExhibitionImage = { src: string; alt: string };

/**
 * The temporary exhibition on the front page: one large image at a time,
 * stepping forward automatically, with small arrows and a caption below.
 */
export default function Exhibition({
  images,
  caption,
  t,
}: {
  images: ExhibitionImage[];
  caption: string;
  t: Dictionary["images"];
}) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  const step = useCallback((d: number) => setIndex((i) => (i + d + count) % count), [count]);

  // Restarts on every change of image, so a manual step gets its full interval.
  useEffect(() => {
    if (count < 2) return;
    const id = setTimeout(() => step(1), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [index, count, step]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step]);

  if (count === 0) return null;

  // Only the neighbours are mounted: the current image fades in over the
  // previous one, and the next is already loaded when its turn comes.
  const mounted = [...new Set([(index - 1 + count) % count, index, (index + 1) % count])];
  const button =
    "flex h-6 w-7 items-center justify-center text-xs border border-white/50 text-white/70 transition-colors hover:border-white hover:text-white";

  return (
    <section
      className="relative z-10 mx-auto flex min-h-svh w-full max-w-6xl flex-col items-center justify-center px-6 pb-10 pt-24 text-white"
    >
      <div className="relative h-[66svh] w-full">
        {mounted.map((i) => (
          <Image
            key={images[i].src}
            src={images[i].src}
            alt={images[i].alt}
            fill
            priority={i === 0}
            loading={i === 0 ? undefined : "eager"}
            sizes="(max-width: 1152px) 100vw, 1104px"
            aria-hidden={i !== index}
            // drop-shadow (not box-shadow) so the shadow follows the picture
            // itself, whatever its format, rather than the box it sits in.
            className={`object-contain drop-shadow-[0_24px_45px_rgba(180,200,255,0.22)] transition-opacity duration-700 motion-reduce:transition-none ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      <div className="mt-5 flex items-center gap-2">
        <button type="button" aria-label={t.previous} onClick={() => step(-1)} className={button}>
          ←
        </button>
        <button type="button" aria-label={t.next} onClick={() => step(1)} className={button}>
          →
        </button>
      </div>

      <p className="mt-6 text-center text-xs text-white/60">{caption}</p>
    </section>
  );
}
