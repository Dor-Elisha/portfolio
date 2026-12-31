import { expect, test } from "@playwright/test";
import { routes } from "./routes";

test("uses its own tab icon", async ({ page }) => {
  await page.goto("/en");
  const icons = page.locator('link[rel="icon"]');
  await expect(icons).toHaveCount(1);
  await expect(icons).toHaveAttribute("href", /icon\.svg/);
});

test("prints dark text on paper from the dark theme", async ({ page }) => {
  await page.goto("/en/cv");
  await expect(page.locator("html")).toHaveClass(/\bdark\b/);
  await page.emulateMedia({ media: "print" });
  await expect(page.locator("body")).toHaveCSS("color", "rgb(34, 26, 28)");
  // A dark color-scheme would paint the whole sheet black.
  await expect(page.locator("html")).toHaveCSS("color-scheme", "light");
});

test("uses the site typeface on screen and the CV typeface on paper", async ({ page }) => {
  await page.goto("/en/cv");
  const body = page.locator("body");
  await expect(body).toHaveCSS("font-family", /Red Hat Display/);
  await expect(body).toHaveCSS("background-color", "rgb(14, 23, 40)");
  await page.emulateMedia({ media: "print" });
  await expect(body).toHaveCSS("font-family", /Plex/);
  await expect(body).toHaveCSS("font-size", "16px");
  await expect(body).toHaveCSS("line-height", "24px");
});

for (const route of routes) {
  test(`${route} never skips a heading level`, async ({ page }) => {
    await page.goto(route);
    const levels = await page
      .locator("h1, h2, h3, h4")
      .evaluateAll((all) => all.map((h) => Number(h.tagName[1])));
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    levels.reduce((previous, level) => {
      expect(level).toBeLessThanOrEqual(previous + 1);
      return level;
    }, 0);
  });
}
