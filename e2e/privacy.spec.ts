import { expect, test } from "@playwright/test";
import { routes } from "./routes";

const jobTarget =
  /seeking|looking for|open to work|full[- ]time|part[- ]time|student position|internship/i;
const phoneNumber = /(\+972|\b05\d)[\d\- ]{7,}/;
const idNumber = /\b\d{9}\b/;

for (const route of routes) {
  test(`${route} states no job target and no personal numbers`, async ({
    page,
  }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    const text = await page.locator("body").innerText();
    expect(text).not.toMatch(jobTarget);
    expect(text).not.toMatch(phoneNumber);
    expect(text).not.toMatch(idNumber);
  });
}

test("the CV page is a complete CV kept out of search results", async ({
  page,
}) => {
  await page.goto("/en/cv");
  const main = page.getByRole("main");
  for (const text of [
    "Software Developer",
    "Trustifi",
    "AI Assistant",
    "B.Sc. in Computer Science",
    "SPF Record Checker",
    "40366A",
    "dorelisha21@gmail.com",
  ]) {
    await expect(main).toContainText(text);
  }
  await expect(main.getByRole("heading", { name: "Experience" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    /noindex/,
  );
});

test("the CV downloads as a PDF", async ({ request }) => {
  const response = await request.get("/cv/Dor-Elisha-CV.pdf");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("application/pdf");
});
