// spec: specs/erstgespraech.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { ErstgespraechPage } from '../pages/ErstgespraechPage';

test.describe('Seiteninhalt und Layout', () => {
  let erstgespraechPage: ErstgespraechPage;

  test.beforeEach(async ({ page }) => {
    erstgespraechPage = new ErstgespraechPage(page);
    await erstgespraechPage.goto();
  });

  test('Korrekte Seitenüberschrift und Beschreibungstext werden angezeigt', async ({ page }) => {
    // 2. Prüfe den Seitentitel im Browser-Tab
    await expect(page).toHaveTitle('Kontakt | codesurfer');

    // 3. Prüfe die H1-Überschrift auf der Seite
    await expect(erstgespraechPage.pageHeading).toBeVisible();

    // 4. Prüfe den Beschreibungstext unterhalb der Überschrift
    await expect(erstgespraechPage.descriptionText).toBeVisible();
  });

  test('Alle Formularfelder sind sichtbar und haben korrekte Platzhaltertexte', async () => {
    // 2. Prüfe ob das Feld 'Name' sichtbar ist
    await expect(erstgespraechPage.nameField).toBeVisible();

    // 3. Prüfe ob das Feld 'E-Mail' sichtbar ist
    await expect(erstgespraechPage.emailField).toBeVisible();

    // 4. Prüfe ob das Feld 'Nachricht' sichtbar ist
    await expect(erstgespraechPage.messageField).toBeVisible();

    // 5. Prüfe ob der Absende-Button 'Nachricht senden' sichtbar ist
    await expect(erstgespraechPage.submitButton).toBeVisible();

    // 6. Prüfe ob der Zeichenzähler '0 / 2500 Zeichen' angezeigt wird
    await expect(erstgespraechPage.characterCounter(0)).toBeVisible();
  });
});
