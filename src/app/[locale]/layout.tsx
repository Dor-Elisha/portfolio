import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { dirFor, locales } from "@/lib/i18n";
import { localeFrom } from "@/lib/params";
import { getUi } from "@/lib/ui";
import { plex } from "../fonts";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const ui = getUi(await localeFrom(params));
  return {
    title: { default: ui.siteName, template: `%s · ${ui.siteName}` },
    description: ui.siteDescription,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const locale = await localeFrom(params);
  const ui = getUi(locale);

  return (
    // next-themes sets the class before hydration, hence the suppression.
    <html
      lang={locale}
      dir={dirFor(locale)}
      className={plex.variable}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-10 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
          >
            {ui.skipToContent}
          </a>
          <Header locale={locale} />
          <main id="main" className="mx-auto max-w-5xl px-5 py-14 sm:px-8 sm:py-20 print:p-0">
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
