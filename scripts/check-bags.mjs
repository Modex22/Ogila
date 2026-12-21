import assert from "node:assert/strict";
import fs from "node:fs";
import { chromium } from "playwright";
import { bagCategories, bagProducts } from "../src/data/bags.js";
import { products } from "../src/data/storefront.js";
import { collectionPath } from "../src/utils/routes.js";

const base = process.env.PREVIEW_URL || "http://localhost:4173";
assert.equal(collectionPath("bags", "Shop All"), "/collections/bags");
assert.equal(collectionPath("bags", "Hobo Bags"), "/collections/bags-hobo-bags");
assert.deepEqual(bagProducts.map((product) => product.priceAmount), [
  30000, 25000, 25000, 25000, 10000, 10000, 20000, 7000,
]);
assert.deepEqual(bagCategories.map((category) =>
  bagProducts.filter((product) => product.category === category).length), [3, 4, 1]);
assert.equal(products.filter((product) => product.gender === "bags").length, 8);
for (const product of bagProducts) {
  assert.deepEqual(product.sizes, ["One size"]);
  for (const image of product.images) assert.equal(fs.existsSync(`public${image}`), true, image);
}

const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [390, 768, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto(base, { waitUntil: "domcontentloaded" });
    const section = page.locator('[data-section="bags"]');
    assert.deepEqual(await page.locator("main > section").evaluateAll((sections) =>
      sections.slice(0, 3).map((item) => item.dataset.section)), ["hero", "bags", "womens"]);
    assert.equal(await page.getByRole("link", { name: "SHOP NOW", exact: true }).getAttribute("href"), "/collections/bags");
    await page.locator(".hero-media").click();
    await page.locator(".collection-page").waitFor();
    assert.equal(new URL(page.url()).pathname, "/collections/bags");
    assert.equal(await page.locator(".catalog .product-card").count(), 8);
    await page.goto(base, { waitUntil: "domcontentloaded" });
    await page.getByRole("link", { name: "SHOP NOW", exact: true }).click();
    await page.locator(".collection-page").waitFor();
    assert.equal(new URL(page.url()).pathname, "/collections/bags");
    await page.goto(base, { waitUntil: "domcontentloaded" });
    assert.equal(await section.locator(".product-card").count(), 8);
    assert.deepEqual(await section.locator(".mobile-tabs option").allTextContents(), ["SHOP BY COLLECTION", ...bagCategories]);
    if (width === 390) {
      assert.equal(await section.getByRole("heading", { name: "ALL BAGS" }).isVisible(), true);
      await page.getByRole("button", { name: "Open menu" }).click();
      assert.deepEqual(await page.locator(".drawer summary").allTextContents(), ["BAGS", "WOMENS", "MENS"]);
      await page.locator(".drawer summary").first().click();
      assert.equal(await page.getByRole("link", { name: "Shop All", exact: true }).getAttribute("href"), "/collections/bags");
      await page.keyboard.press("Escape");
      await section.locator(".mobile-tabs").selectOption("POUCHES");
    } else {
      assert.deepEqual(await page.locator(".desktop-nav button").allTextContents(), ["BAGS", "WOMENS", "MENS", "OGILA NEWS"]);
      await page.getByRole("button", { name: "BAGS", exact: true }).click();
      await page.getByRole("link", { name: "Shop All", exact: true }).waitFor();
      assert.equal(await page.getByRole("link", { name: "Hobo Bags", exact: true }).getAttribute("href"), "/collections/bags-hobo-bags");
      await page.keyboard.press("Escape");
      await section.getByRole("button", { name: "POUCHES", exact: true }).click();
    }
    assert.equal(await section.locator(".product-card").count(), 1);
    assert.equal(await section.locator(".product-card b").textContent(), "₦7,000");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
    assert.deepEqual(errors, []);
    await page.close();
  }

  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${base}/collections/bags`, { waitUntil: "domcontentloaded" });
  assert.deepEqual(await page.locator(".catalog-group h2").allTextContents(), bagCategories);
  assert.equal(await page.locator(".catalog .product-card").count(), 8);
  await page.getByRole("button", { name: "FILTER", exact: true }).click();
  await page.getByRole("button", { name: "TOTE BAGS", exact: true }).click();
  assert.equal(await page.locator(".catalog .product-card").count(), 4);
  await page.getByRole("button", { name: "All", exact: true }).click();
  await page.getByRole("combobox").selectOption("Price: low to high");
  assert.equal(await page.locator(".catalog .product-card b").first().textContent(), "₦7,000");
  assert.equal(await page.locator(".catalog .product-card b").last().textContent(), "₦30,000");
  await page.goto(`${base}/collections/bags-hobo-bags`, { waitUntil: "domcontentloaded" });
  assert.equal(await page.locator(".catalog .product-card").count(), 3);
  await page.getByRole("button", { name: "Search", exact: true }).last().click();
  await page.getByRole("textbox", { name: "Search products" }).fill("Hobo");
  assert.equal(await page.locator(".search-results > a").count(), 2);
  await page.locator(".search-results").getByRole("link", { name: /OGILA Hobo Black Bag/ }).click();
  assert.equal(await page.locator(".product-info h1").textContent(), "OGILA HOBO BLACK BAG");
  assert.equal(await page.locator(".product-info").getByText("Size: One size").count(), 1);
  assert.equal(await page.locator(".product-info .sizes").count(), 0);
  await page.getByRole("button", { name: "ADD TO BAG", exact: true }).click();
  await page.getByRole("heading", { name: "YOUR BAG (1)" }).waitFor();
  assert.match(await page.locator(".bag-item").textContent(), /One size · ₦25,000/);
  await page.getByRole("button", { name: "Increase quantity of OGILA Hobo Black Bag" }).click();
  await page.getByRole("heading", { name: "YOUR BAG (2)" }).waitFor();
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Shopping bag" }).click();
  await page.getByRole("heading", { name: "YOUR BAG (2)" }).waitFor();
  await page.keyboard.press("Escape");
  await page.goto(`${base}/collections/bags`, { waitUntil: "domcontentloaded" });
  await page.getByRole("button", { name: "Quick add Reusable Pouch" }).click();
  assert.equal(await page.getByRole("dialog", { name: "Quick add" }).getByText("Size: One size").count(), 1);
  await page.getByRole("button", { name: "ADD TO BAG", exact: true }).click();
  await page.getByRole("heading", { name: "YOUR BAG (3)" }).waitFor();
  await page.goto(`${base}/collections/womens-dresses`, { waitUntil: "domcontentloaded" });
  assert.equal(await page.locator(".catalog .product-card").count(), 5);
  await page.locator(".catalog .product-image").first().click();
  await page.getByRole("button", { name: "ADD TO BAG", exact: true }).click();
  assert.equal(await page.getByRole("status").textContent(), "Please select a size.");
  await page.getByRole("button", { name: "M", exact: true }).click();
  await page.getByRole("button", { name: "ADD TO BAG", exact: true }).click();
  await page.getByRole("heading", { name: "YOUR BAG (4)" }).waitFor();
  await page.goto(`${base}/collections/mens-shirts`, { waitUntil: "domcontentloaded" });
  assert.equal(await page.locator(".catalog .product-card").count(), 5);
  await page.close();
  console.log("Bags: images, prices, homepage and navigation order, filters, sorting, search, one size and shopping bag passed.");
} finally {
  await browser.close();
}
