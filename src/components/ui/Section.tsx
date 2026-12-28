type SectionProps = {
  title: string;
  intro?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({
  title,
  intro,
  className = "",
  children,
}: SectionProps) {
  return (
    <section className={className}>
      <h2 className="text-xl font-semibold">{title}</h2>
      {intro && <p className="mt-1 text-muted">{intro}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}
