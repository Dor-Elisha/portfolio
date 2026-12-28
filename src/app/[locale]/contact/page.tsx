import type { Metadata } from "next";
import { ContactLinks } from "@/components/ContactLinks";
import { PageHeader } from "@/components/ui/PageHeader";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";

type Props = PageProps<"/[locale]/contact">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: getUi(await localeFrom(params)).contact.title };
}

export default async function ContactPage({ params }: Props) {
  const locale = await localeFrom(params);
  const ui = getUi(locale).contact;

  return (
    <>
      <PageHeader title={ui.title} intro={ui.intro} />
      <ContactLinks locale={locale} />
    </>
  );
}
