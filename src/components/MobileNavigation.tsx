"use client";

import { useEffect, useId, useRef, useState } from "react";

type MobileNavigationProps = {
  label: string;
  buttonLabel: string;
  links: readonly {
    href: string;
    label: string;
    active?: boolean;
    onSelect: React.MouseEventHandler<HTMLAnchorElement>;
  }[];
};

export function MobileNavigation({ label, buttonLabel, links }: MobileNavigationProps) {
  const [expanded, setExpanded] = useState(false);
  const menuId = useId();
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!expanded) return;

    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.defaultPrevented) return;
      setExpanded(false);
      trigger.current?.focus();
    }

    // The open menu covers the page, so close it once focus moves outside the header.
    const header = trigger.current?.closest("header");
    function onFocusIn(event: FocusEvent) {
      if (event.target instanceof Node && !header?.contains(event.target)) setExpanded(false);
    }

    // Same width as the `md` breakpoint in globals.css.
    const desktop = window.matchMedia("(min-width: 54rem)");
    function onBreakpoint(event: MediaQueryListEvent) {
      if (event.matches) setExpanded(false);
    }

    document.addEventListener("keydown", onEscape);
    document.addEventListener("focusin", onFocusIn);
    desktop.addEventListener("change", onBreakpoint);
    return () => {
      document.removeEventListener("keydown", onEscape);
      document.removeEventListener("focusin", onFocusIn);
      desktop.removeEventListener("change", onBreakpoint);
    };
  }, [expanded]);

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-label={buttonLabel}
        aria-expanded={expanded}
        aria-controls={menuId}
        onClick={() => setExpanded((current) => !current)}
        className="-me-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded text-muted control-fill aria-expanded:bg-surface aria-expanded:text-ink md:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 *:origin-center motion-safe:*:transition-[rotate,translate,opacity] motion-safe:*:duration-200" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d="M4 12h16" className={expanded ? "rotate-45" : "-translate-y-1/4"} />
          <path d="M4 12h16" className={expanded ? "opacity-0" : undefined} />
          <path d="M4 12h16" className={expanded ? "-rotate-45" : "translate-y-1/4"} />
        </svg>
      </button>
      <nav
        data-menu-panel
        id={menuId}
        aria-label={label}
        hidden={!expanded}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-(--spacing(15)))] overflow-y-auto overscroll-contain border-y border-line bg-canvas py-2 transition-opacity duration-150 starting:opacity-0 md:hidden"
      >
        <ul className="text-lg">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-current={link.active}
                onClick={(event) => {
                  link.onSelect(event);
                  setExpanded(false);
                }}
                className="control-fill flex min-h-12 items-center px-5 aria-current:border-s-2 aria-current:border-accent aria-current:ps-[calc(1.25rem-2px)] focus-visible:-outline-offset-4"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}