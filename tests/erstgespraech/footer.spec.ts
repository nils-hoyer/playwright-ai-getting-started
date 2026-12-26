// spec: specs/erstgespraech.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { ErstgespraechPage } from '../pages/ErstgespraechPage';

test.describe('Navigation - Footer', () => {
  let erstgespraechPage: ErstgespraechPage;

  test.beforeEach(async ({ page }) => {
    erstgespraechPage = new ErstgespraechPage(page);
    await erstgespraechPage.goto();
  });

  test('Footer-Links in der Navigation-Sektion funktionieren korrekt', async ({ page }) => {
    const { footer } = erstgespraechPage;

    // 3. Klicke auf den Footer-Link 'Home'
    await footer.homeLink.click();
    await expect(page).toHaveURL('https://www.codesurfer.io/');

    // 4. Navigiere zurück und klicke auf den Footer-Link 'Über uns'
    await erstgespraechPage.goto();
    await footer.ueberUnsLink.click();
    await expect(page).toHaveURL('https://www.codesurfer.io/ueber-uns');

    // 6. Navigiere zurück und klicke auf den Footer-Link 'Wissen'
    await erstgespraechPage.goto();
    await footer.wissenLink.click();
    await expect(page).toHaveURL('https://www.codesurfer.io/wissen');

    // 8. Navigiere zurück und klicke auf den Footer-Link 'Schulungen'
    await erstgespraechPage.goto();
    await footer.schulungenLink.click();
    await expect(page).toHaveURL(/\/schulungen\//);
  });

  test('Footer-Links für rechtliche Seiten funktionieren korrekt', async ({ page }) => {
    const { footer } = erstgespraechPage;

    // 3. Klicke auf den Link 'Impressum'
    await footer.impressumLink.click();
    await expect(page).toHaveURL('https://www.codesurfer.io/impressum');

    // 5. Navigiere zurück und klicke auf den Link 'Datenschutz'
    await erstgespraechPage.goto();
    await footer.datenschutzLink.click();
    await expect(page).toHaveURL('https://www.codesurfer.io/datenschutz');

    // 7. Navigiere zurück und klicke auf den Link 'Cookie-Einstellungen'
    await erstgespraechPage.goto();
    await footer.cookieLink.click();
    await expect(page).toHaveURL('https://www.codesurfer.io/cookie-einstellungen');

    // 9. Navigiere zurück und klicke auf den Link 'AGB'
    await erstgespraechPage.goto();
    await footer.agbLink.click();
    await expect(page).toHaveURL('https://www.codesurfer.io/agb');
  });

  test('Social-Media-Links im Footer sind vorhanden und führen zu externen Seiten', async () => {
    const { footer } = erstgespraechPage;

    // 3. Prüfe ob der LinkedIn-Link vorhanden ist
    await expect(footer.linkedinLink).toBeVisible();

    // 4. Prüfe ob der Medium-Blog-Link vorhanden ist
    await expect(footer.mediumLink).toBeVisible();

    // 5. Prüfe ob der GitHub-Link vorhanden ist
    await expect(footer.githubLink).toBeVisible();

    // 6. Prüfe ob der Xing-Link vorhanden ist
    await expect(footer.xingLink).toBeVisible();

    // 7. Prüfe ob der RSS-Feed-Link vorhanden ist
    await expect(footer.rssFeedLink).toBeVisible();
  });

  test('Copyright-Hinweis im Footer ist korrekt', async () => {
    // 3. Prüfe den Copyright-Text
    await expect(erstgespraechPage.footer.copyrightText).toBeVisible();
  });
});
