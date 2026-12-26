import { type Page, type Locator } from '@playwright/test';
import { HeaderComponent } from './HeaderComponent';
import { FooterComponent } from './FooterComponent';

export class UeberUnsPage {
  readonly page: Page;
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  // Hero-Sektion
  readonly pageHeading: Locator;
  readonly heroDescription: Locator;

  // Unsere Story
  readonly storyHeading: Locator;
  readonly storyText: Locator;
  readonly githubProfileLink: Locator;

  // Was uns ausmacht
  readonly wasUnsMausmachtHeading: Locator;
  readonly missionCard: Locator;
  readonly visionCard: Locator;
  readonly expertiseCard: Locator;

  // Kunden
  readonly kundenHeading: Locator;
  readonly bmwLogo: Locator;
  readonly aboutYouLogo: Locator;
  readonly deutscheBahnLogo: Locator;
  readonly fielmannLogo: Locator;
  readonly hanseaticBankLogo: Locator;

  // Offizielle Partner
  readonly partnerHeading: Locator;
  readonly partnerDescription: Locator;
  readonly agenturFuerArbeitLink: Locator;
  readonly ihkLink: Locator;
  readonly amsOesterreichLink: Locator;

  // Media Player
  readonly mediaSlider: Locator;
  readonly mediaPlayButton: Locator;
  readonly fullscreenButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);

    // Hero-Sektion
    this.pageHeading = page.getByRole('heading', { name: 'Lerne von Experten' });
    this.heroDescription = page.getByText('Seit über 15 Jahren vermitteln wir praxisnahes Wissen rund um Software-Testing und Testautomatisierung, direkt anwendbar im Arbeitsalltag.');

    // Unsere Story
    this.storyHeading = page.getByRole('heading', { name: 'Unsere Story' });
    this.storyText = page.getByText('Moin, ich bin Nils aus Hamburg');
    this.githubProfileLink = page.getByRole('link', { name: 'Github Profil' });

    // Was uns ausmacht
    this.wasUnsMausmachtHeading = page.getByRole('heading', { name: 'Was uns ausmacht' });
    this.missionCard = page.getByText('Unsere Mission');
    this.visionCard = page.getByText('Unsere Vision');
    this.expertiseCard = page.getByText('Unsere Expertise');

    // Kunden
    this.kundenHeading = page.getByRole('heading', { name: 'Kunden aus führenden Unternehmen' });
    this.bmwLogo = page.getByRole('img', { name: 'BMW logo' });
    this.aboutYouLogo = page.getByRole('img', { name: 'About You logo' });
    this.deutscheBahnLogo = page.getByRole('img', { name: 'Deutsche Bahn logo' });
    this.fielmannLogo = page.getByRole('img', { name: 'Fielmann logo' });
    this.hanseaticBankLogo = page.getByRole('img', { name: 'Hanseatic Bank logo' });

    // Offizielle Partner
    this.partnerHeading = page.getByRole('heading', { name: 'Offizielle Partner' });
    this.partnerDescription = page.getByText('Wir arbeiten stolz mit führenden Institutionen zusammen');
    this.agenturFuerArbeitLink = page.getByRole('link', { name: 'Agentur für Arbeit logo Geförderte Weiterbildungen' });
    this.ihkLink = page.getByRole('link', { name: 'IHK logo Zertifizierte Bildungsträger' });
    this.amsOesterreichLink = page.getByRole('link', { name: 'AMS Österreich logo Anerkannte Schulungen' });

    // Media Player
    this.mediaSlider = page.getByRole('slider');
    this.mediaPlayButton = page.getByRole('button').first();
    this.fullscreenButton = page.getByRole('button', { name: 'Vollbild' });
  }

  async goto() {
    await this.page.goto('/ueber-uns');
  }
}
