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
    await page.getByRole("button", { name: "Navigation menu" }).click();
    const nav = page.getByRole("navigation", { name: "Main" });
    await expect(nav.getByRole("link")).toHaveCount(5);
    for (const link of await nav.getByRole("link").all()) {
      await expect(link).toBeInViewport({ ratio: 1 });
    }
  });
}

test("the one-page overview fits a 320px phone in both themes", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 640 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  const root = page.locator("html");
  await expect(root).toHaveClass(/\bdark\b/);
  const nav = page.getByRole("navigation");
  const menu = page.getByRole("button", { name: "Navigation menu" });
  await menu.click();

  for (const mode of ["dark", "light"] as const) {
    const dimensions = await root.evaluate((el) => ({
      scroll: el.scrollWidth,
      visible: el.clientWidth,
    }));
    expect(dimensions.scroll).toBe(dimensions.visible);
    await expect(nav.getByRole("link", { name: "Contact" })).toBeInViewport({ ratio: 1 });
    if (mode === "dark") {
      await page.getByRole("button", { name: "Switch to light mode" }).click();
      await expect(root).not.toHaveClass(/\bdark\b/);
    }
  }

  await expect(root).toHaveCSS("scroll-behavior", "auto");
  await nav.getByRole("link", { name: "Contact" }).press("Enter");
  await expect(page).toHaveURL("/en#contact");
  const contact = page.getByRole("heading", { name: "About & contact" });
  await expect(contact).toBeInViewport();
  await expect(contact).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("every homepage link and button is at least 44px high", async ({ page }) => {
  await page.goto("/en");
  const small = await page.locator("a:visible, button:visible").evaluateAll((all) =>
    all
      .filter((el) => el.getAttribute("href") !== "#main")
      .map((el) => ({ text: el.textContent, height: el.getBoundingClientRect().height }))
      .filter(({ height }) => height < 44),
  );
  expect(small).toEqual([]);
});

test("project filters are at least 44px high", async ({ page }) => {
  await page.goto("/en/projects");
  const filters = page.getByRole("group", { name: "Filter by topic" }).getByRole("button");
  for (const filter of await filters.all()) {
    expect((await filter.boundingBox())!.height).toBeGreaterThanOrEqual(44);
  }
});

test("scrolling to the end of the open menu leaves the page in place", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 240 });
  await page.goto("/en");
  await page.getByRole("button", { name: "Navigation menu" }).click();
  const nav = page.getByRole("navigation", { name: "Main" });
  await nav.hover();
  for (let i = 0; i < 4; i++) {
    await page.mouse.wheel(0, 150);
    await page.waitForTimeout(150);
  }
  await expect(nav.getByRole("link", { name: "Contact" })).toBeInViewport({ ratio: 1 });
  expect(await page.evaluate(() => window.scrollY)).toBe(0);
});

test("the logo restores the navigation at the top of the homepage on mobile", async ({ page }) => {
  await page.goto("/en/projects/targem");
  await page.getByRole("banner").getByRole("link", { name: "Dor Elisha" }).click();
  await expect(page).toHaveURL("/en#top");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.getByRole("button", { name: "Navigation menu" })).toBeInViewport({ ratio: 1 });
});

