import Link from "next/link";
import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { ExternalLink } from "./ui/ExternalLink";

type ToolListProps = {
  projects: Project[];
  locale: Locale;
  /** Id of the heading that names the list. */
  labelledBy: string;
};

export function ToolList({ projects, locale, labelledBy }: ToolListProps) {
  const ui = getUi(locale).projects;

  return (
    <ul
      aria-labelledby={labelledBy}
      className="mt-5 grid gap-x-6 gap-y-7 md:grid-cols-3"
    >
      {projects.map(({ slug, title, summary, links }) => (
        <li key={slug}>
          <article className="relative flex h-full flex-col items-start border-t border-edge pt-2.5">
            <h4 className="text-[1.1875rem] font-semibold">
              {/* The pseudo-element makes the whole item clickable. */}
              <Link
                href={`/${locale}/projects/${slug}`}
                className="inline-flex min-h-11 items-center underline decoration-transparent decoration-1 underline-offset-[0.3em] transition-colors duration-200 after:absolute after:inset-0 hover:decoration-current"
              >
                {title}
              </Link>
            </h4>
            <p className="mb-2 pe-4 text-base text-muted">{summary}</p>
            {links?.live && (
              <div className="mt-auto">
                <ExternalLink href={links.live} locale={locale} className="relative">
                  {ui.openTool}
                  <span className="sr-only">{title}</span>
                </ExternalLink>
              </div>
            )}
          </article>
        </li>
      ))}
    </ul>
  );
}
