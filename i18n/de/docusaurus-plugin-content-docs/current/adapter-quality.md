# Adapter-Qualitätsstandards

Dieses Dokument definiert die Qualitätskriterien, die alle Idiomark-Adapter erfüllen müssen, um in das offizielle Repository aufgenommen zu werden.

## Überblick {#overview}

Idiomark-Adapter müssen strenge Qualitätsstandards erfüllen, um Zuverlässigkeit, Sicherheit und Wartbarkeit zu gewährleisten. Diese Standards werden durch automatisierte CI/CD-Prüfungen und manuelles Code-Review durchgesetzt.

## Qualitäts-Checkliste

### 1. Interface-Implementierung

- [ ] **Implementiert das BaseAdapter-Interface**
  - Die Eigenschaft `name` ist ein eindeutiger String-Bezeichner
  - Die Methode `authenticate()` gibt `Promise<boolean>` zurück
  - Die Methode `fetchData()` gibt `Promise<RawContent[]>` zurück
  - Die Methode `normalize()` gibt `NormalizedContent` zurück

```typescript
// Required interface implementation
export class MyAdapter implements PlatformAdapter {
  readonly name: string = 'myplatform'
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

### 2. TypeScript-Typen

- [ ] **Umfassende Typdefinitionen**
  - Alle API-Antworttypen sind in `types.ts` definiert
  - Keine `any`-Typen verwendet (außer für das Datenfeld `raw`)
  - Strikter Modus in `tsconfig.json` aktiviert
  - Alle exportierten Funktionen haben Typannotationen
  - Generische Typen sind korrekt eingeschränkt

```typescript
// Good: Properly typed
interface APIResponse<T> {
  data: T[]
  pagination: PaginationInfo
}

