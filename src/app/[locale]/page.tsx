import { Certifications } from "@/components/Certifications";
import { FeaturedProject } from "@/components/FeaturedProject";
import { Hero } from "@/components/Hero";
import { KeyResults } from "@/components/KeyResults";
import { SkillRows } from "@/components/SkillRows";
import { ToolList } from "@/components/ToolList";
import { Band } from "@/components/ui/Band";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { TextLink } from "@/components/ui/TextLink";
import { getExperience, getProfile, getProjects, getStudies } from "@/lib/content";
import { localeFrom } from "@/lib/params";
import { cvPath } from "@/lib/site";
import { getUi } from "@/lib/ui";

const trustifiTools = new Set(["email-analyzer", "mx-resolver", "spf-record-checker"]);

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const locale = await localeFrom(params);
  const { home: ui, contact, experience, studies: studiesUi } = getUi(locale);
  const { email, linkedin, github } = getProfile(locale);
  const studies = getStudies(locale);
  const { jobs, skills } = getExperience(locale);
  const projects = getProjects(locale);
  const featured = projects.find(({ slug }) => slug === "targem");
  const tools = projects.filter(({ slug }) => trustifiTools.has(slug));

  return (
    <div data-full-bleed>
      <Hero locale={locale} />

      <Band
        id="experience"
        title={ui.experience}
        slab="top-start"
        className="pt-13 pb-15 md:pt-14 md:pb-22"
      >
        {jobs.map((job) => (
          <KeyResults
            key={job.company + job.from}
            job={job}
            highlights={ui.experienceHighlights}
          />
        ))}
        <p className="band-main mt-5">
          <TextLink href={`/${locale}/experience`}>{ui.experienceLink}</TextLink>
        </p>
      </Band>

      <Band id="projects" title={ui.selectedWork} layout="stack">
        {featured && <FeaturedProject project={featured} locale={locale} />}
        {tools.length > 0 && (
          <>
            <h3
              id="trustifi-projects"
              className="mt-14 text-[1.375rem] font-semibold md:mt-20"
            >
              {ui.publicTools}
            </h3>
            <ToolList projects={tools} locale={locale} labelledBy="trustifi-projects" />
          </>
        )}
      </Band>

      <Band id="skills" title={experience.skills} slab="bottom-end">
        <div className="band-main mt-5 md:mt-0">
          <SkillRows groups={skills} />
        </div>
      </Band>

      <Band id="education" title={ui.education}>
        <div className="band-main mt-5 grid gap-x-10 gap-y-5 md:mt-0 md:grid-cols-2">
          <div>
            <h3 className="text-[1.1875rem] leading-[1.4] font-semibold tracking-normal">
              {studies.degree}
            </h3>
            <p className="text-muted">{studies.school}</p>
            <p className="text-muted">
              {studiesUi.since} {studies.since} · {studies.status}
            </p>
          </div>
          {studies.certifications.length > 0 && (
            <Certifications items={studies.certifications} prominent />
          )}
          <p className="col-span-full">
            <TextLink href={`/${locale}/studies`}>{ui.transcript}</TextLink>
          </p>
        </div>
      </Band>

      <Band id="contact" title={ui.contact} slab="top-start">
        <div className="band-main mt-5 md:mt-0">
          <p className="max-w-[60ch] text-lg leading-[1.6] md:text-xl md:leading-[1.6]">
            {ui.aboutSummary}
          </p>
          <p className="mt-7 text-[clamp(1.3125rem,2.7vw,2.125rem)] font-medium tracking-[-0.02em]">
            <a
              href={`mailto:${email}`}
              className="inline-flex min-h-11 items-center press-link underline decoration-current/45 decoration-1 underline-offset-[0.3em] transition-colors duration-200 hover:decoration-current"
            >
              {email}
            </a>
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5.5 gap-y-1.5 md:mt-7 xl:gap-x-7">
            <ButtonLink href={cvPath} download>{ui.downloadCv}</ButtonLink>
            <ExternalLink href={linkedin} locale={locale}>{contact.linkedin}</ExternalLink>
            <ExternalLink href={github} locale={locale}>{contact.github}</ExternalLink>
            <TextLink href={`/${locale}/about`}>{ui.aboutLink}</TextLink>
          </div>
        </div>
      </Band>
    </div>
  );
}
