import type { Metadata } from "next";
import { ThemeProvider } from "@/components/ThemeProvider";
import { defaultLocale, dirFor } from "@/lib/i18n";
import { getUi } from "@/lib/ui";
import { plex } from "./fonts";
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
      className={plex.variable}
      suppressHydrationWarning
    >
      <body className="min-h-dvh antialiased">
        <ThemeProvider>
          <main className="mx-auto max-w-5xl px-5 py-24 sm:px-8">
            <h1 className="text-4xl font-semibold tracking-tight">
              {ui.notFound.title}
            </h1>
            <p className="mt-4 text-lg text-muted">{ui.notFound.body}</p>
            {/* A full page load: this document sits outside the app's layout. */}
            <a
              href={`/${defaultLocale}`}
              className="mt-8 inline-block font-medium text-accent underline underline-offset-4"
            >
              {ui.notFound.home}
            </a>
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
