import type { Studies } from "@/lib/content";

type CertificationsProps = {
  items: Studies["certifications"];
  /** Shows the names at the size of an item title. */
  prominent?: boolean;
};

export function Certifications({ items, prominent = false }: CertificationsProps) {
  return (
    <ul className="max-w-2xl space-y-4">
      {items.map((item) => (
        <li key={item.name}>
          <p className={prominent ? "text-[1.1875rem] leading-[1.4] font-semibold" : "font-medium"}>
            {item.name}
          </p>
          <p className="mt-1 text-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
