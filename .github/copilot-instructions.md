# Playwright Test Konventionen

## Page Object Model (POM)

Alle generierten und bestehenden Tests in diesem Workspace verwenden das Page Object Pattern.

### Regeln

- **Vor dem Schreiben eines Tests**: Prüfe ob für die getestete Seite bereits ein Page Object in `tests/pages/` existiert. Falls ja, importiere und nutze es.
- **Selektoren gehören in Page Objects**, nie direkt im Test-Code.
- **Neue Seiten oder Komponenten**: Erstelle ein neues Page Object in `tests/pages/`, bevor du den Test schreibst.

### Struktur

```
tests/
  pages/
    ErstgespraechPage.ts    ← Page Object für /erstgespraech
    HeaderComponent.ts      ← Wiederverwendbare Header-Komponente (alle Seiten)
    FooterComponent.ts      ← Wiederverwendbare Footer-Komponente (alle Seiten)
  erstgespraech/
    *.spec.ts               ← Tests importieren aus ../pages/
```

### Vorlage für neue Tests

```typescript
import { test, expect } from '@playwright/test';
import { ErstgespraechPage } from '../pages/ErstgespraechPage';

test.describe('Beschreibung', () => {
  let page: ErstgespraechPage;

  test.beforeEach(async ({ page: p }) => {
    page = new ErstgespraechPage(p);
    await page.goto();
  });

  test('Testname', async () => {
    await expect(page.someLocator).toBeVisible();
  });
});
```

### Vorlage für neue Page Objects

```typescript
import { type Page, type Locator } from '@playwright/test';

export class MyPage {
  readonly page: Page;
  readonly someElement: Locator;

  constructor(page: Page) {
    this.page = page;
    this.someElement = page.getByRole('button', { name: 'Click me' });
  }

  async goto() {
    await this.page.goto('/my-path');
  }
}
```

### Navigation

- Nutze immer `page.goto('/relativer-pfad')` — die `baseURL` (`https://www.codesurfer.io`) ist in `playwright.config.js` konfiguriert.
- Nutze `beforeEach` für die Navigation, nicht in jedem einzelnen Test.

## Bestehende Page Objects

| Klasse | Datei | Seite |
|--------|-------|-------|
| `ErstgespraechPage` | `tests/pages/ErstgespraechPage.ts` | `/erstgespraech` |
| `UeberUnsPage` | `tests/pages/UeberUnsPage.ts` | `/ueber-uns` |
| `WissenPage` | `tests/pages/WissenPage.ts` | `/wissen` |
| `HeaderComponent` | `tests/pages/HeaderComponent.ts` | Alle Seiten (Header) |
| `FooterComponent` | `tests/pages/FooterComponent.ts` | Alle Seiten (Footer) |

`ErstgespraechPage` enthält bereits `header: HeaderComponent` und `footer: FooterComponent` als Properties.
