import { type Page, type Locator } from '@playwright/test';
import { HeaderComponent } from './HeaderComponent';
import { FooterComponent } from './FooterComponent';

export class ErstgespraechPage {
  readonly page: Page;
  readonly header: HeaderComponent;
  readonly footer: FooterComponent;

  readonly nameField: Locator;
  readonly emailField: Locator;
  readonly messageField: Locator;
  readonly submitButton: Locator;
  readonly successMessage: Locator;
  readonly pageHeading: Locator;
  readonly descriptionText: Locator;

  constructor(page: Page) {
    this.page = page;
    this.header = new HeaderComponent(page);
    this.footer = new FooterComponent(page);

    this.nameField = page.getByRole('textbox', { name: 'Name' });
    this.emailField = page.getByRole('textbox', { name: 'E-Mail' });
    this.messageField = page.getByRole('textbox', { name: 'Nachricht' });
    this.submitButton = page.getByRole('button', { name: 'Nachricht senden' });
    this.successMessage = page.getByText('Nachricht erfolgreich abgeschickt! Wir melden uns bald bei dir.');
    this.pageHeading = page.getByRole('heading', { name: 'Lass uns über deine Testautomatisierung sprechen' });
    this.descriptionText = page.getByText('Ob Schulung, individuelle Team-Schulung oder Beratung, wir helfen dir beim Einstieg in die automatisierte Qualitätssicherung.');
  }

  async goto() {
    await this.page.goto('/erstgespraech');
  }

  characterCounter(count: number): Locator {
    return this.page.getByText(`${count} / 2500 Zeichen`);
  }

  async fillForm(name: string, email: string, message: string) {
    await this.nameField.fill(name);
    await this.emailField.fill(email);
    await this.messageField.fill(message);
  }

  async submit() {
    await this.submitButton.click();
  }
}
