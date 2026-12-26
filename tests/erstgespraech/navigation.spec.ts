// spec: specs/erstgespraech.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { ErstgespraechPage } from '../pages/ErstgespraechPage';

test.describe('Navigation - Header', () => {
  let erstgespraechPage: ErstgespraechPage;

  test.beforeEach(async ({ page }) => {
    erstgespraechPage = new ErstgespraechPage(page);
    await erstgespraechPage.goto();
  });

  test('Logo-Link navigiert zur Startseite', async ({ page }) => {
    // 2. Klicke auf das codesurfer-Logo in der Header-Navigation
    await erstgespraechPage.header.logoLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/');
  });

  test("Header-Link 'Schulungen' navigiert zur Schulungsseite", async ({ page }) => {
    // 2. Klicke auf den Link 'Schulungen' in der Header-Navigation
    await erstgespraechPage.header.schulungenLink.click();

    await expect(page).toHaveURL(/\/schulungen\//);
  });

  test("Header-Link 'Über uns' navigiert zur Über-uns-Seite", async ({ page }) => {
    // 2. Klicke auf den Link 'Über uns' in der Header-Navigation
    await erstgespraechPage.header.ueberUnsLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/ueber-uns');
  });

  test("Header-Link 'Wissen' navigiert zur Wissensseite", async ({ page }) => {
    // 2. Klicke auf den Link 'Wissen' in der Header-Navigation
    await erstgespraechPage.header.wissenLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/wissen');
  });

  test("Header-Link 'Erstgespräch' bleibt auf der aktuellen Seite", async ({ page }) => {
    // 2. Klicke auf den Link 'Erstgespräch' in der Header-Navigation
    await erstgespraechPage.header.erstgespraechLink.click();

    await expect(page).toHaveURL('https://www.codesurfer.io/erstgespraech');
  });
});
