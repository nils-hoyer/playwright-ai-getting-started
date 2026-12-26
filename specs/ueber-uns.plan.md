# Testplan: Über uns Seite (codesurfer.io)

## Application Overview

Testplan für die Seite /ueber-uns von codesurfer.io. Die Seite präsentiert das Unternehmen mit einer Hero-Sektion ("Lerne von Experten"), einem eingebetteten Medienplayer, der "Unsere Story"-Sektion über Nils Hoyer, einer "Was uns ausmacht"-Sektion (Mission, Vision, Expertise), Kundenlogos (BMW, About You, Deutsche Bahn, Fielmann, Hanseatic Bank) und offizielle Partner (Agentur für Arbeit, IHK, AMS Österreich). Die Seite verwendet das bestehende HeaderComponent und FooterComponent. Für Page-spezifische Selektoren ist ein neues Page Object UeberUnsPage in tests/pages/UeberUnsPage.ts zu erstellen.

## Test Scenarios

### 1. Page Content

**Seed:** `seed.spec.ts`

#### 1.1. Hero-Sektion wird korrekt angezeigt

**File:** `tests/ueber-uns/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass die Überschrift "Lerne von Experten" (h1) sichtbar ist
  3. Prüfe, dass der Beschreibungstext "Seit über 15 Jahren vermitteln wir praxisnahes Wissen..." sichtbar ist

**Expected Results:**
  - Die H1-Überschrift "Lerne von Experten" ist sichtbar
  - Der Beschreibungstext unterhalb der Überschrift ist sichtbar

#### 1.2. Story-Sektion wird vollständig angezeigt

**File:** `tests/ueber-uns/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass die Überschrift "Unsere Story" (h2) sichtbar ist
  3. Prüfe, dass der Text "Moin, ich bin Nils aus Hamburg" sichtbar ist
  4. Prüfe, dass der GitHub-Profillink "Github Profil" sichtbar ist

**Expected Results:**
  - Die Überschrift "Unsere Story" ist sichtbar
  - Der Einleitungstext mit Nils Hoyers Biografie ist sichtbar
  - Der Link "Github Profil" ist sichtbar und anklickbar

#### 1.3. "Was uns ausmacht"-Sektion mit allen drei Karten wird angezeigt

**File:** `tests/ueber-uns/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass die Überschrift "Was uns ausmacht" (h2) sichtbar ist
  3. Prüfe, dass die Karte "Unsere Mission" sichtbar ist
  4. Prüfe, dass die Karte "Unsere Vision" sichtbar ist
  5. Prüfe, dass die Karte "Unsere Expertise" sichtbar ist

**Expected Results:**
  - Die Überschrift "Was uns ausmacht" ist sichtbar
  - Alle drei Karten (Mission, Vision, Expertise) sind sichtbar
  - Jede Karte enthält einen beschreibenden Text

#### 1.4. Alle fünf Kundenlogos werden angezeigt

**File:** `tests/ueber-uns/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass die Überschrift "Kunden aus führenden Unternehmen" (h2) sichtbar ist
  3. Prüfe, dass das BMW-Logo mit Alt-Text "BMW logo" sichtbar ist
  4. Prüfe, dass das About You-Logo mit Alt-Text "About You logo" sichtbar ist
  5. Prüfe, dass das Deutsche Bahn-Logo mit Alt-Text "Deutsche Bahn logo" sichtbar ist
  6. Prüfe, dass das Fielmann-Logo mit Alt-Text "Fielmann logo" sichtbar ist
  7. Prüfe, dass das Hanseatic Bank-Logo mit Alt-Text "Hanseatic Bank logo" sichtbar ist

**Expected Results:**
  - Die Überschrift "Kunden aus führenden Unternehmen" ist sichtbar
  - Alle fünf Kundenlogos (BMW, About You, Deutsche Bahn, Fielmann, Hanseatic Bank) sind sichtbar

#### 1.5. Partner-Sektion mit allen drei Partnern wird angezeigt

**File:** `tests/ueber-uns/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass die Überschrift "Offizielle Partner" (h2) sichtbar ist
  3. Prüfe, dass der Einleitungstext zur Partner-Sektion sichtbar ist
  4. Prüfe, dass der Link "Agentur für Arbeit logo Geförderte Weiterbildungen" sichtbar ist
  5. Prüfe, dass der Link "IHK logo Zertifizierte Bildungsträger" sichtbar ist
  6. Prüfe, dass der Link "AMS Österreich logo Anerkannte Schulungen" sichtbar ist

**Expected Results:**
  - Die Überschrift "Offizielle Partner" ist sichtbar
  - Alle drei Partner-Links sind sichtbar
  - Jeder Partner-Link enthält ein Logo und einen Beschreibungstext

#### 1.6. Seitentitel ist korrekt

**File:** `tests/ueber-uns/page-content.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe den Seitentitel im Browser-Tab

