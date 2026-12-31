import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { MobileNavigation } from "./MobileNavigation";
import { ThemeToggle } from "./ThemeToggle";

const sections = [
  "experience",
  "projects",
  "skills",
  "education",
  "contact",
] as const;

export function Header({ locale }: { locale: Locale }) {
  const ui = getUi(locale);
  const links = sections.map((section) => ({
    href: `/${locale}#${section}`,
    label: ui.nav[section],
  }));

  return (
    <header className="sticky top-0 z-10 h-15 border-b border-line bg-canvas md:h-17 print:hidden">
      <div className="page-container flex h-full items-center md:gap-x-8">
        {/* Native fragments move focus to the destination heading. */}
        <a
          href={`/${locale}#top`}
          className="me-auto inline-flex min-h-11 items-center font-semibold"
        >
          {ui.siteName}
        </a>
        <nav aria-label={ui.nav.label} className="hidden gap-x-8 text-base md:flex">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="inline-flex min-h-11 items-center text-muted transition-colors duration-200 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <ThemeToggle labels={ui.theme} />
        <MobileNavigation label={ui.nav.label} buttonLabel={ui.nav.mobileMenu} links={links} />
      </div>
    </header>
  );
}
