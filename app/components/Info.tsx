"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Dictionary } from "../lib/dictionaries";

const RED = "#ff5252";
const INSTAGRAM_URL = "https://www.instagram.com/saturnushuset/";

type Line = { x1: number; y1: number; x2: number; y2: number };
type Geo = { origin: string; lines: Line[] };

export default function Info({ t }: { t: Dictionary["info"] }) {
  const [open, setOpen] = useState(false);
  const [geo, setGeo] = useState<Geo>({ origin: "50% 50%", lines: [] });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const boxRef = useRef<HTMLElement>(null);
  const rafRef = useRef(0);
  const runningRef = useRef(false);

  // Read the button centre and the box's *live* on-screen corners. Because
  // getBoundingClientRect reflects both the CSS scale transform and the scroll
  // position, the connector lines follow the box while it unfolds, folds, and
  // scrolls — always attached to the visible corners.
  const measure = useCallback(() => {
    const btn = buttonRef.current;
    const box = boxRef.current;
    if (!btn || !box) return;
    const b = btn.getBoundingClientRect();
    const bx = b.left + b.width / 2;
    const by = b.top + b.height / 2;
    const r = box.getBoundingClientRect();
    // scale origin = the button point expressed relative to the box's own box
    const originX = bx - box.offsetLeft;
    const originY = by - box.offsetTop;
    const line = (x2: number, y2: number): Line => ({ x1: bx, y1: by, x2, y2 });
    setGeo({
      origin: `${originX}px ${originY}px`,
      lines: [
        line(r.left, r.top),
        line(r.right, r.top),
        line(r.left, r.bottom),
        line(r.right, r.bottom),
      ],
    });
  }, []);

  // Track continuously while open; keep tracking briefly after close so the
  // fold-back stays glued too, then idle.
  useEffect(() => {
    const loop = () => {
      measure();
      if (runningRef.current) rafRef.current = requestAnimationFrame(loop);
    };
    runningRef.current = true;
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(loop);

    if (!open) {
      const t = setTimeout(() => {
        runningRef.current = false;
      }, 400);
      return () => clearTimeout(t);
    }
    return () => {
      runningRef.current = false;
      cancelAnimationFrame(rafRef.current);
    };
  }, [open, measure]);

  return (
    <>
      {/* backdrop — dims the page (and the poster) beneath the lines and box */}
      <div
        aria-hidden
        className={`pointer-events-none fixed inset-0 z-20 bg-black/80 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* connector lines + corner nodes, tethering the box to the (i) */}
      <svg
        aria-hidden
        className="pointer-events-none fixed inset-0 z-20 h-full w-full"
      >
        {geo.lines.map((l, i) => (
          <g key={i} opacity={open ? 1 : 0} style={{ transition: "opacity 200ms" }}>
            <line
              x1={l.x1}
              y1={l.y1}
              x2={l.x2}
              y2={l.y2}
              stroke={RED}
              strokeWidth={1}
              strokeOpacity={0.55}
            />
            <circle cx={l.x2} cy={l.y2} r={2.5} fill={RED} fillOpacity={0.9} />
          </g>
        ))}
      </svg>

      {/* (i) button */}
      <button
        ref={buttonRef}
        type="button"
        aria-label={t.button}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        style={open ? { color: RED, borderColor: RED } : undefined}
        className={`fixed left-6 top-6 z-30 flex h-9 w-9 items-center justify-center rounded-full border text-base italic sm:h-10 sm:w-10 sm:text-lg transition-colors ${
          open
            ? ""
            : "border-white/50 text-white/70 hover:border-white hover:text-white"
        }`}
      >
        i
      </button>

      {/* text overlay — centred, grows out of the (i) button */}
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-20 flex items-start justify-center overflow-y-auto p-6 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <article
          ref={boxRef}
          onClick={(e) => e.stopPropagation()}
          style={{ color: RED, transformOrigin: geo.origin }}
          className={`my-16 max-w-2xl rounded-2xl border border-white/15 bg-black px-8 py-10 text-base font-normal leading-relaxed shadow-2xl transition-[transform,opacity] duration-300 ease-out ${
            open ? "scale-100 opacity-100" : "scale-0 opacity-0"
          }`}
        >
          <h1 className="mb-6 text-xl font-normal">{t.heading}</h1>
          {t.paragraphs.map((p, i) => (
            <p key={i} className="mb-4">
              {p}
            </p>
          ))}
          <p className="mb-6">{t.contact}</p>
          <p>info@saturnuskultur.se</p>
          <p className="mt-1">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 hover:no-underline"
            >
              Instagram
            </a>
          </p>
        </article>
      </div>
    </>
  );
}
