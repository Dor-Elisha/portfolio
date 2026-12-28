type PageHeaderProps = { title: string; intro?: string };

export function PageHeader({ title, intro }: PageHeaderProps) {
  return (
    <header className="mb-12 max-w-2xl">
      <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">
        {title}
      </h1>
      {intro && <p className="mt-4 text-lg text-pretty text-muted">{intro}</p>}
    </header>
  );
}
