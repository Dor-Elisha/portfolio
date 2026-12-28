import type { Job } from "@/lib/content";

export function JobEntry({ job }: { job: Job }) {
  return (
    <article>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <h2 className="text-xl font-semibold">
          {job.role}, {job.company}
        </h2>
        <p className="text-muted">
          {job.from} – {job.to}
        </p>
      </div>
      <p className="mt-2 max-w-2xl text-pretty text-muted">{job.summary}</p>
      <ul className="mt-5 max-w-3xl list-disc space-y-3 ps-5 leading-relaxed marker:text-accent">
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}
