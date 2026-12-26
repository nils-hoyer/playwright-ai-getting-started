import { type Page, type Locator } from '@playwright/test';

export class HeaderComponent {
  readonly logoLink: Locator;
  readonly schulungenLink: Locator;
  readonly ueberUnsLink: Locator;
  readonly wissenLink: Locator;
  readonly erstgespraechLink: Locator;

  constructor(page: Page) {
    const banner = page.getByRole('banner');
    const navList = page.getByRole('list');

    this.logoLink = banner.getByRole('link', { name: 'codesurfer logo codesurfer' });
    this.schulungenLink = navList.getByRole('link', { name: 'Schulungen' });
    this.ueberUnsLink = navList.getByRole('link', { name: 'Über uns' });
    this.wissenLink = navList.getByRole('link', { name: 'Wissen' });
    this.erstgespraechLink = navList.getByRole('link', { name: 'Erstgespräch' });
  }
}
