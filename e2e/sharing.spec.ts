import { expect, test, type Page } from "@playwright/test";
import { routes } from "./routes";

const site = "https://www.dorelisha.dev";

const meta = (page: Page, key: string) =>
  page.locator(`meta[property="${key}"], meta[name="${key}"]`).getAttribute("content");

for (const route of routes) {
  test(`${route} has its own link preview`, async ({ page }) => {
    await page.goto(route);
    expect(await meta(page, "og:title")).toBe(await page.title());
    expect(await meta(page, "og:description")).toBe(await meta(page, "description"));
    expect(await meta(page, "og:url")).toBe(site + route);
    expect(await meta(page, "og:site_name")).toBe("Dor Elisha");
    expect(await meta(page, "twitter:card")).toBe("summary_large_image");
    expect(await meta(page, "og:image")).toMatch(/^https:\/\/www\.dorelisha\.dev\/en\//);
    expect(await meta(page, "og:image:alt")).toBe(
      "Dor Elisha, Software Developer. 4 years building SaaS products.",
    );
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", site + route);
  });
}

test("the preview image suits LinkedIn and WhatsApp", async ({ page, request }) => {
  await page.goto("/en");
  const { pathname, search } = new URL((await meta(page, "og:image"))!);
  const response = await request.get(pathname + search);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("image/png");
  const image = await response.body();
  // A PNG states its width and height in bytes 16 to 23.
  expect([image.readUInt32BE(16), image.readUInt32BE(20)]).toEqual([1200, 630]);
  // WhatsApp skips images over 600 KB.
  expect(image.byteLength).toBeLessThan(600_000);
});
