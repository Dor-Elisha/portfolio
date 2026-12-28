import Link from "next/link";
import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { ExternalLink } from "./ui/ExternalLink";

type ProjectCardProps = { project: Project; locale: Locale };

export function ProjectCard({ project, locale }: ProjectCardProps) {
  const ui = getUi(locale);

  return (
    <article className="relative flex h-full flex-col rounded-lg border border-line p-6 transition-colors hover:border-accent">
      <h3 className="text-lg font-semibold">
        {/* The pseudo-element makes the whole card clickable. */}
        <Link
          href={`/${locale}/projects/${project.slug}`}
          className="after:absolute after:inset-0 after:rounded-lg"
        >
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 text-muted">{project.summary}</p>
      <p className="mt-4 text-sm text-muted">{project.tech.join(", ")}</p>
      {project.links?.live && (
        <div className="mt-auto pt-6">
          <ExternalLink
            href={project.links.live}
            locale={locale}
            className="relative py-1"
          >
            {ui.projects.openTool}
          </ExternalLink>
        </div>
      )}
    </article>
  );
}
