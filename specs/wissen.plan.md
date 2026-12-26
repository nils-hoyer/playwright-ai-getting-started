# Testplan: Wissen Seite (codesurfer.io)

## Application Overview

Testplan für die Seite /wissen von codesurfer.io. Die Seite dient als Blog- und Wissensportal mit Artikeln zu Testautomatisierung und Software-Testing. Sie zeigt eine Liste von Blog-Beiträgen mit Titeln, Vorschau-Bildern und Datumsangaben. Die Seite verwendet das bestehende HeaderComponent und FooterComponent. Für Page-spezifische Selektoren ist ein neues Page Object WissenPage in tests/pages/WissenPage.ts zu erstellen.

## Test Scenarios

### 1. Page Content

**Seed:** `seed.spec.ts`

#### 1.1. Hauptüberschrift und Beschreibung werden korrekt angezeigt

**File:** `tests/wissen/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass die Überschrift "Wissen" (h1) sichtbar ist
  3. Prüfe, dass der Beschreibungstext "Insights, Tipps und Best Practices rund um das Thema Testautomatisierung" sichtbar ist

**Expected Results:**
  - Die H1-Überschrift "Wissen" ist sichtbar
  - Der Beschreibungstext unterhalb der Überschrift ist sichtbar

#### 1.2. Blog-Artikel-Karten werden korrekt angezeigt

**File:** `tests/wissen/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass mindestens 3 Blog-Artikel-Karten sichtbar sind
  3. Prüfe, dass jede Karte einen Titel enthält
  4. Prüfe, dass jede Karte ein Vorschau-Bild enthält
  5. Prüfe, dass jede Karte ein Datum enthält

**Expected Results:**
  - Mindestens 3 Blog-Artikel-Karten sind sichtbar
  - Jede Karte enthält einen Titel
  - Jede Karte enthält ein Vorschau-Bild
  - Jede Karte enthält ein Datumsformat (z.B. "21. April 2026")

#### 1.3. Artikel-Links sind korrekt

**File:** `tests/wissen/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass jeder Artikel-Link korrekt verlinkt ist
  3. Prüfe, dass die Links zu den einzelnen Blog-Artikeln führen

**Expected Results:**
  - Alle Artikel-Links sind sichtbar
  - Jeder Link führt zu einem gültigen Blog-Artikel

#### 1.4. Seitentitel ist korrekt

**File:** `tests/wissen/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe den Seitentitel im Browser-Tab

**Expected Results:**
  - Der Seitentitel lautet "Wissen | codesurfer"

### 2. Navigation

**Seed:** `seed.spec.ts`

#### 2.1. Header-Logo navigiert zur Startseite

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Klicke auf das codesurfer-Logo im Header

**Expected Results:**
  - Die URL wechselt zur Startseite (/)

#### 2.2. Header-Navigation "Schulungen" navigiert zur Schulungsseite

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Klicke auf den Link "Schulungen" in der Header-Navigation

**Expected Results:**
  - Die URL enthält /schulungen/testautomatisierung-fuer-einsteiger-1001

#### 2.3. Header-Navigation "Über uns" navigiert zur Über-uns-Seite

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Klicke auf den Link "Über uns" in der Header-Navigation

**Expected Results:**
  - Die URL wechselt zu /ueber-uns

#### 2.4. Header-Navigation "Wissen" ist auf der aktuellen Seite sichtbar

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass der Link "Wissen" in der Header-Navigation vorhanden ist

**Expected Results:**
  - Der Link "Wissen" ist in der Header-Navigation sichtbar
  - Die aktuelle URL ist /wissen

#### 2.5. Header-Navigation "Erstgespräch" navigiert zur Erstgespräch-Seite

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Klicke auf den Link "Erstgespräch" in der Header-Navigation

**Expected Results:**
  - Die URL wechselt zu /erstgespraech

#### 2.6. Footer-Navigation "Home" navigiert zur Startseite

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Klicke auf den Link "Home" im Footer

**Expected Results:**
  - Die URL wechselt zur Startseite (/)

#### 2.7. Footer-Navigation "Erstgespräch" navigiert korrekt

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Klicke auf den Link "Erstgespräch" im Footer

