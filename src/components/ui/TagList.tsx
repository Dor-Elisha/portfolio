export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2 text-sm">
      {items.map((item) => (
        <li key={item} className="rounded bg-surface px-2.5 py-1 text-muted">
          {item}
        </li>
      ))}
    </ul>
  );
}
