import { expect, test } from "@playwright/test";
import { routes } from "./routes";

test.use({ viewport: { width: 360, height: 740 } });

for (const route of routes) {
  test(`${route} fits a small phone`, async ({ page }) => {
    await page.goto(route);
    const overflow = await page.evaluate(
      () =>
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    for (const link of await page
      .getByRole("navigation")
      .getByRole("link")
      .all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
    }
  });
}
