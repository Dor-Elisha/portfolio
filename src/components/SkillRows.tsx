import type { Experience } from "@/lib/content";

type SkillRowsProps = { groups: Experience["skills"] };

export function SkillRows({ groups }: SkillRowsProps) {
  return (
    <dl className="divide-y divide-line">
      {groups.map(({ group, items }) => (
        <div
          key={group}
          className="grid gap-y-0.5 py-3.5 first:pt-1.5 md:grid-cols-[3fr_5fr] md:gap-x-6 md:py-4.5"
        >
          <dt className="font-semibold">{group}</dt>
          <dd className="text-muted">{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
