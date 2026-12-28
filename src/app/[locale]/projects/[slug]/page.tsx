import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDetails } from "@/components/ProjectDetails";
import { getProject, getProjects } from "@/lib/content";
import { locales } from "@/lib/i18n";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

type Props = PageProps<"/[locale]/projects/[slug]">;

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getProjects(locale).map(({ slug }) => ({ locale, slug })),
  );
}

async function load(params: Props["params"]) {
  const locale = await localeFrom(params);
  const project = getProject(locale, (await params).slug);
  if (!project) notFound();
  return { locale, project };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { project } = await load(params);
  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { locale, project } = await load(params);

  return (
    <>
      <Link
        href={`/${locale}/projects`}
        className="mb-6 inline-block text-muted underline-offset-4 hover:text-ink hover:underline"
      >
        {getUi(locale).projects.back}
      </Link>
      <ProjectDetails project={project} locale={locale} />
    </>
  );
}
