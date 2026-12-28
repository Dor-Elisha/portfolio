import { ContactLinks } from "@/components/ContactLinks";
import { ProjectCard } from "@/components/ProjectCard";
import { ProjectGrid } from "@/components/ProjectGrid";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import {
  getExperience,
  getProfile,
  getProjects,
  getStudies,
} from "@/lib/content";
import { localeFrom } from "@/lib/params";
import { cvPath } from "@/lib/site";
import { getUi } from "@/lib/ui";

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await localeFrom(params);
  const ui = getUi(locale).home;
  const profile = getProfile(locale);
  const studies = getStudies(locale);
  const { jobs } = getExperience(locale);
  const featured = getProjects(locale).filter((project) => project.featured);

  return (
    <div className="space-y-20 sm:space-y-28">
      <section>
        <h1 className="text-5xl font-semibold tracking-tight sm:text-7xl">
          {profile.name}
        </h1>
        <p className="mt-4 text-2xl sm:text-3xl">
          <span className="text-accent">{profile.title}</span>
          <span className="block text-muted">{profile.headline}</span>
        </p>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty">
          {profile.intro}
        </p>
        <p className="mt-3 max-w-xl text-muted">
          {studies.degree}, {studies.school} ({studies.status.toLowerCase()})
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href={cvPath} variant="primary" download>
            {ui.downloadCv}
          </ButtonLink>
          <ButtonLink href={`/${locale}/projects`} variant="secondary">
            {ui.viewProjects}
          </ButtonLink>
        </div>
      </section>

      {featured.length > 0 && (
        <Section title={ui.selectedWork}>
          <ProjectGrid>
            {featured.map((project) => (
              <li key={project.slug}>
                <ProjectCard
                  project={project}
                  locale={locale}
                  headingLevel={3}
                />
              </li>
            ))}
          </ProjectGrid>
        </Section>
      )}

      <div className="grid gap-14 sm:grid-cols-2">
        <Section title={ui.experience}>
          {jobs.map((job) => (
            <p key={job.company + job.from}>
              {job.role}, {job.company}
              <span className="block text-muted">
                {job.from} – {job.to}
              </span>
            </p>
          ))}
          <p className="mt-4">
            <TextLink href={`/${locale}/experience`}>
              {ui.experienceLink}
            </TextLink>
          </p>
        </Section>
        <Section title={ui.studies}>
          <p>
            {studies.degree}
            <span className="block text-muted">{studies.school}</span>
          </p>
          <p className="mt-4">
            <TextLink href={`/${locale}/studies`}>{ui.studiesLink}</TextLink>
          </p>
        </Section>
      </div>

      <Section title={ui.contact}>
        <ContactLinks locale={locale} />
      </Section>
    </div>
  );
}