// Bad: Using any
interface APIResponse {
  data: any[]
}
```

- [ ] **Typabdeckung**: 100 % (der gesamte Code ist typisiert)

### 3. Rate Limiting

- [ ] **Rate Limiting ist implementiert**
  - Respektiert die dokumentierten Rate-Limits der Plattform
  - Verwendet einen konfigurierbaren Rate-Limiter
  - Behandelt `Retry-After`-Header, wenn vorhanden
  - Implementiert exponentielles Backoff für Wiederholungen

```typescript
// Required rate limiting
class MyAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 15 * 60 * 1000 // 15 minutes
  })

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    await this.rateLimiter.wait() // Always rate limit
    // ... fetch data
  }
}
```

### 4. Fehlerbehandlung

- [ ] **Umfassende Fehlerbehandlung**
  - Alle API-Aufrufe in try/catch gekapselt
  - Spezifische Fehlertypen für verschiedene Fehlermodi
  - Auth-Fehler werden von Rate-Limit-Fehlern unterschieden
  - Netzwerkfehler werden protokolliert und bei Bedarf wiederholt
  - Der Nutzer erhält klare Fehlermeldungen

```typescript
// Required error types
export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends Error {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

export class NetworkError extends Error {
  constructor(message: string, public retryable: boolean = true) {
    super(message)
    this.name = 'NetworkError'
  }
}
```

- [ ] **Checkliste Fehlerbehandlung**:
  - [ ] 401 Unauthorized -> `AuthError` mit klarer Meldung
  - [ ] 403 Forbidden -> `AuthError` mit Berechtigungsdetails
  - [ ] 429 Too Many Requests -> `RateLimitError` mit Retry-Verzögerung
  - [ ] 5xx-Serverfehler -> `NetworkError` (wiederholbar)
  - [ ] Netzwerkfehler -> `NetworkError` (wiederholbar)
  - [ ] Fehlerhafte Antworten -> Validierungsfehler mit Details

### 5. Testabdeckung

- [ ] **Testabdeckung > 80 %**
  - Unit-Tests für alle öffentlichen Methoden
  - Integrationstests für API-Aufrufe (wenn möglich)
  - Tests der Fehlerpfade
  - Abdeckung von Randfällen

```bash
# Required test commands
pnpm test                      # Run all tests
pnpm test:coverage            # Generate coverage report
pnpm test:adapter myplatform  # Test specific adapter
```

- [ ] **Testanforderungen**:
  - [ ] Alle Methoden haben Unit-Tests
  - [ ] Der Authentifizierungsflow ist getestet
  - [ ] Die Datennormalisierung ist mit verschiedenen Eingaben getestet
  - [ ] Fehlerfälle sind getestet (401, 429, 500, Netzwerkfehler)
  - [ ] Rate Limiting ist getestet
  - [ ] Randfälle sind getestet (leere Antworten, fehlerhafte Daten usw.)

### 6. Dokumentation

- [ ] **Vollständige README.md**
  - Adaptername und Kurzbeschreibung
  - Unterstützte Datentypen (Posts, Kommentare usw.)
  - Anleitung zum Authentifizierungs-Setup
  - Link zur API-Dokumentation
  - Rate-Limit-Informationen
  - Beispielcode zur Verwendung
  - Referenz der Umgebungsvariablen
  - Abschnitt zur Fehlerbehebung

```markdown
# README.md Template

## @idiomark/adapter-myplatform

MyPlatform adapter for Idiomark personality extraction.

### Supported Data

- Posts
- Comments
- Reactions

### Authentication

This adapter uses OAuth 2.0. See [MyPlatform OAuth Guide](https://docs.myplatform.com/oauth) for setup.

### Rate Limits

- 300 requests per 15 minutes
- 10,000 requests per day

### Example Usage

\`\`\`typescript
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const adapter = new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
})

const data = await adapter.fetchData({ limit: 100 })
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYPLATFORM_TOKEN` | Yes | OAuth access token |
| `MYPLATFORM_USER_ID` | Yes | Your user ID |

### Troubleshooting

**Issue**: "Invalid access token"
**Solution**: Ensure your token is not expired and has the correct scopes.
```

- [ ] **Code-Kommentare**
  - Alle öffentlichen Methoden haben JSDoc-Kommentare
  - Komplexe Logik ist in Kommentaren erklärt
  - Externe API-Aufrufe sind mit Quell-URLs dokumentiert

### 7. Sicherheit

- [ ] **Keine hartkodierten Zugangsdaten**
  - Keine API-Keys, Tokens oder Passwörter im Quellcode
  - Umgebungsvariablen für alle Zugangsdaten verwenden
  - Die Datei `.env.example` zeigt die erforderlichen Variablen

```typescript
// Good: Use environment variables
const token = process.env.MYPLATFORM_TOKEN

// Bad: Hardcoded credentials
const token = 'sk_live_abc123...'
```

- [ ] **Secrets-Scanning**
  - Alle PRs werden auf durchgesickerte Secrets gescannt
  - `gitleaks` oder ein ähnliches Tool verwenden
  - Niemals `.env`-Dateien committen

- [ ] **Handhabung von Zugangsdaten**
  - [ ] Zugangsdaten werden per Konstruktor/Config übergeben
  - [ ] Zugangsdaten werden niemals protokolliert
  - [ ] Tokens werden vor der Verwendung validiert
  - [ ] Sensible Daten werden in Fehlermeldungen maskiert

### 8. Build-Qualität

- [ ] **Baut ohne Warnungen**
  - TypeScript-Kompilierung erfolgreich mit `strict: true`
  - Keine ESLint-Warnungen
  - Keine ungenutzten Abhängigkeiten
  - package.json hat korrekte Felder

```bash
# Required build commands - all must succeed
pnpm build          # TypeScript compilation
pnpm lint           # ESLint checks
pnpm typecheck      # Type checking
```

### 9. Code-Stil

- [ ] **Folgt den Projektkonventionen**
  - Konsistente Benennung (camelCase für Variablen, PascalCase für Typen)
  - 2-Zeichen-Einrückung
  - Semikolons erforderlich
  - Doppelte Anführungszeichen für Strings
  - Maximale Zeilenlänge: 100 Zeichen

```typescript
// Good style
async function fetchData(options: FetchOptions): Promise<RawContent[]> {
  const { limit = 100 } = options
  return await this.api.get('/posts', { limit })
}

// Bad style
async function fetch_data(options:any){
  return await this.get('/posts')
}
```

### 10. Leistung

- [ ] **Effizientes Abrufen von Daten**
  - Minimiert API-Aufrufe
  - Verwendet Pagination für große Datenmengen
  - Implementiert Caching, wo angemessen
  - Vermeidet redundantes Datenabrufen

```typescript
// Good: Batch requests when possible
const posts = await this.fetchPosts(limit)
const comments = await Promise.all(
  posts.map(post => this.fetchComments(post.id))
)

// Bad: Sequential requests
for (const post of posts) {
  await this.fetchComments(post.id) // Slow!
}
```

- [ ] **Speichereffizient**
  - Streamt große Antworten, wenn möglich
  - Räumt Ressourcen nach der Nutzung auf
  - Vermeidet Speicherlecks (Event-Listener, Timer)

### 11. Datenqualität

- [ ] **Korrekte Datennormalisierung**
  - Alle Pflichtfelder sind gefüllt
  - Daten sind ISO-8601-Strings
  - Textinhalte sind bereinigt (HTML entfernt usw.)
  - Metriken sind Zahlen, keine Strings
  - Autorinformationen sind vollständig

```typescript
// Required normalization format
{
  id: string
  platform: 'myplatform'
  type: 'post' | 'comment' | 'reply'
  text: string                    // Cleaned text content
  timestamp: string               // ISO 8601 format
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  raw: any                        // Preserve original data
}
```

### 12. Metadaten

- [ ] **Paketmetadaten**
  - `package.json` hat alle Pflichtfelder
  - Version folgt SemVer
  - Beschreibung ist klar und korrekt
  - Keywords enthalten 'idiomark', 'adapter', den Plattformnamen
  - Das Repository-Feld zeigt auf das Idiomark-Repo

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark personality extraction",
  "keywords": ["idiomark", "adapter", "myplatform", "personality"],
  "repository": {
    "type": "git",
    "url": "https://github.com/idiomark/idiomarkengine.git",
    "directory": "packages/adapters/myplatform"
  }
}
```

## Automatisierte Prüfungen

### CI/CD-Pipeline

Alle Adapter werden automatisch in CI geprüft:

```yaml
# .github/workflows/adapter-test.yml
steps:
  - name: Build adapter
    run: pnpm build --filter @idiomark/adapter-${{ adapter }}

  - name: Type check
    run: pnpm typecheck --filter @idiomark/adapter-${{ adapter }}

  - name: Lint
    run: pnpm lint --filter @idiomark/adapter-${{ adapter }}

  - name: Run tests
    run: pnpm test --filter @idiomark/adapter-${{ adapter }}

  - name: Check coverage
    run: pnpm test:coverage --filter @idiomark/adapter-${{ adapter }}
```

### Validierungsskript

Vor dem Einreichen ausführen:

```bash
# Validate adapter against all quality standards
pnpm adapter validate myplatform

# Output:
# ✅ Implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is comprehensive
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials
# ✅ Build succeeds
# ✅ All checks passed!
```

## Manuelle Review-Kriterien

### Code-Review-Checkliste

Maintainer prüfen manuell:

1. **Architektur**
   - Saubere Trennung der Verantwortlichkeiten
   - Korrekte Verwendung von Dependency Injection
   - Keine Codeduplikation
   - Folgt dem Adapter-Template

2. **Sicherheit**
   - Eingabevalidierung
   - Ausgabekodierung
   - Sichere Handhabung von Zugangsdaten
   - Keine sensiblen Daten in Logs

3. **Dokumentation**
   - Klares README mit Beispielen
   - Inline-Kommentare für komplexe Logik
   - API-Dokumentation ist korrekt
   - Fehlerbehebungsleitfaden ist hilfreich

4. **Tests**
   - Tests decken Happy Paths ab
   - Tests decken Fehlerpfade ab
   - Tests sind wartbar
   - Mock-Daten sind realistisch

## Häufige Ablehnungsgründe

| Problem | Warum es wichtig ist | Wie zu beheben |
|-------|----------------|------------|
| Hartkodierte Zugangsdaten | Sicherheitsrisiko | Umgebungsvariablen verwenden |
| Fehlende Fehlerbehandlung | Adapter wird abstürzen | try/catch mit spezifischen Fehlern ergänzen |
| Kein Rate Limiting | API-Limits werden überschritten | Rate-Limiter implementieren |
| Niedrige Testabdeckung | Bugs erreichen die Nutzer | Mehr Tests ergänzen |
| Fehlende Typen | Laufzeitfehler | TypeScript-Typen ergänzen |
| Keine Dokumentation | Andere können es nicht verwenden | Ein vollständiges README schreiben |
| Build mit Warnungen | Qualitätsbedenken | Alle Warnungen beheben |

## Template für neue Adapter

Verwende das offizielle Adapter-Template:

```bash
# Generate a new adapter with all required scaffolding
pnpm cli generate adapter

# Or manually copy the template
cp -r templates/adapter-template packages/adapters/myplatform
```

Das Template enthält:

- Vorkonfigurierte TypeScript-Einstellungen
- Beispielimplementierungen
- Test-Grundgerüst
- README-Template
- CI/CD-Konfiguration

## Ressourcen {#resources}

- [Adapter-Implementierungsleitfaden](./contributing-adapters.md)
- [PlatformAdapter-Interface](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts)
- [Beispiel-Adapter](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters)
- [Validierungsskript](https://github.com/idiomark/idiomarkengine/blob/main/scripts/validate-adapter.ts)

---

**Denke daran**: Qualitätsstandards existieren, damit Idiomark-Adapter zuverlässig, sicher und wartbar sind. Im Zweifel: Frage in einer GitHub Discussion oder PR!
