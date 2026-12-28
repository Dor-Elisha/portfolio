import { getProfile } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { ExternalLink } from "./ui/ExternalLink";

export function ContactLinks({ locale }: { locale: Locale }) {
  const { email, linkedin, github } = getProfile(locale);
  const ui = getUi(locale).contact;

  return (
    <ul className="flex flex-wrap gap-x-8 gap-y-3 text-lg">
      <li>
        <a
          href={`mailto:${email}`}
          className="font-medium text-accent underline-offset-4 hover:underline"
        >
          {ui.email}
        </a>
      </li>
      <li>
        <ExternalLink href={linkedin} locale={locale}>
          {ui.linkedin}
        </ExternalLink>
      </li>
      <li>
        <ExternalLink href={github} locale={locale}>
          {ui.github}
        </ExternalLink>
      </li>
    </ul>
  );
}
