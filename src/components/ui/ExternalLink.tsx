import type { Locale } from "@/lib/i18n";
import { getUi } from "@/lib/ui";

type ExternalLinkProps = {
  href: string;
  locale: Locale;
  className?: string;
  children: React.ReactNode;
};

/** A link that leaves the site, announced as such to screen readers. */
export function ExternalLink({
  href,
  locale,
  className = "",
  children,
}: ExternalLinkProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 font-medium text-accent underline-offset-4 hover:underline ${className}`}
    >
      {children}
      <svg
        aria-hidden="true"
        viewBox="0 0 12 12"
        className="size-3 rtl:-scale-x-100"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M3 9 9 3M4 3h5v5" />
      </svg>
      <span className="sr-only">({getUi(locale).links.newTab})</span>
    </a>
  );
}
