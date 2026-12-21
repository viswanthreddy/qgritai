import { expect, test } from "@playwright/test";

const bookingUrl = "https://cal.com/viswanth-reddy-qjpzr1/30min";
const analytics = /googletagmanager\.com|google-analytics\.com|snap\.licdn\.com/;

test("booking target, sprint pricing, and responsive navigation", async ({ page, isMobile }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "The AI Opportunity Sprint.", exact: true })).toBeVisible();
  await expect(page.getByText("₹2.5L + GST", { exact: true })).toBeVisible();
  await expect(page.getByText("$5,000", { exact: true })).toBeVisible();
  if (isMobile) await page.getByRole("button", { name: "Toggle menu" }).click();
  const booking = page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Book a call" });
  await expect(booking).toBeVisible();
  await expect(booking).toHaveAttribute("href", bookingUrl);
  await expect(booking).toHaveAttribute("rel", /noopener/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);
});

test("fresh visitor and rejection send no analytics requests, including after reload", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", request => { if (analytics.test(request.url())) requests.push(request.url()); });
  await page.route(analytics, route => route.abort());
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Cookie choices" })).toBeVisible();
  await page.waitForTimeout(1000);
  expect(requests).toEqual([]);
  await page.getByRole("button", { name: "Decline", exact: true }).click();
  await expect(page.getByRole("region", { name: "Cookie choices" })).toHaveCount(0);
  await page.reload();
  await page.waitForTimeout(1000);
  await expect(page.getByRole("region", { name: "Cookie choices" })).toHaveCount(0);
  expect(requests).toEqual([]);
});

test("acceptance loads the configured Google tag and persists", async ({ page }) => {
  const requests: string[] = [];
  page.on("request", request => { if (analytics.test(request.url())) requests.push(request.url()); });
  // Observe the real tag request without sending test events to production analytics.
  await page.route(analytics, route => route.fulfill({ contentType: "application/javascript", body: "" }));
  await page.goto("/");
  await page.getByRole("button", { name: "Accept analytics" }).click();
  await expect.poll(() => requests.some(url => url === "https://www.googletagmanager.com/gtag/js?id=G-CDCPTVT2ZG")).toBe(true);
  await expect(page.getByRole("region", { name: "Cookie choices" })).toHaveCount(0);
  requests.length = 0;
  await page.reload();
  await expect.poll(() => requests.some(url => url.includes("G-CDCPTVT2ZG"))).toBe(true);
  await expect(page.getByRole("region", { name: "Cookie choices" })).toHaveCount(0);
});

test("theme follows the device until selected and persists across pages", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  await expect(page.getByRole("img", { name: "QGritAI" })).toHaveCount(2);
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(248, 251, 249)");
  await page.emulateMedia({ colorScheme: "dark" });
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(7, 16, 13)");
  await page.getByRole("button", { name: "Switch to light mode" }).click();
  await page.goto("/contact");
  await expect(page.getByLabel("Work email")).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await page.getByRole("button", { name: "Switch to dark mode" }).press("Enter");
  await page.emulateMedia({ colorScheme: "light" });
  await page.reload();
  await expect(page.locator("body")).toHaveCSS("background-color", "rgb(7, 16, 13)");
});
