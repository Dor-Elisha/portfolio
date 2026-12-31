"use client";

import { useMemo } from "react";
import { useCurrentSection } from "@/lib/useCurrentSection";
import { MobileNavigation } from "./MobileNavigation";

type Props = {
  label: string;
  buttonLabel: string;
  links: readonly { id: string; href: string; label: string }[];
  children: React.ReactNode;
};

export function SectionLinks({ label, buttonLabel, links, children }: Props) {
  const ids = useMemo(() => links.map(link => link.id), [links]);
  const { current, choose } = useCurrentSection(ids);
  const items = links.map(link => ({
    ...link,
    active: current === link.id || undefined,
    onSelect(event: React.MouseEvent<HTMLAnchorElement>) {
      if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) choose(link.id);
    },
  }));

  return (
    <>
      <nav aria-label={label} className="hidden gap-x-8 text-base md:flex">
        {items.map(link => (
          <a
            key={link.href}
            href={link.href}
            aria-current={link.active}
            onClick={link.onSelect}
            className="press-link inline-flex min-h-11 items-center text-muted transition-colors duration-200 hover:text-ink aria-current:text-ink aria-current:underline aria-current:decoration-accent aria-current:decoration-2 aria-current:underline-offset-8"
          >
            {link.label}
          </a>
        ))}
      </nav>
      {children}
      <MobileNavigation label={label} buttonLabel={buttonLabel} links={items} />
    </>
  );
}
