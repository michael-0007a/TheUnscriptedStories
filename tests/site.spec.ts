import { test, expect } from "@playwright/test";
import contact from "../content/contact.json";
import { whatsappInquiryUrl } from "../lib/inquiry";

const routes = ["/", "/stories", "/about", "/experience", "/contact"];

for (const [width, height] of [
  [280, 653], // folded phone (Galaxy Z Fold cover screen)
  [320, 740],
  [390, 844],
  [768, 1024],
  [1024, 1366], // iPad Pro portrait
  [844, 390],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
  [3440, 1440],
]) {
  test(`all five pages fit ${width}x${height}`, async ({ page }) => {
    test.setTimeout(60000);
    const errors: string[] = [];
    page.on("pageerror", (error) => {
      // WebKit reports link prefetches cancelled by the next page.goto as errors; a visitor never sees them.
      if (!/_rsc=.*access control checks/.test(error.message))
        errors.push(error.message);
    });
    await page.setViewportSize({ width, height });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const route of routes) {
      await page.goto(route);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.locator("body")).not.toContainText(
        /Nikhil|Dalton|The investment/,
      );
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        )
        .toBe(true);
      const canonical = new URL(
        (await page.locator('link[rel="canonical"]').getAttribute("href"))!,
      );
      expect(canonical.origin).toBe("https://www.theunscriptedstories.com");
      expect(canonical.pathname).toBe(route);
      if ([390, 1440, 3440].includes(width)) {
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({
          path: `test-results/${route === "/" ? "home" : route.slice(1)}-${width}.png`,
        });
      }
    }
    expect(errors).toEqual([]);
  });
}

test("statement appears once and navigation opens real pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".brand-statement p")).toHaveText(
    "Just as it happened.",
  );
  await expect(page.locator(".brand-statement p")).toHaveCount(1);
  await expect(page.locator(".marquee-content")).toHaveCount(0);
  await page.locator("#menu-toggle").click();
  await expect
    .poll(() =>
      page
        .locator(".menu-link")
        .first()
        .evaluate((el) => el === document.activeElement),
    )
    .toBe(true);
  await page.keyboard.press("Shift+Tab");
  await expect
    .poll(() =>
      page
        .locator("#menu-toggle")
        .evaluate((el) => el === document.activeElement),
    )
    .toBe(true);
  await page.locator('.menu-link[href="/contact"]').click();
  await expect(page).toHaveURL(/\/contact$/);
  await expect(page.locator("#menu-toggle")).toHaveAttribute(
    "aria-expanded",
    "false",
  );
  await expect(page.locator("main")).not.toHaveAttribute("inert");
  await page.goBack();
  await expect(page.locator(".mosaic-title")).toBeVisible();
});

test("mobile journal uses a grid and full-frame accessible viewer", async ({
  page,
}) => {
  test.setTimeout(90000); // checks all 51 photographs one by one
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/stories");
  const tile = page.locator(".gallery-tile").nth(1);
  await tile.click();
  const dialog = page.getByRole("dialog", { name: "Photograph viewer" });
  await expect(dialog).toBeVisible();
  const original = await page.locator(".lightbox-photo").getAttribute("src");
  await page.getByRole("button", { name: "Next photograph" }).click();
  await expect(page.locator(".lightbox-photo")).not.toHaveAttribute(
    "src",
    original!,
  );
  await page.keyboard.press("ArrowLeft");
  await expect(page.locator(".lightbox-photo")).toHaveAttribute(
    "src",
    original!,
  );
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await expect
    .poll(() => tile.evaluate((el) => el === document.activeElement))
    .toBe(true);
  expect(
    await page
      .locator(".photo-grid")
      .first()
      .evaluate((el) => getComputedStyle(el).display),
  ).toBe("grid");
  await page.locator("#work").scrollIntoViewIfNeeded();
  for (const img of await page.locator("#work img").all()) {
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() =>
        img.evaluate((el) => (el as HTMLImageElement).naturalWidth > 0),
      )
      .toBe(true);
  }
  await page
    .locator("#work")
    .screenshot({ path: "test-results/journal-mobile.png" });
});

