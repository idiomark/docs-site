# Idiomark Adapter Framework – Implementierungszusammenfassung

## Überblick {#overview}

Das Idiomark Adapter Framework wurde erfolgreich entworfen und implementiert. Dieses Framework bietet eine skalierbare, Plugin-basierte Architektur, um 500+ Plattformen an Idiomark anzubinden.

## Was erstellt wurde

### 1. Dokumentation

**Datei:** `docs/adapter-framework.md`

Umfassende Framework-Dokumentation einschließlich:
- Designprinzipien (Convention over Configuration, Progressive Enhancement, Fail-Safe, Observable)
- Komponentendiagramme und Datenfluss
- Spezifikation der Base-Adapter-Klasse
- Adapter-Templates (REST, GraphQL, Scraping, RSS, E-Mail, Forum)
- Config-getriebenes Adapter-System
- Adapter-Registry-Spezifikation
- CLI-Generator-Spezifikation
- Test-Framework
- Strategien zur Leistungsoptimierung
- Migrationsleitfaden
- Codebeispiele

### 2. Base-Adapter-Klasse

**Datei:** `packages/core/src/adapters/base.ts`

Eingebaute Kernfunktionalität:
- **Rate Limiter** - Token-Bucket-Algorithmus mit Limits pro Endpunkt und dynamischer Anpassung
- **Cache Manager** - Mehrstufig (L1 In-Memory-LRU, L2 persistent) mit TTL-Ablauf
- **Retry Handler** - Exponentielles Backoff mit Jitter und Erkennung wiederholbarer Fehler
- **Auth Manager** - Unterstützung für Bearer-Token, OAuth2, API-Key und Basic Auth
- **Error Handler** - Kategorisierte Fehler mit Retry-Erkennung
- **Metrics Collector** - Anfragezählung, Latenzmessung und Leistungsmetriken
- **Event Emitter** - Observer-Muster für Adapter-Lebenszyklusereignisse

### 3. Adapter-Registry

**Datei:** `packages/core/src/adapters/registry.ts`

Zentrale Registry für das Adapter-Management:
- Adapter registrieren/deregistrieren
- Dynamisches Laden aus npm-Paketen oder lokalen Dateien
- Adapter suchen und filtern
- Health Checks
- Metrik-Aggregation
- Batch-Verarbeitung

### 4. REST-API-Template

**Datei:** `packages/core/src/adapters/templates/rest.ts`

Vorgefertigte Implementierung für Standard-REST-APIs:
- Automatische Pagination-Behandlung
- Aufbau von Query-Parametern
- Erkennung des Antwortformats
- Verwaltung von Auth-Headern
- URL-Interpolation

### 5. Test-Framework

**Datei:** `packages/core/src/adapters/testing/index.ts`

Umfassende Test-Utilities:
- Mock-HTTP-Server für Tests
- Builder für Testsuiten
- Benchmarking-Werkzeuge
- Assertion-Hilfsfunktionen
- Speicherleck-Erkennung
- Generatoren für Testdaten

## Architektur {#architecture}

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         BaseAdapter                                    │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ Rate Limiter │ │ Cache Manager│ │ Retry Handler│ │ Auth Manager  │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └───────────────┘  │
│  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐ ┌───────────────┐  │
│  │ Error Handler│ │ Metrics      │ │ Event Emitter│ │ ...           │  │
│  └──────────────┘ └──────────────┘ └──────────────┘ └───────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                       Adapter Templates                                │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │   REST   │ │ GraphQL  │ │ Scraping │ │   RSS    │ │   Email    │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
                                    ↓
┌─────────────────────────────────────────────────────────────────────────┐
│                      Platform Adapters                                 │
│  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌────────────┐  │
│  │ Twitter  │ │ GitHub   │ │ Reddit   │ │ LinkedIn │ │   ... 497  │  │
│  └──────────┘ └──────────┘ └──────────┘ └──────────┘ └────────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

## Verwendungsbeispiele

### Einen neuen Adapter erstellen (REST-API)

```typescript
import { RESTAdapterTemplate } from '@idiomark/core/adapters'
import type { NormalizedContent, FetchOptions, RawContent } from '@idiomark/core'

export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'
  protected endpoints = {
    user: '/user',
    repos: '/users/{username}/repos',
    commits: '/repos/{owner}/{repo}/commits'
  }

  protected getEndpoint(options: FetchOptions): string {
    return '/users/{username}/repos'
  }

  protected mapResponseItem(item: any): RawContent {
    return {
      id: item.id,
      type: 'repository',
      text: item.description || '',
      created_at: item.created_at,
      author: {
        id: item.owner.id,
        username: item.owner.login,
        name: item.owner.login
      },
      raw: item
    }
  }

  normalize(raw: RawContent): NormalizedContent {
    return raw as unknown as NormalizedContent
  }
}
```

### Die Adapter-Registry verwenden

```typescript
import { adapterRegistry, extractFromMultiple } from '@idiomark/core/adapters'
import { GitHubAdapter } from '@idiomark/adapter-github'
import { TwitterAdapter } from '@idiomark/adapter-twitter'

// Register adapters
adapterRegistry.registerMany([
  {
    name: 'github',
    displayName: 'GitHub',
    description: 'GitHub adapter',
    version: '1.0.0',
    type: 'code',
    category: 'development',
    authType: 'bearer_token',
    factory: (auth) => new GitHubAdapter(auth)
  },
  {
    name: 'twitter',
    displayName: 'Twitter/X',
    description: 'Twitter adapter',
    version: '1.0.0',
    type: 'code',
    category: 'social',
    authType: 'bearer_token',
    factory: (auth) => new TwitterAdapter(auth)
  }
])

// Extract from multiple sources
const results = await extractFromMultiple([
  { name: 'github', auth: { token: process.env.GITHUB_TOKEN } },
  { name: 'twitter', auth: { bearerToken: process.env.TWITTER_TOKEN } }
])
```

