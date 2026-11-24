# Idiomark Cloud – Implementierungszusammenfassung

**Datum:** 2026-02-19
**Status:** V1 abgeschlossen

---

## Überblick

Idiomark Cloud bietet Infrastruktur für souveräne Identität (self-sovereign identity) für Idiomark. Nutzer besitzen ihre kryptografischen Schlüssel und können sich mit einer einzigen Identität auf jeder KI-Plattform authentifizieren.

---

## Architektur

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │────▶│   PostgreSQL    │
│  (Next.js)      │     │   (Fastify)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │────▶│   Cabinet API   │
│   (Chrome/FF)   │     │   (Profile Sync)│
└─────────────────┘     └─────────────────┘
```

---

## Erstellte Komponenten

### 1. Backend-API (`packages/api`)

| Komponente | Datei | Beschreibung |
|-----------|------|-------------|
| Identitätsgenerierung | `lib/identity.ts` | Ed25519-Schlüsselgenerierung, Signieren, Verifizierung |
| Adapter-Anmeldung | `routes/api/auth/adapter-signup.ts` | OAuth-basierte Kontoerstellung |
| Challenge-Auth | `routes/api/auth/challenge.ts` | Challenge-Response-Authentifizierung |
| GitHub OAuth | `routes/api/auth/oauth-github.ts` | echter GitHub-OAuth-Flow |
| Profil-Dienst | `services/profile.service.ts` | CRUD-Operationen für Profile |

### 2. Web-Frontend (`web/app/cloud`)

| Seite | Route | Beschreibung |
|------|-------|-------------|
| Dashboard | `/cloud` | Adapter-Anmeldung mit Erweiterungsstatus |
| Dashboard | `/cloud/dashboard` | OAuth-Callback-Handler |
| Profil | `/cloud/profile` | Persönlichkeitsprofil ansehen/bearbeiten |
| Konto | `/cloud/account` | Identitäts- und Adapterverwaltung |
| Layout | `layout.tsx` | gemeinsame Navigation mit Abmeldung |

### 3. Browser-Erweiterung (`packages/browser-extension`)

| Komponente | Beschreibung |
|-----------|-------------|
| `cloud-api.ts` | API-Client mit Challenge-Response-Authentifizierung |
| `background.ts` | Background-Worker der Erweiterung |
| `idiomark-web.ts` | Content-Script für die Kommunikation mit der Web-App |

### 4. Dokumentation (`docs/cloud`)

| Dokument | Beschreibung |
|----------|-------------|
| `README.md` | Benutzerhandbuch |
| `API.md` | Entwicklerintegration |
| `DEVELOPER.md` | technische Implementierung |
| `SECURITY.md` | Sicherheitsmaßnahmen |

---

## Sicherheitsfunktionen

### Authentifizierung

| Funktion | Implementierung |
|---------|---------------|
| souveräne Identität | Ed25519-Schlüssel werden clientseitig generiert |
| Speicherung des privaten Schlüssels | chrome.storage der Browser-Erweiterung |
| Challenge-Response | passwortlose Authentifizierung |
| JWT-Sitzungen | Ablauf nach 7 Tagen |
| Abmeldung | löscht die Sitzung, Weiterleitung zur Startseite |

### Schutzmaßnahmen

| Funktion | Implementierung |
|---------|---------------|
| Löschbestätigung | „DELETE MY IDENTITY" muss eingegeben werden |
| Raw-JSON-Umschalter | standardmäßig verborgen |
| Origin-Validierung | nur autorisierte Origins für postMessage |
| Session-Cookies | httpOnly, in Produktion secure |

---

## Nutzerabläufe

### Anmeldung eines neuen Nutzers

```
1. User visits /cloud
2. Clicks GitHub adapter
3. Redirects to GitHub OAuth
4. Authorizes on GitHub
5. Redirects to /cloud/dashboard
6. Identity created, session stored
7. Extension receives identity via postMessage
```

### Wiederkommender Nutzer

```
1. User visits /cloud
2. Extension detected, shows "connected" status
3. Extension auto-authenticates via challenge-response
4. Profile synced from Cabinet API
```

### Profilerstellung

```
1. User visits /cloud/profile (no profile)
2. Clicks "Create Profile"
3. Redirects to /extract
4. Selects platforms, authenticates
5. Personality extracted
6. Profile saved to cloud
```

---

## Umgebungsvariablen

### Backend (`packages/api/.env`)

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret

# URLs
FRONTEND_URL=http://localhost:3001

# Auth
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

# Database
DATABASE_URL=postgres://...
```

### Frontend (`web/.env.local`)

```bash
NEXT_PUBLIC_API_URL=http://localhost:3002
```

---

## Datenbankschema

### users
```sql
id              UUID PRIMARY KEY
github_id       TEXT UNIQUE
username        TEXT
email           TEXT
avatar_url      TEXT
created_at      TIMESTAMP
```