**Expected Results:**
  - Die URL wechselt zu /erstgespraech

#### 2.8. Footer-Link "Impressum" navigiert korrekt

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Klicke auf den Link "Impressum"

**Expected Results:**
  - Die URL wechselt zu /impressum

#### 2.9. Footer-Link "Datenschutz" navigiert korrekt

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Klicke auf den Link "Datenschutz"

**Expected Results:**
  - Die URL wechselt zu /datenschutz

#### 2.10. Footer-Link "AGB" navigiert korrekt

**File:** `tests/wissen/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Klicke auf den Link "AGB"

**Expected Results:**
  - Die URL wechselt zu /agb

### 3. Article Content

**Seed:** `seed.spec.ts`

#### 3.1. Blog-Artikel-Titel sind sichtbar

**File:** `tests/wissen/article-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass mindestens 3 Artikel-Titel sichtbar sind
  3. Prüfe, dass die Titel sinnvolle Inhalte enthalten

**Expected Results:**
  - Alle Artikel-Titel sind sichtbar
  - Die Titel sind informativ und beschreiben den Artikelinhalt

#### 3.2. Artikel-Vorschau-Bilder sind sichtbar

**File:** `tests/wissen/article-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass alle Artikel-Vorschau-Bilder sichtbar sind
  3. Prüfe, dass die Bilder geladen wurden (keine Platzhalter)

**Expected Results:**
  - Alle Vorschau-Bilder sind sichtbar
  - Die Bilder laden korrekt ohne Fehler

#### 3.3. Artikel-Datum ist korrekt

**File:** `tests/wissen/article-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass alle Artikel-Daten sichtbar sind
  3. Prüfe, dass das Datumsformat korrekt ist

**Expected Results:**
  - Alle Artikel-Daten sind sichtbar
  - Das Datumsformat ist konsistent (z.B. "DD. MMMM YYYY")

#### 3.4. Artikel-Links führen zu korrekten Seiten

**File:** `tests/wissen/article-content.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Klicke auf den ersten Artikel-Link
  3. Prüfe, dass die URL zum Blog-Artikel führt

**Expected Results:**
  - Der Artikel-Link ist sichtbar und klickbar
  - Der Klick führt zur korrekten Blog-Artikel-Seite

### 4. External Links

**Seed:** `seed.spec.ts`

#### 4.1. Footer Social-Media-Links sind korrekt

**File:** `tests/wissen/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Prüfe, dass Social-Media-Links sichtbar sind
  4. Prüfe, dass die Links korrekt verlinkt sind

**Expected Results:**
  - Alle Social-Media-Links im Footer sind sichtbar
  - Die Links führen zu den korrekten externen URLs

#### 4.2. Footer Rechtliche Links sind korrekt

**File:** `tests/wissen/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Prüfe, dass rechtliche Links sichtbar sind
  4. Prüfe, dass die Links korrekt verlinkt sind

**Expected Results:**
  - Alle rechtlichen Links im Footer sind sichtbar
  - Die Links führen zu den korrekten internen URLs

### 5. Footer Content

**Seed:** `seed.spec.ts`

#### 5.1. Footer zeigt alle Navigationsbereiche an

**File:** `tests/wissen/footer.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Prüfe, dass die codesurfer-Logo-Verlinkung im Footer sichtbar ist
  4. Prüfe, dass die Navigationsspalte mit Überschrift "Navigation" sichtbar ist
  5. Prüfe, dass die Schulungs-Spalte mit Überschrift "Schulungen" sichtbar ist
  6. Prüfe, dass die Social-Spalte mit Überschrift "Social" sichtbar ist

**Expected Results:**
  - Das Footer-Logo ist sichtbar
  - Alle vier Navigationsbereiche (Branding, Navigation, Schulungen, Social) sind sichtbar

#### 5.2. Footer enthält alle Pflicht-Navigationslinks

**File:** `tests/wissen/footer.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Prüfe, dass Links für Home, Schulungen, Über uns, Wissen und Erstgespräch sichtbar sind

**Expected Results:**
  - Alle fünf Haupt-Navigationslinks sind im Footer vorhanden

#### 5.3. Footer enthält alle Social-Media-Links

**File:** `tests/wissen/footer.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Prüfe, dass Links für LinkedIn, Medium, GitHub, Xing und RSS sichtbar sind

