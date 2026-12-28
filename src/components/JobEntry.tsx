import type { Job } from "@/lib/content";

type JobEntryProps = { job: Job; headingLevel: 2 | 3 };

export function JobEntry({ job, headingLevel }: JobEntryProps) {
  const Heading = `h${headingLevel}` as const;

  return (
    <article>
      <div className="flex flex-wrap items-baseline justify-between gap-x-6">
        <Heading className="text-xl font-semibold">
          {job.role}, {job.company}
        </Heading>
        <p className="text-muted">
          {job.from} – {job.to}
        </p>
      </div>
      <p className="mt-2 max-w-2xl text-pretty text-muted">{job.summary}</p>
      <ul className="mt-5 max-w-3xl list-disc space-y-3 ps-5 leading-relaxed print:space-y-1.5 print:leading-normal marker:text-accent">
        {job.bullets.map((bullet) => (
          <li key={bullet}>{bullet}</li>
        ))}
      </ul>
    </article>
  );
}
