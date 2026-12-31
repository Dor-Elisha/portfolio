import { expect, test } from "vitest";
import { getExperience, getProfile } from "./content";
import { splitPhrase, splitResults } from "./highlights";
import { getUi } from "./ui";

const bullets = getExperience("en").jobs.flatMap((job) => job.bullets);
const highlights = getUi("en").home.experienceHighlights;

test("finds all three results in the current content", () => {
  const { results } = splitResults(bullets, highlights);
  expect(results.map(({ figure }) => figure)).toEqual(["20+", "65%", "45%"]);
});

test("keeps every bullet word for word", () => {
  const { results, rest } = splitResults(bullets, highlights);
  const sentences = results.map(({ before, phrase, after }) => before + phrase + after);
  expect([...sentences, ...rest].toSorted()).toEqual([...bullets].toSorted());
});

test("keeps a bullet whose highlight no longer matches", () => {
  const reworded = "Shipped many features.";
  const { results, rest } = splitResults([reworded, "Cut costs by 5%."], [
    { figure: "20+", phrase: "20+ features" },
    { figure: "5%", phrase: "by 5%" },
  ]);
  expect(results).toEqual([
    { figure: "5%", before: "Cut costs ", phrase: "by 5%", after: "." },
  ]);
  expect(rest).toEqual([reworded]);
});

test("every phrase contains its figure", () => {
  for (const { figure, phrase } of highlights) {
    expect(phrase).toContain(figure);
  }
});

test("the headline still contains its highlight", () => {
  const { headline } = getProfile("en");
  const split = splitPhrase(headline, getUi("en").home.headlineHighlight);
  expect(split).toEqual({ before: "", phrase: "4 years", after: " building SaaS products" });
});

test("a missing phrase leaves the text whole", () => {
  expect(splitPhrase("Five years", "4 years")).toBeNull();
});
