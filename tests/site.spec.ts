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
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      console.error("CSP directive blocked: " + event.effectiveDirective);
    });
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
  expect(csp).toContain("media-src 'self'");
  expect(csp).not.toContain("app.netlify.com");
  await expect(page.locator("main [style]")).toHaveCount(0);
  expect(await page.getByRole("main").locator("iframe").count()).toBe(0);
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
  for (const privatePath of ["/.env.example", "/.git/config", "/package-lock.json", "/docs/privacy-draft.md"]) {
    expect((await request.get(privatePath)).status()).toBe(404);
  }
});

test("all consultation CTAs open the shared dialog without navigating", async ({ page }) => {
  let calendarRequests = 0;
  page.on("request", (request) => {
    if (request.url().startsWith(bookingFixture)) calendarRequests++;
  });
  await page.setViewportSize({ width: 320, height: 720 });
  for (const [path, names] of [
    ["/", ["Let’s talk", "Discuss your growth", "Book a growth consultation"]],
    ["/work", ["Discuss your growth"]],
    ["/case-studies", ["Discuss your growth"]],
    ["/industries/healthcare", ["Discuss your growth"]],
  ] as const) {
    await page.goto(path);
    await expect(page.locator("iframe")).toHaveCount(0);
    await expect(page.locator("footer").getByText(/book a|consultation/i)).toHaveCount(0);
    const requestsBefore = calendarRequests;
    for (const [index, name] of names.entries()) {
      const trigger = page.getByRole(configured ? "link" : "button", { name, exact: true });
      await trigger.focus();
      await page.keyboard.press("Enter");
      const dialog = page.getByRole("dialog", { name: "Growth consultation" });
      const close = dialog.getByRole("button", { name: "Close booking" });
      await expect(dialog).toBeVisible();
      await expect(close).toBeFocused();
      await expect(page).toHaveURL(path);
      if (configured) {
        await expect(dialog.getByRole("link", { name: "Open the booking calendar on Calendly" })).toHaveAttribute("href", bookingFixture);
        const iframe = dialog.locator("iframe");
        await expect(iframe).toHaveAttribute("src", bookingFixture);
        await expect(iframe).toHaveAttribute("loading", "lazy");
        await expect(iframe).toHaveAttribute("title", /VAJREX.*Calendly/);
        await iframe.scrollIntoViewIfNeeded();
        await expect.poll(() => calendarRequests).toBe(requestsBefore + index + 1);
      } else {
        await expect(dialog.getByRole("status")).toContainText("currently unavailable");
        await expect(dialog.locator("iframe")).toHaveCount(0);
      }
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    }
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
    "https://calendly.com/owner/ev\tent",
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
  const nav = page.getByRole("navigation", { name: "Main navigation" });
  await nav.getByRole("link", { name: "Services" }).click();
  await expect(page).toHaveURL(/#services$/);
  await expect(page.locator("#insights article")).toHaveCount(3);
  const questions = page.locator("details.faq");
  await questions.nth(0).locator("summary").focus();
  await page.keyboard.press("Enter");
  await questions.nth(1).locator("summary").focus();
  await page.keyboard.press("Enter");
  await expect(questions.nth(0)).not.toHaveAttribute("open", "");
  await expect(questions.nth(1)).toHaveAttribute("open", "");
  await page.keyboard.press("Enter");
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
  await expect(page.getByRole("button", { name: "Close menu" })).toHaveAttribute("aria-expanded", "true");
  await nav.getByRole("link", { name: "Services" }).focus();
  await page.keyboard.press("Escape");
  await expect(menu).toBeFocused();
  await expect(nav).toBeHidden();
  await menu.click();
  await nav.getByRole("link", { name: "Industries" }).click();
  await expect(page).toHaveURL(/industries$/);
  await expect(nav).toBeHidden();
});

for (const width of [320, 390, 768, 1024, 1440, 1920, 2560]) {
  test("V4.1 layout at " + width + "px has no page overflow", async ({ page }) => {
    test.skip(mode !== "missing");
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready.then(() => null));
    await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
    const layout = await page.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      services: getComputedStyle(document.querySelector("#services .grid")!).gridTemplateColumns.split(" ").length,
      journey: getComputedStyle(document.querySelector("#approach .process")!).gridTemplateColumns.split(" ").length,
    }));
    expect(layout).toEqual({
      width,
      services: width <= 455 ? 1 : width <= 1100 ? 2 : 4,
      journey: width <= 720 ? 1 : 4,
    });
  });
}

