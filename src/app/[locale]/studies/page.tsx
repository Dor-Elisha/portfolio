import type { Metadata } from "next";
import { Certifications } from "@/components/Certifications";
import { Courses } from "@/components/Courses";
import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { getStudies } from "@/lib/content";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

type Props = PageProps<"/[locale]/studies">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getUi(await localeFrom(params)).studies.title };
}

export default async function StudiesPage({ params }: Props) {
  const locale = await localeFrom(params);
  const ui = getUi(locale).studies;
  const {
    degree,
    school,
    since,
    status,
    courses,
    average,
    certifications,
  } = getStudies(locale);

  return (
    <>
      <PageHeader title={ui.title} />
      <div className="space-y-16">
        <Section title={degree}>
          <p>{school}</p>
          <p className="text-muted">
            {ui.since} {since}. {status}.
          </p>
        </Section>
        <Courses courses={courses} average={average} locale={locale} />
        {certifications.length > 0 && (
          <Section title={ui.certifications}>
            <Certifications items={certifications} />
          </Section>
        )}
      </div>
    </>
  );
}
