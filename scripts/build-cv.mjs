// Prints /en/cv to the PDF that visitors download. Expects a finished build.
import { spawn } from "node:child_process";
import { chromium } from "@playwright/test";

const port = 3101;
const url = `http://localhost:${port}/en/cv`;
const output = "public/cv/Dor-Elisha-CV.pdf";

const server = spawn(
  process.execPath,
  ["node_modules/next/dist/bin/next", "start", "-p", String(port)],
  { stdio: "ignore" },
);

async function waitForServer(attempts = 50) {
  for (let i = 0; i < attempts; i++) {
    if (server.exitCode !== null) throw new Error("The server did not start.");
    const ready = await fetch(url).then((r) => r.ok, () => false);
    if (ready) return;
    await new Promise((resolve) => setTimeout(resolve, 200));
  }
  throw new Error(`${url} did not respond.`);
}

try {
  await waitForServer();
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage();
  await page.goto(url, { waitUntil: "networkidle" });
  // The CV typeface loads only for print, so wait for it here.
  await page.emulateMedia({ media: "print" });
  await page.evaluate(() => document.fonts.ready);
  await page.pdf({
    path: output,
    format: "A4",
    printBackground: true,
    margin: { top: "14mm", bottom: "14mm", left: "15mm", right: "15mm" },
  });
  await browser.close();
  console.log(`Wrote ${output}`);
} finally {
  server.kill();
}
