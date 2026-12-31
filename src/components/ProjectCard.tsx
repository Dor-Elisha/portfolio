import Link from "next/link";
import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { ExternalLink } from "./ui/ExternalLink";
import { TagList } from "./ui/TagList";

type ProjectCardProps = {
  project: Project;
  locale: Locale;
  headingLevel: 2 | 3;
};

export function ProjectCard({
  project,
  locale,
  headingLevel,
}: ProjectCardProps) {
  const ui = getUi(locale);
  const Heading = `h${headingLevel}` as const;

  return (
    <article className="relative flex h-full flex-col rounded-lg border border-line p-6 case-study has-[.stretched-link:active]:bg-line has-[.stretched-link:active]:duration-0">
      <Heading className="text-lg font-semibold">
        {/* The pseudo-element makes the whole card clickable. */}
        <Link
          href={`/${locale}/projects/${project.slug}`}
          className="stretched-link after:rounded-lg"
        >
          {project.title}
        </Link>
      </Heading>
      <p className="mt-2 text-muted">{project.summary}</p>
      <p className="my-4 text-sm text-muted">{project.tech.join(", ")}</p>
      <TagList items={project.tags} />
      {project.links?.live && (
        <div className="mt-auto pt-6">
          <ExternalLink
            href={project.links.live}
            locale={locale}
            className="relative py-1"
          >
            {ui.projects.openTool}
            <span className="sr-only">{project.title}</span>
          </ExternalLink>
        </div>
      )}
    </article>
  );
}
