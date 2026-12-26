// spec: specs/ueber-uns.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { UeberUnsPage } from '../pages/UeberUnsPage';

test.describe('External Links', () => {
  let ueberUnsPage: UeberUnsPage;

  test.beforeEach(async ({ page }) => {
    ueberUnsPage = new UeberUnsPage(page);
    await ueberUnsPage.goto();
  });

  test('GitHub-Link in der Story-Sektion verweist auf das korrekte Profil', async () => {
    // 2. Prüfe, dass der GitHub-Profillink "Github Profil" in der Story-Sektion sichtbar ist
    await expect(ueberUnsPage.githubProfileLink).toBeVisible();

    // 3. Prüfe das href-Attribut des Links
    await expect(ueberUnsPage.githubProfileLink).toHaveAttribute('href', 'https://github.com/nils-hoyer');
  });

  test('Agentur für Arbeit Partner-Link verweist auf mein-now.de', async () => {
    // 2. Prüfe, dass der Agentur für Arbeit Partner-Link sichtbar ist
    await expect(ueberUnsPage.agenturFuerArbeitLink).toBeVisible();

    // 3. Prüfe das href-Attribut des Links
    await expect(ueberUnsPage.agenturFuerArbeitLink).toHaveAttribute('href', /mein-now\.de/);
  });

  test('IHK Partner-Link verweist auf wis.ihk.de', async () => {
    // 2. Prüfe, dass der IHK Partner-Link sichtbar ist
    await expect(ueberUnsPage.ihkLink).toBeVisible();

    // 3. Prüfe das href-Attribut des Links
    await expect(ueberUnsPage.ihkLink).toHaveAttribute('href', /wis\.ihk\.de/);
  });

  test('AMS Österreich Partner-Link verweist auf weiterbildungsdatenbank.at', async () => {
    // 2. Prüfe, dass der AMS Österreich Partner-Link sichtbar ist
    await expect(ueberUnsPage.amsOesterreichLink).toBeVisible();

    // 3. Prüfe das href-Attribut des Links
    await expect(ueberUnsPage.amsOesterreichLink).toHaveAttribute('href', /weiterbildungsdatenbank\.at/);
  });

  test('LinkedIn Social-Link im Footer verweist auf das korrekte Profil', async () => {
    // 2. Prüfe das href-Attribut des Links "Nils Hoyer auf LinkedIn"
    await expect(ueberUnsPage.footer.linkedinLink).toBeVisible();
    await expect(ueberUnsPage.footer.linkedinLink).toHaveAttribute('href', 'https://www.linkedin.com/in/nils-hoyer-9948a978');
  });

  test('GitHub Social-Link im Footer verweist auf das korrekte Profil', async () => {
    // 2. Prüfe das href-Attribut des Links "Nils Hoyer auf GitHub"
    await expect(ueberUnsPage.footer.githubLink).toBeVisible();
    await expect(ueberUnsPage.footer.githubLink).toHaveAttribute('href', 'https://github.com/nils-hoyer');
  });

  test('RSS Feed-Link im Footer ist vorhanden', async () => {
    // 2. Prüfe das href-Attribut des "RSS Feed"-Links
    await expect(ueberUnsPage.footer.rssFeedLink).toBeVisible();
    await expect(ueberUnsPage.footer.rssFeedLink).toHaveAttribute('href', '/rss.xml');
  });
});
