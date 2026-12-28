type SectionProps = {
  title: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({
  title,
  className = "",
  children,
}: SectionProps) {
  return (
    <section className={className}>
      <h2 className="text-xl font-semibold">{title}</h2>
      <div className="mt-4">{children}</div>
    </section>
  );
}
