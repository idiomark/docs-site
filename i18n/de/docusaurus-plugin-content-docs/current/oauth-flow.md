# Idiomark OAuth Flow Architektur

## Zweck

Idiomark wurde für **digitale Selbstbestimmung (Self-Sovereignty)** entworfen — Nutzerinnen und Nutzer extrahieren ihre EIGENEN Persönlichkeitsdaten über die offizielle OAuth-Authentifizierung. Dies ist KEIN Scraping-Werkzeug.

## Authentifizierungsmuster

### 1. OAuth 2.0 (Empfohlen für Self-Sovereignty)

**Ablauf:**
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│    Idiomark      │         │   Platform   │         │     User    │
│   (Web UI)  │         │   (GitHub,   │         │  (Browser)   │
│             │         │   Twitter,    │         │             │
└──────┬──────┘         │   Reddit...)  │         └──────┬──────┘
       │               └──────┬──────┘               │
       │                      │                       │
   1. Click                     │                  2. Redirect
      "Connect"                      │                  to platform
              │                            │                 login
              ▼                            │
    Generate                       ◄────────────────────────┘
   state+nonce
      & redirect
       to
    platform
       │
       │
    3. Store
     state
   (session)
       │
       │
    4. Redirect
    user with:
    - client_id
    - redirect_uri
    - scope
    - state
       │
       ▼
┌─────────────────────────────────┐
│     User logs in           │
│     & grants permission     │
│     to YOUR OWN account     │
└────────────┬────────────────┘
             │
   5. Platform
    redirects
   back with:
   - code
   - state
             │
             ▼
┌─────────────────────────────────┐
│   Idiomark receives callback      │
│   - Verify state           │
│   - Exchange code for token │
│   - Store token securely    │
└────────────┬────────────────┘
             │
   6. Use token
   to fetch
   AUTHENTICATED
   USER'S OWN
   DATA
```

**Kernpunkte:**
- Die Nutzerin/der Nutzer gewährt Zugriff auf den **EIGENEN ACCOUNT**
- Das Token gewährt Zugriff ausschließlich auf die **Daten des authentifizierten Nutzers**
- Idiomark kann keine Daten anderer Nutzer abrufen
- Der Scope ist explizit (z. B. `read:org`, `read:user`)

---

### 2. Bot-Token (Discord, Slack, Telegram)

**Muster:**
```
User creates bot on platform → Gets bot token → Invites bot to THEIR servers
```

**Zugriff:**
- Der Bot kann nur auf **Server/Kanäle zugreifen, zu denen er eingeladen wurde**
- Der Bot kann ohne Einladung nicht auf Server zugreifen
- Der Bot sieht nur Nachrichten aus diesen Servern

**Sicherheit:**
- Das Bot-Token sollte ein **serverseitiges Geheimnis** sein (niemals im Client-Code sichtbar)
- Die Nutzerin/der Nutzer muss den Bot selbst einladen (Idiomark kann nicht automatisch einladen)

---

### 3. Lokaler Datei-Import (Signal, WhatsApp)

**Muster:**
```
User exports data from platform → Uploads .idiomark/.db file → Parser reads local file
```

**Zugriff:**
- Liest **ausschließlich lokal exportierte Dateien**
- Kein API-Zugriff erforderlich
- Die Nutzerin/der Nutzer stellt die Datei explizit bereit

**Sicherheit:**
- Die Verarbeitung erfolgt **ausschließlich clientseitig**
- Keine Daten werden an einen externen Server gesendet
- Die Datei wird nach dem Parsen verworfen

---

### 4. Session-Cookie/Scraping (TikTok, Behance)

**Muster:**
```
User provides session cookies → Scrapes public profile → Fragile, may violate ToS
```

**Zugriff:**
- **Nur öffentliche Daten** (was jeder sehen kann)
- Fragil (Cookies laufen ab, Plattformen sperren Scraper)
- Kann gegen die Nutzungsbedingungen der Plattform verstoßen

**Hinweis:**
- Für den ernsthaften Einsatz nicht empfohlen
- Nur verwenden, wenn keine offizielle API existiert
- In der Benutzeroberfläche klar als „Scraping" kennzeichnen

---

## Implementierungs-Checkliste

### Für jeden OAuth-Adapter

- [ ] OAuth-App im Entwicklerportal der Plattform registrieren
- [ ] Redirect-URI festlegen: `https://your-domain.com/api/oauth/callback/{platform}`
- [ ] `client_id` und `client_secret` in Umgebungsvariablen speichern
- [ ] State-Parameter implementieren, um CSRF zu verhindern
- [ ] Access-Tokens sicher speichern (httpOnly-Cookies oder verschlüsselte DB)
- [ ] Refresh-Token-Unterstützung (sofern die Plattform sie bereitstellt)
- [ ] Token-Ablauf elegant behandeln
- [ ] „Disconnect"-Button bereitstellen, um den Zugriff zu widerrufen

