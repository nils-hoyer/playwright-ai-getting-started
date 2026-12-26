// spec: specs/ueber-uns.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { UeberUnsPage } from '../pages/UeberUnsPage';

test.describe('Page Content', () => {
  let ueberUnsPage: UeberUnsPage;

  test.beforeEach(async ({ page }) => {
    ueberUnsPage = new UeberUnsPage(page);
    await ueberUnsPage.goto();
  });

  test('Hero-Sektion wird korrekt angezeigt', async ({ page }) => {
    // 2. Prüfe den Seitentitel im Browser-Tab
    await expect(page).toHaveTitle('Über uns | codesurfer');

    // 3. Prüfe, dass die Überschrift "Lerne von Experten" (h1) sichtbar ist
    await expect(ueberUnsPage.pageHeading).toBeVisible();

    // 4. Prüfe, dass der Beschreibungstext unterhalb der Überschrift sichtbar ist
    await expect(ueberUnsPage.heroDescription).toBeVisible();
  });

  test('Story-Sektion wird vollständig angezeigt', async () => {
    // 2. Prüfe, dass die Überschrift "Unsere Story" (h2) sichtbar ist
    await expect(ueberUnsPage.storyHeading).toBeVisible();

    // 3. Prüfe, dass der Text "Moin, ich bin Nils aus Hamburg" sichtbar ist
    await expect(ueberUnsPage.storyText).toBeVisible();

    // 4. Prüfe, dass der GitHub-Profillink "Github Profil" sichtbar ist
    await expect(ueberUnsPage.githubProfileLink).toBeVisible();
  });

  test('"Was uns ausmacht"-Sektion mit allen drei Karten wird angezeigt', async () => {
    // 2. Prüfe, dass die Überschrift "Was uns ausmacht" (h2) sichtbar ist
    await expect(ueberUnsPage.wasUnsMausmachtHeading).toBeVisible();

    // 3. Prüfe, dass die Karte "Unsere Mission" sichtbar ist
    await expect(ueberUnsPage.missionCard).toBeVisible();

    // 4. Prüfe, dass die Karte "Unsere Vision" sichtbar ist
    await expect(ueberUnsPage.visionCard).toBeVisible();

    // 5. Prüfe, dass die Karte "Unsere Expertise" sichtbar ist
    await expect(ueberUnsPage.expertiseCard).toBeVisible();
  });

  test('Alle fünf Kundenlogos werden angezeigt', async () => {
    // 2. Prüfe, dass die Überschrift "Kunden aus führenden Unternehmen" (h2) sichtbar ist
    await expect(ueberUnsPage.kundenHeading).toBeVisible();

    // 3. Prüfe, dass das BMW-Logo sichtbar ist
    await expect(ueberUnsPage.bmwLogo).toBeVisible();

    // 4. Prüfe, dass das About You-Logo sichtbar ist
    await expect(ueberUnsPage.aboutYouLogo).toBeVisible();

    // 5. Prüfe, dass das Deutsche Bahn-Logo sichtbar ist
    await expect(ueberUnsPage.deutscheBahnLogo).toBeVisible();

    // 6. Prüfe, dass das Fielmann-Logo sichtbar ist
    await expect(ueberUnsPage.fielmannLogo).toBeVisible();

    // 7. Prüfe, dass das Hanseatic Bank-Logo sichtbar ist
    await expect(ueberUnsPage.hanseaticBankLogo).toBeVisible();
  });

  test('Partner-Sektion mit allen drei Partnern wird angezeigt', async () => {
    // 2. Prüfe, dass die Überschrift "Offizielle Partner" (h2) sichtbar ist
    await expect(ueberUnsPage.partnerHeading).toBeVisible();

    // 3. Prüfe, dass der Einleitungstext zur Partner-Sektion sichtbar ist
    await expect(ueberUnsPage.partnerDescription).toBeVisible();

    // 4. Prüfe, dass der Link "Agentur für Arbeit logo Geförderte Weiterbildungen" sichtbar ist
    await expect(ueberUnsPage.agenturFuerArbeitLink).toBeVisible();

    // 5. Prüfe, dass der Link "IHK logo Zertifizierte Bildungsträger" sichtbar ist
    await expect(ueberUnsPage.ihkLink).toBeVisible();

    // 6. Prüfe, dass der Link "AMS Österreich logo Anerkannte Schulungen" sichtbar ist
    await expect(ueberUnsPage.amsOesterreichLink).toBeVisible();
  });
});
