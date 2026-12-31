"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALES, localePath, stripLocale, type Locale } from "../lib/i18n";

/** "SV / EN"; links to the same page in the other language. */
export default function LangSwitch({
  lang,
  label,
  className = "",
}: {
  lang: Locale;
  label: string;
  className?: string;
}) {
  // stripLocale makes the result the same for the prerendered path (/sv/arkiv)
  // and the one in the browser (/arkiv), so hydration always matches.
  const path = stripLocale(usePathname());

  return (
    <div
      role="group"
      aria-label={label}
      className={`items-center gap-2 tracking-widest text-white/40 ${className}`}
    >
      {LOCALES.map((l, i) => (
        <span key={l} className="flex items-center gap-2">
          {i > 0 && <span aria-hidden>/</span>}
          {l === lang ? (
            <span aria-current="true" className="text-white">
              {l.toUpperCase()}
            </span>
          ) : (
            <Link
              href={localePath(l, path)}
              hrefLang={l}
              lang={l}
              className="text-white/60 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              {l.toUpperCase()}
            </Link>
          )}
        </span>
      ))}
    </div>
  );
}
