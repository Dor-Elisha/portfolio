"use client";

import { useState } from "react";
import { filterByTag } from "@/lib/filter";
import { ProjectGrid } from "./ProjectGrid";

type ProjectFilterProps = {
  tags: string[];
  items: { id: string; tags: string[]; card: React.ReactNode }[];
  labels: { group: string; all: string };
};

export function ProjectFilter({ tags, items, labels }: ProjectFilterProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const visible = filterByTag(items, selected);
  const options = [
    { label: labels.all, value: null },
    ...tags.map((tag) => ({ label: tag, value: tag })),
  ];

  return (
    <>
      <div
        role="group"
        aria-label={labels.group}
        className="mb-8 flex flex-wrap gap-2"
      >
        {options.map(({ label, value }) => (
          <button
            key={label}
            type="button"
            aria-pressed={selected === value}
            onClick={() => setSelected(value)}
            className="min-h-11 cursor-pointer rounded-full border border-line px-4 py-2 text-sm transition-colors hover:border-accent aria-pressed:border-accent aria-pressed:bg-accent aria-pressed:text-on-accent"
          >
            {label}
          </button>
        ))}
      </div>
      <ProjectGrid>
        {visible.map((item) => (
          <li key={item.id}>{item.card}</li>
        ))}
      </ProjectGrid>
    </>
  );
}
