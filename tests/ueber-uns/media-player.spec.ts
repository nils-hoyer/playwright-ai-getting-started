// spec: specs/ueber-uns.plan.md
// seed: seed.spec.ts

import { test, expect } from '@playwright/test';
import { UeberUnsPage } from '../pages/UeberUnsPage';

test.describe('Media Player', () => {
  let ueberUnsPage: UeberUnsPage;

  test.beforeEach(async ({ page }) => {
    ueberUnsPage = new UeberUnsPage(page);
    await ueberUnsPage.goto();
  });

  test('Medien-Element in der Hero-Sektion ist sichtbar', async () => {
    // 2. Prüfe, dass das Medien-Element in der Hero-Sektion sichtbar ist
    await expect(ueberUnsPage.mediaSlider).toBeVisible();
  });

  test('Fortschritts-Slider ist vorhanden und startet bei 0', async () => {
    // 2. Prüfe, dass der Slider im Medien-Player vorhanden ist und den Wert 0 hat
    await expect(ueberUnsPage.mediaSlider).toHaveValue('0');
  });

  test('Vollbild-Button ist sichtbar', async () => {
    // 2. Prüfe, dass der "Vollbild"-Button sichtbar ist
    await expect(ueberUnsPage.fullscreenButton).toBeVisible();
  });
});