**Expected Results:**
  - Alle fünf Social-Media-Links (LinkedIn, Medium, GitHub, Xing, RSS) sind sichtbar

#### 5.4. Footer enthält alle rechtlichen Links

**File:** `tests/wissen/footer.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Prüfe, dass Links für Impressum, Datenschutz, Cookie-Einstellungen und AGB sichtbar sind

**Expected Results:**
  - Alle vier rechtlichen Links sind im Footer vorhanden

#### 5.5. Footer zeigt den korrekten Copyright-Text an

**File:** `tests/wissen/footer.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Scrolle zum Footer
  3. Prüfe den Copyright-Text

**Expected Results:**
  - Der Copyright-Text lautet "© 2026 codesurfer.io - Alle Rechte vorbehalten"

### 6. Responsive Design

**Seed:** `seed.spec.ts`

#### 6.1. Layout ist responsiv

**File:** `tests/wissen/responsive.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Ändere die Browsergröße auf mobile Ansicht (max-width: 768px)
  3. Prüfe, dass die Layouts korrekt angepasst sind

**Expected Results:**
  - Das Layout passt sich der Bildschirmgröße an
  - Alle Elemente sind noch sichtbar und zugänglich

#### 6.2. Mobile Navigation funktioniert

**File:** `tests/wissen/responsive.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Ändere die Browsergröße auf mobile Ansicht
  3. Prüfe, dass die mobile Navigation sichtbar ist
  4. Klicke auf das Menü-Icon

**Expected Results:**
  - Das mobile Menü-Icon ist sichtbar
  - Das Menü öffnet sich korrekt bei Klick

### 7. Performance

**Seed:** `seed.spec.ts`

#### 7.1. Seitenladegeschwindigkeit

**File:** `tests/wissen/performance.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Messen Sie die Ladezeit der Seite
  3. Prüfen Sie, ob alle Ressourcen korrekt geladen werden

**Expected Results:**
  - Die Seite lädt innerhalb von 3 Sekunden
  - Alle Bilder und Ressourcen laden korrekt

#### 7.2. Bild-Ladung

**File:** `tests/wissen/performance.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass alle Artikel-Bilder geladen werden
  3. Prüfe, dass keine fehlenden Bilder angezeigt werden

**Expected Results:**
  - Alle Artikel-Bilder sind sichtbar und geladen
  - Keine fehlenden oder defekten Bilder

### 8. Accessibility

**Seed:** `seed.spec.ts`

#### 8.1. Semantic HTML Struktur

**File:** `tests/wissen/accessibility.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass die HTML Struktur semantisch korrekt ist
  3. Prüfe, dass alle Bilder ALT-Texte haben

**Expected Results:**
  - Die HTML Struktur ist semantisch korrekt
  - Alle Bilder haben beschreibende ALT-Texte

#### 8.2. Kontrastverhältnisse

**File:** `tests/wissen/accessibility.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass Textfarben ausreichenden Kontrast zu Hintergründen haben
  3. Prüfe, dass Links erkennbar sind

**Expected Results:**
  - Alle Texte haben ausreichenden Kontrast
  - Links sind visuell erkennbar

### 9. Error Handling

**Seed:** `seed.spec.ts`

#### 9.1. Fallback bei fehlenden Daten

**File:** `tests/wissen/error-handling.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass die Seite auch ohne Artikel-Daten funktioniert
  3. Prüfe, dass Fallback-Texte angezeigt werden

**Expected Results:**
  - Die Seite lädt ohne Fehler
  - Bei Problemen werden sinnvolle Fehlermeldungen angezeigt

#### 9.2. Validierung von Links

**File:** `tests/wissen/error-handling.spec.ts`

**Steps:**
  1. Navigiere zu /wissen
  2. Prüfe, dass alle Links gültig sind
  3. Prüfe, dass fehlerhafte Links nicht existieren

**Expected Results:**
  - Alle Links sind gültig und funktionieren
  - Es gibt keine defekten Links