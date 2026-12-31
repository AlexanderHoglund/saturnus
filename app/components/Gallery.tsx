"use client";

import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import type { Dictionary } from "../lib/dictionaries";
import { fmt } from "../lib/i18n";

export type GalleryImage = { src: string; width: number; height: number; alt: string };

/** Thumbnail grid; clicking an image opens it large, with arrow-key navigation. */
export default function Gallery({
  images,
  t,
}: {
  images: GalleryImage[];
  t: Dictionary["images"];
}) {
  const [open, setOpen] = useState<number | null>(null);
  const count = images.length;

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + count) % count)),
    [count],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close, step]);

  const current = open === null ? null : images[open];
  const arrow =
    "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center text-2xl text-white/70 transition-colors hover:text-white";

  return (
    <>
      <ul className="columns-2 gap-3 sm:columns-3 sm:gap-4">
        {images.map((img, i) => (
          <li key={img.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={fmt(t.show, { n: i + 1, count })}
              className="block w-full cursor-zoom-in bg-white/5 transition-opacity hover:opacity-80"
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.width}
                height={img.height}
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 320px"
                className="h-auto w-full"
              />
            </button>
          </li>
        ))}
      </ul>

      {/* Portalled to <body> so it covers the fixed navbar as well. */}
      {current &&
        open !== null &&
        createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fmt(t.position, { n: open + 1, count })}
          className="fixed inset-0 z-40 bg-black/95"
          onClick={close}
        >
          <div className="absolute inset-x-12 inset-y-14 sm:inset-x-20">
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              sizes="100vw"
              className="object-contain"
            />
          </div>

          <p className="absolute left-6 top-6 text-sm tabular-nums text-white/60">
            {open + 1} / {count}
          </p>
          <button
            type="button"
            autoFocus
            onClick={close}
            aria-label={t.close}
            className="absolute right-4 top-3 z-10 flex h-12 w-12 items-center justify-center text-2xl text-white/70 transition-colors hover:text-white"
          >
            ×
          </button>
          {count > 1 && (
            <>
              <button
                type="button"
                aria-label={t.previous}
                onClick={(e) => {
                  e.stopPropagation();
                  step(-1);
                }}
                className={`${arrow} left-0 sm:left-4`}
              >
                ←
              </button>
              <button
                type="button"
                aria-label={t.next}
                onClick={(e) => {
                  e.stopPropagation();
                  step(1);
                }}
                className={`${arrow} right-0 sm:right-4`}
              >
                →
              </button>
            </>
          )}
        </div>,
          document.body,
        )}
    </>
  );
}
