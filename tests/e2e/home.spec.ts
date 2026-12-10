import { expect, test } from "@playwright/test";

test("home links to both product document sets", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "M33R Studio", level: 1, exact: true })).toBeVisible();
  await page.locator("header").getByRole("link", { name: "All Products", exact: true }).click();
  await expect(page.locator("main").getByRole("heading", { name: "Products", exact: true })).toBeVisible();

  for (const product of ["M33RA", "CodeTap"]) {
    await page.locator("main").getByRole("link", { name: product, exact: true }).click();
    await expect(page.getByRole("heading", { name: product, exact: true })).toBeVisible();
    for (const document of ["Application Policy", "Privacy Policy"]) {
      await page.getByRole("link", { name: new RegExp(document) }).click();
      await expect(page.getByRole("heading", { name: document })).toBeVisible();
      await page.locator("main").getByRole("link", { name: product, exact: true }).click();
    }
    await page.locator("main").getByRole("link", { name: "Products", exact: true }).click();
  }
});

for (const viewport of [{ width: 1366, height: 768 }, { width: 390, height: 844 }, { width: 320, height: 568 }]) {
  test(`home navigation and FAQ work at ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport);
    await page.goto("/");
    await expect(page.getByAltText("Make Beauty. Remove Friction.")).toBeVisible();
    await expect(page.getByRole("link", { name: "Explore Products" })).toBeInViewport({ ratio: 1 });
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth)).toBe(true);

    const products = page.getByRole("region", { name: "Our Products" });
    await expect(products.getByRole("link")).toHaveCount(2);
    await products.getByRole("link", { name: "CodeTap", exact: true }).press("Enter");
    await expect(page.getByRole("region", { name: "CodeTap", exact: true })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "CodeTap の製品ページ", exact: true })).toBeFocused();
    await page.locator("header").getByRole("link", { name: "About", exact: true }).click();
    await expect(page.locator("#about")).toBeInViewport();

    const faqLink = page.getByRole("navigation", { name: "セクションナビゲーション" }).getByRole("link", { name: "FAQ", exact: true });
    await faqLink.press("Enter");
    await expect(page.getByRole("region", { name: "よくある質問", exact: true })).toBeFocused();
    await expect(faqLink).toHaveAttribute("aria-current", "location");

    const faq = page.locator("details").nth(1);
    await expect(faq).not.toHaveAttribute("open");
    await faq.locator("summary").focus();
    await page.keyboard.press("Enter");
    await expect(faq).toHaveAttribute("open", "");
    await expect(faq.locator("p")).toBeVisible();
    await page.keyboard.press("Enter");
    await expect(faq).not.toHaveAttribute("open");

    await page.locator("header").getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page.locator("footer")).toBeInViewport();
    await expect(page.getByText("© M33R Studio")).toHaveCSS("opacity", "1");
  });
}
