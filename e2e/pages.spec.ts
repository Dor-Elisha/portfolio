import { expect, test } from "@playwright/test";

test("home introduces the person and leads to CV and projects", async ({
  page,
}) => {
  await page.goto("/en");
  const main = page.getByRole("main");
  await expect(main).toContainText(
    /Dor Elisha.*Software Developer.*4 years building SaaS products.*B\.Sc\. in Computer Science.*in progress/s,
  );
  await expect(main.getByRole("link", { name: "Download CV" })).toHaveAttribute(
    "href",
    "/cv/Dor-Elisha-CV.pdf",
  );
  await expect(
    main.getByRole("link", { name: "View projects" }),
  ).toHaveAttribute("href", "/en/projects");
  await expect(
    main.getByRole("heading", { name: "Selected work" }),
  ).toBeVisible();
  await expect(main.getByRole("article")).toHaveCount(3);
  await expect(main).toContainText("Trustifi");
  await expect(main.getByRole("link", { name: "GitHub" })).toBeVisible();
});

test("experience describes the AI Assistant and its result", async ({
  page,
}) => {
  await page.goto("/en/experience");
  const main = page.getByRole("main");
  await expect(main).toContainText("65%");
  await expect(main).toContainText("RAG");
  await expect(main).toContainText("May 2022");
});

test("studies shows the degree and certification", async ({ page }) => {
  await page.goto("/en/studies");
  const main = page.getByRole("main");
  await expect(main).toContainText("The Open University of Israel");
  await expect(main).toContainText("40366A");
});

test("about tells the story in first person", async ({ page }) => {
  await page.goto("/en/about");
  await expect(page.getByRole("main")).toContainText("I'm a software developer");
});

test("contact links to email, LinkedIn and GitHub", async ({ page }) => {
  await page.goto("/en/contact");
  const main = page.getByRole("main");
  await expect(main.getByRole("link", { name: "dorelisha21@gmail.com" })).toHaveAttribute(
    "href",
    "mailto:dorelisha21@gmail.com",
  );
  await expect(main.getByRole("link", { name: "LinkedIn" })).toHaveAttribute(
    "href",
    "https://linkedin.com/in/dor-elisha",
  );
  await expect(main.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/Dor-Elisha",
  );
});
