import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { ThemeProvider } from "@/components/ThemeProvider";
import { getProfile } from "@/lib/content";
import { dirFor, locales } from "@/lib/i18n";
import { localeFrom } from "@/lib/params";
import { shareImageSize, siteUrl } from "@/lib/site";
import { getUi } from "@/lib/ui";
import { plex, redHat } from "../fonts";
import "../globals.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const locale = await localeFrom(params);
  const ui = getUi(locale);
  const { name, title, headline } = getProfile(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: ui.siteName, template: `%s · ${ui.siteName}` },
    description: ui.siteDescription,
    // "./" is the current page. Titles and descriptions follow each page's own.
    alternates: { canonical: "./" },
    openGraph: {
      type: "website",
      url: "./",
      siteName: ui.siteName,
      images: {
        url: `/${locale}/share.png`,
        alt: `${name}, ${title}. ${headline}.`,
        type: "image/png",
        ...shareImageSize,
      },
    },
    twitter: { card: "summary_large_image" },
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
      className={`${redHat.variable} ${plex.variable}`}
      suppressHydrationWarning
    >
      <body id="top" className="min-h-dvh antialiased">
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-20 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-on-accent"
          >
            {ui.skipToContent}
          </a>
          <Header locale={locale} />
          {/* A page marked data-full-bleed sets its own width and spacing. */}
          <main
            id="main"
            tabIndex={-1}
            className="page-container py-14 sm:py-20 not-print:has-[[data-full-bleed]]:max-w-none not-print:has-[[data-full-bleed]]:p-0 print:p-0"
          >
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
