# Playwright AI - Getting Started

Dieses Repository ist die Basis für die Kurse auf https://www.codesurfer.io/schulungen.
Folge dieser Anleitung, um deine Playwright AI Testumgebung einzurichten:

### Voraussetzungen

1. **Visual Studio Code installieren**
   - Lade Visual Studio Code [hier herunter](https://code.visualstudio.com/download) und installiere es auf deinem System

2. **Playwright Extension installieren**
   - Öffne Visual Studio Code
   - Gehe zu Extensions
   - Suche nach "Playwright Test for VS Code" und installiere die Extension

   ![Playwright Extension](docs/playwright-extension.png)

3. **Node.js installieren**
   - Benötigt: Node.js Version 22 oder neuer
   - Lade Node.js [hier herunter](https://nodejs.org/en/download) oder nutze NVM: `nvm install 22`

4. **KI-Assistent einrichten**
   - Benötigt: GitHub Copilot oder Cline in Visual Studio Code

### Projekt Setup

5. **Dateien herunterladen**
   - Lade das Projekt [hier herunter](https://github.com/nils-hoyer/playwright-ai-getting-started/archive/refs/heads/main.zip) oder nutze Git: `git clone https://github.com/nils-hoyer/playwright-ai-getting-started.git`

6. **Projekt in Visual Studio Code öffnen**
   - Datei > Ordner öffnen... und wähle den heruntergeladenen Ordner

### Playwright einrichten

Die folgenden Befehle findest du links im Explorer unter **NPM SCRIPTS**. Von dort kannst du sie per Klick ausführen.

![NPM Scripts](docs/npm-scripts.png)

7. **Pakete installieren**
   - Starte Skript **install:npm** oder nutze Bash: `npm install`

8. **Browser herunterladen**
   - Starte Skript **install:playwright** oder nutze Bash: `npx playwright install`

9. **Setup testen**
   - Starte Skript **test** oder nutze Bash: `npx playwright test`
   - Der Test in `seed.spec.ts` sollte erfolgreich durchlaufen

### Die drei Agenten

Die Agenten liegen in `.github/agents` und arbeiten nacheinander:

| Agent | Aufgabe | Ergebnis |
|-------|---------|----------|
| Planner | Erkundet die Website und schreibt einen Testplan | `specs/*.plan.md` |
| Generator | Erzeugt aus dem Testplan die Tests | `tests/**/*.spec.ts` |
| Healer | Führt die Tests aus und repariert fehlgeschlagene | korrigierte Tests |

Die Regeln für alle Agenten stehen in `.github/copilot-instructions.md`, für Cline zusätzlich in `.clinerules`.

### Beispiele in diesem Branch

- `specs`: Testpläne des Planners
- `tests/pages`: Page Objects
- `tests`: Tests des Generators

Die Beispiele stammen von Mai 2026. Die Website hat sich seitdem geändert, deshalb schlagen viele Tests fehl. Du kannst sie mit dem Healer reparieren lassen.

Happy Testing! 🎭🤖
