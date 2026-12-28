import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProfile } from "@/lib/content";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

type Props = PageProps<"/[locale]/about">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getUi(await localeFrom(params)).about.title };
}

export default async function AboutPage({ params }: Props) {
  const locale = await localeFrom(params);
  const { name, about, photo } = getProfile(locale);

  return (
    <>
      <PageHeader title={getUi(locale).about.title} />
      <div className="flex flex-col gap-10 sm:flex-row-reverse sm:justify-end sm:gap-14">
        {photo && (
          <div className="relative size-48 shrink-0 overflow-hidden rounded-lg sm:size-64">
            <Image src={photo} alt={name} fill sizes="16rem" className="object-cover" />
          </div>
        )}
        <div className="max-w-2xl space-y-5 text-lg leading-relaxed text-pretty">
          {about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </>
  );
}
