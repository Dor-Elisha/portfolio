import { expect, test } from "@playwright/test";

test("the opening introduces the developer and puts public actions up front", async ({
  page,
}) => {
  await page.goto("/en");
  const intro = page.getByRole("region", { name: "Dor Elisha" });
  await expect(intro).toContainText(
    /Dor Elisha.*Software Developer.*4 years building SaaS products/s,
  );
  const cv = intro.getByRole("link", { name: "Download CV" });
  await expect(cv).toHaveAttribute(
    "href",
    "/cv/Dor-Elisha-CV.pdf",
  );
  await expect(cv).toHaveAttribute("download", "");
  await expect(intro.getByRole("link", { name: /LinkedIn/ })).toBeVisible();
  await expect(intro.getByRole("link", { name: /GitHub/ })).toBeVisible();
  await expect(
    intro.getByRole("link", { name: "View projects" }),
  ).toHaveAttribute("href", "#projects");
});

test("the desktop opening fits the essentials on one screen", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en");
  const intro = page.getByRole("region", { name: "Dor Elisha" });
  const portrait = intro.getByRole("img", { name: "Dor Elisha" });
  const years = intro.getByText("4 years building SaaS products", { exact: true });
  for (const part of [
    intro.getByRole("heading", { level: 1 }),
    intro.getByText("Software Developer", { exact: true }),
    years,
    portrait,
    intro.getByRole("link", { name: "Download CV" }),
  ]) {
    await expect(part).toBeInViewport({ ratio: 1 });
  }
  await expect(years.locator("strong")).toHaveText("4 years");
  const box = await portrait.boundingBox();
  expect([box!.width, box!.height]).toEqual([304, 380]);
});

test("on a phone the portrait sits beside the name and the CV button is full width", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en");
  const intro = page.getByRole("region", { name: "Dor Elisha" });
  const name = await intro.getByRole("heading", { level: 1 }).boundingBox();
  const portrait = await intro.getByRole("img", { name: "Dor Elisha" }).boundingBox();
  expect(portrait!.x).toBeGreaterThanOrEqual(name!.x + name!.width);
  expect(portrait!.y).toBeLessThan(name!.y + name!.height);
  expect(name!.y).toBeLessThan(portrait!.y + portrait!.height);
  const cv = intro.getByRole("link", { name: "Download CV" });
  await expect(cv).toBeInViewport({ ratio: 1 });
  expect((await cv.boundingBox())!.width).toBe(350);
});

test("the homepage gives the full Trustifi experience with attributed, emphasized outcomes", async ({ page }) => {
  await page.goto("/en");
  const experience = page.getByRole("region", { name: "Experience" });
  await expect(experience.getByRole("heading", { name: "Full-Stack Developer, Trustifi" })).toBeVisible();
  await expect(experience).toContainText("May 2022 – May 2026");
  const bullets = experience.getByRole("listitem");
  await expect(bullets).toHaveCount(7);
  for (const [figure, phrase, context] of [
    ["20+", "20+ full-stack product features", /Developed 20\+ full-stack product features/],
    ["65%", "helped reduce product-related support tickets by approximately 65%", /It helped reduce product-related support tickets by approximately 65%/],
    ["45%", "an approximately 45% increase in website traffic", /contributing to an approximately 45% increase in website traffic/],
  ] as const) {
    const result = bullets.filter({ hasText: context });
    await expect(result.locator("strong")).toHaveText(phrase);
    // Screen readers get the figure once, from the sentence.
    await expect(result.getByText(figure, { exact: true })).toHaveAttribute("aria-hidden", "true");
  }
});

test("result rules are visible without JavaScript", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("/en");
  const rules = page.locator("[data-result-rule]");
  await expect(rules).toHaveCount(3);
  for (const rule of await rules.all()) await expect(rule).toHaveCSS("transform", "none");
  await context.close();
});

test("result rules do not move under reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en");
  // The theme button's label changes only once the page is interactive.
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await expect(page.getByRole("button", { name: "Switch to dark mode" })).toBeVisible();
  const rules = page.locator("[data-result-rule]");
  await expect(rules).toHaveCount(3);
  for (const rule of await rules.all()) await expect(rule).toHaveCSS("transform", "none");
});

test("a result rule below the screen draws once it is reached", async ({ page }) => {
  await page.goto("/en");
  const rule = page.locator("[data-result-rule]").last();
  const hidden = "matrix(0, 0, 0, 1, 0, 0)";
  await expect(rule).toHaveCSS("transform", hidden);
  await rule.locator("..").scrollIntoViewIfNeeded();
  await expect(rule).toHaveCSS("transform", "none");
  // It stays drawn after scrolling away.
  await page.evaluate(() => window.scrollTo(0, 0));
  await expect(rule).not.toBeInViewport();
  await expect(rule).toHaveCSS("transform", "none");
});

test("the overview puts skills, education and contact in reading order without grades", async ({ page }) => {
  await page.goto("/en");
  const main = page.getByRole("main");
  await expect(main.getByRole("heading", { level: 2 })).toHaveText([
    "Experience", "Selected work", "Skills", "Education", "About & contact",
  ]);
  const skills = main.getByRole("region", { name: "Skills" });
  for (const group of ["Frontend", "Backend", "AI and LLM applications", "Engineering", "AI-assisted development"]) {
    await expect(skills.getByText(group, { exact: true })).toBeVisible();
  }
  const education = main.getByRole("region", { name: "Education" });
  await expect(education).toContainText(/B\.Sc\. in Computer Science.*The Open University of Israel.*2023.*in progress/is);
  await expect(education).toContainText("40366A");
  await expect(education.getByRole("link", { name: /transcript/i })).toHaveAttribute("href", "/en/studies");
  await expect(main.getByRole("table")).toHaveCount(0);
  const contact = main.getByRole("region", { name: "About & contact" });
  await expect(contact).toContainText(/taught myself.*volunteer.*degree/is);
  await expect(contact.locator('a[href^="mailto:"]')).toBeVisible();
  await expect(contact.getByRole("link", { name: /LinkedIn/ })).toBeVisible();
  await expect(contact.getByRole("link", { name: /GitHub/ })).toBeVisible();
  const [download] = await Promise.all([
    page.waitForEvent("download"),
    contact.getByRole("link", { name: "Download CV" }).click(),
  ]);
  expect(download.suggestedFilename()).toBe("Dor-Elisha-CV.pdf");
  expect(await download.failure()).toBeNull();
});

