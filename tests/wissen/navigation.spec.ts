import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen Page Navigation', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('2.1. Header-Logo navigiert zur Startseite', async () => {
    // 1. Navigiere zu /wissen
    // 2. Klicke auf das codesurfer-Logo im Header
    await wissenPage.header.logoLink.click();
    await expect(wissenPage.page).toHaveURL('/');
  });

  test('2.2. Header-Navigation "Schulungen" navigiert zur Schulungsseite', async () => {
    // 1. Navigiere zu /wissen
    // 2. Klicke auf den Link "Schulungen" in der Header-Navigation
    await wissenPage.header.schulungenLink.click();
    await expect(wissenPage.page).toHaveURL('/schulungen/testautomatisierung-fuer-einsteiger-1001');
  });

  test('2.3. Header-Navigation "Über uns" navigiert zur Über-uns-Seite', async () => {
    // 1. Navigiere zu /wissen
    // 2. Klicke auf den Link "Über uns" in der Header-Navigation
    await wissenPage.header.ueberUnsLink.click();
    await expect(wissenPage.page).toHaveURL('/ueber-uns');
  });

  test('2.4. Header-Navigation "Wissen" ist auf der aktuellen Seite sichtbar', async () => {
    // 1. Navigiere zu /wissen
    // 2. Prüfe, dass der Link "Wissen" in der Header-Navigation vorhanden ist
    await expect(wissenPage.header.wissenLink).toBeVisible();
    await expect(wissenPage.page).toHaveURL('/wissen');
  });

  test('2.5. Header-Navigation "Erstgespräch" navigiert zur Erstgespräch-Seite', async () => {
    // 1. Navigiere zu /wissen
    // 2. Klicke auf den Link "Erstgespräch" in der Header-Navigation
    await wissenPage.header.erstgespraechLink.click();
    await expect(wissenPage.page).toHaveURL('/erstgespraech');
  });

  test('2.6. Footer-Navigation "Home" navigiert zur Startseite', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Klicke auf den Link "Home" im Footer
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wissenPage.footer.homeLink.click();
    await expect(wissenPage.page).toHaveURL('/');
  });

  test('2.7. Footer-Navigation "Erstgespräch" navigiert korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Klicke auf den Link "Erstgespräch" im Footer
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wissenPage.footer.ueberUnsLink.click();
    await expect(wissenPage.page).toHaveURL('/erstgespraech');
  });

  test('2.8. Footer-Link "Impressum" navigiert korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Klicke auf den Link "Impressum"
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wissenPage.footer.impressumLink.click();
    await expect(wissenPage.page).toHaveURL('/impressum');
  });

  test('2.9. Footer-Link "Datenschutz" navigiert korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Klicke auf den Link "Datenschutz"
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wissenPage.footer.datenschutzLink.click();
    await expect(wissenPage.page).toHaveURL('/datenschutz');
  });

  test('2.10. Footer-Link "AGB" navigiert korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Klicke auf den Link "AGB"
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await wissenPage.footer.agbLink.click();
    await expect(wissenPage.page).toHaveURL('/agb');
  });
});