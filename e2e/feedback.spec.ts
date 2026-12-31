import { expect, test, type Locator, type Page } from "@playwright/test";

const clear = "rgba(0, 0, 0, 0)";
const slab = "rgb(21, 33, 56)";
const line = "rgb(43, 59, 88)";
const blue = "rgb(169, 197, 236)";
const ink = "rgb(241, 244, 249)";

async function press(page: Page, target: Locator, property: string, value: string, touch = false) {
  await page.evaluate(() => document.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopImmediatePropagation();
  }, { capture: true, once: true }));
  await target.scrollIntoViewIfNeeded();
  if (touch) {
    // Chrome can apply :active only briefly on release. Sample in the browser
    // rather than racing that frame with a protocol round trip.
    const sample = await target.evaluateHandle((el, key) => {
      const snapshot = () => ({
        value: getComputedStyle(el).getPropertyValue(key),
        background: getComputedStyle(el).backgroundColor,
        color: getComputedStyle(el).color,
      });
      const result = { rest: snapshot(), active: "", parent: "" };
      const capture = () => {
        if (!el.matches(":active")) return;
        result.active = snapshot().value;
        const card = el.parentElement?.closest("article");
        if (card) result.parent = getComputedStyle(card).backgroundColor;
      };
      window.addEventListener("click", capture, { once: true, capture: true });
      return result;
    }, property);
    const { x, y, width, height } = (await target.boundingBox())!;
    await page.touchscreen.tap(x + width / 2, y + height / 2);
    const { active, parent, rest } = await sample.jsonValue();
    await sample.dispose();
    expect(active).toBe(value);
    if (parent) expect(parent).toBe(clear);
    await expect(target).toHaveCSS(property, rest.value);
    await expect(target).toHaveCSS("background-color", rest.background);
    await expect(target).toHaveCSS("color", rest.color);
  } else {
    await target.hover();
    await page.mouse.down();
    await expect.soft(target).toHaveCSS(property, value, { timeout: 400 });
    await page.mouse.up();
  }
}

for (const touch of [false, true]) {
  test.describe(touch ? "touch" : "mouse", () => {
    test.use({ hasTouch: touch, isMobile: touch, viewport: { width: touch ? 390 : 1440, height: 844 } });
    for (const theme of ["dark", "light"]) {
      test(`press feedback in ${theme}`, async ({ page }) => {
        await page.addInitScript(value => localStorage.setItem("theme", value), theme);
        await page.goto("/en");
        const fill = theme === "dark" ? line : "rgb(197, 208, 223)";
        await press(page, page.locator("a[download]").first(), "background-color", "rgb(207, 154, 60)", touch);
        for (const selector of ['a[href="#projects"]', 'header a', 'a[href^="mailto:"]']) {
          await press(page, page.locator(selector).first(), "text-decoration-thickness", "2px", touch);
        }
        await press(page, page.locator("header button").first(), "background-color", fill, touch);
        await page.goto("/en/projects");
        const filter = page.getByRole("button", { name: "Web", exact: true });
        await press(page, filter, "background-color", fill, touch);
        await expect(filter).toHaveCSS("transition-duration", "0.2s");
        const selected = page.locator('[aria-pressed="true"]');
        const initial = await selected.evaluate(el => getComputedStyle(el).backgroundColor);
        await selected.hover();
        await page.mouse.down();
        await expect(selected).toHaveCSS("background-color", initial);
        await page.mouse.up();
      });
    }
  });
}

test("logo and external links signal hover without moving the target", async ({ page }) => {
  await page.goto("/en");
  const logo = page.locator("header a").first();
  await expect(logo).toHaveCSS("text-decoration-color", clear);
  await logo.hover();
  await expect(logo).toHaveCSS("text-decoration-color", ink);
  const link = page.locator('a[target="_blank"]').first();
  await link.hover();
  await expect(link.locator("svg")).toHaveCSS("translate", "2px -2px");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(link.locator("svg")).toHaveCSS("translate", "none");
});

for (const route of ["/en/projects", "/en"]) {
  test(`case study focus and pointer feedback match the full target on ${route}`, async ({ page }) => {
    await page.goto(route);
    const item = page.locator("article").filter({ has: page.getByRole("link", { name: /Open tool/ }) }).first();
    const title = item.getByRole("link").first();
    const external = item.getByRole("link", { name: /Open tool/ });
    await page.keyboard.press("Tab");
    await title.focus();
    const ring = await title.evaluate(el => {
      const style = getComputedStyle(el, "::after");
      const box = el.closest("article")!;
      return [style.outlineWidth, style.outlineStyle, Math.round(parseFloat(style.width)) - box.clientWidth,
        Math.round(parseFloat(style.height)) - box.clientHeight];
    });
    expect.soft(ring).toEqual(["2px", "solid", 0, 0]);
    await expect.soft(title).toHaveCSS("outline-style", "none");
    const border = await item.evaluate(el => getComputedStyle(el).borderTopColor);
    await external.hover();
    await expect(external).toHaveCSS("color", ink);
    await expect.soft(item).toHaveCSS("border-top-color", border);
    await page.mouse.down();
    await expect.soft(item).toHaveCSS("background-color", clear);
    await expect.soft(item).toHaveCSS("border-top-color", border);
    await page.mouse.move(1, 1);
    await page.mouse.up();
    const summary = item.locator("p").first();
    await summary.hover({ force: true });
    await expect.soft(item).toHaveCSS("border-top-color", blue);
    await page.mouse.down();
    if (route === "/en") await expect(title).toHaveCSS("text-decoration-thickness", "2px");
    else await expect(item).toHaveCSS("background-color", line);
    await page.mouse.move(1, 1);
    await page.mouse.up();
  });
}

