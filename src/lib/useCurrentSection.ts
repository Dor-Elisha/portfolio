import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

export function useCurrentSection(ids: readonly string[]) {
  const pathname = usePathname();
  const [current, setCurrent] = useState<string | null>(null);
  const chosen = useRef<string | null>(null);

  function choose(id: string) {
    if (!document.getElementById(id)) return;
    chosen.current = id;
    setCurrent(id);
  }

  useEffect(() => {
    // The header survives client navigation; only the overview has these headings.
    const headings = ids.flatMap(id => document.getElementById(id) ?? []);
    let frame = 0;
    function measure() {
      frame = 0;
      if (chosen.current) return;
      const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 1;
      const heading = atEnd ? headings.at(-1) : headings.findLast(
        el => el.getBoundingClientRect().top <= innerHeight * 0.4,
      );
      setCurrent(scrollY > 0 ? heading?.id ?? null : null);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(measure);
    }
    // Multiple anchors may share the last scroll position. Keep the explicit
    // destination until the visitor resumes navigating the page.
    function followHash() {
      const id = location.hash.slice(1);
      chosen.current = headings.some(el => el.id === id) ? id : null;
      if (chosen.current) setCurrent(chosen.current);
      else schedule();
    }
    function release(event: Event) {
      if (!chosen.current) return;
      if (event.target instanceof Element && event.target.closest("header")) {
        // Scrolling over the sticky header moves the page, except inside the menu.
        const scrolling = event.type === "wheel" || event.type === "touchmove";
        if (!scrolling || event.target.closest("[data-menu-panel]")) return;
      }
      chosen.current = null;
      schedule();
    }

    followHash();
    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    if (headings.length) {
      window.addEventListener("hashchange", followHash, options);
      window.addEventListener("scroll", schedule, options);
      window.addEventListener("resize", schedule, options);
      for (const type of ["wheel", "touchmove", "keydown", "pointerdown"]) {
        window.addEventListener(type, release, options);
      }
    }
    return () => {
      controller.abort();
      cancelAnimationFrame(frame);
    };
  }, [ids, pathname]);

  return { current, choose };
}
