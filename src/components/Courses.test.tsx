import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { Course } from "@/lib/content";
import { Courses } from "./Courses";

const course: Course = {
  number: "20109",
  name: "Linear Algebra I",
  semester: "Spring",
  year: "2025/26",
  level: "Regular",
  credits: 7,
  grade: 95,
};

const render = (courses: Course[], average?: number) =>
  renderToStaticMarkup(
    <Courses courses={courses} average={average} locale="en" />,
  );

test("renders nothing without courses", () => {
  expect(render([])).toBe("");
});

test("shows zero credits and a zero grade", () => {
  expect(render([{ ...course, credits: 0, grade: 0 }]).match(/>0</g)).toHaveLength(2);
});

test("lists courses without a grade under their own heading", () => {
  const html = render([
    { ...course, name: "Data Structures", grade: null },
    course,
  ]);
  expect(html).toMatch(/Linear Algebra I.*In progress.*Data Structures/s);
});

test("leaves out the in-progress heading and the average when absent", () => {
  const html = render([course]);
  expect(html).not.toContain("In progress");
  expect(html).not.toContain("Average");
});
