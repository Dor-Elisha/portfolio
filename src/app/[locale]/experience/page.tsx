import type { Metadata } from "next";
import { JobEntry } from "@/components/JobEntry";
import { SkillGroups } from "@/components/SkillGroups";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getExperience } from "@/lib/content";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

type Props = PageProps<"/[locale]/experience">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getUi(await localeFrom(params)).experience.title };
}

export default async function ExperiencePage({ params }: Props) {
  const locale = await localeFrom(params);
  const ui = getUi(locale).experience;
  const { jobs, skills } = getExperience(locale);

  return (
    <>
      <PageHeader title={ui.title} intro={ui.intro} />
      <div className="space-y-16">
        {jobs.map((job) => (
          <JobEntry
            key={job.company + job.from}
            job={job}
            headingLevel={2}
          />
        ))}
        <Section title={ui.skills}>
          <SkillGroups groups={skills} />
        </Section>
      </div>
    </>
  );
}
