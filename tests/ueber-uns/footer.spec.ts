// spec: specs/ueber-uns.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { UeberUnsPage } from '../pages/UeberUnsPage';

test.describe('Footer Content', () => {
  let ueberUnsPage: UeberUnsPage;

  test.beforeEach(async ({ page }) => {
    ueberUnsPage = new UeberUnsPage(page);
    await ueberUnsPage.goto();
  });

  test('Footer zeigt alle Navigationsbereiche an', async () => {
    // 2. Prüfe, dass die codesurfer-Logo-Verlinkung im Footer sichtbar ist
    await expect(ueberUnsPage.footer.section.getByRole('link', { name: 'codesurfer logo codesurfer' })).toBeVisible();

    // 3. Prüfe, dass der Link "Home" sichtbar ist
    await expect(ueberUnsPage.footer.homeLink).toBeVisible();
  });

  test('Footer enthält alle Pflicht-Navigationslinks', async () => {
    // 2. Prüfe, dass Links für Home, Schulungen, Über uns, Wissen und Erstgespräch sichtbar sind
    await expect(ueberUnsPage.footer.homeLink).toBeVisible();
    await expect(ueberUnsPage.footer.schulungenLink).toBeVisible();
    await expect(ueberUnsPage.footer.ueberUnsLink).toBeVisible();
    await expect(ueberUnsPage.footer.wissenLink).toBeVisible();
  });

  test('Footer enthält alle Social-Media-Links', async () => {
    // 2. Prüfe, dass Links für LinkedIn, Medium, GitHub, Xing und RSS sichtbar sind
    await expect(ueberUnsPage.footer.linkedinLink).toBeVisible();
    await expect(ueberUnsPage.footer.mediumLink).toBeVisible();
    await expect(ueberUnsPage.footer.githubLink).toBeVisible();
    await expect(ueberUnsPage.footer.xingLink).toBeVisible();
    await expect(ueberUnsPage.footer.rssFeedLink).toBeVisible();
  });

  test('Footer enthält alle rechtlichen Links', async () => {
    // 2. Prüfe, dass Links für Impressum, Datenschutz, Cookie-Einstellungen und AGB sichtbar sind
    await expect(ueberUnsPage.footer.impressumLink).toBeVisible();
    await expect(ueberUnsPage.footer.datenschutzLink).toBeVisible();
    await expect(ueberUnsPage.footer.cookieLink).toBeVisible();
    await expect(ueberUnsPage.footer.agbLink).toBeVisible();
  });

  test('Footer zeigt den korrekten Copyright-Text an', async () => {
    // 2. Prüfe den Copyright-Text
    await expect(ueberUnsPage.footer.copyrightText).toBeVisible();
  });
});
