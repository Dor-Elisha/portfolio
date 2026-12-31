import type { Metadata } from "next";
import { Certifications } from "@/components/Certifications";
import { JobEntry } from "@/components/JobEntry";
import { SkillGroups } from "@/components/SkillGroups";
import { Section } from "@/components/ui/Section";
import {
  getExperience,
  getProfile,
  getProjects,
  getStudies,
} from "@/lib/content";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

type Props = PageProps<"/[locale]/cv">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: getUi(await localeFrom(params)).cv.title,
    robots: { index: false },
  };
}

const withoutProtocol = (url: string) => url.replace("https://", "");

/** Source of the downloadable PDF. Run `npm run cv` after changing content. */
export default async function CvPage({ params }: Props) {
  const locale = await localeFrom(params);
  const ui = getUi(locale);
  const profile = getProfile(locale);
  const { jobs, skills } = getExperience(locale);
  const { degree, school, since, status, certifications } = getStudies(locale);
  const projects = getProjects(locale).filter((project) => project.featured);
  const contacts = [
    { href: `mailto:${profile.email}`, text: profile.email },
    { href: profile.linkedin, text: withoutProtocol(profile.linkedin) },
    { href: profile.github, text: withoutProtocol(profile.github) },
  ];

  return (
    <div className="space-y-8 print:space-y-6 print:text-[0.8125rem]">
      <header>
        <h1 className="text-4xl font-semibold tracking-tight">
          {profile.name}
        </h1>
        <p className="mt-1 text-xl text-accent">{profile.title}</p>
        <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-muted">
          {contacts.map(({ href, text }) => (
            <li key={href}>
              <a href={href}>{text}</a>
            </li>
          ))}
        </ul>
        <p className="mt-5 max-w-3xl leading-relaxed">{profile.cvSummary}</p>
      </header>

      <Section title={ui.experience.title}>
        {jobs.map((job) => (
          <JobEntry
            key={job.company + job.from}
            job={job}
            headingLevel={3}
          />
        ))}
      </Section>

      <Section title={ui.projects.title}>
        <ul className="space-y-3">
          {projects.map(({ slug, title, summary, cvDetails, links }) => (
            <li key={slug} className="break-inside-avoid">
              <p className="font-medium">{title}</p>
              <p className="text-muted">{summary}</p>
              {cvDetails && <p className="text-muted">{cvDetails}</p>}
              <p className="flex flex-wrap gap-x-6">
                {[links?.live, links?.github]
                  .filter((href) => href !== undefined)
                  .map((href) => (
                    <a key={href} href={href} className="text-accent">
                      {withoutProtocol(href)}
                    </a>
                  ))}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={ui.experience.skills} className="break-inside-avoid">
        <SkillGroups groups={skills} />
      </Section>

      <Section title={ui.studies.title} className="break-inside-avoid">
        <p className="font-medium">{degree}</p>
        <p className="mb-4 text-muted">
          {school}. {ui.studies.since} {since}. {status}.
        </p>
        <Certifications items={certifications} />
      </Section>
    </div>
  );
}
