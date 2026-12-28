import { expect, test } from "@playwright/test";

const toolNames = ["Email Analyzer", "MX Resolver", "SPF Record Checker"];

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
