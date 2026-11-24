# Zu Idiomark beitragen

Danke für dein Interesse am Mitwirken! Idiomark ist ein offenes Protokoll, und wir freuen uns über Beiträge aus der Community.

## Wege zum Mitwirken

Wir freuen uns über Beiträge in vielen Formen:

- **Adapter** - Integrationen für neue Plattformen bauen (Bounties verdienen!)
- **Dokumentation** - Leitfäden und Beispiele verbessern
- **Bug-Reports** - Uns helfen, Probleme zu finden und zu beheben
- **Feature-Anfragen** - Verbesserungen vorschlagen
- **Code-Review** - Pull Requests reviewen
- **Community** - Anderen Nutzern helfen

### Adapter-Contributor

Du möchtest einen Adapter bauen? Schau dir an:

- **[Adapter-Beitragsleitfaden](./contributing-adapters.md)** - Schritt-für-Schritt-Leitfaden für den Adapterbau
- **[Adapter-Qualitätsstandards](./adapter-quality.md)** - Qualitätskriterien und Checkliste
- **[Bounties](https://idiomark.org/bounties)** - Mit Adaptern Geld verdienen
- **[Hall of Fame](https://idiomark.org/hall-of-fame)** - Wer trägt bei?

## Schnellstart

1. Repository forken
2. Deinen Fork klonen: `git clone https://github.com/YOUR_USERNAME/idiomark.git`
3. Abhängigkeiten installieren: `pnpm install`
4. Änderungen vornehmen
5. Einen Pull Request einreichen

## Entwicklung

### Voraussetzungen

- Node.js 18+
- pnpm 9+

### Setup

```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Run tests
pnpm test

# Build all packages
pnpm build
```

### Projektstruktur

```
idiomark/
├── packages/
│   ├── cli/          # Command-line interface
│   ├── core/         # Core extraction/validation logic
│   ├── sdk/          # Developer SDK
│   └── adapters/     # Platform adapters (Twitter, GitHub, etc.)
├── docs/             # Protocol specification
├── examples/         # Example .idiomark files
└── turbo.json        # Monorepo config
```

## Beitragsrichtlinien

### Code-Stil

- TypeScript für allen neuen Code verwenden
- Vorhandenen Code-Stil befolgen
- JSDoc-Kommentare für Exporte ergänzen
- Funktionen klein und fokussiert halten

### Commit-Messages

Conventional Commits verwenden:

```
feat: add Twitter platform adapter
fix: resolve validation error for missing fields
docs: update spec with new personality dimensions
test: add tests for IdiomarkExtractor
```

### Änderungen einreichen

1. Neuen Branch erstellen: `git checkout -b feature/my-feature`
2. Änderungen vornehmen
3. Tests für neue Funktionalität schreiben
4. Sicherstellen, dass alle Tests bestehen: `pnpm test`
5. Einen Pull Request einreichen

## Issues melden

Beim Melden von Issues bitte Folgendes angeben:

- Idiomark-Version
- Node.js-Version
- Betriebssystem
- Schritte zur Reproduktion
- Erwartetes Verhalten
- Tatsächliches Verhalten

## Dokumentation

- **[Schnellstart-Leitfaden](./quickstart.md)** - In 5 Minuten loslegen
- **[Protokollspezifikation](./spec.md)** - Vollständige Protokollspezifikation
- **[Adapter-Implementierung](./adapters-guide.md)** - Wie Adapter funktionieren
- **[SDK-Dokumentation](./sdk.md)** - Entwickler-SDK-Leitfaden
- **[Beispiele](./examples.md)** - Verwendungsbeispiele
- **[FAQ](./faq.md)** - Häufig gestellte Fragen

## Adapter-Beitragsfluss

```mermaid
graph LR
    A[Choose Adapter] --> B[Claim Bounty]
    B --> C[Implement]
    C --> D[Test]
    D --> E[Submit PR]
    E --> F[Review]
    F --> G[Merge]
    G --> H[Get Paid!]
```

1. [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) nach verfügbaren Adaptern **durchsehen**
2. Durch einen Kommentar zum Issue oder per CLI **beanspruchen**
3. Nach [contributing-adapters.md](./contributing-adapters.md) **implementieren**
4. **Testen**, um >80 % Abdeckung sicherzustellen
5. Einen PR mit dem [Adapter-Template](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md) **einreichen**
6. Mit Maintainern **reviewen** (2+ Freigaben erforderlich)
7. **Mergen** und Bounty-Auszahlung erhalten

## Hall of Fame

Top-Contributor werden in der [Hall of Fame](https://idiomark.org/hall-of-fame) gewürdigt. Baue einen Adapter, um gelistet zu werden!

## Lizenz

Mit deinem Beitrag erklärst du dich damit einverstanden, dass deine Beiträge unter der Business Source License 1.1 lizenziert werden.
