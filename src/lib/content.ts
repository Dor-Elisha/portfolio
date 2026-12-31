import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import enExperience from "../../content/en/experience.json";
import enProfile from "../../content/en/profile.json";
import enStudies from "../../content/en/studies.json";
import type { Locale } from "./i18n";

const projectSchema = z.strictObject({
  title: z.string().min(1),
  summary: z.string().min(1),
  /** A few more words for the CV, which has no page for each project. */
  cvDetails: z.string().min(1).optional(),
  tags: z.array(z.string().min(1)).min(1),
  tech: z.array(z.string().min(1)),
  featured: z.boolean(),
  order: z.number(),
  problem: z.string().min(1).optional(),
  built: z.string().min(1).optional(),
  challenge: z.string().min(1).optional(),
  images: z
    .array(
      z.strictObject({
        src: z.string().startsWith("/"),
        alt: z.string().min(1),
        width: z.number().positive(),
        height: z.number().positive(),
      }),
    )
    .optional(),
  links: z
    .strictObject({ live: z.url().optional(), github: z.url().optional() })
    .optional(),
});

export type Project = z.infer<typeof projectSchema> & { slug: string };

export type Profile = {
  name: string;
  title: string;
  headline: string;
  intro: string;
  about: string[];
  cvSummary: string;
  email: string;
  linkedin: string;
  github: string;
  photo?: string;
};

export type Job = {
  role: string;
  company: string;
  from: string;
  to: string;
  summary: string;
  bullets: string[];
};

export type Experience = {
  jobs: Job[];
  skills: { group: string; items: string[] }[];
};

export type Course = {
  number: string;
  name: string;
  semester: string;
  year: string;
  level: string;
  credits: number;
  /** Null while the course is in progress. */
  grade: number | null;
};

export type Studies = {
  degree: string;
  school: string;
  since: string;
  status: string;
  courses: Course[];
  average?: number;
  certifications: { name: string; description: string }[];
};

const profiles: Record<Locale, Profile> = { en: enProfile };
const experiences: Record<Locale, Experience> = { en: enExperience };
const studies: Record<Locale, Studies> = { en: enStudies };

export const getProfile = (locale: Locale): Profile => profiles[locale];
export const getExperience = (locale: Locale): Experience =>
  experiences[locale];
export const getStudies = (locale: Locale): Studies => studies[locale];

const contentDir = path.join(process.cwd(), "content");

function readProject(file: string): Project {
  let data: unknown;
  try {
    data = JSON.parse(readFileSync(file, "utf8"));
  } catch (cause) {
    throw new Error(`${file} is not valid JSON`, { cause });
  }

  const result = projectSchema.safeParse(data);
  if (!result.success) {
    const problems = result.error.issues
      .map((issue) => `${issue.path.join(".") || "file"}: ${issue.message}`)
      .join("; ");
    throw new Error(`${file} is invalid. ${problems}`);
  }

  return { ...result.data, slug: path.basename(file, ".json") };
}

/** Every JSON file in content/<locale>/projects is a project. */
export function getProjects(locale: Locale, dir = contentDir): Project[] {
  const projectsDir = path.join(dir, locale, "projects");
  return readdirSync(projectsDir)
    .filter((name) => name.endsWith(".json"))
    .map((name) => readProject(path.join(projectsDir, name)))
    .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
}

export function getProject(locale: Locale, slug: string): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getTags(projects: Project[]): string[] {
  return [...new Set(projects.flatMap((project) => project.tags))].sort();
}