### Einen Adapter testen

```typescript
import { createMockServer, createAdapterTestSuite } from '@idiomark/core/adapters/testing'

describe('MyAdapter', () => {
  createAdapterTestSuite({
    adapterName: 'myadapter',
    adapterFactory: (auth) => new MyAdapter(auth),
    mockConfig: {
      routes: [
        {
          path: '/api/posts',
          method: 'GET',
          response: { data: [{ id: '1', text: 'Hello' }] }
        }
      ]
    },
    validAuth: { token: 'test' },
    sampleResponse: { id: '1', text: 'Hello' },
    sampleNormalized: {
      id: '1',
      platform: 'myadapter',
      type: 'post',
      text: 'Hello',
      timestamp: '2026-02-10T00:00:00Z',
      author: { id: '123', username: 'test', name: 'Test' }
    }
  })
})
```

## Zentrale Funktionen

### 1. Convention over Configuration

Standardverhaltensweisen funktionieren für 80 % der Dienste:
- Automatisches Rate Limiting basierend auf Antwortheadern
- Intelligentes Caching mit TTL
- Retry-Logik mit exponentiellem Backoff
- Verwaltung von Auth-Headern

### 2. Progressive Enhancement

Einfach starten, Komplexität bei Bedarf ergänzen:
- Reine Config-Adapter (am einfachsten)
- Template-basierte Adapter (am häufigsten)
- Vollständig eigene Adapter (komplexe APIs)

### 3. Fail-Safe als Standard

Adapter bringen den Extraktionsprozess niemals zum Absturz:
- Graceful Error Handling
- Rückgabe von Teilergebnissen
- Detaillierte Fehlerberichte

### 4. Alles beobachtbar

Alle Operationen emittieren Ereignisse:
- `rateLimitWait` - Beim Rate Limiting
- `retry` - Beim Wiederholen von Anfragen
- `cacheHit` - Wenn der Cache genutzt wird
- `fetchComplete` - Bei Abschluss des Fetch
- `error` - Bei Fehlern

## Leistungsaspekte

### Für 500+ Adapter

1. **Lazy Loading** - Adapter werden nur bei Bedarf geladen
2. **Connection Pooling** - HTTP-Verbindungen wiederverwenden
3. **Batch-Verarbeitung** - Mehrere Adapter gleichzeitig verarbeiten
4. **Intelligentes Caching** - API-Aufrufe reduzieren
5. **Effizientes Rate Limiting** - Token-Bucket-Algorithmus

### Speicherverwaltung

- LRU-Cache mit Größenlimits
- Automatische Ressourcenfreigabe
- Werkzeuge zur Speicherleck-Erkennung

## Migrationspfad

### Vorhandener GitHub-Adapter

Der bestehende GitHub-Adapter kann auf das REST-Template migriert werden:

**Vorher:** ~680 Zeilen mit dupliziertem Code
**Nachher:** ~50 Zeilen mit dem REST-Template

```typescript
// Before: Custom rate limiter, cache, retry
export class GitHubAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({ /* ... */ })
  private cache = new CacheManager({ /* ... */ })
  private retry = new RetryHandler({ /* ... */ })
  // ... 600+ more lines
}

// After: Use template
export class GitHubAdapter extends RESTAdapterTemplate {
  protected baseURL = 'https://api.github.com'

  async fetchContent(options) { /* GitHub-specific logic */ }
  normalize(raw) { /* GitHub-specific normalization */ }
}
```

## Nächste Schritte

1. Das **Core-Paket bauen**, um die Kompilierung zu verifizieren
2. Bestehende GitHub- und Twitter-Adapter **migrieren**, um das Framework zu nutzen
3. Weitere Templates **hinzufügen** (GraphQL, Scraping, RSS)
4. Den config-getriebenen Adapter-Loader **implementieren**
5. Das Adapter-Generator-CLI-Tool **erstellen**
6. Umfassende Tests für alle Komponenten **schreiben**

## Dateistruktur

```
packages/core/src/adapters/
├── index.ts              # Main exports
├── base.ts               # Base adapter class + utilities
├── registry.ts           # Adapter registry
├── templates/
│   └── rest.ts          # REST API template
└── testing/
    └── index.ts         # Testing framework

docs/
└── adapter-framework.md  # Complete documentation
```

## Vorteile

1. **Entwicklerproduktivität** - Neue Adapter in Minuten statt Stunden hinzufügen
2. **Konsistenz** - Alle Adapter folgen denselben Mustern
3. **Zuverlässigkeit** - Eingebaute Fehlerbehandlung und Retry-Logik
4. **Skalierbarkeit** - Entworfen für 500+ Adapter
5. **Testbarkeit** - Umfassende Test-Utilities
6. **Wartbarkeit** - DRY-Prinzip - Code einmal schreiben, überall verwenden

## Fazit

Das Idiomark Adapter Framework bietet eine solide Grundlage, um hunderte Plattformen an Idiomark anzubinden. Durch die Befolgung des Convention-over-Configuration-Prinzips und leistungsfähige Templates macht das Framework das Hinzufügen neuer Adapter trivial und wahrt gleichzeitig die Konsistenz über alle Implementierungen hinweg.
