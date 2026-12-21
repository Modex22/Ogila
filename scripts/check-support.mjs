import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";

const base = process.env.PREVIEW_URL || "http://localhost:4173";
fs.mkdirSync("capture/support", { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", error => errors.push(error.message));
try {
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    for (const [path, heading] of [["contact", "CONTACT US"], ["shipping", "DELIVERY & SHIPPING"]]) {
      await page.goto(`${base}/pages/${path}`);
      await page.getByRole("heading", { name: heading, exact: true }).waitFor();
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
      assert.match(await page.title(), /OGILA/);
      await page.screenshot({ path: `capture/support/${path}-${width}.png`, fullPage: true });
      const cta = page.locator("main .support-button");
      assert.equal(await cta.getAttribute("href"), "https://www.instagram.com/ogila.house/");
    }
  }
  await page.getByText("How much will delivery cost?", { exact: true }).click();
  assert.equal(await page.getByText("Ask OGILA for the delivery cost for your destination before paying for your order.", { exact: true }).isVisible(), true);
  await page.getByRole("link", { name: "Contact OGILA", exact: true }).click();
  await page.getByRole("heading", { name: "CONTACT US", exact: true }).waitFor();
  await page.goBack();
  await page.getByRole("heading", { name: "DELIVERY & SHIPPING", exact: true }).waitFor();
  await page.goto(base);
  const help = page.locator("footer details").filter({ has: page.getByText("HELP DESK", { exact: true }) });
  await help.locator("summary").click();
  await help.getByRole("link", { name: "CONTACT US", exact: true }).click();
  assert.equal(new URL(page.url()).pathname, "/pages/contact");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.locator("footer").getByRole("link", { name: "DELIVERY & SHIPPING", exact: true }).click();
  assert.equal(new URL(page.url()).pathname, "/pages/shipping");
  assert.deepEqual(errors, []);
  console.log("Support pages passed: three widths, direct routes, footer links, history, accordion, Instagram links and no runtime errors.");
} finally { await browser.close(); }
