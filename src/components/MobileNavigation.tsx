"use client";

import { useEffect, useId, useRef, useState } from "react";

type MobileNavigationProps = {
  label: string;
  buttonLabel: string;
  links: readonly { href: string; label: string }[];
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
        className="-me-3 grid size-11 shrink-0 cursor-pointer place-items-center rounded text-muted transition-colors duration-200 hover:bg-surface hover:text-ink md:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
          <path d={expanded ? "M6 6l12 12M18 6 6 18" : "M4 6h16M4 12h16M4 18h16"} />
        </svg>
      </button>
      <nav
        id={menuId}
        aria-label={label}
        hidden={!expanded}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-(--spacing(15)))] overflow-y-auto overscroll-contain border-y border-line bg-canvas px-5 py-2 md:hidden"
      >
        <ul className="text-lg">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setExpanded(false)}
                className="flex min-h-12 items-center"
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