"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

const INTERVAL_MS = 5000;

/** Stacked posters that crossfade from one to the next every few seconds. */
export default function PosterStack({ posters, alt }: { posters: string[]; alt: string }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (posters.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % posters.length), INTERVAL_MS);
    return () => clearInterval(id);
  }, [posters.length]);

  return (
    <div className="relative aspect-4/5 w-full bg-white/5">
      {posters.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          priority={i === 0}
          sizes="(max-width: 512px) 100vw, 464px"
          aria-hidden={i !== index}
          className={`object-cover transition-opacity duration-1000 motion-reduce:transition-none ${
            i === index ? "opacity-100" : "opacity-0"
          }`}
        />
      ))}
    </div>
  );
}
