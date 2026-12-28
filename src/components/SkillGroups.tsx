import type { Experience } from "@/lib/content";

type SkillGroupsProps = { groups: Experience["skills"] };

export function SkillGroups({ groups }: SkillGroupsProps) {
  return (
    <dl className="grid gap-x-10 gap-y-5 sm:grid-cols-2">
      {groups.map(({ group, items }) => (
        <div key={group}>
          <dt className="font-medium">{group}</dt>
          <dd className="mt-1 text-muted">{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  );
}
