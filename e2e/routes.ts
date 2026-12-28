import { readdirSync } from "node:fs";

const projects = readdirSync("content/en/projects")
  .filter((file) => file.endsWith(".json"))
  .map((file) => `/en/projects/${file.replace(".json", "")}`);

/** Every public page, so site-wide checks cover new projects too. */
export const routes = [
  "/en",
  "/en/projects",
  ...projects,
  "/en/experience",
  "/en/studies",
  "/en/about",
  "/en/contact",
  "/en/cv",
];
