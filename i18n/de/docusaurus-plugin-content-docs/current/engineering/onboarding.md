# Idiomark – Entwickler-Onboarding-Leitfaden

> **Last Updated**: 2026-02-11
> **Willkommen im Idiomark-Team!**

## Inhaltsverzeichnis

1. [Willkommen](#welcome)
2. [Tag 1: Einrichtung](#day-1-setup)
3. [Woche 1: Grundlagen](#week-1-foundation)
4. [Woche 2: Erster Beitrag](#week-2-first-contribution)
5. [Monat 1: Souveränität](#month-1-proficiency)
6. [Ressourcen](#resources)
7. [Hilfe bekommen](#getting-help)

---

## Willkommen {#welcome}

Wir freuen uns, dass Sie zum Idiomark-Team stoßen! Dieser Leitfaden hilft Ihnen, schnell und angenehm den Anschluss zu finden.

### Was ist Idiomark?

Idiomark ist ein offener Standard zur Darstellung menschlicher Persönlichkeit und Kommunikationsstil für KI-Anwendungen. Man kann es sich so vorstellen:

- **„OAuth für Persönlichkeit"** – Ein standardisierter Weg, Persönlichkeit darzustellen
- **„RSS für Persönlichkeits-Feeds"** – Tragbare Persönlichkeitsprofile
- **„ActivityPub für Persönlichkeit"** – Föderierte Persönlichkeitsdaten

### Unsere Mission

> „Persönlichkeitsmodellierung für KI-Anwendungen demokratisieren"

Wir sind der Überzeugung, dass Persönlichkeit sein sollte:

- **Portabel** – Ihre Persönlichkeit zwischen KI-Diensten bewegen
- **Transparent** – Verstehen, wie KI Sie wahrnimmt
- **Kontrollierbar** – Entscheiden, was Sie mit wem teilen

### Unsere Kultur

| Wert                     | Bedeutung                                  |
| ------------------------ | ------------------------------------------- |
| **Default to Open**      | Für die öffentliche Nutzung bauen, nicht für interne Werkzeuge |
| **Ship with Confidence** | Tests, Doku und Feinschliff vor dem Mergen  |
| **Learn in Public**      | Fortschritt, Misserfolge und Erkenntnisse teilen |
| **Respect User Agency**  | Datenschutz und Benutzerkontrolle sind nicht verhandelbar |

---

## Tag 1: Einrichtung {#day-1-setup}

### 1. Umgebung einrichten (30 Minuten)

#### Voraussetzungen

Stellen Sie sicher, dass Sie haben:

| Werkzeug    | Mindestversion  | Prüfen mit       |
| ----------- | --------------- | ---------------- |
| **Node.js** | 18.x LTS        | `node --version` |
| **pnpm**    | 9.x             | `pnpm --version` |
| **Git**     | 2.x             | `git --version`  |
| **VS Code** | aktuellste      | `code --version` |

#### pnpm installieren (falls noch nicht geschehen)

```bash
npm install -g pnpm
```

### 2. Repository klonen (5 Minuten)

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Install dependencies
pnpm install

# Verify installation
pnpm -r build
pnpm test
```

### 3. Entwicklungsumgebung (15 Minuten)

#### VS-Code-Erweiterungen installieren

Installieren Sie diese Erweiterungen für das beste Entwicklungserlebnis:

```bash
# From VS Code command palette (Cmd+Shift+P)
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension orta.vscode-jest
code --install-extension ms-vscode.vscode-typescript-next
```

#### Git-Hooks konfigurieren

```bash
# Install husky for pre-commit hooks
pnpm install

# Verify hooks
cat .husky/pre-commit
```

### 4. Erster Build (10 Minuten)

```bash
# Build all packages
pnpm -r build

# Verify builds
ls packages/core/dist
ls packages/cli/dist
ls packages/adapters/github/dist
```

### 5. Tests ausführen (5 Minuten)

```bash
# Run all tests
pnpm test

# Run specific package tests
pnpm --filter @idiomark/core test

# Run tests with coverage
pnpm test --coverage
```

### 6. API-Schlüssel einrichten (5 Minuten)

```bash
# For local development (optional)
# Create .env file in packages/core
cat > packages/core/.env << EOF
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
EOF
```

### ✅ Checkliste Tag 1

- [ ] Entwicklungsumgebung eingerichtet
- [ ] Repository geklont und Abhängigkeiten installiert
- [ ] Alle Pakete bauen erfolgreich
- [ ] Alle Tests bestehen
- [ ] VS-Code-Erweiterungen installiert
- [ ] Slack beigetreten
- [ ] GitHub-Zugang bestätigt

---

## Woche 1: Grundlagen {#week-1-foundation}

### Ziel: Die Codebasis-Architektur verstehen

### Tag 1: Architekturüberblick

**Lektüre** (1 Stunde):

1. [README.md](https://github.com/idiomark/idiomarkengine/blob/main/README.md) – Projektüberblick
2. [PRD.md](../prd.md) – Produktanforderungen
3. [adapter-framework.md](../adapter-framework.md) – Wie Adapter funktionieren

**Aktivität** (1 Stunde):

```bash
# Explore the codebase structure
find packages -type f -name "*.ts" | head -20

# Read the main entry points
cat packages/core/src/index.ts
cat packages/cli/src/index.ts
cat packages/web/app/page.tsx
```

**Ergebnis**: Ein Diagramm erstellen, das die Beziehung zwischen den Paketen zeigt.

### Tag 2: Core-Paket im Detail

**Lektüre** (1 Stunde):

1. [Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) – Datenstrukturen
2. [Extractor](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) – Hauptextraktionslogik
3. [Analyzer](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) – LLM-Integration

**Aktivität** (2 Stunden):

```bash
# Run core tests with watch mode
pnpm --filter @idiomark/core test --watch

# Make a small change and see tests update
# Try: Add a console.log in extractor.ts
```

**Übung**: Eine einfache Extraktion aus Text erstellen:

```typescript
// Create test-file.ts
import { extractFromTextString } from "@idiomark/core";

const result = await extractFromTextString(
  "I love building open source software!",
);

console.log(result.personality);
```

Ausführen: `node --loader ts-node/esm test-file.ts`

### Tag 3: Adapter-Framework

**Lektüre** (1 Stunde):

1. [Base Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) – Basisklasse
2. [GitHub Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/adapters/github/src/index.ts) – Beispielimplementierung
3. [Adapter Registry](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) – Discovery

**Aktivität** (2 Stunden):

```bash
# List available adapters
cat packages/adapters/registry.json

# Test GitHub adapter (if you have a token)
GITHUB_TOKEN=your_token pnpm extract --github --sample-size 10

# Examine adapter output
ls -la idiomark-output/
cat idiomark-output/*.idiomark.json | jq .
```

**Übung**: Debug-Logging zum GitHub-Adapter hinzufügen:

```typescript
// In packages/adapters/github/src/index.ts
console.log("Fetching repos for user:", username);
console.log("Found repos:", repos.length);
```

### Tag 4: CLI-Nutzung

**Lektüre** (30 Minuten):

1. [CLI README](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/README.md) – CLI-Dokumentation
2. [CLI Source](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/src/index.ts) – Befehlsimplementierung

**Aktivität** (2,5 Stunden):

```bash
# Explore all CLI commands
idiomark --help

# Test extraction
idiomark extract --help

# Test validation
idiomark validate --help

# Test info command on sample file
idiomark info examples/sample.idiomark.json
```

**Übung**: Ein eigenes Profil erstellen:

```bash
# Extract your own GitHub profile
idiomark extract --github --sample-size 100 --output ./my-profile
```

### Tag 5: Weboberfläche

**Lektüre** (30 Minuten):

1. [Web README](https://github.com/idiomark/idiomarkengine/blob/main/web/README.md) – Überblick über die Web-App
2. [Web Components](https://github.com/idiomark/idiomarkengine/tree/main/web/components) – UI-Komponenten

**Aktivität** (1 Stunde):

```bash
# Start web dev server
cd packages/web
pnpm dev

# Open http://localhost:3000
# Explore the interface
```

**Übung**: Eine UI-Änderung machen:

```typescript
// In web/app/page.tsx
// Change the hero text
<h1 className="text-4xl font-bold">
  Hello, [Your Name]! 👋
</h1>
```

### ✅ Checkliste Woche 1

- [ ] Architektur verstanden (Diagramm erstellt)
- [ ] Core-Paket-Code reviewing
- [ ] Adapter-Framework verstanden
- [ ] CLI-Befehle getestet
- [ ] Weboberfläche erkundet
- [ ] Erste Codeänderung gemacht und getestet

---

## Woche 2: Erster Beitrag {#week-2-first-contribution}

### Ziel: Ihren ersten sinnvollen Beitrag leisten

### Tag 1: Ein Issue auswählen

**Gute erste Issues**:

```bash
# Find issues tagged as good first issue
# Visit: https://github.com/idiomark/idiomarkengine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22

# Or check bounties for paid work
cat bounties.yaml | grep -A 5 'status: open' | head -20
```

**Kriterien für das erste Issue**:

- Kleiner Umfang (in &lt; 4 Stunden abschließbar)
- Gut definierte Anforderungen
- Akzeptanzkriterien vorhanden
- Nicht auf dem kritischen Pfad

### Tag 2–3: Implementierung

**Workflow**:

1. **Branch erstellen**

```bash
git checkout -b feature/your-issue-number
```

2. **Änderungen machen**

```bash
# Edit files
code packages/core/src/file.ts

# Watch tests
pnpm test --watch
```

3. **Tests ausführen**

```bash
# Run affected tests only
pnpm test --filter @idiomark/core

# Run with coverage
pnpm test --coverage
```

4. **Typprüfung**

```bash
pnpm -r type-check
```

5. **Lint**

```bash
pnpm -r lint
```

### Tag 4: Code Review

**Vor dem Einreichen**:

- [ ] Alle Tests bestehen
- [ ] Abdeckung nicht gesunken
- [ ] Keine Lint-Fehler
- [ ] Dokumentation aktualisiert (falls nötig)
- [ ] Changelog aktualisiert

**PR erstellen**:

```bash
# Push to GitHub
git push origin feature/your-issue-number

# Create PR via GitHub web interface
# Or use gh CLI:
gh pr create --title "Fix #123: Add feature X" --body "Fixes #123"
```

### Tag 5: Feedback bearbeiten

**Prozess**:

1. Feedback in den PR-Kommentaren durchsehen
2. Gewünschte Änderungen machen
3. In denselben Branch pushen
4. Re-Review anfordern
5. Verbleibendes Feedback bearbeiten

**Merge!** 🎉

### ✅ Checkliste Woche 2

- [ ] Issue ausgewählt und verstanden
- [ ] Implementierung abgeschlossen
- [ ] Tests hinzugefügt/aktualisiert
- [ ] PR erstellt und genehmigt
- [ ] Änderungen gemerged

---

## Monat 1: Souveränität {#month-1-proficiency}

### Ziel: Eine produktive Beitragende werden

### Wochen 3–4: Wissen vertiefen

#### Einen Schwerpunktbereich wählen

**Core-Team-Schwerpunkt**:

- LLM-Integration und Prompt-Engineering
- Verbesserung der Analysegenauigkeit
- Performance-Optimierung

**Adapter-Team-Schwerpunkt**:

- Neue Adapterimplementierungen
- Adapter-Zuverlässigkeit
- Umgang mit Rate-Limits

**Web-Team-Schwerpunkt**:

- UI/UX-Verbesserungen
- Echtzeit-Updates
- Visualisierung

**Plattform-Team-Schwerpunkt**:

- Infrastruktur-Skalierbarkeit
- Deployment-Automatisierung
- Monitoring und Alerting

#### Sprint-Planung

```bash
# Plan your sprint
# 1. Pick 2-3 issues for the sprint
# 2. Estimate effort (hours)
# 3. Create GitHub project board
# 4. Track progress
```

### Ziele für Monat 1

#### Technische Fähigkeiten

- [ ] Sicher in der Navigation durch das Monorepo
- [ ] Adapter-Architektur verstanden
- [ ] Neue Features implementieren können
- [ ] Issues selbstständig debuggen können

#### Prozessfähigkeiten

- [ ] Erstellt hochwertige PRs
- [ ] Reviewt die PRs anderer
- [ ] Beteiligt sich an Design-Diskussionen
- [ ] Dokumentiert Entscheidungen

#### Ergebnisse

- [ ] 3–5 Issues abgeschlossen
- [ ] 1–2 Issues reviewed
- [ ] 1 ADR erstellt (falls zutreffend)
- [ ] 1 Blogbeitrag oder Dev-Log (optional)

---

## Ressourcen {#resources}

### Dokumentation

| Dokument                  | Zweck                  | Ort                                                          |
| ------------------------- | ---------------------- | ------------------------------------------------------------ |
| **PRD**                   | Produktanforderungen   | [docs/prd.md](../prd.md)                             |
| **Adapter Framework**     | Adapterentwicklung     | [docs/adapter-framework.md](../adapter-framework.md) |
| **API Docs**              | API-Referenz           | [docs/engineering/API.md](./api.md)                          |
| **Engineering Standards** | Codequalität           | [docs/engineering/STANDARDS.md](./standards.md)              |
| **ADRs**                  | Architekturentscheidungen | [docs/engineering/ADRS.md](./adr.md)                         |

### Werkzeuge

| Werkzeug               | Zweck               | Link                                                 |
| ---------------------- | ------------------- | ---------------------------------------------------- |
| **GitHub**             | Code-Hosting        | https://github.com/idiomark/idiomarkengine             |
| **GitHub Issues**      | Issue-Tracking      | https://github.com/idiomark/idiomarkengine/issues      |
| **GitHub Discussions** | Q&A, Diskussionen   | https://github.com/idiomark/idiomarkengine/discussions |
| **Slack**              | Tägliche Kommunikation | [your-org].slack.com                                 |
| **Notion**             | Dokumentation       | https://notion.so/idiomark                       |
| **Figma**              | Design-Mockups      | https://figma.com/file/idiomark                  |

### Lernressourcen

**Externe Ressourcen**:

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

## Hilfe bekommen {#getting-help}

### Wann fragen?

| Fragetyp                  | Wo fragen         | Erwartete Antwort    |
| ------------------------- | ----------------- | -------------------- |
| **Kurze Syntaxfrage**     | Slack #dev        | &lt; 1 Stunde        |
| **Architekturfrage**      | GitHub Discussion | &lt; 24 Stunden      |
| **Bug-Report**            | GitHub Issue      | Triage in 48 Stunden |
| **Feature-Request**       | GitHub Discussion | Community-Diskussion |
| **Onboarding-Blocker**    | Slack #onboarding | &lt; 2 Stunden       |
| **Produktionsproblem**    | On-Call-Engineer  | &lt; 15 Minuten      |

### Gute Fragen stellen

**Vorlage**:

```markdown
## Question: [Short title]

### Context

What I'm trying to accomplish...

### What I've tried

Steps I've taken...

### Expected vs Actual

I expected X but got Y...

### Environment

- OS: [e.g., macOS 14]
- Node version: [e.g., 20.x]
- Package version: [e.g., 1.2.3]

### Code/Logs

\`\`\`typescript
// Relevant code snippet
\`\`\`

Error message or logs here...
```

### Sprechstunden (Office Hours)

| Termin                           | Zeit                 | Thema              |
| -------------------------------- | -------------------- | ------------------ |
| **New Contributor Office Hours** | Mittwochs 14–15 Uhr PT | Onboarding-Hilfe   |
| **Architecture Office Hours**    | Donnerstags 10–11 Uhr PT | Design-Diskussionen |
| **Bug Triage**                   | Freitags 9–10 Uhr PT | Issue-Triage       |

### Mentorenprogramm

**Für neue Beitragende**:

1. Einen Mentor in `#onboarding` anfragen
2. 1:1-Termine vereinbaren
3. Unterstützung beim Code-Review bekommen
4. Fortschrittschecks bei 2 Wochen, 1 Monat, 3 Monaten

**Für Mentoren**:

- Wöchentlich mit dem Mentee treffen
- Die ersten PRs gemeinsam reviewen
- Bei der Orientierung in der Codebasis helfen
- Wachstumsfeedback geben

---

## Entwicklung workflow

### Tagesablauf

1. **Morgens**
   - Slack-Benachrichtigungen prüfen
   - Zugewiesene GitHub-Issues durchsehen
   - Arbeit für den Tag planen

2. **Entwicklung**
   - Feature-Branch erstellen/auschecken
   - Code + Tests schreiben
   - Tests häufig ausführen

3. **Vor Feierabend**
   - Arbeit zu GitHub pushen
   - PR erstellen/aktualisieren, falls bereit
   - Issue-Status aktualisieren

### Git-Workflow

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/issue-number

# 3. Make changes and commit
git add .
git commit -m "feat: add feature X"

# 4. Push and create PR
git push origin feature/issue-number
gh pr create --title "feat: Add feature X" --body "Closes #123"
```

### Commit-Message-Format

```
<type>: <subject>

<body>

<footer>
```

**Typen**: feat, fix, docs, refactor, test, chore

**Beispiele**:

```
feat: add Reddit adapter support

Implements Reddit adapter using OAuth2 authentication.

Closes #45
```

```
fix: handle rate limit expiry correctly

Previously, we used the wrong timestamp format
for rate limit reset calculation.

Fixes #67
```

---

## Häufige Aufgaben

### Das Projekt ausführen

```bash
# Development mode (all packages)
pnpm dev

# Development mode (specific package)
pnpm --filter @idiomark/web dev

# Production build
pnpm -r build

# Run tests
pnpm test
```

### Debugging

```bash
# Debug Node.js code
node --inspect-brk $(which idiomark) extract --github
# Then open chrome://inspect in Chrome

# Debug tests
pnpm test --debug

# Debug web app
cd packages/web && pnpm dev
# Then use VS Code debugger
```

### Mit Adaptern arbeiten

```bash
# List adapters
idiomark adapter list

# Create new adapter
idiomark adapter create myplatform --template rest

# Test adapter
idiomark adapter test ./my-adapter

# Validate adapter
idiomark adapter validate ./my-adapter
```

---

## Nächste Schritte

Nach dem Onboarding sollten Sie:

1. **Einem Team beitreten** – Core, Adapter, Web oder Plattform
2. **Einen Schwerpunktbereich wählen** – Expertise in einem Bereich vertiefen
3. **Regelmäßig beitragen** – Ziel: 1–2 PRs pro Woche
4. **An Diskussionen teilnehmen** – Architektur, Design, Planung
5. **Andere mentoren** – Neuen Beitragenden helfen (nach 3 Monaten)

---

## Karriereentwicklung

### Aufstieg

| Stufe            | Kriterien                                  | Zeitrahmen |
| ---------------- | ------------------------------------------ | ---------- |
| **Contributor**  | 1+ gemergte PRs                            | –          |
| **Collaborator** | 5+ gemergte PRs, aktiver Reviewer          | 3 Monate   |
| **Maintainer**   | 20+ gemergte PRs, ADR-Autor, Reviewer      | 6 Monate   |
| **Lead**         | Domänenexperte, Tech Lead bei großen Features | 12+ Monate |

### Fähigungsentwicklung

**Technische Fähigkeiten**:

- TypeScript-Kompetenz
- Node.js-Best-Practices
- LLM-Integration
- API-Design
- Systemdesign

**Soziale Fähigkeiten**:

- Technisches Schreiben
- Code Review
- Mentoring
- Kommunikation
- Führung

---

**Nochmal willkommen! Wir freuen uns, dass Sie hier sind.** 🚀

**Fragen?** Melden Sie sich in `#onboarding` oder per E-Mail an eng@idiomark.org
