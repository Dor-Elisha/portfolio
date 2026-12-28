import type { Metadata } from "next";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectFilter } from "@/components/ProjectFilter";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProjects, getTags } from "@/lib/content";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

type Props = PageProps<"/[locale]/projects">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getUi(await localeFrom(params)).projects.title };
}

export default async function ProjectsPage({ params }: Props) {
  const locale = await localeFrom(params);
  const ui = getUi(locale).projects;
  const projects = getProjects(locale);

  return (
    <>
      <PageHeader title={ui.title} intro={ui.intro} />
      <ProjectFilter
        tags={getTags(projects)}
        labels={{ group: ui.filterLabel, all: ui.all }}
        items={projects.map((project) => ({
          id: project.slug,
          tags: project.tags,
          card: (
            <ProjectCard project={project} locale={locale} headingLevel={2} />
          ),
        }))}
      />
    </>
  );
}
