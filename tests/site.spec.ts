import { expect, test } from "@playwright/test";
import { getCalendlyUrl } from "../src/lib/site-config";
import { bookingFixture, testOrigin } from "./fixtures";

const mode = process.env.E2E_MODE ?? "missing";
const configured = mode === "configured" || mode === "preview";
const indexable = mode === "configured";
let browserErrors: string[];

test.beforeEach(async ({ page }) => {
  browserErrors = [];
  page.on("pageerror", (error) => browserErrors.push(error.message));
  page.on("console", (entry) => {
    if (entry.type() === "error") browserErrors.push(entry.text());
  });
  await page.route("https://calendly.com/**", (route) =>
    route.fulfill({ contentType: "text/html", body: "<title>Calendar fixture</title>" }),
  );
});

test.afterEach(() => {
  expect(browserErrors).toEqual([]);
});

test("production security and crawler headers agree with the build", async ({ page, request }) => {
  const response = await page.goto("/");
  expect(response?.ok()).toBe(true);
  const headers = response?.headers() ?? {};
  const csp = headers["content-security-policy"] ?? "";
  expect(csp).toContain("script-src-attr 'none'");
  expect(csp).toContain("style-src-attr 'none'");
  expect(csp).toContain("style-src 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).toContain(configured ? "frame-src https://calendly.com" : "frame-src 'none'");
  expect(csp).not.toContain("'unsafe-eval'");
  expect(headers["x-content-type-options"]).toBe("nosniff");
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["permissions-policy"]).toBe("camera=(), microphone=(), geolocation=()");
  expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
  expect(headers["x-powered-by"]).toBeUndefined();
  if (indexable) {
    expect(headers["x-robots-tag"]).toBeUndefined();
  } else {
    expect(headers["x-robots-tag"]).toContain("noindex");
  }
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content", indexable ? "index, follow" : "noindex, nofollow",
  );
  const robots = await (await request.get("/robots.txt")).text();
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(robots.includes("Sitemap:")).toBe(indexable);
  expect(sitemap.includes("<loc>")).toBe(indexable);
  const organization = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ?? "",
  );
  expect(organization).toMatchObject({ "@type": "Organization", name: "VAJREX" });
  if (configured) {
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(new URL(canonical ?? "").href).toBe(testOrigin + "/");
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      "content", testOrigin + "/vajrex-social.png",
    );
    expect((await request.get("/vajrex-social.png")).ok()).toBe(true);
  } else {
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
  }
  expect((await request.get("/icon.svg")).ok()).toBe(true);
});

test("consultation uses one destination and handles the active booking configuration", async ({ page }) => {
  let calendarRequests = 0;
  page.on("request", (request) => {
    if (request.url().startsWith(bookingFixture)) calendarRequests++;
  });
  await page.goto("/");
  await expect(page.getByRole("link", { name: "Let's talk" })).toHaveAttribute("href", "#contact");
  await page.getByRole("link", { name: "Discuss your growth" }).click();
  await expect(page).toHaveURL(/#contact$/);
  expect(calendarRequests).toBe(0);
  await expect(page.locator("iframe")).toHaveCount(0);
  if (configured) await page.setViewportSize({ width: 320, height: 720 });
  const book = page.locator("#book");
  await book.focus();
  await page.keyboard.press("Enter");
  if (configured) {
    await expect(page.getByRole("link", { name: "Open the booking calendar on Calendly" }))
      .toHaveAttribute("href", bookingFixture);
    const iframe = page.locator("iframe");
    await expect(iframe).toHaveAttribute("src", bookingFixture);
    await expect(iframe).toHaveAttribute("loading", "lazy");
    await expect(iframe).toHaveCSS("width", "320px");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
    await expect(iframe).toHaveAttribute("title", /VAJREX.*Calendly/);
    await iframe.scrollIntoViewIfNeeded();
    await expect.poll(() => calendarRequests).toBe(1);
  } else {
    await expect(page).toHaveURL(/#booking-status$/);
    await expect(page.locator("#booking-status")).toContainText("the booking calendar is not connected yet");
    await expect(page.locator("iframe")).toHaveCount(0);
  }
});

test("validates only direct HTTPS Calendly event URLs", () => {
  expect(getCalendlyUrl(bookingFixture)).toBe(bookingFixture);
  for (const value of [
    "", "http://calendly.com/owner/event",
    "https://calendly.com.invalid/owner/event", "https://other.calendly.com/owner/event",
    "https://calendly.com:8443/owner/event", "https://user@calendly.com/owner/event",
    "https://calendly.com/owner", "https://calendly.com/owner/event?email=example",
    "https://calendly.com/owner/event#details",
  ]) {
    expect(getCalendlyUrl(value)).toBeUndefined();
  }
});

test("desktop navigation and native disclosures support keyboard interaction", async ({ page }) => {
  test.skip(mode !== "missing");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
  const nav = page.getByRole("navigation");
  await nav.getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.locator("details.faq")).toHaveCount(4);
  await expect(page.locator("#insights details")).toHaveCount(3);
  for (const detail of await page.locator("details").all()) {
    await detail.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(detail.locator("p")).toBeVisible();
    await page.keyboard.press("Space");
    await expect(detail.locator("p")).toBeHidden();
  }
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "auto");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(page.locator("html")).toHaveCSS("scroll-behavior", "smooth");
});

test("mobile menu closes with Escape and when following a section link", async ({ page }) => {
  test.skip(mode !== "missing");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const menu = page.getByRole("button", { name: "Menu" });
  const nav = page.locator("#navlinks");
  await expect(nav).toBeHidden();
  await menu.click();
  await expect(menu).toHaveAttribute("aria-expanded", "true");
  await nav.getByRole("link", { name: "Services" }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(nav).toBeHidden();
  await menu.click();
  await nav.getByRole("link", { name: "Contact" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(nav).toBeHidden();
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test("V2 layout at " + width + "px has no page overflow", async ({ page }) => {
    test.skip(mode !== "missing");
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready.then(() => null));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const layout = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      services: getComputedStyle(document.querySelector("#services .grid")!).gridTemplateColumns.split(" ").length,
      industries: getComputedStyle(document.querySelector("#industries .three")!).gridTemplateColumns.split(" ").length,
    }));
    expect(layout).toEqual({
      width,
      services: width <= 520 ? 1 : 2,
      industries: width <= 520 ? 1 : width <= 860 ? 2 : 3,
    });
  });
}

test("configured booking fits mobile and retains the external fallback without JavaScript", async ({ browser }) => {
  test.skip(mode !== "configured");
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 720 },
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await page.locator("#book").click();
    await expect(page.getByRole("link", { name: "Open the booking calendar on Calendly" }))
      .toBeVisible();
    await expect(page.locator("iframe")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await context.close();
  }
});