test("portfolio and insight routes have useful navigation and metadata", async ({ page, request }) => {
  await page.goto("/");
  const main = page.getByRole("main");
  await main.getByRole("link", { name: "Creative portfolio" }).click();
  await expect(page.getByRole("heading", { name: "Creative portfolio" })).toBeVisible();
  await expect(main.getByText(/approved creative work/i)).toBeVisible();
  await expect(main.locator(".creative-section")).toHaveCount(6);
  await expect(main.locator("select, video")).toHaveCount(0);
  expect((await request.get("/work/unknown")).status()).toBe(404);
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Case studies" }).click();
  await expect(main.getByText(/verified case studies/i)).toBeVisible();
  await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "Insights" }).click();
  await expect(main.getByRole("article")).toHaveCount(3);
  await main.getByRole("link", { name: /why useful content/i }).click();
  await expect(page).toHaveURL(/insights\/useful-content$/);
  await expect(page).toHaveTitle(/Why useful content.*VAJREX/);
  await expect(main.getByRole("heading", { name: "Related insights" })).toBeVisible();
  const photo = main.getByRole("img", { name: /marking up planning notes/ });
  await expect(photo).toBeVisible();
  await expect.poll(() => photo.evaluate((node: HTMLImageElement) => node.naturalWidth)).toBeGreaterThan(0);
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", indexable ? "index, follow" : "noindex, nofollow");
  if (configured) {
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", testOrigin + "/insights/useful-content");
  }
  await main.getByRole("link", { name: "All insights" }).click();
  await expect(page).toHaveURL(/insights$/);
  expect((await request.get("/insights/unknown")).status()).toBe(404);
});

test("growth stages and FAQ work without JavaScript", async ({ browser }) => {
  test.skip(mode !== "missing");
  const context = await browser.newContext({ javaScriptEnabled: false, reducedMotion: "reduce" });
  try {
    const page = await context.newPage();
    await page.goto("/");
    const journey = page.locator("#approach");
    for (const stage of ["Understand", "Position", "Execute", "Refine"]) {
      await expect(journey.getByRole("heading", { name: stage, exact: true })).toBeVisible();
    }
    const questions = page.locator("details.faq");
    await questions.nth(0).locator("summary").click();
    await questions.nth(1).locator("summary").click();
    await expect(questions.nth(0).locator("p")).toBeHidden();
    await expect(questions.nth(1).locator("p")).toBeVisible();
  } finally {
    await context.close();
  }
});

test("configured booking fits mobile and retains the external fallback without JavaScript", async ({ browser }) => {
  test.skip(mode !== "configured");
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 320, height: 720 },
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Book a growth consultation" }))
      .toHaveAttribute("href", bookingFixture);
    await expect(page.locator("iframe")).toHaveCount(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
  } finally {
    await context.close();
  }
});

test("all five industry cards lead to distinct pages with preview-safe metadata", async ({ page, request }) => {
  const slugs = ["healthcare", "real-estate", "ecommerce", "finance", "personal-branding"];
  await page.goto("/");
  await expect(page.locator("#industries .industry-link")).toHaveCount(slugs.length);
  const headings = new Set();
  for (const slug of slugs) {
    const path = "/industries/" + slug;
    await page.locator(`#industries a[href="${path}"]`).click();
    await expect(page).toHaveURL(path);
    headings.add(await page.getByRole("heading", { level: 1 }).textContent());
    await expect(page.getByRole("heading", { name: "Measurement and optimization" })).toBeVisible();
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", indexable ? "index, follow" : "noindex, nofollow");
    await page.goto("/");
  }
  expect(headings.size).toBe(5);
  expect((await request.get("/industries/unknown")).status()).toBe(404);
});

test("mobile journey draws in stages during normal motion and stays readable when reduced", async ({ page }) => {
  test.skip(mode !== "missing");
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const map = page.locator(".journey-map");
  const path = map.locator(".journey-vertical .journey-progress");
  await expect(path).toHaveAttribute("stroke-dashoffset", "1");
  const scrollToProgress = (fraction: number) => map.evaluate((element, progress) => {
    const { top, height } = element.getBoundingClientRect();
    window.scrollTo({ top: window.scrollY + top - window.innerHeight * .73 + height * progress, behavior: "instant" });
  }, fraction);
  await scrollToProgress(.42);
  await expect.poll(() => path.getAttribute("stroke-dashoffset").then(Number)).toBeLessThan(.65);
  await expect(map.locator("li[data-arrived]")).toHaveCount(2);
  await scrollToProgress(1.12);
  await expect(path).toHaveAttribute("stroke-dashoffset", "0");
  await expect(map.locator("li[data-arrived]")).toHaveCount(4);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(map).not.toHaveAttribute("data-motion", "active");
  await expect(map.getByRole("heading", { name: "Refine" })).toBeVisible();
});
