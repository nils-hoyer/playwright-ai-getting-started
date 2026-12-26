// spec: specs/erstgespraech.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { ErstgespraechPage } from '../pages/ErstgespraechPage';

test.describe('Kontaktformular - Validierung', () => {
  let erstgespraechPage: ErstgespraechPage;

  test.beforeEach(async ({ page }) => {
    erstgespraechPage = new ErstgespraechPage(page);
    await erstgespraechPage.goto();
  });

  test('Formular kann nicht ohne Pflichtfelder abgesendet werden', async () => {
    // 2. Lasse alle Felder leer und klicke auf den Button 'Nachricht senden'
    await erstgespraechPage.submit();

    // Das Formular wurde nicht abgesendet - Erfolgsbestätigung ist nicht sichtbar
    await expect(erstgespraechPage.submitButton).toBeVisible();
    // Das erste Pflichtfeld (Name) erhält den Fokus
    await expect(erstgespraechPage.nameField).toBeFocused();
  });

  test("Formular kann nicht ohne das Feld 'Name' abgesendet werden", async () => {
    // 2. Lasse das Feld 'Name' leer, fülle E-Mail und Nachricht
    await erstgespraechPage.emailField.fill('test@example.com');
    await erstgespraechPage.messageField.fill('Testnachricht');

    // 3. Klicke auf den Button 'Nachricht senden'
    await erstgespraechPage.submit();

    // Das Formular wurde nicht abgesendet
    await expect(erstgespraechPage.submitButton).toBeVisible();
    // Das Feld 'Name' erhält den Fokus
    await expect(erstgespraechPage.nameField).toBeFocused();
  });

  test("Formular kann nicht ohne das Feld 'E-Mail' abgesendet werden", async () => {
    // 2. Fülle Name und Nachricht, lasse E-Mail leer
    await erstgespraechPage.nameField.fill('Max Mustermann');
    await erstgespraechPage.messageField.fill('Testnachricht');

    // 3. Klicke auf den Button 'Nachricht senden'
    await erstgespraechPage.submit();

    // Das Formular wurde nicht abgesendet
    await expect(erstgespraechPage.submitButton).toBeVisible();
    // Das Feld 'E-Mail' erhält den Fokus
    await expect(erstgespraechPage.emailField).toBeFocused();
  });

  test('Ungültige E-Mail-Adresse wird abgelehnt', async () => {
    // 2-4. Fülle Name, ungültige E-Mail und Nachricht
    await erstgespraechPage.fillForm('Max Mustermann', 'das-ist-keine-email', 'Testnachricht');

    // 5. Klicke auf den Button 'Nachricht senden'
    await erstgespraechPage.submit();

    // Das Formular wurde nicht abgesendet
    await expect(erstgespraechPage.submitButton).toBeVisible();
    // Das E-Mail-Feld erhält den Fokus (native Browser-Validierung)
    await expect(erstgespraechPage.emailField).toBeFocused();
  });

  test('E-Mail ohne Domain-Suffix wird abgelehnt', async () => {
    // 2-4. Fülle Name, E-Mail ohne Domain-Suffix und Nachricht
    await erstgespraechPage.fillForm('Max Mustermann', 'max@mustermann', 'Testnachricht');

    // 5. Klicke auf den Button 'Nachricht senden'
    await erstgespraechPage.submit();

    // Das Formular wurde nicht abgesendet
    await expect(erstgespraechPage.submitButton).toBeVisible();
    // Das E-Mail-Feld erhält den Fokus
    await expect(erstgespraechPage.emailField).toBeFocused();
  });

  test('Maximale Zeichenanzahl im Nachrichtenfeld kann nicht überschritten werden', async () => {
    // 2. Generiere eine Zeichenkette mit genau 2500 Zeichen
    const maxText = 'a'.repeat(2500);

    // 3. Gib die 2500-Zeichen-Zeichenkette in das Feld 'Nachricht' ein
    await erstgespraechPage.messageField.fill(maxText);

    // 4. Prüfe den Zeichenzähler
    await expect(erstgespraechPage.characterCounter(2500)).toBeVisible();

    // 5. Versuche, weitere Zeichen in das Feld einzugeben
    await erstgespraechPage.messageField.press('a');

    // Der Zähler bleibt bei 2500
    await expect(erstgespraechPage.characterCounter(2500)).toBeVisible();
  });

  test('Sonderzeichen und Umlaute können im Nachrichtenfeld eingegeben werden', async () => {
    // 2. Gib Sonderzeichen in das Feld 'Name' ein und valide E-Mail
    await erstgespraechPage.nameField.fill('Müller & Söhne');
    await erstgespraechPage.emailField.fill('test@example.de');

    // 4. Gib Sonderzeichen und Umlaute in das Feld 'Nachricht' ein
    const specialText = 'Ä, Ö, Ü, ß, €, @, #, <script>alert(1)</script>';
    await erstgespraechPage.messageField.fill(specialText);

    // 5. Prüfe den Zeichenzähler
    await expect(erstgespraechPage.characterCounter(specialText.length)).toBeVisible();
  });
});
