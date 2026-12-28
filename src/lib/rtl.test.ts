import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { expect, test } from "vitest";

const physicalClass =
  /(?<![\w-])-?(ml|mr|pl|pr|left|right)-[\w[]|\btext-(left|right)\b/;

// Logical classes (ms-, pe-, text-start) flip by themselves in a Hebrew locale.
test("styles use logical directions only", () => {
  const src = path.join(process.cwd(), "src");
  const offenders = readdirSync(src, { recursive: true, encoding: "utf8" })
    .filter((file) => /\.(tsx|css)$/.test(file))
    .filter((file) =>
      physicalClass.test(readFileSync(path.join(src, file), "utf8")),
    );
  expect(offenders).toEqual([]);
});

test("the pattern catches physical classes", () => {
  for (const name of ["ml-4", "-mr-2", "pl-[3px]", "left-0", "text-right"]) {
    expect(`class="${name}"`).toMatch(physicalClass);
  }
  expect('class="ms-4 text-start"').not.toMatch(physicalClass);
});
