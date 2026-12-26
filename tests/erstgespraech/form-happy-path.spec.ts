// spec: specs/erstgespraech.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { ErstgespraechPage } from '../pages/ErstgespraechPage';

test.describe('Kontaktformular - Happy Path', () => {
  let erstgespraechPage: ErstgespraechPage;

  test.beforeEach(async ({ page }) => {
    erstgespraechPage = new ErstgespraechPage(page);
    await erstgespraechPage.goto();
  });

  // Übersprungen: Der Test sendet eine echte Kontaktanfrage an codesurfer.io.
  test.skip('Erfolgreiches Absenden des Formulars mit validen Daten', async () => {
    // 2-4. Fülle alle Formularfelder aus
    await erstgespraechPage.fillForm(
      'Max Mustermann',
      'max@mustermann.de',
      'Ich interessiere mich für eine Schulung zum Thema Testautomatisierung mit Playwright.'
    );

    // 5. Klicke auf den Button 'Nachricht senden'
    await erstgespraechPage.submit();

    await expect(erstgespraechPage.successMessage).toBeVisible();
  });

  test('Zeichenzähler aktualisiert sich korrekt bei Eingabe in das Nachrichtenfeld', async () => {
    // 2. Prüfe dass der Zeichenzähler initial '0 / 2500 Zeichen' anzeigt
    await expect(erstgespraechPage.characterCounter(0)).toBeVisible();

    // 3. Gib 'Hallo' in das Feld 'Nachricht' ein
    await erstgespraechPage.messageField.fill('Hallo');

    // 4. Prüfe den aktualisierten Zeichenzähler
    await expect(erstgespraechPage.characterCounter(5)).toBeVisible();

    // 5. Gib weitere Zeichen hinzu
    await erstgespraechPage.messageField.fill('Hallo, wie geht es dir?');

    // 6. Prüfe den erneut aktualisierten Zeichenzähler
    await expect(erstgespraechPage.characterCounter(23)).toBeVisible();
  });
});
