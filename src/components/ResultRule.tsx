"use client";

import { useEffect, useRef } from "react";

/**
 * The amber line above a result. The server renders it drawn, so it never
 * depends on JavaScript. Lines still below the screen draw once when reached.
 */
export function ResultRule() {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const rule = ref.current;
    const row = rule?.parentElement;
    if (!rule || !row) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (row.getBoundingClientRect().top < window.innerHeight) return;

    rule.dataset.state = "waiting";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        rule.dataset.state = "drawn";
        observer.disconnect();
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    observer.observe(row);
    return () => {
      observer.disconnect();
      delete rule.dataset.state;
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-result-rule
      className="absolute start-0 -top-px h-px w-24 origin-left bg-figure not-print:data-[state=waiting]:[transform:scaleX(0)] data-[state=drawn]:[transition:transform_900ms_cubic-bezier(0.16,1,0.3,1)] md:w-[calc(100%/3-1rem)] rtl:origin-right"
    />
  );
}
