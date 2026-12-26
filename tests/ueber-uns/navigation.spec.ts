// spec: specs/ueber-uns.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { UeberUnsPage } from '../pages/UeberUnsPage';

test.describe('Navigation', () => {
  let ueberUnsPage: UeberUnsPage;

  test.beforeEach(async ({ page }) => {
    ueberUnsPage = new UeberUnsPage(page);
    await ueberUnsPage.goto();
  });

  test('Header-Logo navigiert zur Startseite', async ({ page }) => {
    // 2. Klicke auf das codesurfer-Logo im Header
    await ueberUnsPage.header.logoLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/');
  });

  test('Header-Navigation "Schulungen" navigiert zur Schulungsseite', async ({ page }) => {
    // 2. Klicke auf den Link "Schulungen" in der Header-Navigation
    await ueberUnsPage.header.schulungenLink.click();

    await expect(page).toHaveURL(/\/schulungen\//);
  });

  test('Header-Navigation "Über uns" ist auf der aktuellen Seite sichtbar', async ({ page }) => {
    // 2. Prüfe, dass der Link "Über uns" in der Header-Navigation vorhanden ist
    await expect(ueberUnsPage.header.ueberUnsLink).toBeVisible();

    await expect(page).toHaveURL('https://www.codesurfer.io/ueber-uns');
  });

  test('Header-Navigation "Wissen" navigiert zur Wissensseite', async ({ page }) => {
    // 2. Klicke auf den Link "Wissen" in der Header-Navigation
    await ueberUnsPage.header.wissenLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/wissen');
  });

  test('Header-Navigation "Erstgespräch" navigiert zur Erstgespräch-Seite', async ({ page }) => {
    // 2. Klicke auf den Link "Erstgespräch" in der Header-Navigation
    await ueberUnsPage.header.erstgespraechLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/erstgespraech');
  });

  test('Footer-Navigation "Home" navigiert zur Startseite', async ({ page }) => {
    // 2. Klicke auf den Link "Home" im Footer
    await ueberUnsPage.footer.homeLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/');
  });

  test('Footer-Navigation "Erstgespräch" navigiert korrekt', async ({ page }) => {
    // 2. Klicke auf den Link "Erstgespräch" im Footer
    await ueberUnsPage.footer.schulungenLink.click();

    await expect(page).toHaveURL(/\/schulungen\//);
  });

  test('Footer-Link "Impressum" navigiert korrekt', async ({ page }) => {
    // 2. Klicke auf den Link "Impressum" im Footer
    await ueberUnsPage.footer.impressumLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/impressum');
  });

  test('Footer-Link "Datenschutz" navigiert korrekt', async ({ page }) => {
    // 2. Klicke auf den Link "Datenschutz" im Footer
    await ueberUnsPage.footer.datenschutzLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/datenschutz');
  });

  test('Footer-Link "AGB" navigiert korrekt', async ({ page }) => {
    // 2. Klicke auf den Link "AGB" im Footer
    await ueberUnsPage.footer.agbLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/agb');
  });
});
