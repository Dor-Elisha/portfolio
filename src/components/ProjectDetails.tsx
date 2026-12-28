import Image from "next/image";
import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { ExternalLink } from "./ui/ExternalLink";
import { PageHeader } from "./ui/PageHeader";
import { Section } from "./ui/Section";
import { TagList } from "./ui/TagList";

type ProjectDetailsProps = { project: Project; locale: Locale };

/** The body of a project page. Parts without content are left out. */
export function ProjectDetails({ project, locale }: ProjectDetailsProps) {
  const ui = getUi(locale).projects;
  const { live, github } = project.links ?? {};
  const story = [
    { title: ui.problem, text: project.problem },
    { title: ui.built, text: project.built },
    { title: ui.challenge, text: project.challenge },
  ];

  return (
    <article>
      <PageHeader title={project.title} intro={project.summary} />
      {(live || github) && (
        <div className="-mt-6 mb-12 flex flex-wrap gap-6">
          {live && (
            <ExternalLink href={live} locale={locale}>
              {ui.openTool}
            </ExternalLink>
          )}
          {github && (
            <ExternalLink href={github} locale={locale}>
              {ui.viewCode}
            </ExternalLink>
          )}
        </div>
      )}
      <div className="max-w-2xl space-y-10">
        {story.map(
          ({ title, text }) =>
            text && (
              <Section key={title} title={title}>
                <p className="leading-relaxed text-pretty">{text}</p>
              </Section>
            ),
        )}
        {project.tech.length > 0 && (
          <Section title={ui.tech}>
            <TagList items={project.tech} />
          </Section>
        )}
      </div>
      {project.images && project.images.length > 0 && (
        <Section title={ui.screens} className="mt-10">
          <div className="grid gap-5 sm:grid-cols-2">
            {project.images.map((image) => (
              <Image
                key={image.src}
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 640px) 50vw, 100vw"
                className="h-auto w-full rounded-lg border border-line"
              />
            ))}
          </div>
        </Section>
      )}
    </article>
  );
}