test("homepage sections alternate between slabs and the plain ground", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en");
  const main = page.getByRole("main");
  const slab = (name: string) =>
    main.getByRole("region", { name, exact: true }).evaluate((section) => {
      const { content, backgroundColor } = getComputedStyle(section, "::before");
      return content === "none" ? null : backgroundColor;
    });
  for (const name of ["Experience", "Skills", "About & contact"]) {
    expect(await slab(name), name).toBe("rgb(21, 33, 56)");
  }
  for (const name of ["Selected work", "Education"]) {
    expect(await slab(name), name).toBeNull();
  }

  // The bands run to the edges of the screen, past the usual page width.
  const experience = await main.getByRole("region", { name: "Experience" }).boundingBox();
  expect(experience!.width).toBe(1440);
  const root = page.locator("html");
  expect(await root.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
});

test("skills, education and contact line up on the desktop grid", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/en");
  const main = page.getByRole("main");
  const skills = main.getByRole("region", { name: "Skills" });
  const group = await skills.getByText("Frontend", { exact: true }).boundingBox();
  const items = await skills.getByText(/^Angular, React/).boundingBox();
  expect(items!.x).toBeGreaterThan(group!.x + group!.width);
  expect(items!.y).toBe(group!.y);
  const education = main.getByRole("region", { name: "Education" });
  const degree = await education.getByRole("heading", { level: 3 }).boundingBox();
  const certification = await education.getByText(/40366A/).first().boundingBox();
  expect(certification!.x).toBeGreaterThan(degree!.x + degree!.width);

  const contact = main.getByRole("region", { name: "About & contact" });
  await expect(contact.locator('a[href^="mailto:"]')).toHaveCSS("font-size", "34px");
  const actions = await Promise.all(
    [/Download CV/, /LinkedIn/, /GitHub/, /More about me/].map((name) =>
      contact.getByRole("link", { name }).boundingBox(),
    ),
  );
  expect(new Set(actions.map((box) => box!.y)).size).toBe(1);
});

for (const { width, gap } of [{ width: 390, gap: 56 }, { width: 1440, gap: 80 }]) {
  test(`a second job would stand clear of the first at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en");
    const space = await page.getByRole("region", { name: "Experience" }).evaluate((section) => {
      const job = [...section.querySelectorAll("h2 ~ div, h2 ~ ul")];
      const last = job[job.length - 1];
      const copies = job.map((block) => block.cloneNode(true) as Element);
      last.after(...copies);
      return copies[0].getBoundingClientRect().top - last.getBoundingClientRect().bottom;
    });
    expect(space).toBe(gap);
  });
}

test("the CV page does not rank the certificate above the degree", async ({ page }) => {
  await page.goto("/en/cv");
  const main = page.getByRole("main");
  const size = (text: string | RegExp) =>
    main.getByText(text).evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
  expect(await size(/40366A/)).toBe(await size("B.Sc. in Computer Science"));
});

for (const width of [390, 1440]) {
  test(`the homepage mirrors for right-to-left text at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/en");
    const root = page.locator("html");
    await root.evaluate((el) => el.setAttribute("dir", "rtl"));
    expect(await root.evaluate((el) => el.scrollWidth - el.clientWidth)).toBe(0);
    const corners = await page
      .getByRole("region", { name: "Experience" })
      .evaluate((section) => {
        const { borderTopLeftRadius, borderTopRightRadius } = getComputedStyle(section, "::before");
        return [borderTopLeftRadius, borderTopRightRadius];
      });
    expect(corners).toEqual(["0px", width === 390 ? "56px" : "112px"]);
  });
}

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

test("studies shows the full transcript with its average", async ({ page }) => {
  await page.goto("/en/studies");
  const table = page.getByRole("table", { name: "Courses" });
  await expect(table.getByRole("columnheader")).toHaveText([
    "No.",
    "Course",
    "Semester",
    "Year",
    "Level",
    "Credits",
    "Grade",
  ]);
  await expect(
    table.getByRole("row").filter({ hasText: "Linear Algebra I" }),
  ).toContainText("95");
  await expect(table).toContainText("Data Structures");
  await expect(page.getByRole("main")).toContainText(/Average grade\s*82/);
});

test("the transcript keeps course details and grades in view on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/en/studies");
  const row = page.getByRole("row").filter({ hasText: "Linear Algebra I" });
  await row.scrollIntoViewIfNeeded();
  await expect(row.getByText("95", { exact: true })).toBeInViewport({ ratio: 1 });
  await expect(row.getByText(/20109.*Spring 2025\/26.*7 credits/)).toBeVisible();
});

test("about tells the story in first person, with a photo", async ({ page }) => {
  await page.goto("/en/about");
  const main = page.getByRole("main");
  await expect(main).toContainText("I'm a software developer");
  await expect(main).toContainText("I taught myself");
  const photo = main.getByRole("img", { name: "Dor Elisha" });
  await expect(photo).toBeVisible();
  await expect(photo).toHaveJSProperty("complete", true);
  await expect(photo).not.toHaveJSProperty("naturalWidth", 0);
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
