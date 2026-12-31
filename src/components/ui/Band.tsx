type BandProps = {
  id: string;
  title: string;
  /** Which corner is rounded. Without it the band sits on the plain ground. */
  slab?: "top-start" | "bottom-end";
  /** "split" puts the title in columns 1-4; children place themselves on the same grid. */
  layout?: "split" | "stack";
  className?: string;
  children: React.ReactNode;
};

const slabs = { "top-start": "slab-top-start", "bottom-end": "slab-bottom-end" };

/** A homepage section that spans the screen. Links to its id move focus to the title. */
export function Band({
  id,
  title,
  slab,
  layout = "split",
  className = "",
  children,
}: BandProps) {
  const split = layout === "split";

  return (
    <section
      aria-labelledby={id}
      className={`py-16 md:py-26 ${slab ? slabs[slab] : ""} ${className}`}
    >
      <div
        className={`page-container ${split ? "grid grid-cols-12 md:gap-x-6" : ""}`}
      >
        <h2
          id={id}
          tabIndex={-1}
          className={`text-[clamp(1.875rem,3vw,2.625rem)] leading-[1.12] font-medium ${split ? "col-span-full md:col-span-4" : ""}`}
        >
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
