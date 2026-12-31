export type Highlight = { figure: string; phrase: string };

type SplitText = { before: string; phrase: string; after: string };

export type Result = { figure: string } & SplitText;

/** Splits a text around a phrase, or returns null when the phrase is missing. */
export function splitPhrase(text: string, phrase: string): SplitText | null {
  const start = text.indexOf(phrase);
  if (start === -1) return null;
  return {
    before: text.slice(0, start),
    phrase,
    after: text.slice(start + phrase.length),
  };
}

/**
 * Separates the bullets that state a highlighted result from the other duties.
 * A bullet without a matching highlight stays, unchanged, among the duties.
 */
export function splitResults(
  bullets: readonly string[],
  highlights: readonly Highlight[],
): { results: Result[]; rest: string[] } {
  const results: Result[] = [];
  const rest: string[] = [];

  for (const bullet of bullets) {
    const match = highlights.find(({ phrase }) => bullet.includes(phrase));
    const split = match && splitPhrase(bullet, match.phrase);
    if (split) results.push({ figure: match.figure, ...split });
    else rest.push(bullet);
  }

  return { results, rest };
}
