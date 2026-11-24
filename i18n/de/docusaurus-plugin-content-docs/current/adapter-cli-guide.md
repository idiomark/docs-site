# Idiomark Adapter Generator CLI – Benutzerhandbuch

## Überblick {#overview}

Die Idiomark Adapter Generator CLI ist ein voll funktionsfähiges Kommandozeilen-Tool, das neue Adapter mit minimalem manuellen Aufwand generiert. Nutzer führen einen einzigen Befehl aus und erhalten ein funktionierendes Adapter-Gerüst.

## Installation

Die CLI ist Teil des `@idiomark/cli`-Pakets:

```bash
cd /e/dev/projects/idiomark
pnpm install
pnpm build
```

## Verfügbare Befehle

### 1. Neuen Adapter erstellen

```bash
idiomark adapter create <name> [options]
```

**Optionen:**
- `-t, --template <type>` - Adapter-Template (rest, graphql, scrape, rss, email, forum)
- `-a, --auth <type>` - Auth-Typ (oauth2, bearer, apikey, none)
- `-b, --base-url <url>` - API-Basis-URL
- `-d, --docs <url>` - URL der API-Dokumentation
- `-o, --output <path>` - Ausgabeverzeichnis
- `-D, --description <text>` - Adapter-Beschreibung
- `-i, --interactive` - Interaktiver Modus mit Eingabeaufforderungen

**Beispiel:**
```bash
idiomark adapter create discord --template rest --auth oauth2 --base-url https://discord.com/api/v10
```

**Was generiert wird:**
```
packages/adapters/discord/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md (with API docs link)
└── src/
    ├── index.ts (adapter implementation)
    ├── types.ts (TypeScript types)
    ├── api.ts (API client)
    └── config.ts (configuration)
```

### 2. Adapter validieren

```bash
idiomark adapter validate <name>
```

**Optionen:**
- `-s, --strict` - Strikter Validierungsmodus

**Prüfungen:**
- Implementiert das BaseAdapter-Interface korrekt
- Hat saubere TypeScript-Typen
- Exportiert die erforderlichen Funktionen
- README ist vollständig
- Baut erfolgreich

### 3. Adapter testen

```bash
idiomark adapter test <name> [options]
```

**Optionen:**
- `-m, --mock` - Mock-Daten verwenden (Standard)
- `-l, --live` - Echte API-Aufrufe ausführen
- `-u, --username <user>` - Mit bestimmtem Nutzer testen

### 4. Adapter auflisten

```bash
idiomark adapter list
```

**Zeigt:**
- Alle installierten Adapter
- Ihren Status (working, deprecated, experimental)
- API-Verfügbarkeit
- Rate-Limit-Infos

### 5. Adapter-Infos

```bash
idiomark adapter info <name>
```

**Zeigt detaillierte Infos:**
- Beschreibung
- Links zur API-Dokumentation
- Authentifizierungs-Setup
- Rate-Limits
- Beispielverwendung

## Adapter-Templates {#adapter-templates}

### REST API
Am besten geeignet für traditionelle REST-APIs mit Endpunkten.

### GraphQL
Am besten geeignet für GraphQL-APIs mit Query-/Mutation-Unterstützung.

### Web Scraper
Am besten geeignet für Plattformen ohne öffentliche APIs. Enthält Anti-Erkennungs-Maßnahmen.

### RSS/Atom-Feed
Am besten geeignet für Blogs, Nachrichtenseiten und Feeds.

### E-Mail/Newsletter
Am besten geeignet für E-Mail-Server und Newsletter (IMAP/POP3).

### Forum/Community
Am besten geeignet für Diskussionsforen und Community-Plattformen.

## Beispiel-Workflow

1. **Neuen Adapter erstellen:**
```bash
idiomark adapter create reddit --template rest --auth bearer --base-url https://oauth.reddit.com
```

2. **In den Adapter wechseln:**
```bash
cd packages/adapters/reddit
```

3. **Abhängigkeiten installieren:**
```bash
npm install
```

4. **Adapter-Methoden in `src/index.ts` implementieren**

5. **Adapter bauen:**
```bash
npm run build
```

6. **Adapter validieren:**
```bash
idiomark adapter validate reddit
```

7. **Adapter testen:**
```bash
idiomark adapter test reddit --live
```

## Funktionen des generierten Codes

Alle generierten Adapter enthalten:
- Vollständige TypeScript-Unterstützung mit Typdefinitionen
- Saubere Fehlerbehandlung
- Rate Limiting (wo anwendbar)
- Caching-Unterstützung
- Behandlung der Authentifizierung (OAuth2, Bearer, API-Key oder keine)
- Beispielverwendung im README
- Build-Konfiguration mit tsup
- Testdatei-Templates

## Interaktiver Modus

Für eine geführte Erfahrung verwende das interaktive Flag:

```bash
idiomark adapter create myadapter --interactive
```

Du wirst gefragt nach:
- Adapter-Template-Typ
- Authentifizierungstyp
- API-Basis-URL
- Dokumentations-URL
- Beschreibung
- Ausgabeverzeichnis

## Projektstruktur

```
packages/cli/
├── src/
│   ├── commands/
│   │   └── adapter.ts          # Main adapter commands
│   ├── generators/
│   │   ├── rest-generator.ts   # REST API generator
│   │   ├── graphql-generator.ts # GraphQL generator
│   │   ├── scrape-generator.ts  # Web scraper generator
│   │   ├── rss-generator.ts     # RSS feed generator
│   │   ├── email-generator.ts   # Email generator
│   │   └── forum-generator.ts   # Forum generator
│   ├── validators/
│   │   └── adapter-validator.ts # Adapter validation
│   ├── utils/
│   │   └── test-runner.ts       # Test execution
│   └── index.ts                # CLI entry point
└── package.json
```

## Mitwirken

Um ein neues Adapter-Template hinzuzufügen:

1. Erstelle eine neue Generator-Datei in `src/generators/`
2. Implementiere die Funktion `generate[Template]Adapter`
3. Füge sie zum Generators-Objekt in `commands/adapter.ts` hinzu
4. Aktualisiere den CLI-Hilfetext

## Lizenz

BUSL 1.1
