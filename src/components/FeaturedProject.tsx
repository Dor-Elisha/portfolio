import Image from "next/image";
import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { ExternalLink } from "./ui/ExternalLink";
import { TextLink } from "./ui/TextLink";

export function FeaturedProject({ project, locale }: { project: Project; locale: Locale }) {
  const { home, contact } = getUi(locale);
  const image = project.images?.[0];
  const { live, github } = project.links ?? {};

  return (
    <article className="mt-6 grid items-center gap-6 md:mt-10 md:grid-cols-[7fr_5fr] md:gap-14">
      {image && (
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 75rem) 621px, (min-width: 54rem) 52vw, 90vw"
          className="h-auto w-full rounded rounded-es-[3.5rem] border border-edge"
        />
      )}
      <div className="min-w-0">
        <div className="flex flex-wrap items-baseline gap-x-4">
          <h3 className="text-[clamp(2.25rem,3.6vw,3.125rem)] leading-[1.1] font-medium">
            {project.title}
          </h3>
          <p className="text-muted">{home.featuredProject}</p>
        </div>
        <p className="mt-3.5 text-[1.1875rem]">{project.summary}</p>
        <p className="mt-3.5 text-base text-muted">{project.tech.join(", ")}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-7 gap-y-1.5">
          {live && <ExternalLink href={live} locale={locale}>{home.liveDemo}</ExternalLink>}
          {github && <ExternalLink href={github} locale={locale}>{contact.github}</ExternalLink>}
          <TextLink href={`/${locale}/projects/${project.slug}`}>{home.caseStudy}</TextLink>
        </div>
      </div>
    </article>
  );
}