import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { NavLink } from "./NavLink";
import { ThemeToggle } from "./ThemeToggle";

const sections = [
  "projects",
  "experience",
  "studies",
  "about",
  "contact",
] as const;

export function Header({ locale }: { locale: Locale }) {
  const ui = getUi(locale);

  return (
    <header className="border-b border-line print:hidden">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-8 px-5 py-3 sm:px-8">
        <Link href={`/${locale}`} className="py-2 font-semibold">
          {ui.siteName}
        </Link>
        <nav
          aria-label={ui.nav.label}
          className="order-last flex w-full flex-wrap gap-x-4 gap-y-1 pb-1 text-sm sm:order-none sm:ms-auto sm:w-auto sm:gap-x-6 sm:pb-0 sm:text-base"
        >
          {sections.map((section) => (
            <NavLink key={section} href={`/${locale}/${section}`}>
              {ui.nav[section]}
            </NavLink>
          ))}
        </nav>
        <div className="ms-auto sm:ms-0">
          <ThemeToggle labels={ui.theme} />
        </div>
      </div>
    </header>
  );
}
