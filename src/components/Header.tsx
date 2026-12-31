import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { SectionLinks } from "./SectionLinks";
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
    id: section,
    href: `/${locale}#${section}`,
    label: ui.nav[section],
  }));

  return (
    <header className="sticky top-0 z-10 h-15 border-b border-line bg-canvas md:h-17 print:hidden">
      <div className="page-container flex h-full items-center md:gap-x-8">
        {/* Native fragments move focus to the destination heading. */}
        <a
          href={`/${locale}#top`}
          className="quiet-link me-auto inline-flex min-h-11 items-center font-semibold"
        >
          {ui.siteName}
        </a>
        <SectionLinks label={ui.nav.label} buttonLabel={ui.nav.mobileMenu} links={links}>
          <ThemeToggle labels={ui.theme} />
        </SectionLinks>
      </div>
    </header>
  );
}
