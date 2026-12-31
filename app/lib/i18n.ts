// Språk på sajten. Svenska är standard och ligger utan prefix (/arkiv),
// engelska ligger under /en (/en/arkiv). proxy.ts sköter omskrivningen.

export const LOCALES = ["sv", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "sv";

export const hasLocale = (value: string): value is Locale =>
  (LOCALES as readonly string[]).includes(value);

/** The public URL path of a page in a given language. `path` starts with "/". */
export function localePath(lang: Locale, path: string): string {
  if (lang === DEFAULT_LOCALE) return path;
  return path === "/" ? `/${lang}` : `/${lang}${path}`;
}

/** Strips a leading language prefix, giving the language-neutral path. */
export function stripLocale(pathname: string): string {
  return pathname.replace(/^\/(sv|en)(?=\/|$)/, "") || "/";
}

/** `alternates` for page metadata: canonical URL plus hreflang links. */
export function alternates(lang: Locale, path: string) {
  return {
    canonical: localePath(lang, path),
    languages: {
      sv: localePath("sv", path),
      en: localePath("en", path),
      "x-default": localePath(DEFAULT_LOCALE, path),
    },
  };
}

/** Fills {placeholders} in a dictionary string. */
export function fmt(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));
}
