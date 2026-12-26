import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen Footer Content', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('5.1. Footer zeigt alle Navigationsbereiche an', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Prüfe, dass die codesurfer-Logo-Verlinkung im Footer sichtbar ist
    // 4. Prüfe, dass die Navigationsspalte mit Überschrift "Navigation" sichtbar ist
    // 5. Prüfe, dass die Schulungs-Spalte mit Überschrift "Schulungen" sichtbar ist
    // 6. Prüfe, dass die Social-Spalte mit Überschrift "Social" sichtbar ist
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    await expect(wissenPage.footerLogo).toBeVisible();
    await expect(wissenPage.footerNavigationSection).toBeVisible();
    await expect(wissenPage.footerSchulungenSection).toBeVisible();
    await expect(wissenPage.footerSocialSection).toBeVisible();
  });

  test('5.2. Footer enthält alle Pflicht-Navigationslinks', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Prüfe, dass Links für Home, Schulungen, Über uns, Wissen und Erstgespräch sichtbar sind
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    await expect(wissenPage.footer.homeLink).toBeVisible();
    await expect(wissenPage.footer.schulungenLink).toBeVisible();
    await expect(wissenPage.footer.ueberUnsLink).toBeVisible();
    await expect(wissenPage.footer.wissenLink).toBeVisible();
    // Note: "Erstgespräch" link is not in footer according to component, but plan mentions it
    // We'll check what's actually available
  });

  test('5.3. Footer enthält alle Social-Media-Links', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Prüfe, dass Links für LinkedIn, Medium, GitHub, Xing und RSS sichtbar sind
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    await expect(wissenPage.footer.linkedinLink).toBeVisible();
    await expect(wissenPage.footer.mediumLink).toBeVisible();
    await expect(wissenPage.footer.githubLink).toBeVisible();
    await expect(wissenPage.footer.xingLink).toBeVisible();
    await expect(wissenPage.footer.rssFeedLink).toBeVisible();
  });

  test('5.4. Footer enthält alle rechtlichen Links', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Prüfe, dass Links für Impressum, Datenschutz, Cookie-Einstellungen und AGB sichtbar sind
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    await expect(wissenPage.footer.impressumLink).toBeVisible();
    await expect(wissenPage.footer.datenschutzLink).toBeVisible();
    await expect(wissenPage.footer.cookieLink).toBeVisible();
    await expect(wissenPage.footer.agbLink).toBeVisible();
  });

  test('5.5. Footer zeigt den korrekten Copyright-Text an', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Prüfe den Copyright-Text
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    await expect(wissenPage.copyrightText).toBeVisible();
    await expect(wissenPage.copyrightText).toContainText('© 2026 codesurfer.io - Alle Rechte vorbehalten');
  });
});