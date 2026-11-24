# Adapter-Beitragsleitfaden

Danke für dein Interesse, einen Plattform-Adapter zu Idiomark beizutragen! Dieser Leitfaden führt dich durch den Prozess des Erstellens, Testens und Einreichens eines neuen Adapters.

## Inhaltsverzeichnis

1. [Überblick](#overview)
2. [Einen Adapter zum Bauen auswählen](#choosing-an-adapter-to-build)
3. [Die Generator-CLI verwenden](#using-the-generator-cli)
4. [Adapter-Struktur](#adapter-structure)
5. [Implementierungsrichtlinien](#implementation-guidelines)
6. [Deinen Adapter testen](#testing-your-adapter)
7. [Deinen Adapter einreichen](#submitting-your-adapter)
8. [Code-Review-Prozess](#code-review-process)
9. [Was einen „guten" Adapter ausmacht](#what-makes-a-good-adapter)

## Überblick {#overview}

Idiomark-Adapter verbinden das Protokoll mit verschiedenen Plattformen und ermöglichen die Persönlichkeitsextraktion aus vielfältigen Quellen. Mit einem Adapter-Beitrag machst du Idiomark für alle nützlicher!

### Warum beitragen?

- **Anerkennung**: Dein Name in der Hall of Fame und im Adapter-README
- **Bounty-Prämien**: Verdiene Bounties für Adapter mit hoher Priorität (siehe [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml))
- **Wirkung**: Hilf tausenden Nutzern, ihre Persönlichkeit aus deiner Lieblingsplattform zu extrahieren
- **Lernen**: Sammle Erfahrung mit TypeScript, API-Integration und Open-Source-Beiträgen

### Beitrags-Flowchart

```
                    Start
                      |
                      v
           Check [bounties.yaml] or open issues
                      |
                      v
              Claim adapter (comment on issue)
                      |
                      v
        Use generator CLI: pnpm cli generate adapter
                      |
                      v
            Implement adapter logic
                      |
                      v
              Write tests (>80% coverage)
                      |
                      v
           Test locally: pnpm test --adapter <name>
                      |
                      v
            Validate: pnpm adapter validate <name>
                      |
                      v
                Submit PR
                      |
                      v
             Code review (2+ approvals)
                      |
                      v
                   Merge!
                      |
                      v
            Update Hall of Fame + Bounty
```

## Einen Adapter zum Bauen auswählen {#choosing-an-adapter-to-build}

### Vorhandene Adapter prüfen

Bevor du beginnst, prüfe, ob ein Adapter bereits existiert:

```bash
# List all adapters
pnpm ls --filter @idiomark/adapter-*

# Or check the adapters directory
ls packages/adapters/
```

### Offene Adapter-Anfragen durchsehen

Siehe [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues?q=label%3Aadapter-request) mit dem Label `adapter-request`.

### Bounties prüfen

Adapter mit hoher Priorität und Bounties sind in [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) gelistet:

```bash
# View available bounties
cat bounties.yaml
```

### Einen Adapter beanspruchen

Um doppelte Arbeit zu vermeiden:

1. **Finde ein offenes Issue** für den Adapter, den du bauen möchtest
2. **Kommentiere `/claim`**, um es dir zuzuweisen
3. **Wenn kein Issue existiert**, erstelle eines mit dem [Adapter-Request-Template](https://github.com/idiomark/idiomarkengine/blob/main/.github/ISSUE_TEMPLATE/adapter_request.md)

## Die Generator-CLI verwenden {#using-the-generator-cli}

Der schnellste Weg, einen neuen Adapter zu erstellen, ist unsere Generator-CLI:

```bash
# From project root
pnpm cli generate adapter

# Interactive prompts:
# ? Adapter name (e.g., reddit): _
# ? Platform display name (e.g., Reddit): _
# ? API documentation URL: _
# ? Authentication method: _
#   - OAuth 2.0
#   - API Key
#   - Bearer Token
#   - None (public scraping)
# ? Rate limit (requests per window): _
# ? Rate limit window (seconds): _
# ? Include example README in generated adapter? Yes
```

Der Generator wird:

- Die Adapter-Paketstruktur erstellen
- TypeScript-Typen für die API generieren
- Das `PlatformAdapter`-Interface implementieren
- Grundlegendes Rate Limiting hinzufügen
- Ein Test-Grundgerüst erstellen
- Ein README-Template generieren

## Adapter-Struktur {#adapter-structure}

Ein typischer Adapter hat diese Struktur:

```
packages/adapters/myplatform/
├── src/
│   ├── index.ts           # Main adapter implementation
│   ├── types.ts           # Platform-specific TypeScript types
│   ├── api.ts             # API client wrapper
│   ├── auth.ts            # Authentication logic
│   ├── normalizer.ts      # Data normalization
│   └── __tests__/
│       ├── adapter.test.ts
│       ├── auth.test.ts
│       └── normalizer.test.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
└── .env.example           # Example credentials (NEAR commit real keys!)
```

### package.json-Beispiel

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "@idiomark/tsconfig": "workspace:*",
    "typescript": "^5.7.3",
    "tsup": "^8.4.0",
    "vitest": "^2.0.0",
    "@vitest/coverage-v8": "^2.0.0"
  }
}
```

## Implementierungsrichtlinien {#implementation-guidelines}

### 1. Das PlatformAdapter-Interface implementieren

```typescript
// src/index.ts
import type {
  PlatformAdapter,
  NormalizedContent,
  RawContent,
  FetchOptions
} from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId?: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth
  private baseUrl = 'https://api.myplatform.com'

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/verify`, {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options

    // Fetch data from the platform
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type,
      text: raw.text,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes_count,
        shares: raw.shares_count,
        replies: raw.replies_count
      },
      raw: raw
    }
  }

  private async fetchPosts(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }

  private async fetchComments(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }
}
```

### 2. Korrekte TypeScript-Typen hinzufügen

```typescript
// src/types.ts
export interface MyPlatformUser {
  id: string
  username: string
  display_name: string
  avatar_url: string
  created_at: string
}

export interface MyPlatformPost {
  id: string
  text: string
  created_at: string
  author: MyPlatformUser
  likes_count: number
  shares_count: number
  replies_count: number
  type: 'post' | 'comment' | 'reply'
}

export interface MyPlatformResponse<T> {
  data: T[]
  pagination?: {
    next_cursor?: string
    has_more: boolean
  }
}
```

### 3. Rate Limiting behandeln

```typescript
// src/rate-limiter.ts
export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number, windowSeconds: number) {
    this.maxRequests = maxRequests
    this.windowMs = windowSeconds * 1000
  }

  async wait(): Promise<void> {
    const now = Date.now()
    this.requests = this.requests.filter(t => now - t < this.windowMs)

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0]
      const waitTime = this.windowMs - (now - oldestRequest)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }

    this.requests.push(Date.now())
  }
}

// Usage in adapter
private rateLimiter = new RateLimiter(300, 900) // 300 requests per 15 minutes

async fetchData(options: FetchOptions): Promise<RawContent[]> {
  await this.rateLimiter.wait()
  // ... make request
}
```

### 4. Fehlerbehandlung hinzufügen

```typescript
// src/errors.ts
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message)
    this.name = 'AdapterError'
  }
}

export class AuthError extends AdapterError {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', false)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends AdapterError {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded', 'RATE_LIMIT', true)
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

// Usage
if (response.status === 401) {
  throw new AuthError('Invalid access token')
}

if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After')
  throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
}
```

### 5. Metadaten-Anreicherung hinzufügen

```typescript
// src/normalizer.ts
export function enrichMetadata(
  normalized: NormalizedContent,
  raw: any
): NormalizedContent {
  return {
    ...normalized,
    metadata: {
      language: raw.lang || 'en',
      has_media: !!raw.media?.length,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text) || [],
      mentions: raw.entities?.mentions?.map((m: any) => m.username) || [],
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url) || [],
      is_reply: !!raw.in_reply_to_id,
      is_quote: !!raw.quoted_post_id,
      platform_specific: {
        // Add any platform-specific fields here
      }
    }
  }
}
```

## Deinen Adapter testen {#testing-your-adapter}

### Unit-Tests

Umfassende Unit-Tests erstellen:

```typescript
// src/__tests__/adapter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  let adapter: MyPlatformAdapter
  let mockAuth = {
    accessToken: 'test-token',
    userId: 'test-user'
  }

  beforeEach(() => {
    adapter = new MyPlatformAdapter(mockAuth)
    vi.clearAllMocks()
  })

  describe('authenticate()', () => {
    it('should return true for valid credentials', async () => {
      const result = await adapter.authenticate()
      expect(result).toBe(true)
    })

    it('should return false for invalid credentials', async () => {
      const badAdapter = new MyPlatformAdapter({ accessToken: 'bad' })
      const result = await badAdapter.authenticate()
      expect(result).toBe(false)
    })
  })

  describe('normalize()', () => {
    it('should normalize a post correctly', () => {
      const raw = {
        id: '123',
        type: 'post',
        text: 'Hello world',
        created_at: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        likes_count: 10,
        shares_count: 5,
        replies_count: 2
      }

      const normalized = adapter.normalize(raw)

      expect(normalized).toEqual({
        id: '123',
        platform: 'myplatform',
        type: 'post',
        text: 'Hello world',
        timestamp: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        metrics: {
          likes: 10,
          shares: 5,
          replies: 2
        },
        raw: raw
      })
    })
  })

  describe('fetchData()', () => {
    it('should fetch data within date range', async () => {
      const start = new Date('2026-01-01')
      const end = new Date('2026-01-31')

      const data = await adapter.fetchData({
        limit: 50,
        startDate: start,
        endDate: end
      })

      expect(data.length).toBeGreaterThan(0)
      data.forEach(item => {
        const date = new Date(item.created_at)
        expect(date.getTime()).toBeGreaterThanOrEqual(start.getTime())
        expect(date.getTime()).toBeLessThanOrEqual(end.getTime())
      })
    })

    it('should handle rate limiting', async () => {
      // Mock many requests to test rate limiting
      const promises = Array.from({ length: 350 }, (_, i) =>
        adapter.fetchData({ limit: 1 })
      )

      await expect(Promise.all(promises)).resolves.toBeDefined()
    })
  })
})
```

### Testabdeckung

Wir verlangen **>80 % Testabdeckung** für alle Adapter:

```bash
# Run tests with coverage
pnpm test:coverage

# View coverage report
open coverage/index.html
```

### Integrationstests

Mit echten API-Zugangsdaten testen (nur lokal):

```typescript
// src/__tests__/integration.test.ts
import { describe, it, expect } from 'vitest'

describe.runIf(process.env.TEST_ADAPTER === 'myplatform')(
  'MyPlatformAdapter Integration',
  () => {
    it('should fetch real data from the platform', async () => {
      const adapter = new MyPlatformAdapter({
        accessToken: process.env.MYPLATFORM_TOKEN!,
        userId: process.env.MYPLATFORM_USER_ID!
      })

      const isValid = await adapter.authenticate()
      expect(isValid).toBe(true)

      const data = await adapter.fetchData({ limit: 10 })
      expect(data.length).toBeGreaterThan(0)
    })
  }
)
```

## Deinen Adapter einreichen {#submitting-your-adapter}

### Pre-Flight-Checkliste

Vor dem Einreichen überprüfen:

- [ ] Adapter implementiert das `PlatformAdapter`-Interface
- [ ] Alle TypeScript-Typen sind definiert
- [ ] Rate Limiting ist implementiert
- [ ] Fehlerbehandlung deckt alle Randfälle ab
- [ ] Testabdeckung ist >80 %
- [ ] README mit API-Dokumentation und Beispielen
- [ ] Keine hartkodierten Zugangsdaten
- [ ] Baut ohne Warnungen
- [ ] Linting läuft durch
- [ ] Alle Tests bestehen

### Validierungsbefehl

Das Adapter-Validierungsskript ausführen:

```bash
# Validate your adapter
pnpm adapter validate myplatform

# Expected output:
# ✅ Adapter implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is implemented
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials found
# ✅ Build succeeds
#
# Adapter is ready for submission! 🎉
```

### Einen Pull Request erstellen

1. **Feature-Branch erstellen**:
   ```bash
   git checkout -b adapter/myplatform
   ```

2. **Änderungen committen**:
   ```bash
   git add packages/adapters/myplatform
   git commit -m "feat: add MyPlatform adapter

   - Implements OAuth 2.0 authentication
   - Fetches posts and comments
   - Handles rate limiting (300 req/15min)
   - Test coverage: 87%

   Closes #123"
   ```

3. **Zu deinem Fork pushen**:
   ```bash
   git push origin adapter/myplatform
   ```

4. **Einen PR erstellen** mit dem [Adapter-PR-Template](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)

## Code-Review-Prozess {#code-review-process}

### Review-Zeitrahmen

- **Erstes Review**: 2-3 Werktage
- **Feedback bearbeiten**: 1 Woche
- **Abschließendes Review**: 2-3 Werktage
- **Merge**: Nach 2+ Maintainer-Freigaben

### Review-Kriterien

Maintainer prüfen:

1. **Interface-Konformität**: Implementiert es das `PlatformAdapter` korrekt?
2. **Typsicherheit**: Sind alle Typen korrekt definiert?
3. **Fehlerbehandlung**: Sind Randfälle abgedeckt?
4. **Rate Limiting**: Respektiert es die API-Limits?
5. **Testabdeckung**: Ist die Abdeckung >80 %?
6. **Dokumentation**: Ist das README vollständig?
7. **Sicherheit**: Werden Zugangsdaten sicher behandelt?

### Häufiges Feedback

| Problem | Lösung |
|-------|----------|
| Fehlende Fehlerbehandlung | try/catch mit spezifischen Fehlertypen ergänzen |
| Niedrige Testabdeckung | Tests für Randfälle und Fehlerpfade ergänzen |
| Hartkodierte Zugangsdaten | Umgebungsvariablen oder Config-Dateien verwenden |
| Unvollständige Typen | Alle API-Antwortfelder definieren |
| Rate-Limiting-Probleme | Eine korrekte Rate-Limiter-Klasse implementieren |

## Was einen „guten" Adapter ausmacht {#what-makes-a-good-adapter}

### Wesentliche Eigenschaften

- **Zuverlässig**: Funktioniert konsistent über verschiedene Eingaben hinweg
- **Leistungsfähig**: Minimiert API-Aufrufe und nutzt Caching
- **Resilient**: Behandelt Fehler elegant und erholt sich
- **Gut dokumentiert**: Klares README mit Beispielen
- **Gut getestet**: Umfassende Testabdeckung
- **Typsicher**: Vollständige TypeScript-Definitionen

### Zu vermeidende Anti-Patterns

- Zugangsdaten hartkodieren
- Rate-Limits ignorieren
- Fehler stillschweigend verschlucken
- Unnötige API-Aufrufe tätigen
- Code duplizieren (gemeinsame Utilities verwenden)
- Inkonsistente Namenskonventionen

### Bewährte Praktiken

1. **Den gemeinsamen Rate-Limiter** aus `@idiomark/core` verwenden
2. Der **Adapter-Template**-Struktur folgen
3. **JSDoc-Kommentare** für alle öffentlichen Methoden ergänzen
4. **Beispielausgabe** im README bereitstellen
5. **Fehlerbehebung**-Abschnitt für häufige Probleme einfügen
6. Auf **offizielle API-Dokumentation** mit Authentifizierungsanleitung verlinken
7. **Datenaufbewahrungsrichtlinie** angeben (was gecacht wird)

### Beispiele für gute Adapter

- [`@idiomark/adapter-github`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/github) - OAuth 2.0, Pagination, umfassende Typen
- [`@idiomark/adapter-twitter`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/twitter) - Rate Limiting, Fehlerbehandlung, Caching

## Hilfe bekommen {#getting-help}

### Ressourcen {#resources}

- [adapters-guide.md](./adapters-guide.md) - Detaillierter Adapter-Implementierungsleitfaden
- [adapter-quality.md](adapter-quality.md) - Checkliste der Qualitätsstandards
- [Idiomark Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - Typdefinitionen
- [Beispiel-Adapter](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters) - Referenzimplementierungen

### Community

- **GitHub Issues**: Bug-Reports und Feature-Anfragen
- **GitHub Discussions**: Allgemeine Fragen und Ideen
- **Discord**: (Link zum Discord-Server)

### Kontakt

Bei dringenden Problemen oder Sicherheitsbedenken: security@idiomark.org

---

**Bereit zum Mitwirken? Schau dir [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) an und beanspruche noch heute einen Adapter!**
