import { expect, test } from "@playwright/test";

const navItems = ["Experience", "Projects", "Skills", "Education", "Contact"];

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

test("links to every home section in reading order", async ({ page }) => {
  await page.goto("/en");
  const nav = page.getByRole("navigation");
  await expect(page.getByRole("button", { name: "Navigation menu" })).toBeHidden();
  await expect(nav.getByRole("link")).toHaveText(navItems);
  for (const item of navItems) {
    await expect(nav.getByRole("link", { name: item })).toHaveAttribute(
      "href",
      `/en#${item.toLowerCase()}`,
    );
    await nav.getByRole("link", { name: item, exact: true }).click();
    await expect(page).toHaveURL(`/en#${item.toLowerCase()}`);
    await expect(page.locator(`#${item.toLowerCase()}`)).toBeInViewport();
  }
});

test("keyboard navigation reaches the overview from a case study and returns to the top", async ({ page }) => {
  await page.goto("/en/projects/targem");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const experience = page.getByRole("navigation").getByRole("link", { name: "Experience" });
  await experience.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL("/en#experience");
  await expect(page.getByRole("heading", { name: "Experience", exact: true })).toBeFocused();

  await page.getByRole("link", { name: "Dor Elisha", exact: true }).click();
  await expect(page).toHaveURL("/en#top");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
});

test("a deep link lands below the desktop header", async ({ page }) => {
  await page.goto("/en#education");
  const heading = page.getByRole("heading", { name: "Education", exact: true });
  await expect(heading).toBeInViewport();
  const header = await page.getByRole("banner").boundingBox();
  const target = await heading.boundingBox();
  expect(target!.y).toBeGreaterThanOrEqual(header!.y + header!.height);
});

for (const mode of ["dark", "light"] as const) {
  test(`the CV button is amber in ${mode} mode`, async ({ page }) => {
    await page.goto("/en");
    if (mode === "light") {
      await page.getByRole("button", { name: "Switch to light mode" }).click();
    }
    const cv = page.getByRole("link", { name: "Download CV" }).first();
    await expect(cv).toHaveCSS("background-color", "rgb(230, 182, 92)");
    await expect(cv).toHaveCSS("color", "rgb(29, 21, 3)");
    expect((await cv.boundingBox())!.height).toBe(44);
    await cv.hover();
    await expect(cv).toHaveCSS("background-color", "rgb(242, 200, 118)");
  });
}

test("text links are always underlined and at least 44px high", async ({ page }) => {
  for (const [path, name] of [
    ["/en", "Read case study"],
    ["/en/projects/targem", /^Open tool/],
    ["/en/contact", "dorelisha21@gmail.com"],
    ["/en/nope", "Go to the home page"],
  ] as const) {
    await page.goto(path);
    const link = page.getByRole("main").getByRole("link", { name });
    await expect(link).toHaveCSS("text-decoration-line", "underline");
    expect((await link.boundingBox())!.height).toBeGreaterThanOrEqual(44);
    await link.hover();
    await expect(link).toHaveCSS("color", "rgb(241, 244, 249)");
  }
});

test("links on paper keep their plain look", async ({ page }) => {
  await page.goto("/en/projects");
  const link = page.getByRole("link", { name: /^Open tool MX Resolver/ });
  await expect(link).toHaveCSS("min-height", "44px");
  await page.emulateMedia({ media: "print" });
  await expect(link).toHaveCSS("text-decoration-line", "none");
  await expect(link).toHaveCSS("min-height", "0px");
  // The card's own classes still apply on top of the shared link style.
  await expect(link).toHaveCSS("position", "relative");
  await expect(link).toHaveCSS("padding-block", "4px");
});

test("the 404 page keeps its link underlined on paper", async ({ page }) => {
  await page.goto("/en/nope");
  await page.emulateMedia({ media: "print" });
  await expect(page.getByRole("link", { name: "Go to the home page" })).toHaveCSS(
    "text-decoration-line",
    "underline",
  );
});

test("the desktop header is 68px high", async ({ page }) => {
  await page.goto("/en");
  expect((await page.getByRole("banner").boundingBox())!.height).toBe(68);
});

test("pages share a 1200px container with the header", async ({ page }) => {
  for (const [width, start] of [[1440, 160], [900, 40], [390, 20]]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en/experience");
    const logo = await page.getByRole("banner").getByRole("link", { name: "Dor Elisha" }).boundingBox();
    const title = await page.getByRole("heading", { level: 1 }).boundingBox();
    expect(logo!.x).toBe(start);
    expect(title!.x).toBe(start);
    await page.goto("/en/nope");
    expect((await page.getByRole("heading", { level: 1 }).boundingBox())!.x).toBe(start);
  }
});

test("a full-bleed page reaches both screen edges, except on paper", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en/about");
  const main = page.getByRole("main");
  const paper = async () => {
    await page.emulateMedia({ media: "print" });
    const box = await main.boundingBox();
    await page.emulateMedia({ media: "screen" });
    return box;
  };
  const before = await paper();
  await main.evaluate((el) => el.firstElementChild!.setAttribute("data-full-bleed", ""));
  await expect(main).toHaveCSS("padding", "0px");
  expect(await main.boundingBox()).toMatchObject({ x: 0, width: 1440 });
  expect(await paper()).toEqual(before);
});
