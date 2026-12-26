import { type Page, type Locator } from '@playwright/test';
import { HeaderComponent } from './HeaderComponent';
import { FooterComponent } from './FooterComponent';

export class WissenPage {
  readonly page: Page;
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  // Page Content
  readonly pageHeading: Locator;
  readonly pageDescription: Locator;
  readonly articleCards: Locator;
  readonly articleTitles: Locator;
  readonly articleImages: Locator;
  readonly articleDates: Locator;
  readonly articleLinks: Locator;

  // Footer Content
  readonly footerLogo: Locator;
  readonly footerNavigationSection: Locator;
  readonly footerSchulungenSection: Locator;
  readonly footerSocialSection: Locator;
  readonly footerHomeLink: Locator;
  readonly footerImpressumLink: Locator;
  readonly footerDatenschutzLink: Locator;
  readonly footerAgbLink: Locator;
  readonly copyrightText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);

    // Page Content
    this.pageHeading = page.getByRole('heading', { name: 'Wissen' });
    this.pageDescription = page.getByText('Insights, Tipps und Best Practices rund um das Thema Testautomatisierung');
    this.articleCards = page.getByTestId('article-card');
    this.articleTitles = page.getByTestId('article-title');
    this.articleImages = page.getByTestId('article-image');
    this.articleDates = page.getByTestId('article-date');
    this.articleLinks = page.getByTestId('article-link');

    // Footer Content
    this.footerLogo = page.getByRole('img', { name: 'codesurfer.io Logo' });
    this.footerNavigationSection = page.getByRole('heading', { name: 'Navigation' });
    this.footerSchulungenSection = page.getByRole('heading', { name: 'Schulungen' });
    this.footerSocialSection = page.getByRole('heading', { name: 'Social' });
    this.footerHomeLink = page.getByRole('link', { name: 'Home' });
    this.footerImpressumLink = page.getByRole('link', { name: 'Impressum' });
    this.footerDatenschutzLink = page.getByRole('link', { name: 'Datenschutz' });
    this.footerAgbLink = page.getByRole('link', { name: 'AGB' });
    this.copyrightText = page.getByText('© 2026 codesurfer.io - Alle Rechte vorbehalten');
  }

  async goto() {
    await this.page.goto('/wissen');
  }
}