test("inquiry walks through three steps, validates each, and targets the configured WhatsApp number", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/contact");
  const next = page.getByRole("button", { name: "Next" });
  const prepare = page.getByRole("button", {
    name: "Prepare my WhatsApp inquiry",
  });
  // Step 1 blocks until its required fields are right.
  await next.click();
  await expect(page.locator("#name-error")).toBeVisible();
  await expect(page.locator("#city")).toHaveCount(0);
  await page.locator("#name").fill("Ananya & Arun");
  await page.locator("#partner").fill("Arun");
  await page.locator("#email").fill("couple@example.com");
  await page.locator("#phone").fill("12");
  await next.click();
  await expect(page.locator("#phone-error")).toBeVisible();
  await page.locator("#phone").fill("+91 9876543210");
  await next.click();
  // Step 2: a last day before the first is refused.
  await page.locator("#date").fill("2030-02-10");
  await page.locator("#endDate").fill("2030-02-09");
  await page.locator("#city").fill("Kochi");
  await next.click();
  await expect(page.locator("#endDate-error")).toBeVisible();
  await page.locator("#endDate").fill("2030-02-12");
  await next.click();
  // Step 3 is optional.
  await page.locator("#guests").fill("150");
  await page.locator("#events").fill("Mehendi + wedding, 3 days");
  await page.locator("#budget").selectOption("₹2–4 lakhs");
  await page
    .locator("#story")
    .fill("Family, music & a sunset ceremony.\nWe love candid photographs 💛");
  await expect(page.locator(".whatsapp-action")).toHaveCount(0);
  await prepare.click();
  const url = new URL(
    (await page.locator(".whatsapp-action").getAttribute("href"))!,
  );
  expect(url.origin + url.pathname).toBe("https://api.whatsapp.com/send");
  expect(url.searchParams.get("phone")).toBe(
    contact.whatsappNumber.replace(/\D/g, ""),
  );
  const message = url.searchParams.get("text")!;
  for (const text of [
    "Ananya & Arun",
    "couple@example.com",
    "+91 9876543210",
    "2030-02-10 to 2030-02-12",
    "Kochi",
    "150",
    "Mehendi + wedding, 3 days",
    "₹2–4 lakhs",
    "photographs 💛",
  ])
    expect(message).toContain(text);
  await expect(page.locator(".message-preview")).toHaveText(message);
  await expect(page.locator(".whatsapp-action")).toHaveAttribute(
    "target",
    "_blank",
  );
  await page.screenshot({ path: "test-results/inquiry-ready-mobile.png" });
  // Going back and editing hides the stale preview; answers are kept.
  await page.getByRole("button", { name: "Back" }).click();
  await page.getByRole("button", { name: "Back" }).click();
  await expect(page.locator("#name")).toHaveValue("Ananya & Arun");
  await page.locator("#name").fill("Updated name");
  await expect(page.locator(".whatsapp-action")).toHaveCount(0);
  await next.click();
  await page.getByLabel("We haven’t fixed a date yet").check();
  await expect(page.locator("#date")).toHaveCount(0);
  await next.click();
  await prepare.click();
  const flexible = new URL(
    (await page.locator(".whatsapp-action").getAttribute("href"))!,
  ).searchParams.get("text")!;
  expect(flexible).toContain("Dates are flexible");
  expect(flexible).not.toContain("2030-02-10");
  expect(flexible).toContain("Updated name");
});

test("WhatsApp helper encodes message and accepts a later contact-number change", () => {
  const url = new URL(
    whatsappInquiryUrl("+44 7700 900123", "Hello & thank you!\n₹ 💛"),
  );
  expect(url.searchParams.get("phone")).toBe("447700900123");
  expect(url.searchParams.get("text")).toBe("Hello & thank you!\n₹ 💛");
  expect(() => whatsappInquiryUrl("000", "Hello")).toThrow();
});

test("server-rendered pages and native FAQ remain usable without JavaScript", async ({
  browser,
}) => {
  const context = await browser.newContext({ javaScriptEnabled: false });
  const page = await context.newPage();
  await page.goto("http://localhost:3100/experience");
  await page.locator("details summary").first().click();
  await expect(page.locator("details").first()).toHaveAttribute("open", "");
  await expect(page.locator(".service-item").first()).toHaveCSS("opacity", "1");
  await page.goto("http://localhost:3100/contact");
  await expect(
    page.getByText(contact.whatsappNumber, { exact: false }).first(),
  ).toBeVisible();
  await context.close();
});

test("splash plays once per visit, then the frames settle", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".splash-bg")).toBeVisible();
  // Mid-intro, the prints gather over the splash before spreading into the grid.
  await page.waitForTimeout(2200);
  const mid = await page.locator(".mosaic-tile").first().evaluate(
    (el) => getComputedStyle(el).transform,
  );
  expect(mid).not.toBe("none");
  await expect(page.locator(".splash-bg")).toBeHidden({ timeout: 5000 });
  await expect(page.locator(".mosaic-title")).toBeVisible();
  await expect(page.locator(".mosaic-tile").last()).toHaveCSS(
    "opacity",
    "1",
    { timeout: 5000 },
  );
  await page.reload();
  await expect(page.locator(".brand-splash")).toBeHidden();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(page.locator(".brand-splash")).toBeHidden();
  await expect(page.locator(".mosaic-tile").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("home chapters link to the detailed pages", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await expect(page.locator(".about-feature a")).toHaveAttribute(
    "href",
    "/about",
  );
  await expect(page.locator(".home-experience a").first()).toHaveAttribute(
    "href",
    "/experience",
  );
  await expect(page.locator(".home-experience .brand-button")).toHaveAttribute(
    "href",
    "/contact",
  );
  await page.screenshot({
    path: "test-results/extended-home-mobile.png",
    fullPage: true,
  });
  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.screenshot({
    path: "test-results/extended-home-desktop.png",
    fullPage: true,
  });
});

test("scrolling shows everything, wide photos line up, and 404 is branded", async ({
  page,
  isMobile,
}) => {
  await page.goto("/stories");
  await page.mouse.move(700, 400);
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    // Phones have no wheel; a plain scroll stands in for the swipe.
    if (isMobile) await page.evaluate(() => window.scrollBy(0, 600));
    else await page.mouse.wheel(0, 600);
    await page.waitForTimeout(100);
  }
  await expect(page.locator(".rv-wait")).toHaveCount(0, { timeout: 5000 });
  // Photos that share a row are the same height, wide or tall, at this screen's column count.
  const ragged = await page.locator(".gallery-tile").evaluateAll((tiles) => {
    const rows = new Map<number, number[]>();
    for (const t of tiles) {
      const r = t.getBoundingClientRect();
      const top = Math.round(r.top);
      rows.set(top, [...(rows.get(top) ?? []), r.height]);
    }
    return [...rows.values()].filter((h) => Math.max(...h) - Math.min(...h) >= 2).length;
  });
  expect(ragged).toBe(0);
  const flat = await page
    .locator(".gallery-tile")
    .evaluateAll((tiles) =>
      tiles.filter((t) => t.getBoundingClientRect().height < 50).length,
    );
  expect(flat).toBe(0);
  await page.goto("/no-such-page");
  await expect(page.locator("h1")).toContainText("This moment");
});
