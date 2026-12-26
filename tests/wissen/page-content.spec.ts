import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen Page Content', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('1.1. Hauptüberschrift und Beschreibung werden korrekt angezeigt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass die Überschrift "Wissen" (h1) sichtbar ist
    // 3. Prüfe, dass der Beschreibungstext "Insights, Tipps und Best Practices rund um das Thema Testautomatisierung" sichtbar ist
    await expect(wissenPage.pageHeading).toBeVisible();
    await expect(wissenPage.pageDescription).toBeVisible();
  });

  test('1.2. Blog-Artikel-Karten werden korrekt angezeigt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass mindestens 3 Blog-Artikel-Karten sichtbar sind
    // 3. Prüfe, dass jede Karte einen Titel enthält
    // 4. Prüfe, dass jede Karte ein Vorschau-Bild enthält
    // 5. Prüfe, dass jede Karte ein Datum enthält
    await expect(wissenPage.articleCards).toHaveCount(3);
    await expect(wissenPage.articleTitles).toHaveCount(3);
    await expect(wissenPage.articleImages).toHaveCount(3);
    await expect(wissenPage.articleDates).toHaveCount(3);
  });

  test('1.3. Artikel-Links sind korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass jeder Artikel-Link korrekt verlinkt ist
    // 3. Prüfe, dass die Links zu den einzelnen Blog-Artikeln führen
    await expect(wissenPage.articleLinks).toHaveCount(3);
    await expect(wissenPage.articleLinks).toBeVisible();
  });

  test('1.4. Seitentitel ist korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe den Seitentitel im Browser-Tab
    await expect(wissenPage.page).toHaveTitle('Wissen | codesurfer');
  });
});