### Sicherheitsanforderungen

- Tokens **niemals** im localStorage speichern (anfällig für XSS)
- `client_secret` **niemals** im clientseitigen Code preisgeben
- **Immer** HTTPS für OAuth-Callbacks verwenden
- State-Parameter beim Callback **immer** validieren
- Für öffentliche Clients **immer** PKCE (Proof Key for Code Exchange) verwenden

---

## Plattformspezifische OAuth-URLs

### GitHub
- **Auth-URL:** `https://github.com/login/oauth/authorize`
- **Token-URL:** `https://github.com/login/oauth/access_token`
- **Scopes:** `read:user`, `read:org`, `repo` (für private Repos)
- **Doku:** https://docs.github.com/en/apps/oauth-apps

### Twitter/X
- **Auth-URL:** `https://twitter.com/i/oauth2/authorize`
- **Token-URL:** `https://api.twitter.com/2/oauth2/token`
- **Scopes:** `tweet.read`, `users.read`, `like.read`
- **Doku:** https://developer.twitter.com/en/docs/authentication/oauth-2-0

### Reddit
- **Auth-URL:** `https://www.reddit.com/api/v1/authorize`
- **Token-URL:** `https://www.reddit.com/api/v1/access_token`
- **Scopes:** `read`, `identity`, `history`, `subscribe`
- **Doku:** https://github.com/reddit-archive/reddit/wiki/OAuth2

### Discord
- **Auth-URL:** `https://discord.com/oauth2/authorize`
- **Token-URL:** `https://discord.com/api/oauth2/token`
- **Scopes:** Botspezifisch (`identify`, `guilds`, `messages.read`)
- **Doku:** https://discord.com/developers/docs/topics/oauth2

---

## Beispiel: Callback-Handler (Next.js App Router)

```typescript
// app/api/oauth/callback/[platform]/route.ts

import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { platform: string } }
) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  // Handle errors
  if (error) {
    return NextResponse.redirect(
      `/extract?error=${encodeURIComponent(error)}`
    )
  }

  // Verify state (CSRF protection)
  const savedState = await getStoredState(state)
  if (!savedState) {
    return NextResponse.redirect('/extract?error=invalid_state')
  }

  // Exchange code for token
  const token = await exchangeCodeForToken(params.platform, code)

  // Store token securely (httpOnly cookie)
  const response = NextResponse.redirect('/extract')
  response.cookies.set(`idiomark_${params.platform}_token`, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/'
  })

  return response
}
```

---

## Token-Speicherstrategie

### Empfohlen: Serverseitige Session

```
┌─────────────────────────────────────┐
│  OAuth Callback                 │
│  - Exchange code for token       │
│  - Create encrypted session       │
│  - Return httpOnly cookie        │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Subsequent API Requests         │
│  - Cookie sent automatically    │
│  - Server decrypts session      │
│  - Server makes API call       │
│  - Returns data to client      │
└─────────────────────────────────────┘
```

### Nicht empfohlen: Clientseitige Speicherung

```
❌ localStorage - Vulnerable to XSS
❌ sessionStorage - Vulnerable to XSS
❌ URL params - Logged in access logs
```

---

## Datenschutz- und Ethik-Erklärung

**Idiomark wurde entwickelt für:**
- ✅ Nutzerinnen und Nutzer, die ihren EIGENEN digitalen Fußabdruck extrahieren
- ✅ Die Erstellung portabler Persönlichkeitsprofile
- ✅ Selbstbestimmung über die eigenen Daten

**Idiomark wurde NICHT entwickelt für:**
- ❌ Das Scraping öffentlicher Daten anderer
- ❌ Überwachung oder Hintergrundprüfungen
- ❌ Den Zugriff auf private Daten ohne Einwilligung
- ❌ Konkurrenzanalyse (Competitive Intelligence)

**Nutzerinnen und Nutzer müssen:**
- Ausschließlich Daten aus Konten extrahieren, die ihnen gehören
- Eine ausdrückliche Einwilligung für die Daten besitzen, auf die sie zugreifen
- Die Nutzungsbedingungen der Plattform respektieren
- Datenschutzgesetze einhalten (DSGVO, CCPA)

---

*Zuletzt aktualisiert: 2025-02-12*
