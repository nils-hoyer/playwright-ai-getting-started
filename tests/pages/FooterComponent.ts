import { type Page, type Locator } from '@playwright/test';

export class FooterComponent {
  readonly section: Locator;
  readonly homeLink: Locator;
  readonly ueberUnsLink: Locator;
  readonly wissenLink: Locator;
  readonly schulungenLink: Locator;
  readonly impressumLink: Locator;
  readonly datenschutzLink: Locator;
  readonly cookieLink: Locator;
  readonly agbLink: Locator;
  readonly linkedinLink: Locator;
  readonly mediumLink: Locator;
  readonly githubLink: Locator;
  readonly xingLink: Locator;
  readonly rssFeedLink: Locator;
  readonly copyrightText: Locator;

  constructor(page: Page) {
    this.section = page.getByRole('contentinfo');

    this.homeLink = this.section.getByRole('link', { name: 'Home' });
    this.ueberUnsLink = this.section.getByRole('link', { name: 'Über uns' });
    this.wissenLink = this.section.getByRole('link', { name: 'Wissen' });
    this.schulungenLink = this.section.getByRole('link', { name: 'Schulungen' });
    this.impressumLink = this.section.getByRole('link', { name: 'Impressum' });
    this.datenschutzLink = this.section.getByRole('link', { name: 'Datenschutz' });
    this.cookieLink = this.section.getByRole('link', { name: 'Cookie-Einstellungen' });
    this.agbLink = this.section.getByRole('link', { name: 'AGB' });

    this.linkedinLink = page.getByRole('link', { name: 'Nils Hoyer auf LinkedIn' });
    this.mediumLink = page.getByRole('link', { name: 'Codesurfer Medium Blog' });
    this.githubLink = page.getByRole('link', { name: 'Nils Hoyer auf GitHub' });
    this.xingLink = page.getByRole('link', { name: 'Nils Hoyer auf Xing' });
    this.rssFeedLink = page.getByRole('link', { name: 'RSS Feed' });

    this.copyrightText = page.getByText('© 2026 codesurfer.io - Alle Rechte vorbehalten');
  }
}