**Expected Results:**
  - Der Seitentitel lautet "Über uns | codesurfer"

### 2. Navigation

**Seed:** `seed.spec.ts`

#### 2.1. Header-Logo navigiert zur Startseite

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Klicke auf das codesurfer-Logo im Header

**Expected Results:**
  - Die URL wechselt zur Startseite (/)

#### 2.2. Header-Navigation "Schulungen" navigiert zur Schulungsseite

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Klicke auf den Link "Schulungen" in der Header-Navigation

**Expected Results:**
  - Die URL enthält /schulungen/testautomatisierung-fuer-einsteiger-1001

#### 2.3. Header-Navigation "Über uns" ist auf der aktuellen Seite sichtbar

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass der Link "Über uns" in der Header-Navigation vorhanden ist

**Expected Results:**
  - Der Link "Über uns" ist in der Header-Navigation sichtbar
  - Die aktuelle URL ist /ueber-uns

#### 2.4. Header-Navigation "Wissen" navigiert zur Wissensseite

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Klicke auf den Link "Wissen" in der Header-Navigation

**Expected Results:**
  - Die URL wechselt zu /wissen

#### 2.5. Header-Navigation "Erstgespräch" navigiert zur Erstgespräch-Seite

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Klicke auf den Link "Erstgespräch" in der Header-Navigation

**Expected Results:**
  - Die URL wechselt zu /erstgespraech

#### 2.6. Footer-Navigation "Home" navigiert zur Startseite

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Klicke auf den Link "Home" im Footer

**Expected Results:**
  - Die URL wechselt zur Startseite (/)

#### 2.7. Footer-Navigation "Erstgespräch" navigiert korrekt

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Klicke auf den Link "Erstgespräch" im Footer

**Expected Results:**
  - Die URL wechselt zu /erstgespraech

#### 2.8. Footer-Link "Impressum" navigiert korrekt

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Klicke auf den Link "Impressum"

**Expected Results:**
  - Die URL wechselt zu /impressum

#### 2.9. Footer-Link "Datenschutz" navigiert korrekt

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Klicke auf den Link "Datenschutz"

**Expected Results:**
  - Die URL wechselt zu /datenschutz

#### 2.10. Footer-Link "AGB" navigiert korrekt

**File:** `tests/ueber-uns/navigation.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Klicke auf den Link "AGB"

**Expected Results:**
  - Die URL wechselt zu /agb

### 3. Media Player

**Seed:** `seed.spec.ts`

#### 3.1. Medien-Element in der Hero-Sektion ist sichtbar

**File:** `tests/ueber-uns/media-player.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass das Medien-Element in der Hero-Sektion sichtbar ist

**Expected Results:**
  - Das Medien-Element (Bild/Video) ist sichtbar

#### 3.2. Play-Button ist sichtbar und klickbar

**File:** `tests/ueber-uns/media-player.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass der erste Button im Medien-Player sichtbar ist
  3. Klicke auf den ersten Play/Pause-Button im Medien-Player

**Expected Results:**
  - Der Play/Pause-Button ist sichtbar
  - Der Button reagiert auf den Klick ohne Fehlermeldung

#### 3.3. Vollbild-Button ist sichtbar und klickbar

**File:** `tests/ueber-uns/media-player.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass der "Vollbild"-Button sichtbar ist
  3. Klicke auf den "Vollbild"-Button

**Expected Results:**
  - Der "Vollbild"-Button ist sichtbar
  - Der Button reagiert auf den Klick

#### 3.4. Fortschritts-Slider ist vorhanden

**File:** `tests/ueber-uns/media-player.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Prüfe, dass der Slider (role=slider) im Medien-Player vorhanden ist

**Expected Results:**
  - Der Slider ist sichtbar und hat einen Ausgangswert von "0"

### 4. External Links

**Seed:** `seed.spec.ts`

#### 4.1. GitHub-Link in der Story-Sektion verweist auf das korrekte Profil

**File:** `tests/ueber-uns/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Suche den Link "Github Profil" in der "Unsere Story"-Sektion
  3. Prüfe das href-Attribut des Links

