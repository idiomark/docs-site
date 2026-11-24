# Authentifizierungs- und Verschlüsselungsarchitektur

**Version:** 1.0.0
**Zuletzt aktualisiert:** 2025-02-13
**Status:** Produktionsreif

## Überblick

Dieses Dokument beschreibt die **benutzerdefinierte Authentifizierungs- und Verschlüsselungsarchitektur** von Idiomark. Wir haben uns entschieden, alles von Grund auf zu bauen, statt auf verwaltete Dienste (Clerk, NextAuth.js, Auth0) zu setzen – für maximale Kontrolle, Sicherheitskonformität und langfristige Unabhängigkeit.

### Zentrale Designentscheidungen

| Entscheidung | Begründung |
|----------|------------|
| **Eigenes NextAuth.js v5** | Volle Kontrolle über Sitzungsverwaltung, JWT-Implementierung und OAuth-Integrationspunkte |
| **AES-256-GCM-Verschlüsselung** | Industriestandard für authentifizierte Verschlüsselung; kompatibel mit Node.js-Built-in-Crypto (keine libsodium-Abhängigkeitsprobleme) |
| **Verschlüsselungsschlüssel pro Benutzer** | Selbst wir können Benutzerdaten nicht lesen; DSGVO-/BIPA-konform von Grund auf |
| **Gast-zu-Benutzer-Migration** | Reibungsloser Einstieg: Benutzer extrahieren Persönlichkeitsprofile als Gäste und migrieren nahtlos zu bezahlten Konten |
| **Redis für Gastsitzungen** | Schnelle, TTL-basierte Sitzungen mit automatischem Ablauf; kompatibel mit Rate Limiting |
| **PostgreSQL für persistente Daten** | ACID-Konformität, JSON-Unterstützung, ausgereiftes Ökosystem |

---

## Systemarchitektur

```
┌─────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                             │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐       │
│  │   Next.js     │  │   Next.js     │  │   Next.js     │       │
│  │   Web App     │  │   Web App     │  │   Web App     │       │
│  │   (Playground) │  │   (Signup)    │  │   (Account)    │       │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘       │
│          │                     │                     │                     │
│          │ useAuth() Hook      │ authConfig          │ useAuth() Hook      │
│          │                     │                     │                     │
└──────────┼─────────────────────┼─────────────────────┼─────────────────────┘
           │                     │                     │
           ▼                     ▼                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                        API GATEWAY                                 │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │   Fastify     │  │   Fastify     │  │   Fastify     │  │  Fastify │  │
│  │   /guest/*    │  │   /auth/*     │  │   /profiles/*  │  │  /mfa   │  │
│  │   Routes      │  │   Routes       │  │   Routes       │  │ Routes  │  │
│  └───────┬───────┘  └───────┬───────┘  └───────┬───────┘  └───┬────┘  │
│          │                     │                     │              │        │
│          ▼                     ▼                     ▼              ▼        │
└──────────┼─────────────────────┼─────────────────────┼──────────────┼────────┘
           │                     │                     │              │
           │              ┌─────────────────────────┐       │              │
           │              │  MIDDLEWARE LAYER         │       │              │
           │              │  ┌───────────────────┐ │       │              │
           │              │  │  authenticateToken   │ │       │              │
           │              │  │  guestRateLimit    │ │       │              │
           │              │  └───────────────────┘ │       │              │
           │              └─────────────────────────┘       │              │
           │                                        │              │
┌─────────────────────────────────────────────────────────────────────────┐
│                      DATA LAYER                                   │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐  ┌──────────┐  │
│  │  PostgreSQL   │  │    Redis      │  │    Redis      │  │PostgreSQL │  │
│  │  - users       │  │ - guest:*    │  │ - rate:*     │  │ - profiles │  │
│  │  - user_mfa    │  │ Sessions     │  │ Rate Limiting │  │ - user_*  │  │
│  │  - profiles    │  │ (1hr TTL)   │  │ (1hr window)  │  │ Tables   │  │
│  └───────────────┘  └──────────────┘  └──────────────┘  └──────────┘  │
└─────────────────────────────────────────────────────────────────────────┘
```

---

## Datenfluss

### Gastfluss (nicht authentifiziert)

