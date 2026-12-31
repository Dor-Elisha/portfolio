import Image from "next/image";
import { getProfile } from "@/lib/content";
import { splitPhrase } from "@/lib/highlights";
import type { Locale } from "@/lib/i18n";
import { cvPath } from "@/lib/site";
import { getUi } from "@/lib/ui";
import { ButtonLink } from "./ui/ButtonLink";
import { ExternalLink } from "./ui/ExternalLink";

/** The homepage opening: who Dor is, and the way to his CV. */
export function Hero({ locale }: { locale: Locale }) {
  const { home: ui, contact } = getUi(locale);
  const { name, title, headline, intro, photo, linkedin, github } = getProfile(locale);
  const years = splitPhrase(headline, ui.headlineHighlight);

  return (
    <section
      aria-labelledby="intro-title"
      className="page-container grid grid-cols-[minmax(0,1fr)_auto] gap-x-4 pt-9 pb-12 md:grid-cols-[minmax(0,1fr)_16.5rem] md:grid-rows-[auto_auto_1fr] md:gap-x-12 md:py-14 xl:grid-cols-[minmax(0,1fr)_19rem] xl:gap-x-22"
    >
      <h1
        id="intro-title"
        className="-ms-[0.04em] self-end text-[clamp(2.875rem,14vw,4.5rem)] leading-none font-medium tracking-[-0.035em] md:text-[clamp(3.25rem,6vw,5.25rem)]"
      >
        {name}
      </h1>
      {photo && (
        <div className="relative h-[min(42.5vw,14.0625rem)] w-[min(34vw,11.25rem)] overflow-hidden rounded rounded-se-[3.25rem] md:col-start-2 md:row-span-3 md:row-start-1 md:h-[20.625rem] md:w-[16.5rem] md:rounded-se-[7rem] xl:h-[23.75rem] xl:w-[19rem]">
          <Image
            src={photo}
            alt={name}
            fill
            loading="eager"
            sizes="(min-width: 69rem) 380px, (min-width: 54rem) 330px, 43vw"
            className="object-cover object-[47%_0]"
          />
        </div>
      )}
      <div className="col-span-full mt-6 text-[1.375rem] leading-[1.35] tracking-[-0.012em] md:col-span-1 md:mt-5.5 md:text-[1.6875rem]">
        <p className="font-semibold">{title}</p>
        <p className="text-muted">
          {years ? (
            <>
              {years.before}
              <strong className="font-semibold text-figure">{years.phrase}</strong>
              {years.after}
            </>
          ) : (
            headline
          )}
        </p>
      </div>
      <div className="col-span-full md:col-span-1">
        <p className="mt-3.5 max-w-[58ch] text-[1.0625rem] text-muted md:mt-5.5 md:text-lg md:leading-[1.6]">
          {intro}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-x-5.5 gap-y-1.5 md:mt-7 xl:gap-x-7">
          <div className="max-md:w-full max-md:*:w-full">
            <ButtonLink href={cvPath} download>
              {ui.downloadCv}
            </ButtonLink>
          </div>
          <a href="#projects" className="site-link">
            {ui.viewProjects}
          </a>
          <ExternalLink href={linkedin} locale={locale}>{contact.linkedin}</ExternalLink>
          <ExternalLink href={github} locale={locale}>{contact.github}</ExternalLink>
        </div>
      </div>
    </section>
  );
}
