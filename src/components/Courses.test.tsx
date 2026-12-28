import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import { Courses } from "./Courses";

test("renders nothing without courses", () => {
  expect(renderToStaticMarkup(<Courses courses={[]} locale="en" />)).toBe("");
});

test("lists each course with its grade", () => {
  const html = renderToStaticMarkup(
    <Courses
      locale="en"
      courses={[
        { name: "Algorithms", grade: 90 },
        { name: "Calculus", grade: 85 },
      ]}
    />,
  );
  expect(html).toContain("Courses");
  expect(html).toMatch(/Algorithms.*90.*Calculus.*85/s);
});
