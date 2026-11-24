# Authentifizierung & Verschlüsselung – Schnellstart

**Version:** 1.0.0
**Zuletzt aktualisiert:** 2025-02-13
**Lesezeit:** ca. 10 Minuten

---

## Überblick

Idiomark implementiert ein **benutzerdefiniertes Authentifizierungs- und Verschlüsselungssystem** mit diesen Kernfunktionen:

| Funktion | Implementierung |
|----------|----------------|
| **Gastmodus** | Redis-Sitzungen (1 Stunde TTL) |
| **Authentifizierung** | scrypt-Passwort-Hashing + JWT-Tokens |
| **Verschlüsselung** | AES-256-GCM (Schlüssel pro Benutzer) |
| **MFA** | TOTP (RFC 6238) – kompatibel mit Google Authenticator |
| **Compliance** | DSGVO-, BIPA- und CCPA-konform von Grund auf |

**Zentrale Designentscheidung:** Verschlüsselung pro Benutzer bedeutet, dass **selbst wir Benutzerdaten nicht lesen können**.

---

## Einrichtung in 5 Minuten

### 1. Klonen & installieren

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
pnpm install
```

### 2. Dienste starten (Docker)

```bash
docker-compose up -d
# Starts PostgreSQL (port 5432) and Redis (port 6379)
```

### 3. Datenbank initialisieren

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 4. Dev-Server starten

```bash
# Terminal 1: API server (port 3000)
cd packages/api && pnpm dev

# Terminal 2: Web app (port 3001)
cd web && pnpm dev
```

### 5. Einrichtung prüfen

```bash
# Check API health
curl http://localhost:3000/api/health

# Open web app
open http://localhost:3001
```

---

## Kernkonzepte (in 5 Minuten)

### Gastfluss

```
User uploads Idiomark file
    ↓
Guest session created (Redis, 1hr TTL)
    ↓
Personality extracted
    ↓
Results saved to guest session
    ↓
Prompt: "Create account to save"
    ↓
[User clicks signup → Migration]
```

**Gastsitzungen** sind temporärer Speicher in Redis. Wenn sich Benutzer registrieren, werden ihre Daten:
1. Nach PostgreSQL migriert
2. Mit ihrem persönlichen Schlüssel verschlüsselt
3. Die Gastsitzung läuft ab

---

### Authentifizierungsfluss

```
User enters email/password
    ↓
scrypt verification (N=16384)
    ↓
JWT token generated (30-day expiry)
    ↓
Token stored in httpOnly cookie
    ↓
Subsequent requests verified
```

**Wichtige Punkte:**
- Passwörter werden mit **scrypt** gehasht (memory-hard, resistent gegen Brute Force)
- JWT-Tokens werden in **httpOnly-Cookies** gespeichert (XSS kann sie nicht stehlen)
- Tokens laufen nach **30 Tagen** ab

---

### Verschlüsselungsfluss

```
User signup
    ↓
Unique 32-byte encryption key generated
    ↓
Key stored in user_encryption_keys table
    ↓
[User creates profile]
    ↓
Personality data encrypted with user's key
    ↓
Only ciphertext stored in database
    ↓
[User logs in later]
    ↓
Data decrypted with user's key
```

**Kritisch:** Jeder Benutzer hat seinen eigenen Schlüssel. Selbst Datenbankadministratoren können Persönlichkeitsdaten nicht lesen.

---

## Häufige Aufgaben (Copy-Paste)

### Eine Gastsitzung erstellen

```typescript
// packages/api/src/lib/session-store.ts
import { createGuestSession } from './session-store'

const session = await createGuestSession({
  idiomarkData: { ... },
  results: { ... },
})

// Response:
{
  "id": "guest_abc123...",
  "expiresAt": "2025-02-13T11:00:00.000Z"
}
```

**API-Endpunkt:** `POST /api/v1/guest-sessions`

---

### Einen Benutzer registrieren

```bash
curl -X POST http://localhost:3000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "consents": {
      "dataProcessing": true,
      "marketing": false
    }
  }'
