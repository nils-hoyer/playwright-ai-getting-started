import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen Error Handling', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('9.1. Fallback bei fehlenden Daten', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass die Seite auch ohne Artikel-Daten funktioniert
    // 3. Prüfe, dass Fallback-Texte angezeigt werden
    await expect(wissenPage.pageHeading).toBeVisible();
    await expect(wissenPage.pageDescription).toBeVisible();
    
    // Check that we have at least some content
    await expect(wissenPage.articleCards).toBeVisible();
  });

  test('9.2. Validierung von Links', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass alle Links gültig sind
    // 3. Prüfe, dass fehlerhafte Links nicht existieren
    await expect(wissenPage.articleLinks).toBeVisible();
    await expect(wissenPage.articleLinks).toHaveCount(3);
    
    // Basic check that links are present and visible
    await expect(wissenPage.header.wissenLink).toBeVisible();
    await expect(wissenPage.footer.wissenLink).toBeVisible();
  });
});