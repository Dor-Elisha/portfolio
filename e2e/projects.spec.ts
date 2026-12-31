import { expect, test } from "@playwright/test";

const toolNames = ["Email Analyzer", "MX Resolver", "SPF Record Checker"];

test("features Targem with working local media and three distinct paths", async ({ page }) => {
  await page.goto("/en#projects");
  const work = page.getByRole("region", { name: "Selected work" });
  const targem = work.getByRole("article").filter({ has: page.getByRole("heading", { name: "Targem", exact: true }) });
  const image = targem.getByRole("img", { name: /Targem translating/ });
  await image.scrollIntoViewIfNeeded();
  await expect(image).toHaveJSProperty("complete", true);
  await expect(image).not.toHaveJSProperty("naturalWidth", 0);
  await expect(targem).toContainText("TypeScript");
  await expect(targem.getByRole("link", { name: /Live demo/ })).toHaveAttribute("href", "https://targem.dorelisha.dev");
  await expect(targem.getByRole("link", { name: /GitHub/ })).toHaveAttribute("href", "https://github.com/Dor-Elisha/targem");
  await targem.getByRole("link", { name: "Read case study" }).click();
  await expect(page).toHaveURL("/en/projects/targem");
  await expect(page.getByRole("heading", { name: "Targem", level: 1 })).toBeVisible();
});

test("the three public Trustifi tools still link to their case studies from home", async ({ page }) => {
  await page.goto("/en#projects");
  const work = page.getByRole("region", { name: "Selected work" });
  await expect(work.getByRole("article")).toHaveCount(4);
  await expect(work.getByRole("heading", { name: "Projects at Trustifi", level: 3 })).toBeVisible();
  await expect(work.getByRole("link", { name: "All projects", exact: true })).toHaveCount(0);
  const tools = work.getByRole("list", { name: "Projects at Trustifi" });
  await expect(tools.getByRole("article")).toHaveCount(3);
  await expect(work).not.toContainText("AI Assistant");
  for (const [index, slug] of ["email-analyzer", "mx-resolver", "spf-record-checker"].entries()) {
    const link = tools.getByRole("link", { name: toolNames[index], exact: true });
    await expect(link).toHaveAttribute("href", `/en/projects/${slug}`);
    await link.click();
    await expect(page.getByRole("heading", { level: 1, name: toolNames[index] })).toBeVisible();
    await page.goBack();
  }
});

test("on desktop Targem leads with its image and the tools sit on plain rules", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en");
  const work = page.getByRole("region", { name: "Selected work" });
  const image = work.getByRole("img", { name: /Targem translating/ });
  await expect(image).toHaveCSS("border-end-start-radius", "56px");
  const imageBox = await image.boundingBox();
  const heading = work.getByRole("heading", { name: "Targem", exact: true });
  const textBox = await heading.locator("xpath=../..").boundingBox();
  expect(textBox!.x).toBeGreaterThan(imageBox!.x + imageBox!.width);
  expect(imageBox!.width).toBeGreaterThan(textBox!.width);

  const tools = work.getByRole("list", { name: "Projects at Trustifi" }).getByRole("article");
  for (const tool of await tools.all()) {
    await expect(tool).toHaveCSS("border-inline-width", "0px");
    await expect(tool).toHaveCSS("border-block-start-width", "1px");
  }
});

test("the whole tool opens its case study, and its live link stays separate", async ({ page }) => {
  await page.goto("/en");
  const tool = page
    .getByRole("list", { name: "Projects at Trustifi" })
    .getByRole("article")
    .filter({ hasText: "MX Resolver" });
  await expect(tool.getByRole("link", { name: /^Open tool MX Resolver/ })).toHaveAttribute(
    "href",
    "https://trustifi.com/mx-resolver-tool/",
  );
  // The title's link covers the item, so the click has to go through it.
  await tool.getByRole("paragraph").first().click({ force: true });
  await expect(page).toHaveURL("/en/projects/mx-resolver");
});

test("the way back to all projects is easy to see and tap", async ({ page }) => {
  await page.goto("/en/projects/targem");
  const back = page.getByRole("link", { name: "All projects" });
  await expect(back).toHaveCSS("text-decoration-line", "underline");
  expect((await back.boundingBox())!.height).toBeGreaterThanOrEqual(44);
});

test("filters projects by tag", async ({ page }) => {
  await page.goto("/en/projects");
  const cards = page.getByRole("main").getByRole("article");
  const total = await cards.count();
  const filters = page.getByRole("group", { name: "Filter by topic" });
  for (const name of toolNames) {
    await expect(cards.filter({ hasText: name })).toBeVisible();
  }

  await filters.getByRole("button", { name: "Work" }).click();
  await expect(filters.getByRole("button", { name: "Work" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(cards).toHaveCount(toolNames.length);

  await filters.getByRole("button", { name: "All" }).click();
  await expect(cards).toHaveCount(total);
});

test("opens a project page from its card", async ({ page }) => {
  await page.goto("/en/projects");
  await page.getByRole("link", { name: "Email Analyzer", exact: true }).click();
  await expect(page).toHaveURL("/en/projects/email-analyzer");
  await expect(page).toHaveTitle("Email Analyzer · Dor Elisha");
  await expect(
    page.getByRole("heading", { level: 1, name: "Email Analyzer" }),
  ).toBeVisible();

  const live = page.getByRole("main").getByRole("link", { name: /Open tool/ });
  await expect(live).toHaveAttribute(
    "href",
    "https://trustifi.com/email-analyzer/",
  );
  await expect(live).toHaveAttribute("target", "_blank");
});

test("offers the live tool directly on its card", async ({ page }) => {
  await page.goto("/en/projects");
  const card = page.getByRole("article").filter({ hasText: "MX Resolver" });
  await expect(card).toContainText("Work");
  await expect(
    card.getByRole("link", { name: /^Open tool MX Resolver/ }),
  ).toHaveAttribute(
    "href",
    "https://trustifi.com/mx-resolver-tool/",
  );
});

test("keeps the light choice across pages", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.goto("/en/projects");
  await expect(
    page.getByRole("button", { name: "Switch to dark mode" }),
  ).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
});

for (const path of ["/en/projects/nope", "/en/nope", "/fr"]) {
  test(`shows a 404 page for ${path}`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { name: "Page not found" }),
    ).toBeVisible();
    await expect(
      page.getByRole("link", { name: "Go to the home page" }),
    ).toHaveAttribute("href", "/en");
    await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  });
}
