# Idiomark – Engineering-Standards

> **Last Updated**: 2026-02-11
> **Maintainer**: Core Engineering Team
> **Status**: Aktiv

## Inhaltsverzeichnis

1. [Engineering-Philosophie](#engineering-philosophy)
2. [Codequalitäts-Standards](#code-quality-standards)
3. [Testanforderungen](#testing-requirements)
4. [Code-Review-Prozess](#code-review-process)
5. [Dokumentationsanforderungen](#documentation-requirements)
6. [Performance-Standards](#performance-standards)
7. [Sicherheitsstandards](#security-standards)
8. [Release-Prozess](#release-process)

---

## Engineering-Philosophie {#engineering-philosophy}

### Kernprinzipien

Unsere Engineering-Kultur basiert auf diesen Grundüberzeugungen:

1. **Default to Open** – Jedes interne Werkzeug sollte mit öffentlicher Nutzung im Sinn gebaut werden
2. **Move Fast with Stable Infra** – Schnelle Iteration auf verlässlichen Fundamenten
3. **Strong Opinions, Loosely Held** – Wir haben starke Voreinstellungen, sind aber offen für bessere Ideen
4. **Shipping is a Feature** – Unpolierter Code in Produktion hilft niemandem
5. **Measured Progress** – Was man nicht messen kann, kann man nicht verbessern

### Das „Warum" hinter unseren Standards

Diese Standards existieren, um die kognitive Last für Engineers zu minimieren, die in der Codebasis arbeiten. Wenn Sie eine beliebige Datei in diesem Monorepo öffnen, sollten Sie:

- Die architektonischen Muster innerhalb von 5 Minuten verstehen
- Wissen, wo Tests liegen und wie man sie ausführt
- Dokumentation für öffentliche APIs finden
- Die Fehlerbehandlungsstrategie verstehen

---

## Codequalitäts-Standards {#code-quality-standards}

### Sprach- und Runtime-Baselines

| Komponente | Versionsbegründung |
|-----------|-------------------|
| **Node.js** | 18+ LTS – Async-Cache, natives fetch, stabiles ESM |
| **TypeScript** | 5.7+ – Neueste Type Narrowing, Decorator-Unterstützung |
| **pnpm** | 9+ – Effizientes Monorepo, strenge Peer-Deps |
| **Vitest** | 2+ – Natives ESM, Jest-kompatibel, schnellere Läufe |

### TypeScript-Standards

#### Strict-Mode-Konfiguration

Alle Pakete MÜSSEN die strikte TypeScript-Konfiguration verwenden:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**Begründung**: `noUncheckedIndexedAccess` verhindert undefined-Zugriffsfehler, die für ~15 % der Laufzeitfehler in TypeScript-Codebasen verantwortlich sind.

#### Typ-Imports

**VERWENDEN** Sie type-only-Imports für Typen:

```typescript
// ✅ GOOD
import type { IdiomarkFile, Personality } from '@idiomark/core';
import { IdiomarkExtractor } from '@idiomark/core';

// ❌ BAD
import { IdiomarkFile, Personality, IdiomarkExtractor } from '@idiomark/core';
```

**Warum**: Ermöglicht besseres Tree-Shaking und verhindert versehentliche Laufzeitnutzung von type-only-Imports.

#### Interface vs. Type

| Interface verwenden | Type verwenden |
|---------------|----------|
| Öffentliche APIs, die erweiterbar sein sollen | Union-Types, Mapped Types |
| Klassenverträge | Funktionssignaturen, Tuples |
| Erweiterbare Objektformen | Komplexe Typtransformationen |

```typescript
// ✅ GOOD: Interface for public API
export interface PlatformAdapter {
  fetchContent(options: FetchOptions): Promise<NormalizedContent[]>;
  normalize(raw: RawContent): NormalizedContent;
}

// ✅ GOOD: Type for unions
export type AuthType = 'bearer_token' | 'oauth2' | 'api_key' | 'basic';

// ✅ GOOD: Type for mapped types
export type FetchOptionsByPlatform<T extends string> = {
  [K in T]: FetchOptions;
};
```

#### Namenskonventionen

| Kategorie | Konvention | Beispiel |
|----------|------------|---------|
| **Interfaces** | PascalCase, kein Präfix | `PlatformAdapter`, `IdiomarkFile` |
| **Types** | PascalCase, kein Präfix | `FetchOptions`, `AuthConfig` |
| **Klassen** | PascalCase | `IdiomarkExtractor`, `RateLimiter` |
| **Funktionen/Methoden** | camelCase | `fetchContent()`, `normalize()` |
| **Konstanten** | UPPER_SNAKE_CASE | `MAX_RETRY_ATTEMPTS`, `DEFAULT_TIMEOUT` |
| **Private Member** | camelCase mit # | `#cache`, `#authManager` |
| **Dateinamen** | kebab-case | `platform-adapter.ts`, `rate-limiter.ts` |

**Ausnahme**: Generische Typparameter verwenden einzelne Großbuchstaben `T`, `K`, `V` oder beschreibende Namen wie `TConfig`, `TOptions`.

### Code-Organisation

#### Dateistruktur pro Paket

```
packages/{package-name}/
├── src/
│   ├── index.ts           # Public API barrel export
│   ├── types.ts           # Public type definitions
│   ├── {feature}.ts       # Feature implementations
│   ├── {feature}.test.ts  # Co-located tests
│   ├── utils/             # Internal utilities
│   │   └── {util}.ts
│   └── errors.ts          # Package-specific errors
├── package.json
├── tsconfig.json
└── README.md
```

#### Barrel-Exports

Öffentliche APIs MÜSSEN über eine Barrel-Datei (`src/index.ts`) exportiert werden:

```typescript
// src/index.ts
export { PlatformAdapter } from './platform-adapter.js';
export { RateLimiter } from './rate-limiter.js';
export type { FetchOptions, NormalizedContent } from './types.js';
export * from './errors.js';
```

**Warum**: Bietet einen einzigen Import-Punkt für Konsumenten und macht die öffentliche API-Fläche explizit.

### Fehlerbehandlung

#### Fehlerhierarchie

Alle Pakete MÜSSEN typisierte Fehler definieren und werfen:

```typescript
// ✅ GOOD: Typed error with code
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false,
    public cause?: Error
  ) {
    super(message);
    this.name = 'AdapterError';
  }
}

// Usage
throw new AdapterError(
  'Rate limit exceeded',
  'RATE_LIMIT_EXCEEDED',
  true,
  originalError
);
```

#### Fehlerbehandlungsmuster

```typescript
// ✅ GOOD: Explicit error handling
async function fetchWithRetry(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    if (error instanceof NetworkError) {
      // Handle network-specific errors
      return handleNetworkError(error);
    }
    // Re-throw with context
    throw new AdapterError(
      `Failed to fetch ${url}`,
      'FETCH_FAILED',
      true,
      error as Error
    );
  }
}
```

### Async-Muster

#### Immer async/await verwenden

```typescript
// ✅ GOOD
async function fetchContent(): Promise<Content[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data.items;
}

// ❌ AVOID: Promises chains
function fetchContent(): Promise<Content[]> {
  return fetch(url)
    .then(r => r.json())
    .then(data => data.items);
}
```

#### Promise.all für parallele Operationen

```typescript
// ✅ GOOD: Parallel fetching
async function fetchAllPlatforms(): Promise<Content[]> {
  const [github, twitter, reddit] = await Promise.all([
    fetchGitHub(),
    fetchTwitter(),
    fetchReddit()
  ]);
  return [...github, ...twitter, ...reddit];
}
```

#### Promise.allSettled für Best-Effort

```typescript
// ✅ GOOD: Best-effort fetching
async function fetchWithFallback(): Promise<Content[]> {
  const results = await Promise.allSettled([
    fetchPrimary(),
    fetchFallback()
  ]);

  return results
    .filter((r): r is PromiseFulfilledResult<Content[]> => r.status === 'fulfilled')
    .map(r => r.value);
}
```

### Kommentare & Dokumentation

#### Wann kommentieren

| Kommentartyp | Wann verwenden |
|--------------|-------------|
| **JSDoc** | Alle öffentlichen APIs |
| **Inline** | Komplexe Algorithmen, nicht offensichtliche Logik |
| **TODO** | Temporäre Workarounds mit Problemen |
| **FIXME** | Bekannte Bugs mit Issues |
| **NOTE** | Architekturentscheidungen, die Kontext erfordern |

#### JSDoc-Format

```typescript
/**
 * Fetches content from a platform with rate limiting and retry.
 *
 * @example
 * ```ts
 * const adapter = new GitHubAdapter({ token: 'ghp_xxx' });
 * const content = await adapter.fetchContent({
 *   username: 'torvalds',
 *   limit: 100
 * });
 * ```
 *
 * @throws {AdapterError} When authentication fails
 * @throws {RateLimitError} When rate limit is exceeded (retryable)
 *
 * @param options - Fetch options including username/ID and limits
 * @returns Normalized content items ready for personality extraction
 */
async fetchContent(options: FetchOptions): Promise<NormalizedContent[]>
```

---

## Testanforderungen {#testing-requirements}

### Abdeckungsziele

| Pakettyp | Abdeckungsziel | Kritische Pfade |
|--------------|-----------------|----------------|
| **Core** | 90 %+ | 100 % bei Extraktion und Validierung |
| **Adapters** | 80 %+ | 100 % bei normalize() und fetch()-Mocking |
| **CLI** | 70 %+ | 100 % bei Befehlsparsing |
| **Web** | 60 %+ | 100 % bei API-Routen |

**Hinweis**: Abdeckung ist eine Untergrenze, keine Obergrenze. Hohe Abdeckung mit schlechten Tests ist schlimmer als geringere Abdeckung mit exzellenten Tests.

### Testorganisation

#### Dateistruktur

```
packages/{package}/
├── src/
│   ├── {feature}.ts
│   └── {feature}.test.ts     # Unit tests (co-located)
└── test/
    ├── fixtures/              # Test data
    │   ├── github-responses.json
    │   └── sample-idiomark.idiomark
    ├── mocks/                 # Mock servers
    │   └── github-mock.ts
    └── integration/           # Integration tests
        └── adapter-flow.test.ts
```

### Testkategorien

#### Unit-Tests

**Zweck**: Einzelne Funktionen/Klassen isoliert testen

```typescript
import { describe, it, expect, vi } from 'vitest';
import { RateLimiter } from './rate-limiter.js';

describe('RateLimiter', () => {
  it('should throttle requests when tokens are depleted', async () => {
    const limiter = new RateLimiter({ tokens: 1, refillRate: 1 });

    // First request succeeds immediately
    await limiter.throttle();

    // Second request waits
    const start = Date.now();
    await limiter.throttle();
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1000);
  });
});
```

#### Integrationstests

**Zweck**: Komponenteninteraktionen testen

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { GitHubAdapter } from './github-adapter.js';
import { createMockServer } from '../test/mocks/github-mock.js';

describe('GitHubAdapter Integration', () => {
  const mockServer = createMockServer();

  beforeAll(async () => {
    await mockServer.start();
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should fetch and normalize user content', async () => {
    const adapter = new GitHubAdapter({
      token: 'test-token',
      baseUrl: mockServer.url
    });

    const content = await adapter.fetchContent({ username: 'test-user' });

    expect(content).toHaveLength(5);
    expect(content[0]).toMatchObject({
      platform: 'github',
      type: 'commit'
    });
  });
});
```

### Test-Fixtures

#### Fixture-Verwaltung

```typescript
// test/fixtures/github.ts
export const githubUserResponse = {
  login: 'octocat',
  id: 583231,
  // ... full response shape
};

export const githubCommitsResponse = [
  {
    sha: 'abc123',
    commit: { message: 'Initial commit' },
    author: { login: 'octocat' }
  }
];

// Test usage
import { githubUserResponse } from '../../test/fixtures/github.js';

vi.mocked(global.fetch).mockResolvedValueOnce({
  ok: true,
  json: async () => githubUserResponse
} as Response);
```

### Mocking-Strategie

#### HTTP-Mocking

```typescript
import { vi } from 'vitest';
import { createMockFetch } from './test/mock-fetch.js';

const mockFetch = createMockFetch({
  'https://api.github.com/users/octocat': {
    status: 200,
    body: { login: 'octocat', id: 583231 }
  },
  'https://api.github.com/users/octocat/repos': {
    status: 200,
    body: [{ name: 'Hello-World', full_name: 'octocat/Hello-World' }]
  }
});

global.fetch = mockFetch;
```

#### Adapter-Mocking

```typescript
import { MockAdapter } from './test/mocks/mock-adapter.js';

const mockAdapter = new MockAdapter({
  platform: 'test-platform',
  normalize: (raw) => ({
    platform: 'test-platform',
    type: 'post',
    content: raw.body,
    timestamp: new Date(raw.created_at).toISOString(),
    metadata: {}
  })
});
```

### Testbenennung

Verwenden Sie beschreibende Testnamen, die das Verhalten beschreiben:

```typescript
// ✅ GOOD: Descriptive
it('should retry on 5xx errors up to max attempts', () => {});

// ❌ BAD: Vague
it('retries', () => {});

// ✅ GOOD: Context + behavior
describe('when rate limit is exceeded', () => {
  it('should wait for reset before retrying', () => {});
  it('should emit rate limit event', () => {});
});
```

---

## Code-Review-Prozess {#code-review-process}

### Review-Workflow

```
[Open PR] → [Auto-checks] → [Reviewer Assigned] → [Review] → [Address] → [Approve] → [Merge]
```

### Auto-Checks (vor dem Review erforderlich)

Alle PRs MÜSSEN bestehen:

1. **CI-Pipeline** – Alle Tests auf allen OS-Zielen bestanden
2. **Typprüfung** – `pnpm -r type-check` mit null Fehlern
3. **Lint** – `pnpm -r lint` mit null Warnungen (oder dokumentierte Ausnahmen)
4. **Build** – `pnpm -r build` erzeugt gültige Artefakte
5. **Abdeckung** – Abdeckung sinkt nicht (Ausnahmen erfordern Begründung)

### Review-Kriterien

#### Muss (blockierend)

- **Korrektheit**: Der Code tut, was er behauptet
- **Typsicherheit**: Keine `any`-Typen ohne dokumentierte Begründung
- **Fehlerbehandlung**: Ordnungsgemäße Fehlerbehandlung für alle Fehlerpfade
- **Tests**: Tests decken die neue Funktionalität ab
- **Dokumentation**: Öffentliche APIs haben JSDoc-Kommentare

#### Nice-to-have (nicht blockierend)

- **Performance**: Keine offensichtlichen Performance-Regressionen
- **Konsistenz**: Folgt bestehenden Mustern in der Codebasis
- **Lesbarkeit**: Code ist leicht verständlich
- **Wartbarkeit**: Künftig leicht änderbar

### Review-Response-SLA

| Antragsteller | Reviewer-SLA | Follow-up-SLA |
|-----------|--------------|---------------|
| Core Team | 24 Stunden | 8 Stunden nach Bearbeitung |
| Community | 48 Stunden | 24 Stunden nach Bearbeitung |
| Dringend (Hotfix) | 2 Stunden | 1 Stunde nach Bearbeitung |

### Review-Format

```markdown
## Review Summary

**Overall**: ✅ Approve | 🔄 Changes Requested | ❌ Not Ready

### Must Fix
- [ ] Item 1 blocking approval

### Suggestions
- [ ] Optional improvement 1

### Nitpicks
- [ ] Minor style point (feel free to ignore)

### Questions
- Question about implementation approach
```

---

## Dokumentationsanforderungen {#documentation-requirements}

### Dokumentationstypen

| Typ | Ort | Aktualisierungshäufigkeit | Verantwortlich |
|------|----------|------------------|-------|
| **Public API Docs** | `packages/*/README.md` | Bei jeder API-Änderung | Paketverantwortlicher |
| **Architecture Docs** | `docs/engineering/` | Pro Entscheidung | Core-Team |
| **Runbooks** | `docs/operations/` | Pro Vorfall | Ops-Team |
| **Contributing Guide** | `contributing.md` | Quartalsweise | Core-Team |
| **Changelog** | `CHANGELOG.md` | Pro Release | Release-Manager |

### Dokumentationsstandards

#### README-Struktur

Jedes Paket MUSS ein README haben mit:

```markdown
# @idiomark/package-name

[One sentence description]

## Installation

\`\`\`bash
pnpm add @idiomark/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { Feature } from '@idiomark/package-name';

const instance = new Feature();
await instance.doSomething();
\`\`\`

## API Reference

### `Feature.doSomething()`

Description...

**Parameters**:
- `options: FeatureOptions` - Configuration options

**Returns**: `Promise<Result>`

**Throws**:
- `FeatureError` - When...

## Examples

See [examples/](./examples/) for more usage examples.

## Contributing

See [contributing.md](../../contributing.md) for contribution guidelines.
```

#### API-Dokumentationsstandards

Alle öffentlichen APIs MÜSSEN dokumentieren:

1. **Zweck** – Was die API tut
2. **Parameter** – Mit Typen und Beschreibungen
3. **Rückgabe** – Mit Typ und Beschreibung
4. **Wirft** – Fehlertypen und Bedingungen
5. **Beispiel** – Nutzungscode-Snippet
6. **Performance** – Zeit-/Speicherkomplexität, wo relevant

#### Architecture Decision Records

ADRs MÜSSEN der Vorlage folgen:

```markdown
# ADR-{number}: {Title}

**Status**: Accepted | Proposed | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2

## Context

What is the problem we're trying to solve? What are the constraints?

## Decision

What are we doing? Include technical details.

## Consequences

What are the pros/cons? What does this enable? What constraints does this introduce?

## Alternatives Considered

What other options did we consider and why did we not choose them?
```

---

## Performance-Standards {#performance-standards}

### Performance-Ziele

| Komponente | Ziel | Messung | Alarmschwelle |
|-----------|--------|-------------|----------------|
| **CLI Extract** | &lt; 30 s für 1000 Elemente | End-to-End-Zeit | &gt; 60 s |
| **Adapter Fetch** | &lt; 5 s pro 100 Elemente | Anforderungsdauer | &gt; 10 s |
| **Normalisierung** | &lt; 100 ms pro Element | CPU-Zeit | &gt; 200 ms |
| **Analyse** | &lt; 60 s pro 10k Zeichen | LLM + Verarbeitung | &gt; 120 s |
| **Web-Antwort** | &lt; 200 ms p95 | API-Antwortzeit | &gt; 500 ms |
| **Cold Start** | &lt; 3 s | Server-Init | &gt; 5 s |

### Performance-Profiling

#### Vor dem Optimieren

1. **Zuerst messen**: Integriertes Profiling nutzen, um den Engpass zu bestätigen
2. **Auswirkung prüfen**: Betrifft die Optimierung &gt; 5 % der Benutzer?
3. **Komplexität erwägen**: Ist die Optimierung den Wartungsaufwand wert?

#### Profiling-Werkzeuge

```bash
# Node.js built-in profiler
node --prof script.js
node --prof-process isolate-0xnnnnnnnnnnnn.log > processed.txt

# CPU profiling
clinic doctor -- node-on-'your-command'

# Heap profiling
clinic heapprofiler -- on-the-fly -- node-on-'your-command'

# Flame graphs
0x -p $(pgrep node) --output flamegraph.svg
```

### Performance-Best-Practices

#### Streaming für große Daten

```typescript
// ✅ GOOD: Stream large responses
async function fetchLargeFile(url: string): Promise<NodeJS.ReadableStream> {
  const response = await fetch(url);
  return response.body;
}

// ❌ BAD: Load entire file into memory
async function fetchLargeFile(url: string): Promise<Buffer> {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}
```

#### Batching für kleine Anfragen

```typescript
// ✅ GOOD: Batch small requests
async function fetchManyUsers(ids: string[]): Promise<User[]> {
  const batchSize = 100;
  const results = [];

  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const response = await fetch(`/users?ids=${batch.join(',')}`);
    results.push(...await response.json());
  }

  return results;
}
```

#### Caching-Strategie

```typescript
// ✅ GOOD: Multi-level cache
class CacheManager {
  #l1Cache = new Map<string, any>();
  #l2Cache?: Redis;

  async get(key: string): Promise<any | null> {
    // L1: In-memory cache (fastest)
    if (this.#l1Cache.has(key)) {
      return this.#l1Cache.get(key);
    }

    // L2: Redis (fast)
    if (this.#l2Cache) {
      const value = await this.#l2Cache.get(key);
      if (value) {
        this.#l1Cache.set(key, value);
        return value;
      }
    }

    return null;
  }
}
```

---

## Sicherheitsstandards {#security-standards}

### Sicherheitsprinzipien

1. **Zero Trust** – Alle Eingaben verifizieren, auch von internen Diensten
2. **Defense in Depth** – Mehrere Schichten von Sicherheitskontrollen
3. **Secure by Default** – Sichere Konfigurationen ab Werk
4. **Least Privilege** – Minimaler Zugang, der für die Funktionalität nötig ist

### Token-Handhabung

#### Tokens niemals loggen

```typescript
// ✅ GOOD: Redact tokens from logs
function sanitizeForLogging(config: Config): string {
  return JSON.stringify(config, (key, value) => {
    if (key.toLowerCase().includes('token') ||
        key.toLowerCase().includes('secret') ||
        key.toLowerCase().includes('password')) {
      return '[REDACTED]';
    }
    return value;
  });
}
```

#### Token-Speicherung

```typescript
// ✅ GOOD: Use environment variables for secrets
const token = process.env.GITHUB_TOKEN;

// ❌ BAD: Never hardcode tokens
const token = 'ghp_1234567890abcdef';

// ❌ BAD: Never commit tokens to git
// Even in comments or examples
```

### Eingabevalidierung

#### Alle externen Eingaben validieren

```typescript
import { z } from 'zod';

const FetchOptionsSchema = z.object({
  username: z.string().min(1).max(39).regex(/^[a-zA-Z0-9-]+$/),
  limit: z.number().int().min(1).max(1000).default(100),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

// Always validate
const options = FetchOptionsSchema.parse(input);
```

### Abhängigkeitsmanagement

#### Abhängigkeitsaudits

```bash
# Run before every release
pnpm audit

# Fix vulnerabilities
pnpm audit --fix

# Check for outdated dependencies
pnpm outdated

# Review licenses
pnpm licenses list
```

#### Abhängigkeits-Akzeptanzkriterien

| Abhängigkeitstyp | Kriterien |
|-----------------|----------|
| **Produktion** | Aktive Pflege, kompatible Lizenz, Security-Policy |
| **Entwicklung** | Etabliert, minimale Abhängigkeiten |
| **Peer** | Erforderlicher Versionsbereich dokumentiert |

### Sicherheits-Checkliste

Vor dem Ausliefern verifizieren:

- [ ] Keine hartcodierten Secrets im Code
- [ ] Alle Benutzereingaben validiert
- [ ] Abhängigkeiten auditiert und aktuell
- [ ] Authentifizierung ordnungsgemäß implementiert
- [ ] Rate Limiting konfiguriert
- [ ] Fehlermeldungen geben keine sensiblen Informationen preis
- [ ] CORS für Web-Apps ordnungsgemäß konfiguriert
- [ ] Abhängigkeiten erlauben Snyk-/Dependabot-PRs

---

## Release-Prozess {#release-process}

### Versionierung

Wir folgen **Semantic Versioning 2.0.0**:

- **MAJOR** – Breaking Changes
- **MINOR** – Neue Features, abwärtskompatibel
- **PATCH** – Bugfixes, abwärtskompatibel

### Release-Checkliste

#### Vor dem Release

- [ ] Alle Tests bestanden
- [ ] Abdeckungsziele erreicht
- [ ] Dokumentation aktualisiert
- [ ] CHANGELOG.md aktualisiert
- [ ] Version in allen Paketen erhöht
- [ ] Sicherheitsaudit bestanden

#### Release

- [ ] Git-Tag erstellt: `v{version}`
- [ ] GitHub-Release veröffentlicht
- [ ] Pakete auf npm veröffentlicht
- [ ] Registry aktualisiert
- [ ] Ankündigungen veröffentlicht

#### Nach dem Release

- [ ] Auf Regressionen überwachen (24 Stunden)
- [ ] Fehlerraten verfolgen
- [ ] Benutzerfeedback einsammeln
- [ ] Probleme dokumentieren

### Hotfix-Prozess

```mermaid
graph LR
    A[Issue Found] --> B[Create Hotfix Branch]
    B --> C[Fix + Tests]
    C --> D[PR to Main]
    D --> E[Quick Review]
    E --> F[Merge]
    F --> G[Tag + Publish]
    G --> H[Backport to Release Branch]
```

Hotfixes umgehen die normalen Review-SLAs, erfordern aber weiterhin:

- [ ] Tests hinzugefügt/aktualisiert
- [ ] Mindestens eine Genehmigung
- [ ] CHANGELOG aktualisiert

### Rollback-Plan

Jedes Release muss über ein dokumentiertes Rollback-Verfahren verfügen:

1. **npm deprecate** – Die fehlerhafte Version markieren
2. **Commit reverten** – Falls möglich, die Breaking Change reverten
3. **Hotfix** – Vorwärts patchen, wenn Revert nicht möglich
4. **Kommunizieren** – Benutzer über Workaround informieren

---

## Anhang: Kurzreferenz

### Häufige Befehle

```bash
# Development
pnpm dev                    # Start all packages in watch mode
pnpm -r dev                 # Start all packages in watch mode
pnpm --filter @idiomark/core dev # Start specific package

# Building
pnpm -r build               # Build all packages
pnpm -r --filter ./packages/* build  # Build specific packages

# Testing
pnpm test                   # Run all tests
pnpm -r test                # Run tests in all packages
pnpm test --coverage        # Run tests with coverage

# Type Checking
pnpm -r type-check          # Type check all packages

# Linting
pnpm -r lint                # Lint all packages
pnpm -r lint --fix          # Auto-fix lint issues

# Release
pnpm release                # Interactive release workflow
pnpm release patch          # Bump patch version
```

### Editor-Konfiguration

#### VS-Code-Einstellungen (.vscode/settings.json)

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "files.associations": {
    "*.idiomark": "json"
  }
}
```

#### Empfohlene Erweiterungen

- **TypeScript** – Microsoft
- **ESLint** – Microsoft
- **Prettier** – Prettier
- **Vitest** – Vitest
- **Error Lens** – Alexander
- **GitLens** – GitKraken

---

**Bei Fragen zu diesen Standards eröffnen Sie bitte eine Diskussion oder kontaktieren Sie das Core-Team.**
