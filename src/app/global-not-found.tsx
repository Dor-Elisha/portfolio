import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { defaultLocale, dirFor } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { plex, redHat } from "./fonts";
import "./globals.css";

const ui = getUi(defaultLocale);

export const metadata: Metadata = {
  title: `${ui.notFound.title} · ${ui.siteName}`,
};

export default function GlobalNotFound() {
  return (
    <html
      lang={defaultLocale}
      dir={dirFor(defaultLocale)}
      className={`${redHat.variable} ${plex.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <ThemeProvider>
          <main className="page-container py-24">
            <h1 className="text-4xl font-semibold">{ui.notFound.title}</h1>
            <p className="mt-4 text-lg text-muted">{ui.notFound.body}</p>
            {/* A full page load: this document sits outside the app's layout. */}
            <a href={`/${defaultLocale}`} className="site-link mt-8 print:underline">
              {ui.notFound.home}
            </a>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