```

**Antwort:**
```json
{
  "userId": "550e8400-...",
  "sessionToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Gastübergabe:** `Cookie: guest_session_id=<id>` mitgeben, um Gastdaten zu migrieren.

---

### Einen Benutzer anmelden

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**Antwort:** Setzt den Cookie `session_token` (httpOnly)

---

### Ein verschlüsseltes Profil erstellen

```typescript
// packages/api/src/utils/aes-gcm.ts
import { encrypt, generateKey } from './aes-gcm'

// Get user's encryption key
const userKey = await getUserEncryptionKey(userId)

// Encrypt personality data
const encrypted = encrypt(personalityData, userKey)

// Store in database
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)
```

**API-Endpunkt:** `POST /api/v1/profiles` (erfordert Authentifizierung)

---

### MFA aktivieren (TOTP)

```bash
# Step 1: Initiate setup
curl -X POST http://localhost:3000/api/v1/mfa/setup \
  -H "Cookie: session_token=<token>"

# Response: { "token": "verification_token_from_email" }

# Step 2: Complete setup (with TOTP code)
curl -X POST http://localhost:3000/api/v1/mfa/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: session_token=<token>" \
  -d '{
    "token": "verification_token_from_email",
    "code": "123456"
  }'
```

**Antwort:**
```json
{
  "secret": "encrypted_secret...",
  "uri": "otpauth://totp/...",
  "backupCodes": ["12345678", ...]
}
```

---

## Frontend-Integration

### Auth-Context verwenden

```typescript
// web/app/page.tsx
'use client'

import { useAuth } from '@/app/providers/auth-provider'

export default function MyPage() {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) return <div>...</div>
  if (!isAuthenticated) return <div>Please sign in</div>

  return <div>Welcome, {user.email}</div>
}
```

### Auth-bewusster Speichern-Button

```typescript
// web/components/playground/save-button.tsx
import { SaveButton } from '@/components/playground/save-button'

<SaveButton
  idiomarkData={myPersonalityData}
  filename="my-profile.idiomark.json"
/>
```

**Verhalten:**
- **Gäste:** Download-Aufforderung + CTA zur Kontoerstellung
- **Angemeldet:** Speichern in verschlüsseltem Cloud-Speicher

---

## Umgebungsvariablen

**Minimum für die Entwicklung:**

```bash
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=idiomark_protocol
POSTGRES_USER=idiomark_user
POSTGRES_PASSWORD=dev_password_123

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=dev_password_123
REDIS_DB=0

# API
API_PORT=3000
NODE_ENV=development
JWT_SECRET=dev_jwt_secret_minimum_32_characters

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**Secrets generieren:**

```bash
# JWT Secret (32+ bytes)
openssl rand -base64 32

# Database password (24+ bytes)
openssl rand -base64 24

# Redis password (24+ bytes)
openssl rand -base64 24
```

---

## Datenbankschema

### users

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  gdpr_consent_at TIMESTAMPTZ,
  marketing_consent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_encryption_keys

```sql
CREATE TABLE user_encryption_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,          -- Base64-encoded 32-byte key
  algorithm VARCHAR(50) NOT NULL DEFAULT 'aes-256-gcm',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### profiles

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cloud_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  idiomark_version VARCHAR(50) NOT NULL,
  personality_encrypted TEXT NOT NULL,  -- AES-256-GCM ciphertext
  iv VARCHAR(255) NOT NULL,               -- Initialization vector
  tag VARCHAR(255) NOT NULL,              -- Authentication tag
  encrypted_at TIMESTAMPTZ NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_mfa

```sql
CREATE TABLE user_mfa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  secret_encrypted TEXT NOT NULL,     -- TOTP secret (encrypted)
  uri_encrypted TEXT NOT NULL,        -- otpauth:// URI (encrypted)
  backup_codes_encrypted TEXT,       -- Backup codes (encrypted)
  iv VARCHAR(255) NOT NULL,
  tag VARCHAR(255) NOT NULL,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## API-Endpunkte – Kurzreferenz

### Gastsitzungen

| Methode | Endpunkt | Auth | Beschreibung |
|--------|----------|------|-------------|
| POST | /api/v1/guest-sessions | ❌ | Gastsitzung erstellen |
| GET | /api/v1/guest-sessions/:id | ❌ | Gastsitzung abrufen |
| PATCH | /api/v1/guest-sessions/:id | ❌ | Gastsitzung aktualisieren |
| DELETE | /api/v1/guest-sessions/:id | ❌ | Gastsitzung beenden |

### Authentifizierung

| Methode | Endpunkt | Auth | Beschreibung |
|--------|----------|------|-------------|
| POST | /api/v1/auth/signup | ❌ | Konto erstellen |
| POST | /api/v1/auth/login | ❌ | Anmelden |
| POST | /api/v1/auth/logout | ❌ | Abmelden |

### Profile

| Methode | Endpunkt | Auth | Beschreibung |
|--------|----------|------|-------------|
| GET | /api/v1/profiles | ✅ | Profile auflisten |
| GET | /api/v1/profiles/:id | ✅ | Profil abrufen (entschlüsselt) |
| POST | /api/v1/profiles | ✅ | Profil erstellen (verschlüsselt) |
| PUT | /api/v1/profiles/:id | ✅ | Profil aktualisieren |
| DELETE | /api/v1/profiles/:id | ✅ | Profil löschen |
| POST | /api/v1/profiles/:id/share | ✅ | Share-Token generieren |
| GET | /api/v1/profiles/import/:token | ✅ | Geteiltes Profil importieren |

### MFA

| Methode | Endpunkt | Auth | Beschreibung |
|--------|----------|------|-------------|
| GET | /api/v1/mfa/status | ✅ | Prüfen, ob MFA aktiviert ist |
| POST | /api/v1/mfa/setup | ✅ | MFA-Einrichtung starten |
| POST | /api/v1/mfa/enable | ✅ | MFA-Einrichtung abschließen |
| POST | /api/v1/mfa/disable | ✅ | MFA deaktivieren |
| POST | /api/v1/mfa/verify | ✅ | TOTP-Code verifizieren |

---

## Rate Limits

| Endpunkt | Limit | Zeitfenster | Geltungsbereich |
|----------|-------|--------|-------|
| POST /auth/signup | 5/Stunde | 1 Stunde | IP-Adresse |
| POST /auth/login | 20/Stunde | 1 Stunde | IP-Adresse |
| POST /guest-sessions | 5/Stunde | 1 Stunde | IP-Adresse |
| PATCH /guest-sessions/:id | 20/Stunde | 1 Stunde | IP-Adresse |

**Antwort-Header (bei Drosselung):**
```http
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1739462400
```

---

## Sicherheits-Checkliste

### Entwicklung

- [ ] Umgebungsvariablen gesetzt (lokal `.env` verwenden)
- [ ] PostgreSQL-Passwort NICHT `dev_password_123` (neu generieren)
- [ ] Redis-Passwort NICHT `dev_password_123` (neu generieren)
- [ ] JWT_SECRET NICHT `dev_jwt_secret_...` (neu generieren)
- [ ] `NODE_ENV=development` (verhindert Produktions-Flags)

### Produktion

- [ ] `NODE_ENV=production`
- [ ] Datenbank-Passwort: 24+ zufällige Bytes
- [ ] Redis-Passwort: 24+ zufällige Bytes
- [ ] JWT_SECRET: 32+ zufällige Bytes
- [ ] HTTPS aktiviert (SSL/TLS-Zertifikat)
- [ ] Firewall konfiguriert (UFW oder Cloud-Provider)
- [ ] Backups automatisiert (täglich)
- [ ] Monitoring konfiguriert (Datadog/NewRelic)
- [ ] fail2ban installiert (Schutz vor Brute Force)
- [ ] CSP-Header konfiguriert
- [ ] Datenbankzugriff eingeschränkt (IP-Whitelist)

---

## Fehlerbehebung

### Fehler „Module not found"

**Ursache:** Zirkuläre Abhängigkeiten

**Lösung:** Dynamischen Import verwenden
```typescript
// Before
import { encrypt } from './utils/aes-gcm'

// After
const { encrypt } = await import('./utils/aes-gcm')
```

---

### „Rate limit exceeded" beim Testen

**Ursache:** Redis wurde zwischen Tests nicht geleert

**Lösung:**
```typescript
afterEach(async () => {
  await redis.flushall() // Clear all keys
})
```

---

### Fehler „Guest session not found"

**Ursache:** Sitzung abgelaufen (1 Stunde TTL) oder ungültige ID

**Debugging:**
```bash
redis-cli
> GET guest:abc123...
(nil)  # Session doesn't exist
```

---

### Fehler „Authentication tag mismatch"

**Ursache:** Datenmanipulation ODER falscher Verschlüsselungsschlüssel

**Debugging:**
```typescript
// Verify key retrieval
const userKey = await getUserEncryptionKey(userId)
console.log('Key found:', !!userKey)

// Verify IV format
const ivBuffer = Buffer.from(encrypted.iv, 'base64')
console.log('IV length:', ivBuffer.length) // Should be 12
```

---

## Nächste Schritte

1. **Architektur lesen** – [Vollständige Architektur-Dokumentation](./architecture)
2. **API ansehen** – API-Referenz (noch nicht veröffentlicht)
3. **Sicherheit verstehen** – [Sicherheitsdokumentation](/SECURITY)
4. **Deployen** – [Deployment-Leitfaden](./deployment)
5. **Beitragen** – [Entwicklerrichtlinien](./developer)

---

## Support

- 📧 **Issues:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 💬 **Discord:** Kanal `#idiomark`
- 📧 **E-Mail:** dev@pcol.org

---

## Änderungsprotokoll

| Version | Datum | Änderungen |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Erste Version des Schnellstart-Leitfadens |