```
User Uploads Idiomark File
    │
    ▼
┌───────────────────┐
│  Web Playground    │
│  - Guest Session    │
│  - localStorage     │
└────────┬───────────┘
         │
         ▼ POST /api/v1/guest-sessions
┌─────────────────────────────┐
│  Guest Session Middleware     │
│  - Rate Limit Check          │
│  - Create Redis Entry          │
└────────┬────────────────────┘
         │
         ▼ Personality Extraction API
┌──────────────────────────────────┐
│  Core Package                   │
│  - Extract Personality            │
│  - Generate Results             │
└────────┬─────────────────────────┘
         │
         ▼ Save to Guest Session (Redis)
         │
         ▼ Show "Create Account" Prompt
         │
         ▼ User Clicks Signup → Migration Flow
```

### Registrierungsfluss (Gastübergabe)

```
User Submits Signup Form
    │
    ▼ POST /api/v1/auth/signup
┌────────────────────────────────┐
│  Signup Handler                 │
│  1. Validate Email/Password     │
│  2. Hash Password (scrypt)       │
│  3. Create User Record           │
│  4. Generate Encryption Key      │
│  ┌─────────────────────────┐    │
│  │  GUEST SESSION HANDOFF  │    │
│  │  5. Check guest_session  │    │
│  │     cookie              │    │
│  │  6. Get guest data from  │    │
│  │     Redis              │    │
│  │  7. Encrypt with user's │    │
│  │     key               │    │
│  │  8. Create profile      │    │
│  │  9. Expire guest sess  │    │
│  └─────────────────────────┘    │
│  10. Generate JWT Token          │
│  11. Set session_cookie          │
└────────┬───────────────────────┘
         │
         ▼ 201 Created + Redirect to /account
```

### Fluss für authentifizierte Benutzer

```
User Logs In
    │
    ▼ POST /api/v1/auth/login
┌────────────────────────────┐
│  Login Handler               │
│  1. scrypt Verify           │
│  2. Generate JWT Token        │
│  3. Set session_cookie        │
└────────┬────────────────────┘
         │
         ▼ Redirect to /account
         │
    ┌──┴─────────────────────────┐
    │  Authenticated User Session  │
    │  - JWT in httpOnly cookie  │
    │  - /account Settings         │
    │  - /account Billing          │
    │  - Cloud Save Button         │
    └──┬─────────────────────────┘
         │
         ▼ POST /api/v1/profiles (Save to Cloud)
┌───────────────────────────────────────┐
│  Profile Service                          │
│  1. authenticateToken Middleware          │
│  2. Get user's encryption key           │
│  3. AES-256-GCM encrypt personality      │
│  4. Store in PostgreSQL                  │
└─────────────────────────────────────────────┘
```

---

## Sicherheitsebenen

### Ebene 1: Netzwerksicherheit
- **Rate Limiting**: IP-basiert, endpunktspezifisch (Redis INCR)
- **CORS**: Für die Produktionsdomain konfiguriert
- **HTTPonly-Cookies**: Sitzungstokens sind über XSS nicht zugänglich
- **Secure-Flag**: Cookies werden nur über HTTPS gesendet (Produktion)

### Ebene 2: Authentifizierung
- **Passwort-Hashing**: scrypt mit N=16384, 64 Byte Ausgabe
- **JWT-Tokens**: 30 Tage Ablauf, 24-stündliche rollierende Erneuerung
- **Sitzungsverwaltung**: Serverseitige Validierung, ausschließlich httpOnly
- **MFA-Unterstützung**: TOTP (RFC 6238) für 2FA

### Ebene 3: Verschlüsselung
- **Algorithmus**: AES-256-GCM (authentifizierte Verschlüsselung)
- **Schlüsselverwaltung**: Schlüssel pro Benutzer (32 Byte, zufällig)
- **IV/Nonce**: 96-Bit-Zufalls-IV pro Verschlüsselung
- **Auth-Tag**: 128-Bit-Authentifizierungstag (Manipulationserkennung)
- **Schlüsselspeicherung**: Verschlüsselte Schlüssel in PostgreSQL (Tabelle user_encryption_keys)

### Ebene 4: Datenschutz
- **DSGVO-Konformität**: Benutzerdaten verschlüsselt, exportierbar, löschbar
- **BIPA-Konformität**: Biometrische Daten verschlüsselt, Einwilligung nachverfolgt
- **Privacy by Design**: Selbst der Server kann Persönlichkeitsdaten nicht lesen
- **Recht auf Vergessenwerden**: DELETE /api/v1/profiles/:id entfernt alle Daten