**Expected Results:**
  - Der Link ist sichtbar
  - Das href-Attribut lautet "https://github.com/nils-hoyer"

#### 4.2. Agentur für Arbeit Partner-Link verweist auf mein-now.de

**File:** `tests/ueber-uns/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Suche den Link "Agentur für Arbeit logo Geförderte Weiterbildungen" in der Partner-Sektion
  3. Prüfe das href-Attribut des Links

**Expected Results:**
  - Der Link ist sichtbar
  - Das href-Attribut enthält "mein-now.de"

#### 4.3. IHK Partner-Link verweist auf wis.ihk.de

**File:** `tests/ueber-uns/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Suche den Link "IHK logo Zertifizierte Bildungsträger" in der Partner-Sektion
  3. Prüfe das href-Attribut des Links

**Expected Results:**
  - Der Link ist sichtbar
  - Das href-Attribut enthält "wis.ihk.de"

#### 4.4. AMS Österreich Partner-Link verweist auf weiterbildungsdatenbank.at

**File:** `tests/ueber-uns/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Suche den Link "AMS Österreich logo Anerkannte Schulungen" in der Partner-Sektion
  3. Prüfe das href-Attribut des Links

**Expected Results:**
  - Der Link ist sichtbar
  - Das href-Attribut enthält "weiterbildungsdatenbank.at"

#### 4.5. LinkedIn Social-Link im Footer verweist auf das korrekte Profil

**File:** `tests/ueber-uns/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe das href-Attribut des Links "Nils Hoyer auf LinkedIn"

**Expected Results:**
  - Der LinkedIn-Link ist sichtbar
  - Das href-Attribut lautet "https://www.linkedin.com/in/nils-hoyer-9948a978"

#### 4.6. GitHub Social-Link im Footer verweist auf das korrekte Profil

**File:** `tests/ueber-uns/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe das href-Attribut des Links "Nils Hoyer auf GitHub"

**Expected Results:**
  - Der GitHub-Link ist sichtbar
  - Das href-Attribut lautet "https://github.com/nils-hoyer"

#### 4.7. RSS Feed-Link im Footer ist vorhanden

**File:** `tests/ueber-uns/external-links.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe das href-Attribut des "RSS Feed"-Links

**Expected Results:**
  - Der RSS Feed-Link ist sichtbar
  - Das href-Attribut lautet "/rss.xml"

### 5. Footer Content

**Seed:** `seed.spec.ts`

#### 5.1. Footer zeigt alle Navigationsbereiche an

**File:** `tests/ueber-uns/footer.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe, dass die codesurfer-Logo-Verlinkung im Footer sichtbar ist
  4. Prüfe, dass die Navigationsspalte mit Überschrift "Navigation" sichtbar ist
  5. Prüfe, dass die Schulungs-Spalte mit Überschrift "Schulungen" sichtbar ist
  6. Prüfe, dass die Social-Spalte mit Überschrift "Social" sichtbar ist

**Expected Results:**
  - Das Footer-Logo ist sichtbar
  - Alle vier Navigationsbereiche (Branding, Navigation, Schulungen, Social) sind sichtbar

#### 5.2. Footer enthält alle Pflicht-Navigationslinks

**File:** `tests/ueber-uns/footer.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe, dass Links für Home, Schulungen, Über uns, Wissen und Erstgespräch sichtbar sind

**Expected Results:**
  - Alle fünf Haupt-Navigationslinks sind im Footer vorhanden

#### 5.3. Footer enthält alle Social-Media-Links

**File:** `tests/ueber-uns/footer.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe, dass Links für LinkedIn, Medium, GitHub, Xing und RSS sichtbar sind

**Expected Results:**
  - Alle fünf Social-Media-Links (LinkedIn, Medium, GitHub, Xing, RSS) sind sichtbar

#### 5.4. Footer enthält alle rechtlichen Links

**File:** `tests/ueber-uns/footer.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe, dass Links für Impressum, Datenschutz, Cookie-Einstellungen und AGB sichtbar sind

**Expected Results:**
  - Alle vier rechtlichen Links sind im Footer vorhanden

#### 5.5. Footer zeigt den korrekten Copyright-Text an

**File:** `tests/ueber-uns/footer.spec.ts`

**Steps:**
  1. Navigiere zu /ueber-uns
  2. Scrolle zum Footer
  3. Prüfe den Copyright-Text

**Expected Results:**
  - Der Copyright-Text lautet "© 2026 codesurfer.io - Alle Rechte vorbehalten"
