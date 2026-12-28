export function ProjectGrid({ children }: { children: React.ReactNode }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{children}</ul>
  );
}
