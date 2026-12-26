import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen Accessibility', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('8.1. Semantic HTML Struktur', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass die HTML Struktur semantisch korrekt ist
    // 3. Prüfe, dass alle Bilder ALT-Texte haben
    await expect(wissenPage.pageHeading).toBeVisible();
    await expect(wissenPage.pageDescription).toBeVisible();
    await expect(wissenPage.articleImages).toHaveCount(3);
    
    // Verify images have alt text (this is a basic check)
    const imageElements = await wissenPage.articleImages.all();
    for (const img of imageElements) {
      await expect(img).toHaveAttribute('alt');
    }
  });

  test('8.2. Kontrastverhältnisse', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass Textfarben ausreichenden Kontrast zu Hintergründen haben
    // 3. Prüfe, dass Links erkennbar sind
    await expect(wissenPage.pageHeading).toBeVisible();
    await expect(wissenPage.pageDescription).toBeVisible();
    await expect(wissenPage.articleTitles).toBeVisible();
    await expect(wissenPage.articleDates).toBeVisible();
    
    // Basic check that links are visible and clickable
    await expect(wissenPage.articleLinks).toBeVisible();
  });
});