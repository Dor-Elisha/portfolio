import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./i18n";

/** Narrows the raw [locale] route param, or renders the 404 page. */
export async function localeFrom(
  params: Promise<{ locale: string }>,
): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return locale;
}
