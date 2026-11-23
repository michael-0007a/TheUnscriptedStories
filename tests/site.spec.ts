import { test, expect } from "@playwright/test";
import contact from "../content/contact.json";
import { whatsappInquiryUrl } from "../lib/inquiry";

const routes = ["/", "/stories", "/about", "/experience", "/contact"];

for (const [width, height] of [
  [320, 740],
  [390, 844],
  [768, 1024],
  [844, 390],
  [1440, 900],
  [2560, 1440],
  [3440, 1440],
]) {
  test(`all five pages fit ${width}x${height}`, async ({ page }) => {
    test.setTimeout(60000);
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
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

test("inquiry validates, formats all details and targets the configured WhatsApp number", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/contact");
  await page
    .getByRole("button", { name: "Prepare my WhatsApp inquiry" })
    .click();
  await expect(page.locator(".whatsapp-action")).toHaveCount(0);
  await page.locator("#name").fill("Ananya & Arun");
  await page.locator("#partner").fill("Arun");
  await page.locator("#email").fill("couple@example.com");
  await page.locator("#phone").fill("+91 9876543210");
  await page.locator("#date").fill("2030-02-10");
  await page.locator("#endDate").fill("2030-02-09");
  await page.locator("#city").fill("Kochi");
  await page
    .getByRole("button", { name: "Prepare my WhatsApp inquiry" })
    .click();
  await expect(page.locator(".whatsapp-action")).toHaveCount(0);
  await page.locator("#endDate").fill("2030-02-12");
  await page.locator("#venue").fill("Garden & Beach");
  await page.locator("#guests").fill("150");
  await page.locator("#events").fill("Mehendi + wedding, 3 days");
  await page.locator("#budget").selectOption("₹2–4 lakhs");
  await page.locator("#referral").fill("Instagram");
  await page
    .locator("#story")
    .fill("Family, music & a sunset ceremony.\nWe love candid photographs 💛");
  await page
    .getByRole("button", { name: "Prepare my WhatsApp inquiry" })
    .click();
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
    "Garden & Beach",
    "150",
    "Mehendi + wedding, 3 days",
    "₹2–4 lakhs",
    "Instagram",
    "photographs 💛",
  ])
    expect(message).toContain(text);
  await expect(page.locator(".message-preview")).toHaveText(message);
  await expect(page.locator(".whatsapp-action")).toHaveAttribute(
    "target",
    "_blank",
  );
  await page.screenshot({ path: "test-results/inquiry-ready-mobile.png" });
  await page.locator("#name").fill("Updated name");
  await expect(page.locator(".whatsapp-action")).toHaveCount(0);
  await page.getByLabel("Our dates are flexible").check();
  await expect(page.locator("#date")).toBeDisabled();
  await page
    .getByRole("button", { name: "Prepare my WhatsApp inquiry" })
    .click();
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

test("signature draws, then the photo grid rises, and plays once per session", async ({
  page,
}) => {
  await page.goto("/");
  const splash = page.locator(".brand-splash");
  await expect(splash).toBeVisible();
  await expect(page.locator(".splash-count")).toBeVisible();
  await expect(page.locator(".brand-experience")).toHaveAttribute(
    "data-entry",
    "grid",
  );
  await expect(page.locator(".brand-experience")).toHaveAttribute(
    "data-intro",
    "gathering",
    { timeout: 5000 },
  );
  await expect(page.locator(".splash-mark .logo-letter").first()).toHaveCSS(
    "animation-name",
    "signature-ink",
  );
  await page.waitForTimeout(1900);
  await page.screenshot({ path: "test-results/logo-assembled.png" });
  await expect(splash).toBeHidden({ timeout: 8000 });
  await expect(page.locator(".mosaic-tile").last()).toHaveCSS(
    "transform",
    "none",
  );
  await expect(page.locator("nav[aria-label='Primary']")).toHaveCSS(
    "opacity",
    "1",
  );
  await page.screenshot({ path: "test-results/grid-revealed.png" });
  await page.reload();
  await expect(page.locator(".brand-experience")).toHaveAttribute(
    "data-intro",
    "ready",
  );
  await expect(splash).toBeHidden();
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(splash).toBeVisible();
  await page.getByRole("button", { name: "Skip intro" }).click();
  await expect(splash).toBeHidden();
});

test("intro can be skipped without restarting, and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Skip intro" }).click();
  await page.waitForTimeout(4200);
  await expect(page.locator(".brand-experience")).toHaveAttribute(
    "data-intro",
    "ready",
  );
  await expect(page.locator(".brand-splash")).toBeHidden();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => sessionStorage.clear());
  await page.reload();
  await expect(page.locator(".brand-experience")).toHaveAttribute(
    "data-intro",
    "ready",
  );
  await expect(page.locator(".mosaic-tile").first()).toHaveCSS(
    "animation-name",
    "none",
  );
});

test("expanded home chapters link to detailed pages and questions work", async ({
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
  await page.locator(".home-question-list summary").first().click();
  await expect(
    page.locator(".home-question-list details").first(),
  ).toHaveAttribute("open", "");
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

test("smooth scroll reveals everything, wide photos line up, and 404 is branded", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() => sessionStorage.setItem("intro-seen", "1"));
  await page.goto("/stories");
  await expect(page.locator("html")).toHaveClass(/lenis/);
  await page.mouse.move(700, 400);
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 600) {
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(100);
  }
  await expect(page.locator(".rv-wait")).toHaveCount(0, { timeout: 5000 });
  const wide = page.locator(".gallery-tile.is-wide").first();
  const sizes = await wide.evaluate((el) => {
    const row = el.getBoundingClientRect().top;
    const next = el.nextElementSibling ?? el.previousElementSibling!;
    return [el.getBoundingClientRect().height, next.getBoundingClientRect().height, row];
  });
  expect(Math.abs(sizes[0] - sizes[1])).toBeLessThan(2);
  await page.goto("/no-such-page");
  await expect(page.locator("h1")).toContainText("This moment");
});
