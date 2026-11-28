import Image from "next/image";
import Link from "next/link";
import Info from "./Info";

type NavItem = { key: string; href: string; label: string };

// Add new pages here — they appear as buttons to the right of the (i).
const ITEMS: NavItem[] = [{ key: "arkiv", href: "/arkiv", label: "Arkiv" }];

export default function Navbar({ active }: { active?: string }) {
  return (
    <>
      {/* (i) button, fixed top-left, with its unfolding info box */}
      <Info />

      <nav
        aria-label="Huvudmeny"
        className="fixed left-18 top-6 z-10 flex h-9 items-center gap-3"
      >
        {ITEMS.map((item) => {
          const current = item.key === active;
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={current ? "page" : undefined}
              className={`flex h-9 items-center border px-4 text-sm transition-colors ${
                current
                  ? "border-white text-white"
                  : "border-white/50 text-white/70 hover:border-white hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/"
        aria-label="Saturnushuset, startsida"
        className="fixed right-6 top-6 z-10 opacity-80 transition-opacity hover:opacity-100"
      >
        <Image
          src="/logo_saturnus_small_white.png"
          alt="Saturnushuset"
          width={422}
          height={255}
          priority
          className="h-auto w-10"
        />
      </Link>
    </>
  );
}