test("touching a card or its secondary link only presses that target", async ({ browser }) => {
  const page = await browser.newPage({ hasTouch: true, isMobile: true, viewport: { width: 390, height: 844 } });
  try {
    await page.goto("/en/projects");
    const card = page.locator("article").filter({ has: page.getByRole("link", { name: /Open tool/ }) }).first();
    await press(page, card, "background-color", line, true);
    await press(page, card.getByRole("link", { name: /Open tool/ }), "text-decoration-thickness", "2px", true);
    await expect(card).toHaveCSS("background-color", clear);
  } finally {
    await page.close();
  }
});

test.describe("navigation menu", () => {
  test.use({ viewport: { width: 390, height: 844 } });
  for (const reducedMotion of ["reduce", "no-preference"] as const) {
    test(`menu has distinct open and press states with ${reducedMotion}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion });
      await page.goto("/en");
      const trigger = page.locator("header button[aria-expanded]");
      await expect(trigger).toHaveCSS("background-color", clear);
      await trigger.click();
      await page.mouse.move(1, 1);
      await expect.soft(trigger).toHaveCSS("background-color", slab);
      await expect.soft(trigger).toHaveCSS("color", ink);
      const strokes = trigger.locator("svg path");
      await expect(strokes).toHaveCount(3);
      await expect(strokes.first()).toHaveCSS("transition-duration", reducedMotion === "reduce" ? "0s" : "0.2s");
      await expect(strokes.nth(1)).toHaveCSS("opacity", "0");
      const menu = page.getByRole("navigation");
      await expect(menu).toHaveCSS("transition-duration", "0.15s");
      const row = menu.getByRole("link").first();
      await row.hover();
      await expect(row).toHaveCSS("background-color", slab);
      await press(page, row, "background-color", line);
      await press(page, trigger, "background-color", line);
      await page.keyboard.press("Escape");
      await expect(trigger).toBeFocused();
      await expect(menu).toBeHidden();
    });
  }

  test("four quick toggles close the panel immediately", async ({ page }) => {
    await page.goto("/en");
    const trigger = page.locator("header button[aria-expanded]");
    await trigger.click({ clickCount: 4 });
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    expect(await page.getByRole("navigation").isVisible()).toBe(false);
  });
});

const current = 'header nav:visible a[aria-current="true"]';

test("the current section follows scrolling and clears at the top", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 600 });
  await page.goto("/en");
  await expect(page.locator(current)).toHaveCount(0);
  for (const id of ["experience", "projects", "skills", "education", "contact"]) {
    await page.locator(`#${id}`).evaluate(el => el.scrollIntoView());
    await expect(page.locator(current)).toHaveAttribute("href", `/en#${id}`);
  }
  await page.keyboard.press("Home");
  await expect(page.locator(current)).toHaveCount(0);
});

test("wheel over a header link follows the page, not the last click", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en");
  await page.getByRole("navigation").getByText("Education").click();
  await expect(page.locator(current)).toHaveText("Education");
  await page.mouse.wheel(0, -6000);
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await expect(page.locator(current)).toHaveCount(0);
});

test("explicit navigation wins at the end until manual scrolling", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en#education");
  const active = page.locator(current);
  await expect(active).toHaveText("Education");
  await page.getByRole("navigation").getByText("Contact").click();
  await expect(active).toHaveText("Contact");
  await page.goBack();
  await expect(active).toHaveText("Education");
  await page.mouse.move(400, 500);
  await page.mouse.wheel(0, 1000);
  await expect(active).toHaveText("Contact");
  await page.getByRole("navigation").getByText("Education").click();
  await expect(active).toHaveText("Education");
  await expect(active).toHaveCSS("text-decoration-color", blue);
  await page.setViewportSize({ width: 390, height: 844 });
  await page.locator("header button[aria-expanded]").click();
  await expect(active).toHaveText("Education");
  await expect(active).toHaveCSS("border-inline-start-color", blue);
  await expect(active).toHaveCSS("border-inline-start-width", "2px");
  await page.goto("/en/about");
  await page.locator("header button[aria-expanded]").click();
  await expect(active).toHaveCount(0);
});

test("native section links still navigate without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  try {
    await page.goto("/en/about");
    for (const link of await page.getByRole("navigation").getByRole("link").all()) {
      const href = await link.getAttribute("href");
      await link.click();
      await expect(page).toHaveURL(href!);
      await expect(page.locator(new URL(page.url()).hash)).toBeInViewport();
    }
  } finally {
    await page.close();
  }
});