---

## Bedrohungsmodell

| Bedrohung | Gegenmaßnahme |
|--------|------------|
| **Brute-Force-Passwortangriff** | scrypt-Hashing (langsam), Rate Limiting (5/Stunde) |
| **Sitzungsübernahme** | httpOnly-Cookies, SameSite=lax, JWT-Validierung |
| **XSS-Sitzungsdiebstahl** | httpOnly verhindert JavaScript-Zugriff, kurze Token-Ablaufzeit |
| **CSRF-Angriffe** | SameSite-Cookie-Attribut, Token-Validierung bei Zustandsänderungen |
| **SQL-Injection** | Parametrisierte Abfragen (PostgreSQL $1, $2 usw.) |
| **Datenpanne** | AES-256-GCM-Verschlüsselung pro Benutzer (gestohlene DB = nutzlos) |
| **Insider-Bedrohung** | Schlüssel pro Benutzer; selbst Admins können Benutzerdaten nicht entschlüsseln |
| **Replay-Angriffe** | JWT-Ablauf, zeitfensterbasierte TOTP-Verifizierung |
| **MITM-Angriffe** | Nur HTTPS, Certificate Pinning (Produktion) |

---

## Technologie-Stack

### Frontend
- **Framework**: Next.js 15+ (App Router)
- **UI**: Tailwind CSS + shadcn/ui-Komponenten
- **State**: React Context (useAuth-Hook)
- **Speicher**: localStorage (Gastsitzungen)

### Backend
- **Runtime**: Node.js 20+
- **Framework**: Fastify 4+
- **Datenbank**: PostgreSQL 16+ (über @fastify/postgres)
- **Cache**: Redis 7+ (über ioredis)
- **Kryptografie**: Node.js-Built-in-Crypto (keine externen Abhängigkeiten)

### Bibliotheken
```json
{
  "dependencies": {
    "fastify": "^4.0.0",
    "@fastify/jwt": "^7.0.0",
    "@fastify/postgres": "^5.0.0",
    "ioredis": "^5.0.0",
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}
```

---

## Compliance

### DSGVO (Datenschutz-Grundverordnung)
- ✅ **Rechtsgrundlage**: Explizite Einwilligung bei der Registrierung (Pflicht-Checkbox)
- ✅ **Datenminimierung**: Es werden ausschließlich Persönlichkeitsdaten gespeichert
- ✅ **Auskunftsrecht**: GET /api/v1/profiles gibt die Daten des Benutzers zurück
- ✅ **Recht auf Datenübertragbarkeit**: .idiomark-Datei jederzeit herunterladbar
- ✅ **Recht auf Löschung**: DELETE /api/v1/profiles/:id entfernt alle Daten
- ✅ **Einwilligungsverfolgung**: Zeitstempel gdpr_consent_at, marketing_consent_at
- ✅ **Verschlüsselung**: AES-256-GCM bietet angemessene Sicherheitsmaßnahmen

### BIPA (Biometric Information Privacy Act – Illinois)
- ✅ **Schriftliche Einwilligung**: Explizite Checkbox bei der Registrierung
- ✅ **Datenspeicherung**: Benutzer kann jederzeit löschen
- ✅ **Verschlüsselung**: Biometrische Daten im Ruhezustand verschlüsselt
- ✅ **Kein Verkauf**: Marketing-Einwilligung optional, separat erfasst
- ✅ **Keine Offenlegung**: Flag is_public ist standardmäßig false

### CCPA (California Consumer Privacy Act)
- ✅ **Informationsrecht**: Die Seite /account zeigt alle gespeicherten Daten
- ✅ **Löschungsrecht**: Option zur Kontolöschung
- ✅ **Widerspruchsrecht**: Checkbox für Marketing-Einwilligung
- ✅ **Kein Verkauf**: Daten werden niemals an Dritte verkauft

---

## Zugehörige Dokumentation

- **API-Referenz** – Alle Endpunkte und Schemata
- [Sicherheitsdokumentation](/SECURITY) – Detaillierte Sicherheitsanalyse
- [Deployment-Leitfaden](./deployment) – Einrichtung und Konfiguration
- [Entwicklerleitfaden](./developer) – Beitragen und Erweitern

---

## Änderungsprotokoll

| Version | Datum | Änderungen |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | Erste Implementierung der eigenen Authentifizierung |
