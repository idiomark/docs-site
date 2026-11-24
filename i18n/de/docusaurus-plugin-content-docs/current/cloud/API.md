# Idiomark Cloud – API-Integration

So verbindet sich das Frontend mit den Backend-APIs.

## Architektur

```
┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │
│  (Next.js)      │     │   (Fastify)     │
└─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │     │   PostgreSQL    │
│   (Chrome/FF)   │────▶│   Database      │
└─────────────────┘     └─────────────────┘
```

## Authentifizierungsablauf {#authentication-flow}

### Erste Anmeldung

```
1. User clicks adapter button
2. Frontend calls /api/v1/auth/adapter-signup
3. Backend generates Ed25519 key pair
4. Private key returned ONCE to frontend
5. User authenticates with OAuth provider
6. Backend stores public key, user ID, provider
7. JWT token issued
```

### Wiederkommender Nutzer

```
1. User clicks adapter button
2. Frontend requests challenge from /api/v1/auth/challenge
3. Backend returns random challenge string
4. Frontend signs challenge with stored private key
5. Frontend sends signature to /api/v1/auth/verify-challenge
6. Backend verifies signature against public key
7. JWT token issued
```

## API-Endpunkte {#api-endpoints}

### Authentifizierung

| Endpoint | Methode | Beschreibung |
|----------|--------|-------------|
| `/api/v1/auth/adapter-signup` | POST | Konto über OAuth erstellen |
| `/api/v1/auth/challenge` | POST | Challenge zum Signieren abrufen |
| `/api/v1/auth/verify-challenge` | POST | signierte Challenge verifizieren |
| `/api/v1/auth/me` | GET | Informationen zum aktuellen Nutzer abrufen |
| `/api/v1/auth/logout` | POST | Sitzung beenden |

### Profile

| Endpoint | Methode | Beschreibung |
|----------|--------|-------------|
| `/api/v1/profiles` | GET | Profile des Nutzers auflisten |
| `/api/v1/profiles` | POST | neues Profil erstellen |
| `/api/v1/profiles/:id` | GET | bestimmtes Profil abrufen |
| `/api/v1/profiles/:id` | PUT | Profil aktualisieren |
| `/api/v1/profiles/:id` | DELETE | Profil löschen |
| `/api/v1/profiles/:id/share` | POST | Share-Token generieren |

## Anfrage-/Antwort-Beispiele

### Anmeldung

**Anfrage:**
```http
POST /api/v1/auth/adapter-signup
Content-Type: application/json

{
  "provider": "github",
  "code": "abc123-oauth-code"
}
```

**Antwort:**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "profile": {
      "id": "user_abc123",
      "identity": {
        "publicKey": "MCowBQYDK2VwAyEA...",
        "privateKey": "MC4CAQAwBQYDK2VwBS..."  // ONLY on signup!
      }
    },
    "isNewUser": true
  }
}
```

### Challenge

**Anfrage:**
```http
POST /api/v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA..."
}
```

**Antwort:**
```json
{
  "challenge": "idiomark-challenge-1234567890-abc-xyz"
}
```

### Challenge verifizieren

**Anfrage:**
```http
POST /api/v1/auth/verify-challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA...",
  "signature": "signature-base64-string"
}
```

**Antwort:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## Fehlerbehandlung

Alle Fehler folgen diesem Format:

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

Häufige Fehlercodes:

| Code | Beschreibung |
|------|-------------|
| `INVALID_PROVIDER` | OAuth-Anbieter wird nicht unterstützt |
| `INVALID_CODE` | OAuth-Code ungültig oder abgelaufen |
| `CHALLENGE_EXPIRED` | Challenge ist abgelaufen |
| `INVALID_SIGNATURE` | Signaturverifizierung fehlgeschlagen |
| `USER_NOT_FOUND` | öffentlicher Schlüssel ist keinem Nutzer zugeordnet |

## Token-Verwendung

JWT in den Authorization-Header aufnehmen:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

Der Token läuft nach 7 Tagen ab. Erneuern Sie ihn durch erneute Authentifizierung über den Challenge-Flow.
