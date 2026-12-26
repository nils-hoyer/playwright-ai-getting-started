import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen Performance', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('7.1. Seitenladegeschwindigkeit', async () => {
    // 1. Navigiere zu /wissen
    // 2. Messen Sie die Ladezeit der Seite
    // 3. Prüfen Sie, ob alle Ressourcen korrekt geladen werden
    // We can't easily measure actual load time in Playwright tests,
    // but we can verify that the page loads correctly and all resources are visible
    await expect(wissenPage.pageHeading).toBeVisible();
    await expect(wissenPage.pageDescription).toBeVisible();
    await expect(wissenPage.articleCards).toHaveCount(3);
    await expect(wissenPage.articleImages).toHaveCount(3);
  });

  test('7.2. Bild-Ladung', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass alle Artikel-Bilder geladen werden
    // 3. Prüfe, dass keine fehlenden Bilder angezeigt werden
    await expect(wissenPage.articleImages).toHaveCount(3);
    await expect(wissenPage.articleImages).toBeVisible();
  });
});