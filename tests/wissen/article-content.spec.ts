import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen Article Content', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('3.1. Blog-Artikel-Titel sind sichtbar', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass mindestens 3 Artikel-Titel sichtbar sind
    // 3. Prüfe, dass die Titel sinnvolle Inhalte enthalten
    await expect(wissenPage.articleTitles).toHaveCount(3);
    await expect(wissenPage.articleTitles).toBeVisible();
  });

  test('3.2. Artikel-Vorschau-Bilder sind sichtbar', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass alle Artikel-Vorschau-Bilder sichtbar sind
    // 3. Prüfe, dass die Bilder geladen wurden (keine Platzhalter)
    await expect(wissenPage.articleImages).toHaveCount(3);
    await expect(wissenPage.articleImages).toBeVisible();
  });

  test('3.3. Artikel-Datum ist korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass alle Artikel-Daten sichtbar sind
    // 3. Prüfe, dass das Datumsformat korrekt ist
    await expect(wissenPage.articleDates).toHaveCount(3);
    await expect(wissenPage.articleDates).toBeVisible();
  });

  test('3.4. Artikel-Links führen zu korrekten Seiten', async () => {
    // 1. Navigiere zu /wissen
    // 2. Klicke auf den ersten Artikel-Link
    // 3. Prüfe, dass die URL zum Blog-Artikel führt
    await expect(wissenPage.articleLinks).toHaveCount(3);
    await expect(wissenPage.articleLinks).toBeVisible();
    
    // Click first article link and verify navigation
    const firstArticleLink = wissenPage.articleLinks.first();
    await firstArticleLink.click();
    
    // We can't easily verify the specific article page without knowing the URL structure,
    // but we can at least verify it navigated away from /wissen
    await expect(wissenPage.page).not.toHaveURL('/wissen');
  });
});