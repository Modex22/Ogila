import { chromium } from "playwright";
import assert from "node:assert/strict";

const base = process.env.PREVIEW_URL || "http://localhost:4173";
const browser = await chromium.launch({ channel: "chrome", headless: true });
try {
  for (const width of [390, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 844 }, reducedMotion: "no-preference" });
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.goto(base);
    const player = page.locator(".hero-media");
    await page.waitForFunction(() => {
      const video = document.querySelector(".hero-media");
      return video.readyState >= 2 && !video.paused;
    });
    await player.evaluate(video => { video.currentTime = video.duration - 0.2; });
    await page.waitForFunction(() => {
      const video = document.querySelector(".hero-media");
      return video.currentSrc.endsWith("ogila-hero-02-trimmed.mp4") && video.readyState >= 2 && !video.paused;
    });
    const duration = await player.evaluate(video => video.duration);
    assert.ok(duration > 15 && duration < 15.3, `Unexpected trimmed duration: ${duration}`);
    // Read the actual final picture frame; the old clip ended in black frames.
    const brightness = await player.evaluate(async video => {
      video.pause();
      await new Promise(resolve => {
        video.addEventListener("seeked", resolve, { once: true });
        video.currentTime = video.duration - 0.08;
      });
      const canvas = document.createElement("canvas");
      canvas.width = 32; canvas.height = 32;
      const context = canvas.getContext("2d");
      context.drawImage(video, 0, 0, 32, 32);
      const pixels = context.getImageData(0, 0, 32, 32).data;
      let sum = 0;
      for (let i = 0; i < pixels.length; i += 4) sum += (pixels[i] + pixels[i + 1] + pixels[i + 2]) / 3;
      return sum / (32 * 32);
    });
    assert.ok(brightness > 10, `Final picture frame is black: ${brightness}`);
    await page.getByRole("button", { name: "Play campaign video" }).click();
    await page.waitForFunction(() => {
      const video = document.querySelector(".hero-media");
      return video.currentSrc.endsWith("ogila-hero.mp4") && video.readyState >= 2 && !video.paused;
    }, null, { timeout: 5000 });
    assert.equal(await player.evaluate(video => video.muted && video.volume === 0), true);
    await page.getByRole("button", { name: "Pause campaign video" }).click();
    assert.equal(await player.evaluate(video => video.paused), true);
    assert.deepEqual(errors, []);
    console.log(`${width}px: second clip ${duration.toFixed(3)}s; last-frame brightness ${brightness.toFixed(1)}; loop, mute and pause passed.`);
    await page.close();
  }
} finally { await browser.close(); }