test("mobile menu follows visual Tab order and closes with Escape or its trigger", async ({ page }) => {
  await page.goto("/en");
  const menu = page.getByRole("button", { name: "Navigation menu" });
  const nav = page.getByRole("navigation", { name: "Main" });
  const theme = page.getByRole("button", { name: "Switch to light mode" });
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toBeHidden();
  await page.keyboard.press("Tab"); // Skip to content
  await page.keyboard.press("Tab");
  await expect(page.getByRole("banner").getByRole("link", { name: "Dor Elisha" })).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(theme).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(menu).toBeFocused();
  const themeBox = await theme.boundingBox();
  const menuBox = await menu.boundingBox();
  expect(themeBox!.x + themeBox!.width).toBeLessThanOrEqual(menuBox!.x);

  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await expect(nav.getByRole("link")).toHaveText(["Experience", "Projects", "Skills", "Education", "Contact"]);
  await page.keyboard.press("Tab");
  await expect(nav.getByRole("link", { name: "Experience" })).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(nav).toBeHidden();

  await menu.click();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("mobile Projects returns to the home section and leaves the menu closed", async ({ page }) => {
  await page.goto("/en/projects/targem");
  const menu = page.getByRole("button", { name: "Navigation menu" });
  await menu.click();
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Projects", exact: true }).click();
  await expect(page).toHaveURL("/en#projects");
  await expect(page.getByRole("heading", { name: "Selected work" })).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("every menu link is reachable on a phone held sideways", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 320 });
  await page.goto("/en");
  await page.getByRole("button", { name: "Navigation menu" }).click();
  const contact = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Contact" });
  await contact.scrollIntoViewIfNeeded();
  await expect(contact).toBeInViewport({ ratio: 1 });
});

test("the menu scrolls when the screen is too short for it", async ({ page }) => {
  await page.setViewportSize({ width: 640, height: 240 });
  await page.goto("/en");
  await page.getByRole("button", { name: "Navigation menu" }).click();
  const contact = page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Contact" });
  await expect(contact).not.toBeInViewport();
  await contact.scrollIntoViewIfNeeded();
  await expect(contact).toBeInViewport({ ratio: 1 });
});

test("tabbing past the menu closes it and leaves the next control uncovered", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 740 });
  await page.goto("/en/projects");
  const menu = page.getByRole("button", { name: "Navigation menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  const links = page.getByRole("navigation", { name: "Main" }).getByRole("link");
  for (const link of await links.all()) {
    await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
  }
  await expect(menu).toHaveAttribute("aria-expanded", "true");

  await page.keyboard.press("Tab");
  const next = page.getByRole("button", { name: "All", exact: true });
  await expect(next).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
  await expect(next).toBeInViewport({ ratio: 1 });
  const uncovered = await next.evaluate((el) => {
    const { x, y, width, height } = el.getBoundingClientRect();
    return el.contains(document.elementFromPoint(x + width / 2, y + height / 2));
  });
  expect(uncovered).toBe(true);
});

test("Shift+Tab leaves the menu open until focus leaves the header", async ({ page }) => {
  await page.goto("/en");
  const menu = page.getByRole("button", { name: "Navigation menu" });
  await menu.focus();
  await page.keyboard.press("Enter");
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("button", { name: "Switch to light mode" })).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("banner").getByRole("link", { name: "Dor Elisha" })).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Shift+Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});

test("a section link lands below the sticky header on a phone", async ({ page }) => {
  await page.goto("/en#education");
  const header = page.getByRole("banner");
  await expect(header).toBeInViewport({ ratio: 1 });
  const bar = await header.boundingBox();
  const heading = await page.getByRole("heading", { name: "Education", exact: true }).boundingBox();
  expect(heading!.y).toBeGreaterThanOrEqual(bar!.y + bar!.height);
});

test("the header is 60px high with controls of at least 44px", async ({ page }) => {
  await page.goto("/en");
  expect((await page.getByRole("banner").boundingBox())!.height).toBe(60);
  for (const name of ["Switch to light mode", "Navigation menu"]) {
    const box = await page.getByRole("button", { name }).boundingBox();
    expect(box!.width).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeGreaterThanOrEqual(44);
  }
});

test("the menu drops over the page as a single column", async ({ page }) => {
  await page.goto("/en");
  const title = page.getByRole("heading", { level: 1 });
  const before = await title.boundingBox();
  await page.getByRole("button", { name: "Navigation menu" }).click();
  const links = page.getByRole("navigation", { name: "Main" }).getByRole("link");
  await expect(links).toHaveCount(5);
  expect(await title.boundingBox()).toEqual(before);

  const boxes = await links.evaluateAll((all) =>
    all.map((link) => link.getBoundingClientRect()).map(({ x, y, bottom }) => ({ x, y, bottom })),
  );
  for (const [index, box] of boxes.entries()) {
    expect(box.x).toBe(boxes[0].x);
    expect(box.bottom - box.y).toBeGreaterThanOrEqual(44);
    if (index > 0) expect(box.y).toBeGreaterThanOrEqual(boxes[index - 1].bottom);
  }
});

test("an open menu survives resizing until the desktop links take over", async ({ page }) => {
  await page.setViewportSize({ width: 700, height: 740 });
  await page.goto("/en");
  const menu = page.getByRole("button", { name: "Navigation menu" });
  await menu.click();
  await page.setViewportSize({ width: 863, height: 740 });
  await expect(menu).toHaveAttribute("aria-expanded", "true");

  await page.setViewportSize({ width: 864, height: 740 });
  await expect(menu).toBeHidden();
  await expect(page.getByRole("navigation").getByRole("link")).toHaveCount(5);
  await page.setViewportSize({ width: 863, height: 740 });
  await expect(menu).toHaveAttribute("aria-expanded", "false");
});
