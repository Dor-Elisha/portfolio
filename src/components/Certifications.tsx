import type { Studies } from "@/lib/content";

type CertificationsProps = { items: Studies["certifications"] };

export function Certifications({ items }: CertificationsProps) {
  return (
    <ul className="max-w-2xl space-y-4">
      {items.map((item) => (
        <li key={item.name}>
          <p className="font-medium">{item.name}</p>
          <p className="mt-1 text-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