### profiles
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
name            TEXT
personality     JSONB
public_key      TEXT UNIQUE
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### refresh_tokens
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
token           TEXT UNIQUE
expires_at      TIMESTAMP
created_at      TIMESTAMP
```

---

## API-Endpunkte

### Authentifizierung

| Methode | Endpoint | Beschreibung |
|--------|----------|-------------|
| POST | `/api/v1/auth/adapter-signup` | Konto über OAuth erstellen |
| POST | `/api/v1/auth/challenge` | Challenge zum Signieren abrufen |
| POST | `/api/v1/auth/verify-challenge` | signierte Challenge verifizieren |
| GET | `/api/v1/auth/me` | aktuellen Nutzer abrufen |
| POST | `/api/v1/auth/logout` | Sitzung beenden |
| GET | `/api/v1/auth/oauth/github` | GitHub-OAuth initiieren |
| GET | `/api/v1/auth/oauth/github/callback` | OAuth-Callback |

### Profile

| Methode | Endpoint | Beschreibung |
|--------|----------|-------------|
| GET | `/api/v1/profiles` | Profile des Nutzers auflisten |
| POST | `/api/v1/profiles` | Profil erstellen |
| GET | `/api/v1/profiles/:id` | Profil abrufen |
| PUT | `/api/v1/profiles/:id` | Profil aktualisieren |
| DELETE | `/api/v1/profiles/:id` | Profil löschen |
| POST | `/api/v1/profiles/:id/share` | Share-Token generieren |

---

## Kommunikation mit der Erweiterung

### Nachrichtentypen

| Typ | Richtung | Beschreibung |
|------|-----------|-------------|
| `Idiomark_CHECK_EXTENSION` | Web → Erweiterung | prüfen, ob installiert |
| `Idiomark_EXTENSION_READY` | Erweiterung → Web | Status der Erweiterung |
| `Idiomark_IDENTITY_TRANSFER` | Web → Erweiterung | Identität nach OAuth senden |
| `Idiomark_IDENTITY_TRANSFER_RESULT` | Erweiterung → Web | Ergebnis der Übertragung |
| `Idiomark_REQUEST_SYNC` | Web → Erweiterung | Profilsynchronisierung auslösen |
| `Idiomark_SYNC_RESULT` | Erweiterung → Web | Synchronisierungsergebnis |

---

## Bekannte Einschränkungen

| Einschränkung | Status | Plan |
|------------|--------|------|
| nur GitHub OAuth | aktuell | Twitter, Discord usw. hinzufügen |
| keine Ratenbegrenzung | TODO | vor der Produktion hinzufügen |
| Challenge-Speicher im Arbeitsspeicher | aktuell | durch Redis ersetzen |
| keine 2FA | zukünftig | Q2 2026 |
| keine Sitzungsverwaltungs-UI | zukünftig | Sitzungen anzeigen/widerrufen |

---

## Testing

### Unit-Tests

```bash
cd packages/api && pnpm test
```

### E2E-Tests

```bash
cd web && pnpm e2e cloud
```

### Manuelles Testen

1. API starten: `cd packages/api && pnpm dev`
2. Web starten: `cd web && pnpm dev`
3. Besuchen: http://localhost:3001/cloud
4. GitHub anklicken → OAuth abschließen
5. Prüfen, ob das Dashboard Nutzerinformationen zeigt

---

## Deployment-Checkliste

- [ ] GitHub-OAuth-App konfigurieren
- [ ] Umgebungsvariablen setzen
- [ ] Datenbankmigrationen ausführen
- [ ] HTTPS aktivieren
- [ ] CORS-Origins konfigurieren
- [ ] Redis für Challenges einrichten
- [ ] Ratenbegrenzung hinzufügen
- [ ] Protokollierung konfigurieren

---

## Commit-Historie

| SHA | Beschreibung |
|-----|-------------|
| `437d131` | Challenge-based authentication |
| `55e5d5a` | Cloud nav link |
| `a4cb3ad` | Cloud dashboard page |
| `c0788f0` | Extension identity storage |
| `e726621` | Simplified popup UI |
| `982517f` | Integration tests |
| `4d4eb92` | Match main site aesthetic |
| `9097814` | Raw JSON toggle |
| `e5ab0c2` | Logout + delete confirmation |
| `cf5d8c0` | Frontend redesign |

---

## Nächste Schritte

1. **Echtes OAuth** – Twitter, Discord, Bluesky hinzufügen
2. **Ratenbegrenzung** – Auth-Endpunkte schützen
3. **Redis** – Challenge-Speicher im Arbeitsspeicher ersetzen
4. **2FA** – Zwei-Faktor-Authentifizierung
5. **Sitzungsverwaltung** – Sitzungen anzeigen/widerrufen
6. **Audit-Protokollierung** – Tracking von Sicherheitsereignissen
