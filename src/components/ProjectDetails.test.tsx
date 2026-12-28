import { renderToStaticMarkup } from "react-dom/server";
import { expect, test } from "vitest";
import type { Project } from "@/lib/content";
import { ProjectDetails } from "./ProjectDetails";

const minimal: Project = {
  slug: "sample",
  title: "Sample",
  summary: "A sample project.",
  tags: ["Web"],
  tech: [],
  featured: false,
  order: 1,
};

const render = (project: Project) =>
  renderToStaticMarkup(<ProjectDetails project={project} locale="en" />);

test("renders only the title and summary when nothing else exists", () => {
  const html = render(minimal);
  expect(html).toContain("A sample project.");
  expect(html).not.toContain("<h2");
  expect(html).not.toContain("<a ");
});

test("renders every part that has content", () => {
  const html = render({
    ...minimal,
    tech: ["C"],
    problem: "The problem text",
    built: "The built text",
    challenge: "The challenge text",
    images: [{ src: "/projects/a.png", alt: "Main screen", width: 8, height: 6 }],
    links: { github: "https://github.com/Dor-Elisha/sample" },
  });
  for (const text of [
    "The problem",
    "What I built",
    "What was hard",
    "Technologies",
    "The challenge text",
    'alt="Main screen"',
    'href="https://github.com/Dor-Elisha/sample"',
  ]) {
    expect(html).toContain(text);
  }
  expect(html).not.toContain("Open tool");
});
