import Image from "next/image";
import Link from "next/link";
import Info from "./Info";
import LangSwitch from "./LangSwitch";
import { getDictionary, type Dictionary } from "../lib/dictionaries";
import { localePath, type Locale } from "../lib/i18n";

type NavItem = { key: "archive" | "friends"; path: string };

// Add new pages here — they appear as buttons to the right of the (i).
// `key` is also the name of the label in dictionaries.ts (nav.*).
const ITEMS: NavItem[] = [
  { key: "archive", path: "/arkiv" },
  { key: "friends", path: "/saturnusvanner" },
];

export default function Navbar({ lang, active }: { lang: Locale; active?: NavItem["key"] }) {
  const dict: Dictionary = getDictionary(lang);

  return (
    <>
      {/* (i) button, fixed top-left, with its unfolding info box */}
      <Info t={dict.info} />

      <nav
        aria-label={dict.nav.label}
        className="fixed left-18 top-6 z-10 flex h-9 items-center gap-2 sm:left-19 sm:h-10 sm:gap-3"
      >
        {ITEMS.map((item) => {
          const current = item.key === active;
          return (
            <Link
              key={item.key}
              href={localePath(lang, item.path)}
              aria-current={current ? "page" : undefined}
              className={`flex h-9 items-center border px-3 text-sm transition-colors sm:h-10 sm:px-4 sm:text-base ${
                current
                  ? "border-white text-white"
                  : "border-white/50 text-white/70 hover:border-white hover:text-white"
              }`}
            >
              {dict.nav[item.key]}
              {/* The note is dropped on phones, where the bar would run into the logo. */}
              {item.key === "friends" && (
                <span className="hidden sm:inline">&nbsp;({dict.nav.friendsNote})</span>
              )}
            </Link>
          );
        })}
        {/* Language: in the bar from tablet width up … */}
        <LangSwitch lang={lang} label={dict.nav.language} className="ml-1 hidden text-sm sm:flex" />
      </nav>

      {/* … and on phones, where the bar is full, on a row of its own under the (i). */}
      <LangSwitch
        lang={lang}
        label={dict.nav.language}
        className="fixed left-6 top-18 z-10 flex text-xs sm:hidden"
      />

      <Link
        href={localePath(lang, "/")}
        aria-label={dict.nav.home}
        className="fixed right-6 top-6 z-10 opacity-80 transition-opacity hover:opacity-100"
      >
        <Image
          src="/logo_saturnus_small_white.png"
          alt="Saturnushuset"
          width={422}
          height={255}
          priority
          className="h-auto w-10 sm:w-12"
        />
      </Link>
    </>
  );
}
