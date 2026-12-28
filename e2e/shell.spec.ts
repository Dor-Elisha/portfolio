import { expect, test } from "@playwright/test";

const navItems = ["Projects", "Experience", "Studies", "About", "Contact"];

test("redirects root to the default locale", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL("/en");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.locator("html")).toHaveAttribute("dir", "ltr");
});

test("is dark by default on a light-mode device", async ({ page }) => {
  await page.goto("/en");
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
});

test("remembers the light choice", async ({ page }) => {
  await page.goto("/en");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);

  await page.reload();
  await expect(
    page.getByRole("button", { name: "Switch to dark mode" }),
  ).toBeVisible();
  await expect(page.locator("html")).not.toHaveClass(/\bdark\b/);
});

test("links to every section from the navigation", async ({ page }) => {
  await page.goto("/en");
  const nav = page.getByRole("navigation");
  for (const item of navItems) {
    await expect(nav.getByRole("link", { name: item })).toHaveAttribute(
      "href",
      `/en/${item.toLowerCase()}`,
    );
  }
});
