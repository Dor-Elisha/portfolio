import { expect, test } from "vitest";
import { filterByTag } from "./filter";

const items = [
  { id: "a", tags: ["Web", "Work"] },
  { id: "b", tags: ["C", "University"] },
  { id: "c", tags: ["Web"] },
];

test("keeps only items that carry the tag, in order", () => {
  expect(filterByTag(items, "Web").map((item) => item.id)).toEqual(["a", "c"]);
  expect(filterByTag(items, "C").map((item) => item.id)).toEqual(["b"]);
});

test("keeps everything when no tag is selected", () => {
  expect(filterByTag(items, null)).toEqual(items);
});
