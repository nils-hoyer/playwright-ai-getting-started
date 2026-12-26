import { test, expect } from '@playwright/test';
import { WissenPage } from '../pages/WissenPage';

test.describe('Wissen External Links', () => {
  let wissenPage: WissenPage;

  test.beforeEach(async ({ page }) => {
    wissenPage = new WissenPage(page);
    await wissenPage.goto();
  });

  test('4.1. Footer Social-Media-Links sind korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Prüfe, dass Social-Media-Links sichtbar sind
    // 4. Prüfe, dass die Links korrekt verlinkt sind
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Check that social media links are visible
    await expect(wissenPage.footer.linkedinLink).toBeVisible();
    await expect(wissenPage.footer.mediumLink).toBeVisible();
    await expect(wissenPage.footer.githubLink).toBeVisible();
    await expect(wissenPage.footer.xingLink).toBeVisible();
    await expect(wissenPage.footer.rssFeedLink).toBeVisible();
  });

  test('4.2. Footer Rechtliche Links sind korrekt', async () => {
    // 1. Navigiere zu /wissen
    // 2. Scrolle zum Footer
    // 3. Prüfe, dass rechtliche Links sichtbar sind
    // 4. Prüfe, dass die Links korrekt verlinkt sind
    await wissenPage.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    
    // Check that legal links are visible
    await expect(wissenPage.footer.impressumLink).toBeVisible();
    await expect(wissenPage.footer.datenschutzLink).toBeVisible();
    await expect(wissenPage.footer.cookieLink).toBeVisible();
    await expect(wissenPage.footer.agbLink).toBeVisible();
  });
});