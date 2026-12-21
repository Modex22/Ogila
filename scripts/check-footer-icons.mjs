import assert from "node:assert/strict";
import { chromium } from "playwright";

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto("http://localhost:4173", { waitUntil: "networkidle" });
    const footer = page.locator("footer");
    const help = footer.locator("details").first();
    assert.deepEqual(await help.locator("a").allTextContents(), ["CONTACT US ", "DELIVERY & SHIPPING "]);
    assert.equal(await help.locator("a svg[aria-hidden=true]").count(), 2);
    assert.deepEqual(await help.locator("a").evaluateAll((links) => links.map((link) => link.getAttribute("href"))), [
      "https://afends.com/pages/contact",
      "https://afends.com/pages/shipping",
    ]);
    assert.equal(await footer.getByText(/size guide|care guide|our fibres|faq|gift cards|returns|start a return/i).count(), 0);
    assert.equal(await footer.locator("details").count(), 3);
    assert.equal(await footer.locator(".payments svg").count(), 3);
    assert.equal(await footer.locator(".payments").getByRole("img", { name: "Mastercard" }).count(), 1);
    assert.equal(await footer.getByRole("group", { name: "Paystack payment methods" }).count(), 1);
    assert.equal(await footer.locator(".payments").getByText("Paystack", { exact: true }).count(), 1);
    assert.equal(await page.locator(".hero-copy a svg").count(), 1);
    assert.equal(await page.locator(".pause-video svg").count(), 1);
    assert.equal(await page.locator(".best a svg").count(), 2);
    assert.equal(await page.locator(".quick svg").count(), 40);
    assert.equal(await page.locator(".collection-banner b svg").count(), 2);
    assert.equal(await page.locator(".next svg").count(), 2);
    assert.equal(await footer.getByRole("button", { name: "SIGN UP" }).locator("svg").count(), 1);
    if (width < 750) {
      assert.equal(await help.evaluate((element) => element.open), false);
      assert.equal(await help.locator(".footer-expand").isVisible(), true);
      assert.equal(await help.locator(".footer-collapse").isVisible(), false);
      await help.locator("summary").click();
      assert.equal(await help.evaluate((element) => element.open), true);
      assert.equal(await help.locator(".footer-expand").isVisible(), false);
      assert.equal(await help.locator(".footer-collapse").isVisible(), true);
    } else {
      assert.equal(await help.evaluate((element) => element.open), true);
      assert.equal(await help.locator("svg:visible").count(), 2);
    }
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:4173/collections/all-womens-clothing", { waitUntil: "networkidle" });
  const filter = page.getByRole("button", { name: "FILTER", exact: true });
  assert.equal(await filter.locator("svg").count(), 1);
  assert.equal(await filter.getAttribute("aria-expanded"), "false");
  await filter.click();
  assert.equal(await filter.getAttribute("aria-expanded"), "true");
  assert.equal(await filter.locator("svg path").getAttribute("d"), "M5 12h14");
  await page.locator(".quick").first().click();
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "ADD TO BAG", exact: true }).click();
  assert.equal(await page.locator(".bag-item button svg").count(), 2);
  await page.keyboard.press("Escape");
  await page.locator(".region").click();
  assert.equal(await page.locator(".region-option svg").count(), 1);
  await page.close();
  console.log("Footer links and SVG controls passed at mobile, tablet and desktop widths.");
} finally {
  await browser.close();
}
