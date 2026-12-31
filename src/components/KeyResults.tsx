import type { Job } from "@/lib/content";
import { splitResults, type Highlight } from "@/lib/highlights";
import { ResultRule } from "./ResultRule";

type KeyResultsProps = { job: Job; highlights: readonly Highlight[] };

/** A job led by its results. Sits on the grid of a split Band. */
export function KeyResults({ job, highlights }: KeyResultsProps) {
  const { results, rest } = splitResults(job.bullets, highlights);

  return (
    <>
      {/* Only the first job follows the band's title; later ones need room above. */}
      <div className="band-main mt-5 md:mt-0 [:not(h2)+&]:mt-14 md:[:not(h2)+&]:mt-20">
        <h3 className="text-[1.375rem] leading-[1.3] font-semibold md:text-[1.5625rem]">
          {job.role}, {job.company}
        </h3>
        <p className="font-medium md:text-[1.1875rem]">
          {job.from} – {job.to}
        </p>
        <p className="mt-2.5 max-w-[68ch] text-muted">{job.summary}</p>
      </div>
      {results.length > 0 && (
        <ul className="col-span-full mt-8 md:mt-9">
          {results.map(({ figure, before, phrase, after }) => (
            <li
              key={phrase}
              className="relative border-t border-line pt-5.5 pb-6.5 md:grid md:grid-cols-12 md:items-center md:gap-x-6 md:py-6.5"
            >
              <ResultRule />
              {/* The sentence repeats the figure, so screen readers skip this one. */}
              <span
                aria-hidden="true"
                className="block text-[3.75rem] leading-none tracking-[-0.035em] text-figure lining-nums tabular-nums md:col-span-4 md:text-[clamp(4rem,6.4vw,5.5rem)]"
              >
                {figure}
              </span>
              <p className="mt-2.5 max-w-[66ch] text-[1.0625rem] leading-[1.58] text-muted md:col-span-8 md:mt-0 md:text-[1.1875rem]">
                {before}
                <strong className="font-semibold text-ink">{phrase}</strong>
                {after}
              </p>
            </li>
          ))}
        </ul>
      )}
      {rest.length > 0 && (
        <ul className="band-main grid gap-x-10 gap-y-4.5 border-t border-line pt-8 text-base text-muted md:grid-cols-2 md:gap-y-7">
          {rest.map((duty) => (
            <li key={duty}>{duty}</li>
          ))}
        </ul>
      )}
    </>
  );
}
