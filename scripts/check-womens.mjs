import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
import { products } from "../src/data/storefront.js";
import { getWomenCategory, womenCategories } from "../src/data/womens.js";
import { convertAudPrice, formatNaira } from "../src/utils/currency.js";

const womens = products.filter((p) => p.gender === "womens");
assert.equal(womens.length, 16);
assert.deepEqual(womens.map((p) => p.priceAmount), [
  5000, 5000, 20000, 15000, 8000, 8000, 8000, 8000, 5000, 5000, 10000,
  5000, 10000, 5000, 15000, 5000,
]);
assert.deepEqual(womenCategories.map((c) => womens.filter((p) => p.category === c).length), [5, 4, 2, 2, 1, 1, 1]);
assert.equal(getWomenCategory("dress"), "DRESSES");
assert.equal(getWomenCategory(""), undefined);
assert.equal(formatNaira(5000), "₦5,000");
assert.equal(convertAudPrice("$109.99 AUD"), 98997);
assert.equal(products.find((p) => p.gender === "mens").price, "₦98,997");
for (const product of womens) {
  assert.equal(fs.existsSync(`public${product.images[0]}`), true);
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    await page.goto("http://localhost:4173", { waitUntil: "networkidle" });
    const section = page.locator('[data-section="womens"]');
    assert.equal(await section.locator(".product-card").count(), 16);
    assert.equal(await section.locator(".material").count(), 0);
    assert.deepEqual(await section.locator(".mobile-tabs option").allTextContents(), ["SHOP BY COLLECTION", ...womenCategories]);
    if (width === 390) {
      await section.locator(".mobile-tabs").selectOption("SKIRTS");
    } else {
      await section.getByRole("button", { name: "SKIRTS", exact: true }).click();
    }
    assert.equal(await section.locator(".product-card").count(), 4);
    assert.equal(await section.locator(".product-card b").first().textContent(), "₦8,000");
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://localhost:4173/collections/all-womens-clothing", { waitUntil: "networkidle" });
  assert.deepEqual(await page.locator(".catalog-group h2").allTextContents(), womenCategories);
  assert.equal(await page.locator(".catalog .product-card").count(), 16);
  await page.getByRole("button", { name: "FILTER", exact: true }).click();
  await page.getByRole("button", { name: "SETS", exact: true }).click();
  assert.equal(await page.locator(".catalog .product-card").count(), 1);
  assert.equal(await page.locator(".catalog .product-card b").textContent(), "₦15,000");
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("combobox").selectOption("Price: low to high");
  assert.equal(await page.locator(".catalog .product-card b").first().textContent(), "₦5,000");
  assert.equal(await page.locator(".catalog .product-card b").last().textContent(), "₦20,000");
  await page.goto("http://localhost:4173/collections/womens-dresses");
  assert.equal(await page.locator(".catalog .product-card").count(), 5);
  await page.getByRole("button", { name: "Search", exact: true }).last().click();
  await page.getByRole("textbox", { name: "Search products" }).fill("Black dress");
  assert.equal(await page.locator(".search-results > a").count(), 1);
  await page.locator(".search-results > a").click();
  assert.equal(await page.locator(".product-info h1").textContent(), "BLACK DRESS WITH MESH TOP");
  assert.equal(await page.locator(".product-info").getByText("₦5,000").count(), 1);
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "ADD TO BAG", exact: true }).click();
  await page.getByRole("heading", { name: "YOUR BAG (1)" }).waitFor();
  assert.match(await page.locator(".bag-item").textContent(), /₦5,000/);
  await page.close();
  console.log("Women’s products, supplied prices, category filters, sorting, search and bag passed.");
} finally {
  await browser.close();
}
