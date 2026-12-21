import { chromium } from "playwright";
import fs from "node:fs";
import assert from "node:assert/strict";
import { PNG } from "pngjs";
import pixelmatch from "pixelmatch";

const baseline = process.argv.includes("--baseline");
const directory = `capture/refactor/${baseline ? "before" : "after"}`;
fs.mkdirSync(directory, { recursive: true });
const browser = await chromium.launch({ channel: "chrome", headless: true });
const page = await browser.newPage({ reducedMotion: "reduce" });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
try {
  for (const width of [1440, 768, 390]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("http://localhost:4173", { waitUntil: "networkidle" });
    assert.deepEqual(
      await page
        .locator('[data-section="womens"] .tabs button')
        .allTextContents(),
      ["SHOP BY COLLECTION", "DRESSES", "SKIRTS", "TOPS", "PANTS", "SHORTS", "SETS", "JUMPSUITS"],
    );
    assert.deepEqual(
      await page
        .locator('[data-section="womens"] .mobile-tabs option')
        .allTextContents(),
      ["SHOP BY COLLECTION", "DRESSES", "SKIRTS", "TOPS", "PANTS", "SHORTS", "SETS", "JUMPSUITS"],
    );
    const hero = page.locator(".hero");
    const heroLink = hero.getByRole("link", { name: "Shop new arrivals" });
    assert.equal(
      await hero.getByRole("heading", { level: 1 }).textContent(),
      "OGILA COMMUNITY",
    );
    assert.equal(
      await heroLink.getAttribute("href"),
      "/collections/womens-new-arrivals",
    );
    assert.equal(await heroLink.locator(".hero-media").count(), 1);
    assert.deepEqual(
      await heroLink.locator(".hero-media").evaluate((image) => {
        const hero = image.closest(".hero").getBoundingClientRect();
        const media = image.getBoundingClientRect();
        return [media.width === hero.width, media.height === hero.height];
      }),
      [true, true],
    );
    await page.evaluate(async () => {
      document.querySelectorAll("video, .hero-media").forEach((media) => {
        if (media instanceof HTMLVideoElement) media.pause();
        media.style.visibility = "hidden";
      });
      const hero = document.querySelector(".hero-link");
      if (hero) hero.style.backgroundImage = "none";
      const play = document.querySelector(
        'button[aria-label="Play campaign animation"]',
      );
      if (play) play.click();
      document
        .querySelectorAll("img")
        .forEach((image) => (image.loading = "eager"));
      await Promise.all(
        [...document.images].map((image) => image.decode().catch(() => {})),
      );
      await document.fonts.ready;
    });
    await page.screenshot({
      path: `${directory}/${width}.png`,
      fullPage: true,
    });
    assert.equal(
      await page.evaluate(
        () => document.documentElement.scrollWidth > innerWidth,
      ),
      false,
    );
    if (!baseline) {
      const before = PNG.sync.read(
        fs.readFileSync(`capture/refactor/before/${width}.png`),
      );
      const after = PNG.sync.read(fs.readFileSync(`${directory}/${width}.png`));
      assert.equal(
        after.height,
        before.height,
        `Page height changed at ${width}px`,
      );
      const diff = new PNG({ width: before.width, height: before.height });
      const changed = pixelmatch(
        before.data,
        after.data,
        diff.data,
        before.width,
        before.height,
        { threshold: 0.1 },
      );
      fs.writeFileSync(`${directory}/diff-${width}.png`, PNG.sync.write(diff));
      console.log(`${width}px: ${changed} changed pixels`);
      assert.equal(changed, 0, `Visual regression at ${width}px`);
    }
  }
  if (!baseline) {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("http://localhost:4173");
    const heroMedia = page.locator(".hero-media");
    assert.match(await heroMedia.getAttribute("src"), /hero-campaign\.jpg$/);
    await page.getByRole("button", { name: "Play campaign animation" }).click();
    assert.match(await heroMedia.getAttribute("src"), /hero-campaign\.gif$/);
    assert.equal(
      await heroMedia.evaluate((image) =>
        image.decode().then(() => image.naturalWidth),
      ),
      320,
    );
    await page.getByRole("button", { name: "Pause campaign animation" }).click();
    assert.equal(
      await heroMedia.getAttribute("src"),
      "/assets/hero-campaign.gif",
    );
    const frame = page.locator(".hero-frame");
    assert.equal(await frame.isVisible(), true);
    assert.equal(await frame.evaluate((canvas) => canvas.width), 320);
    const pausedFrame = await frame.evaluate((canvas) => canvas.toDataURL());
    await page.waitForTimeout(200);
    assert.equal(
      await frame.evaluate((canvas) => canvas.toDataURL()),
      pausedFrame,
    );
    await page.getByRole("link", { name: "Shop new arrivals" }).click();
    assert.match(page.url(), /\/collections\/womens-new-arrivals$/);
    await page.goto("http://localhost:4173");
    await page.getByRole("button", { name: "DRESSES", exact: true }).click();
    await page
      .getByRole("button", { name: "Search", exact: true })
      .last()
      .click();
    await page
      .getByRole("textbox", { name: "Search products" })
      .fill("Black dress");
    await page.keyboard.press("Escape");
    assert.match(
      await page
        .getByRole("button", { name: "DRESSES", exact: true })
        .getAttribute("class"),
      /active/,
    );
    await page.locator("[data-section=womens] .product-image").first().click();
    await page.getByRole("button", { name: "M", exact: true }).click();
    await page
      .getByRole("button", { name: "Search", exact: true })
      .last()
      .click();
    await page.keyboard.press("Escape");
    assert.equal(
      await page
        .getByRole("button", { name: "M", exact: true })
        .getAttribute("aria-pressed"),
      "true",
    );
    await page.getByRole("button", { name: "ADD TO BAG", exact: true }).click();
    await page.getByRole("heading", { name: "YOUR BAG (1)" }).waitFor();
    await page.reload();
    await page.getByRole("button", { name: "Shopping bag" }).click();
    await page.getByRole("heading", { name: "YOUR BAG (1)" }).waitFor();
    await page.getByRole("button", { name: "Remove", exact: true }).click();
    await page.getByText("Your bag is currently empty.").waitFor();
    assert.deepEqual(errors, []);
    console.log("State persistence, shopping bag and runtime checks passed.");
  }
} finally {
  await browser.close();
}
