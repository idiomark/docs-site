# Idiomark-Sicherheitsdokumentation

**Version**: 1.0.0 | **Zuletzt aktualisiert**: 2026-02-10

Dieses Dokument beschreibt Sicherheitsaspekte, bewährte Praktiken und Implementierungsrichtlinien für Idiomark.

---

## Inhaltsverzeichnis

1. [Überblick](#overview)
2. [Datenschutz](#data-privacy)
3. [OAuth-Sicherheit](#oauth-security)
4. [Dateisicherheit](#file-security)
5. [API-Sicherheit](#api-security)
6. [Bewährte Datenschutzpraktiken](#privacy-best-practices)
7. [Sicherheits-Audit-Checkliste](#security-audit-checklist)
8. [Schwachstellen melden](#vulnerability-reporting)

---

## Überblick {#overview}

Idiomark ist mit einer **Privacy-first**-Architektur konzipiert. Das Protokoll legt durchgehend im Lebenszyklus von Extraktion, Analyse und Inferenz Wert auf Benutzerkontrolle, Datenminimierung und transparenten Umgang mit Daten.

### Sicherheitsprinzipien

1. **Benutzerkontrolle**: Nutzer besitzen ihre Daten und Persönlichkeitsprofile
2. **Datenminimierung**: Es werden nur notwendige Daten erhoben und verarbeitet
3. **Transparenz**: Jede Datenerhebung und -verarbeitung wird offengelegt
4. **Keine dauerhafte Rohdatenspeicherung**: Plattformdaten werden verarbeitet, nicht archiviert
5. **Standardmäßig sicher**: Alle Implementierungen folgen bewährten Sicherheitspraktiken

---

## Datenschutz {#data-privacy}

### Welche Daten werden erhoben

Idiomark erhebt **abgeleitete Persönlichkeitsdaten** aus öffentlichen oder nutzereigenen Plattforminhalten. Das Protokoll speichert rohe Plattforminhalte nicht dauerhaft.

| Datentyp | Quelle | Speicherdauer | Aufbewahrungsrichtlinie |
|-----------|--------|------------------|------------------|
| **Öffentliche Inhalte** | Twitter, GitHub, Reddit | Transient (sofort verarbeitet) | Wird nicht aufbewahrt |
| **Nutzer-Metadaten** | Plattform-APIs | Nur für die Sitzung | Wird nach Abschluss gelöscht |
| **OAuth-Tokens** | Plattform-Autorisierung | Nur sicherer Speicher | Widerrufbar |
| **Idiomark-Dateien** | Generierte Analyse | Nutzerkontrolliert | Vom Nutzer verwaltet |

### Datenklassifizierung

```
┌─────────────────────────────────────────────────────────────┐
│                    DATENKLASSIFIZIERUNG                     │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ÖFFENTLICHE DATEN   ← Tweets, Issues, Kommentare (öffentlich) │
│       ↓                                                    │
│  ABGELEITETE DATEN   ← Persönlichkeitsmetriken (aggregiert)  │
│       ↓                                                    │
│  SENSIBLE DATEN      ← OAuth-Tokens, Zugangsdaten (geschützt)│
│       ↓                                                    │
│  PERSONENBEZOGENE DATEN ← Nutzeridentität, Präferenzen (privat) │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### Richtlinien zur Datenspeicherung

#### Rohe Plattformdaten

Dürfen **nicht** dauerhaft gespeichert werden. Rohe Inhalte von Plattformen (Tweets, Issues, Kommentare) sollten:

1. Im Speicher abgerufen und verarbeitet werden
2. Unmittelbar in ein normalisiertes Format konvertiert werden
3. Nach der Persönlichkeitsextraktion verworfen werden

```typescript
// BAD: Storing raw platform data
const rawTweets = await fetchTweets()
await db.save('raw_tweets', rawTweets) // ❌ Violates privacy

// GOOD: Process and discard
const rawTweets = await fetchTweets()
const normalized = rawTweets.map(t => normalize(t))
const personality = await analyze(normalized)
// rawTweets is garbage collected ✅
```

#### Speicherung von Idiomark-Dateien

Idiomark-Dateien enthalten **abgeleitete Persönlichkeitsmetriken**, keine rohen Inhalte. Bei der Speicherung von Idiomark-Dateien:

1. Nutze nutzerkontrollierten Speicher (lokales Dateisystem, nutzergestellte Cloud)
2. Implementiere optionale Verschlüsselung für sensible Deployments
3. Füge einen Metadaten-Zeitstempel für Nachvollziehbarkeit hinzu

```typescript
// Recommended Idiomark file storage
interface IdiomarkStorage {
  save(file: IdiomarkFile, options: {
    encrypt?: boolean,
    key?: string,
    location: 'local' | 'user-cloud'
  }): Promise<void>
}
```

### Aufbewahrungsrichtlinie

| Datentyp | Aufbewahrungsdauer | Löschmechanismus |
|-----------|------------------|--------------------|
| Rohe Plattforminhalte | 0 Sekunden | Unmittelbar nach der Verarbeitung |
| Sitzungsdaten | 24 Stunden | Automatische Sitzungsbereinigung |
| OAuth-Tokens | Bis zum Widerruf | Vom Nutzer initiierter Widerruf |
| Idiomark-Dateien | Unbegrenzt | Nutzergesteuerte Löschung |
| Job-Ergebnisse | 7 Tage | Automatische Bereinigung |

---

## OAuth-Sicherheit {#oauth-security}

### PKCE-Flow (empfohlen)

Idiomark-Implementierungen MÜSSEN für alle OAuth-2.0-Flows, wo unterstützt, **PKCE (Proof Key for Code Exchange)** verwenden.

#### Implementierungsbeispiel

```typescript
// Generate code verifier and challenge
async function generatePKCE() {
  // 1. Create code verifier (cryptographically random)
  const codeVerifier = generateRandomString(43)

  // 2. Create code challenge (SHA-256 hash)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64URLEncode(digest)

  return { codeVerifier, codeChallenge }
}

// Authorization request
const authUrl = `https://platform.com/oauth/authorize?` + new URLSearchParams({
  response_type: 'code',
  client_id: CLIENT_ID,
  redirect_uri: REDIRECT_URI,
  scope: 'tweet.read users.read',
  state: generateState(),
  code_challenge: codeChallenge,
  code_challenge_method: 'S256'
})
```

### Token-Handhabung

#### Sicherer Speicher

OAuth-Tokens MÜSSEN sicher gespeichert werden:

```typescript
// Environment-based configuration
const oauthConfig = {
  clientId: process.env.PLATFORM_CLIENT_ID,
  clientSecret: process.env.PLATFORM_CLIENT_SECRET, // Server-side only
  redirectUri: process.env.PLATFORM_REDIRECT_URI
}

// Token storage (never expose to client)
interface TokenStorage {
  getToken(userId: string): Promise<string | null>
  setToken(userId: string, token: string): Promise<void>
  deleteToken(userId: string): Promise<void>
}
```

#### Token-Lebenszyklus

```typescript
// Token refresh with error handling
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret
      })
    })

    if (!response.ok) {
      // Revoke token on refresh failure
      await revokeToken(refreshToken)
      throw new Error('Token refresh failed')
    }

    return await response.json()
  } catch (error) {
    // Clear local token storage
    await tokenStorage.delete(userId)
    throw error
  }
}
```

### Scope-Begrenzung

Idiomark-Implementierungen MÜSSEN **minimal notwendige Scopes** anfragen:

| Plattform | Erforderliche Scopes | Zweck |
|----------|-----------------|---------|
| Twitter | `tweet.read`, `users.read` | Tweets und Nutzerprofil lesen |
| GitHub | `read:user`, `repo` (nur Status) | Nutzerprofil und Repo-Metadaten lesen |
| Reddit | `history`, `read` | Post-Historie des Nutzers lesen |

```typescript
// Scope configuration by platform
const SCOPE_LIMITS = {
  twitter: ['tweet.read', 'users.read', 'like.read'],
  github: ['read:user', 'read:org', 'public_repo'],
  reddit: ['history', 'read', 'subscribe']
}

function validateScopes(platform: string, scopes: string[]) {
  const allowed = SCOPE_LIMITS[platform]
  const invalid = scopes.filter(s => !allowed.includes(s))

  if (invalid.length > 0) {
    throw new Error(`Invalid scopes for ${platform}: ${invalid.join(', ')}`)
  }
}
```

### Sicherheit des State-Parameters

Verwende immer einen sicheren, unvorhersehbaren State-Parameter:

```typescript
// Cryptographically secure state generation
function generateState(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// Store state server-side for verification
interface StateStore {
  set(state: string, timestamp: number): void
  get(state: string): { timestamp: number } | null
  delete(state: string): void
}

// Verify state in callback
async function handleCallback(code: string, state: string, redirectUri: string) {
  const stored = stateStore.get(state)

  if (!stored) {
    throw new Error('Invalid state parameter')
  }

  // Check state age (reject after 10 minutes)
  if (Date.now() - stored.timestamp > 10 * 60 * 1000) {
    stateStore.delete(state)
    throw new Error('State expired')
  }

  stateStore.delete(state)

  // Proceed with token exchange...
}
```

---

## Dateisicherheit {#file-security}

### Idiomark-Dateistruktur

Das `.idiomark`-Dateiformat ist als **in sich geschlossen** und **sicher** konzipiert:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### Dateiintegrität

Idiomark-Dateien SOLLTEN eine Signatur zur Integritätsprüfung enthalten:

```typescript
// Signature generation
import { createHash } from 'crypto'

function signIdiomarkFile(idiomarkData: IdiomarkFile): string {
  // Exclude signature field from hash
  const { signature, ...dataToSign } = idiomarkData

  // Sort keys for consistent hashing
  const normalized = JSON.stringify(dataToSign, Object.keys(dataToSign).sort())

  // Create SHA-256 hash
  return createHash('sha256').update(normalized).digest('hex')
}

// Signature verification
function verifyIdiomarkFile(idiomarkData: IdiomarkFile): boolean {
  const { signature } = idiomarkData

  if (!signature) {
    return false // Unsigned files are not trusted
  }

  const computed = signIdiomarkFile(idiomarkData)
  return computed === signature
}
```

### Umgang mit sensiblen Daten

Idiomark-Dateien SOLLTEN NICHT enthalten:

- **Rohe Plattforminhalte** (wörtliche Tweets, Posts, Kommentare)
- **Private Zugangsdaten** (API-Keys, Tokens)
- **Personenbezogene Daten** (PII) über notwendige Metadaten hinaus
- **Inhalte Dritter** (Inhalte von anderen Nutzern als der Entität)

```typescript
// Content sanitization before Idiomark generation
function sanitizeContent(content: NormalizedContent[]): SanitizedContent[] {
  return content.map(item => ({
    id: item.id,
    text: item.text,
    // Remove raw platform data
    timestamp: item.timestamp,
    metrics: item.metrics,
    metadata: {
      language: item.metadata?.language,
      // Remove sensitive metadata
      hashtags: item.metadata?.hashtags,
      mentions: item.metadata?.mentions
    }
  }))
}
```

### Dateiverschlüsselung (optional)

Für sensible Deployments können Idiomark-Dateien verschlüsselt werden:

```typescript
// Optional AES-256-GCM encryption
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto'

async function encryptIdiomarkFile(
  idiomarkData: IdiomarkFile,
  password: string
): Promise<{ data: Buffer; iv: Buffer; salt: Buffer }> {
  const salt = randomBytes(16)
  const iv = randomBytes(16)

  // Derive key from password
  const key = await scrypt(password, salt, 32) as Buffer

  // Encrypt data
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const plaintext = JSON.stringify(idiomarkData)
  const encrypted = Buffer.concat([
    cipher.update(plaintext, 'utf8'),
    cipher.final()
  ])
  const authTag = cipher.getAuthTag()

  return {
    data: Buffer.concat([encrypted, authTag]),
    iv,
    salt
  }
}
```

---

## API-Sicherheit {#api-security}

### Rate Limiting

Alle Plattform-Adapter MÜSSEN die Rate-Limits der Plattform respektieren:

```typescript
// Twitter rate limiting (300 requests per 3 hours)
interface RateLimiter {
  requests: number
  maxRequests: number
  windowStart: number
  windowDuration: number
}

async function checkRateLimit(limiter: RateLimiter): Promise<void> {
  const now = Date.now()
  const windowElapsed = now - limiter.windowStart

  // Reset window if expired
  if (windowElapsed > limiter.windowDuration) {
    limiter.requests = 0
    limiter.windowStart = now
  }

  // Wait if limit reached
  if (limiter.requests >= limiter.maxRequests) {
    const waitTime = limiter.windowDuration - windowElapsed
    await sleep(waitTime)
    limiter.requests = 0
    limiter.windowStart = Date.now()
  }

  limiter.requests++
}
```

#### Plattformspezifische Limits

| Plattform | Rate Limit | Implementierung |
|----------|-----------|----------------|
| Twitter | 300 Req / 3 Std. | Gleitendes Fenster |
| GitHub | 5000 Req / Std. | Header-basiert |
| Reddit | 60 Req / Min. | Festes Fenster |

### Eingabevalidierung

Alle API-Eingaben MÜSSEN validiert werden:

```typescript
// Platform validation
const SUPPORTED_PLATFORMS = ['twitter', 'github', 'reddit'] as const

function validatePlatforms(platforms: string[]): ValidationResult {
  if (!platforms || platforms.length === 0) {
    return { valid: false, error: 'At least one platform required' }
  }

  const invalid = platforms.filter(p => !SUPPORTED_PLATFORMS.includes(p as any))
  if (invalid.length > 0) {
    return { valid: false, error: `Invalid platforms: ${invalid.join(', ')}` }
  }

  return { valid: true }
}

// Sample size validation
function validateSampleSize(size: number): ValidationResult {
  if (size < 10) return { valid: false, error: 'Minimum 10 items required' }
  if (size > 10000) return { valid: false, error: 'Maximum 10000 items allowed' }
  return { valid: true }
}

// Filename validation
function validateFilename(filename: string): ValidationResult {
  if (!filename || filename.length === 0 || filename.length > 255) {
    return { valid: false, error: 'Filename must be 1-255 characters' }
  }

  // Prevent path traversal
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return { valid: false, error: 'Invalid filename characters' }
  }

  // Prevent executable extensions
  if (/\.(exe|sh|bat|cmd|ps1)$/i.test(filename)) {
    return { valid: false, error: 'Executable files not allowed' }
  }

  return { valid: true }
}
```

### Authentifizierung

Implementiere für Produktions-Deployments eine API-Authentifizierung:

```typescript
// API key authentication middleware
interface APIKey {
  key: string
  userId: string
  rateLimit: number
  scopes: string[]
}

async function authenticateAPI(request: Request): Promise<APIKey | null> {
  const apiKey = request.headers.get('X-API-Key')

  if (!apiKey) {
    return null
  }

  // Lookup key in database
  const key = await db.apiKeys.findUnique({ where: { key: apiKey } })

  if (!key || key.revoked) {
    return null
  }

  // Check rate limit
  const usage = await db.apiUsage.count({
    where: { apiKeyId: key.id, timestamp: { gte: Date.now() - 3600000 } }
  })

  if (usage >= key.rateLimit) {
    throw new Error('Rate limit exceeded')
  }

  return key
}
```

### Fehlerbehandlung

Gib in Fehlermeldungen niemals sensible Informationen preis:

```typescript
// BAD: Exposing internal details
return NextResponse.json({
  error: 'Database connection failed: Connection refused at localhost:5432'
}, { status: 500 })

// GOOD: Generic error message
return NextResponse.json({
  error: 'Internal server error',
  code: 'INTERNAL_ERROR'
}, { status: 500 })

// For development, use verbose logging server-side
console.error('Database error:', {
  message: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString()
})
```

---

## Bewährte Datenschutzpraktiken {#privacy-best-practices}

### Nutzereinwilligung

Eine ausdrückliche Einwilligung MUSS vor der Datenextraktion eingeholt werden:

```typescript
interface ConsentRecord {
  userId: string
  platforms: string[]
  timestamp: number
  ipAddress: string
  userAgent: string
}

// Consent tracking
async function recordConsent(
  userId: string,
  platforms: string[],
  request: Request
): Promise<void> {
  const consent: ConsentRecord = {
    userId,
    platforms,
    timestamp: Date.now(),
    ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
    userAgent: request.headers.get('user-agent') || 'unknown'
  }

  await db.consents.create({ data: consent })
}

// Consent verification
async function checkConsent(userId: string, platform: string): Promise<boolean> {
  const consent = await db.consents.findFirst({
    where: {
      userId,
      platforms: { has: platform }
    }
  })

  return !!consent
}
```

### Recht auf Löschung

Nutzer MÜSSEN ihre Daten löschen können:

```typescript
// GDPR/CCPA compliance
async function deleteUserData(userId: string): Promise<void> {
  // Delete Idiomark files
  await db.idiomarkFiles.deleteMany({ where: { userId } })

  // Delete consent records
  await db.consents.deleteMany({ where: { userId } })

  // Delete OAuth tokens
  await db.oauthTokens.deleteMany({ where: { userId } })

  // Delete job history
  await db.extractionJobs.deleteMany({ where: { userId } })

  // Log deletion for audit
  await db.auditLog.create({
    data: {
      action: 'DELETE_USER_DATA',
      userId,
      timestamp: Date.now(),
      reason: 'User request'
    }
  })
}
```

### Datenportabilität

Nutzer MÜSSEN ihre Daten exportieren können:

```typescript
// Data export functionality
async function exportUserData(userId: string): Promise<DataExport> {
  const [idiomarkFiles, consents, jobs] = await Promise.all([
    db.idiomarkFiles.findMany({ where: { userId } }),
    db.consents.findMany({ where: { userId } }),
    db.extractionJobs.findMany({ where: { userId } })
  ])

  return {
    format: 'idiomark-export',
    version: '1.0',
    exportedAt: new Date().toISOString(),
    data: {
      idiomarkFiles,
      consents,
      jobs
    }
  }
}
```

### Datenschutzwahrende Analyse

Verwende Aggregation und Anonymisierung:

```typescript
// Anonymized metrics
interface AnonymizedMetrics {
  sampleSize: number
  timeframe: { from: string; to: string }
  platform: string
  // No user identifiers
}

// Differential privacy for metrics
function addNoise(value: number, epsilon: number = 0.1): number {
  // Add Laplace noise for differential privacy
  const scale = 1 / epsilon
  const u = Math.random() - 0.5
  return value + -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u))
}
```

---

## Sicherheits-Audit-Checkliste {#security-audit-checklist}

### Implementierungsprüfung

- [ ] OAuth 2.0 mit PKCE implementiert
- [ ] Validierung des State-Parameters
- [ ] Token-Speicherung ist sicher (niemals dem Client exponiert)
- [ ] Rate Limiting pro Plattform implementiert
- [ ] Eingabevalidierung auf allen API-Endpunkten
- [ ] Ausgabekodierung zur XSS-Prävention
- [ ] SQL-Injection-Prävention (parametrisierte Queries)
- [ ] CSRF-Schutz für zustandsändernde Operationen

### Datenschutz

- [ ] Rohe Plattformdaten nicht dauerhaft gespeichert
- [ ] Idiomark-Dateien enthalten keine rohen Inhalte
- [ ] Nutzereinwilligung vor der Extraktion eingeholt
- [ ] Recht auf Löschung implementiert
- [ ] Datenexport-Funktionalität verfügbar
- [ ] Verschlüsselungsoptionen für sensible Deployments verfügbar
- [ ] Audit-Logging für Sicherheitsereignisse

### API-Sicherheit

- [ ] API-Key-Authentifizierung für die Produktion
- [ ] Rate Limiting pro API-Key
- [ ] Request-Größenlimits
- [ ] Timeout-Konfigurationen
- [ ] Fehlermeldungen geben keine Interna preis
- [ ] Security-Header (CORS, CSP usw.)
- [ ] Nur HTTPS in der Produktion

### Plattform-Adapter

- [ ] Minimale Scopes angefragt
- [ ] Rate-Limits der Plattform respektiert
- [ ] Token-Refresh implementiert
- [ ] Fehlerbehandlung für API-Ausfälle
- [ ] Pagination-Unterstützung für große Datenmengen
- [ ] Timeout-Behandlung für Netzwerkanfragen

### Compliance

- [ ] DSGVO-Konformität (EU-Nutzer)
- [ ] CCPA-Konformität (Nutzer in Kalifornien)
- [ ] Datenschutzerklärung veröffentlicht
- [ ] Nutzungsbedingungen veröffentlicht
- [ ] Cookie-Richtlinie (falls zutreffend)
- [ ] Auftragsverarbeitungsvereinbarung verfügbar

---

## Schwachstellen melden {#vulnerability-reporting}

### Responsible Disclosure

Wenn du eine Sicherheitsschwachstelle entdeckst, melde sie bitte verantwortungsvoll.

### Meldungsprozess

1. **E-Mail**: Sende Details an `security@idiomark.org`
2. **Beifügen**: Beschreibung, Schritte zur Reproduktion, Auswirkungseinschätzung
3. **Zeitrahmen**: Wir antworten innerhalb von 48 Stunden
4. **Offenlegung**: Koordinierte Offenlegung nach dem Ausrollen des Fixes

### Sicherheitsrichtlinie

- Wir untersuchen alle gemeldeten Schwachstellen
- Wir nennen Forscher in unseren Sicherheitshinweisen
- Wir arbeiten mit Forschern zusammen, um Probleme zu verstehen und zu beheben
- Wir wahren Vertraulichkeit während des Behebungsprozesses

### Bug Bounty

Derzeit gibt es kein formales Bug-Bounty-Programm. Wir erkennen Responsible Disclosure jedoch an und können nach eigenem Ermessen Prämien für kritische Schwachstellen anbieten.

### Sicherheitshinweise

Vergangene Sicherheitshinweise werden veröffentlicht unter:
```
https://github.com/idiomark/security-advisories
```

---

## Weitere Ressourcen

### Zugehörige Dokumentation

- [Idiomark-Spezifikation](./spec.md) - Vollständige Protokollspezifikation
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)

### Sicherheitsstandards

- **OWASP Top 10**: Sicherheitsrisiken für Webanwendungen
- **OWASP ASVS**: Standard zur Überprüfung der Anwendungssicherheit
- **GDPR/DSGVO**: Datenschutz-Grundverordnung
- **CCPA**: California Consumer Privacy Act

### Kontakt

Bei Sicherheitsfragen oder -bedenken:
- E-Mail: `security@idiomark.org`
- PGP-Schlüssel: Auf dem Keyserver verfügbar

---

**Copyright (C) 2026 Idiomark contributors. Licensed under BUSL 1.1.**
