import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, beforeEach, describe, expect, test } from "vitest";
import { getProject, getProjects, getTags } from "./content";

const valid = {
  title: "Sample",
  summary: "A sample project.",
  tags: ["Web"],
  tech: ["TypeScript"],
  featured: false,
  order: 1,
};

describe("getProjects with files on disk", () => {
  let dir: string;

  beforeEach(() => {
    dir = mkdtempSync(path.join(tmpdir(), "content-"));
    mkdirSync(path.join(dir, "en", "projects"), { recursive: true });
  });

  afterEach(() => rmSync(dir, { recursive: true }));

  const write = (name: string, body: string) =>
    writeFileSync(path.join(dir, "en", "projects", name), body);

  test("throws naming the file when a required field is missing", () => {
    write("broken.json", JSON.stringify({ ...valid, title: undefined }));
    expect(() => getProjects("en", dir)).toThrow(/broken\.json.*title/);
  });

  test("throws naming the file when a field has the wrong type", () => {
    write("broken.json", JSON.stringify({ ...valid, tags: "Web" }));
    expect(() => getProjects("en", dir)).toThrow(/broken\.json.*tags/);
  });

  test("throws naming the file and a misspelled field", () => {
    write("broken.json", JSON.stringify({ ...valid, chalenge: "Typo" }));
    expect(() => getProjects("en", dir)).toThrow(/broken\.json.*chalenge/);
  });

  test("throws naming the file on invalid JSON", () => {
    write("broken.json", "{ not json");
    expect(() => getProjects("en", dir)).toThrow(/broken\.json/);
  });

  test("sorts by order and takes the slug from the file name", () => {
    write("later.json", JSON.stringify({ ...valid, order: 2 }));
    write("first.json", JSON.stringify(valid));
    write(".DS_Store", "");
    expect(getProjects("en", dir).map((p) => p.slug)).toEqual([
      "first",
      "later",
    ]);
  });
});

describe("real content", () => {
  test("has the three Trustifi tools with live links and no source link", () => {
    const tools = getProjects("en").filter((p) => p.tags.includes("Work"));
    expect(tools.map((p) => p.slug)).toEqual([
      "email-analyzer",
      "mx-resolver",
      "spf-record-checker",
    ]);
    for (const tool of tools) {
      expect(tool.featured).toBe(true);
      expect(tool.links?.live).toMatch(/^https:\/\/trustifi\.com\//);
      expect(tool.links?.github).toBeUndefined();
    }
  });

  test("getProject finds by slug and returns undefined for unknown slugs", () => {
    expect(getProject("en", "mx-resolver")?.title).toBe("MX Resolver");
    expect(getProject("en", "nope")).toBeUndefined();
  });
});

test("getTags dedupes and sorts", () => {
  const project = { ...valid, slug: "sample" };
  expect(
    getTags([
      { ...project, tags: ["Work", "Web"] },
      { ...project, tags: ["Web"] },
    ]),
  ).toEqual(["Web", "Work"]);
});
