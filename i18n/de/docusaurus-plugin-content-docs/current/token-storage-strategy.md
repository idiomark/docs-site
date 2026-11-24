# Token-Speicherstrategie

**Datum:** 2026-02-12
**Status:** Technische Spezifikation
**Gilt für:** Idiomark Connect, Adapter, Webanwendungen

## Zusammenfassung

Dieses Dokument definiert die Token-Speicherstrategie für Idiomark-Anwendungen. Der empfohlene Ansatz ist ein **Hybridmodell**: sicherer Backend-Speicher kombiniert mit kurzlebigen Session-Tokens im Frontend.

**Leitprinzip:** Langlebige Access-Tokens oder Refresh-Tokens niemals im Browser-localStorage speichern. Das Backend dient als sicherer Token-Vault.

---

## Bedrohungsmodell

### Wogegen wir uns schützen

| Bedrohung | Beschreibung | Risikostufe |
|--------|-------------|------------|
| **XSS-Angriffe** | Böswillige Skripte lesen den localStorage | HOCH |
| **CSRF-Angriffe** | Cross-Site Request Forgery | MITTEL |
| **Physischer Diebstahl des Geräts** | Unbefugter Gerätezugriff | MITTEL |
| **MITM-Angriffe** | Netzwerk-Abfangen (durch HTTPS gemildert) | NIEDRIG |
| **Insider-Bedrohung** | Kompromittierter Mitarbeiter/Admin | NIEDRIG |

### Was wir schützen

- **Plattform-OAuth-Tokens** (Twitter, GitHub, Discord usw.)
- **Idiomark Connect API-Schlüssel**
- **Refresh-Tokens** für langlebigen Zugriff
- **Authentifizierungs-Sessions der Nutzer**

---

## Vergleich: localStorage vs. Backend-Speicher

### localStorage / sessionStorage

#### Vorteile
- Einfache Implementierung
- Keine Backend-Infrastruktur nötig
- Reduziert die Serverlast
- Schnelles Lesen/Schreiben

#### Nachteile
- **Für jedes JavaScript zugänglich** (XSS-Schwachstelle)
- Kein automatisches Ablaufen (erfordert manuelles Aufräumen)
- Standardmäßig nicht verschlüsselt
- Über Subdomains geteilt (potenzielle Leckage)
- Kann nicht zentral widerrufen werden
- Begrenzt auf ca. 5–10 MB

### Sicherer Backend-Speicher

#### Vorteile
- **Geschützt vor XSS** (JavaScript hat keinen Zugriff)
- Zentrale Widerrufsmöglichkeit
- Verschlüsselung at rest möglich
- Audit-Protokollierung möglich
- Unterstützt sichere Token-Rotation
- Funktioniert geräteübergreifend

#### Nachteile
- Erfordert zusätzliche Infrastruktur
- Fügt Token-Operationen Latenz hinzu
- Aufwendigere Implementierung
- Erfordert sicheres Session-Management

---

## Empfohlene Strategie: Hybridansatz

### Architektur

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────┐      ┌─────────────────┐                       │
│  │   Frontend      │      │  httpOnly Cookie │                       │
│  │   (Next.js)     │◄────►│  (Session Token) │                       │
│  │                 │      │  - 15 min TTL    │                       │
│  │  No sensitive   │      │  - HttpOnly      │                       │
│  │  tokens stored  │      │  - Secure        │                       │
│  │  in memory only │      │  - SameSite      │                       │
│  └────────┬────────┘      └─────────────────┘                       │
│           │                                                        │
└───────────┼────────────────────────────────────────────────────────┘
            │ HTTPS
            │
┌───────────┼────────────────────────────────────────────────────────┐
│           │              BACKEND (Token Vault)                       │
├───────────┼────────────────────────────────────────────────────────┤
│           ▼                                                        │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Secure Storage                             │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │   │
│  │  │ Platform    │ │ Platform    │ │ Idiomark Connect         │   │   │
│  │  │ Tokens      │ │ Refresh     │ │ API Keys            │   │   │
│  │  │ (encrypted) │ │ Tokens      │ │ (encrypted)         │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘   │   │
│  │                                                             │   │
│  │  - Encryption at rest (AES-256)                             │   │
│  │  - Token rotation on refresh                               │   │
│  │  - Centralized revocation                                   │   │
│  │  - Audit logging                                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Token Proxy Layer                           │   │
│  │  GET  /api/tokens/:platform   → Returns proxied request      │   │
│  │  POST /api/tokens/:platform  → Stores new token             │   │
│  │  DEL  /api/tokens/:platform  → Revokes token                │   │
│  └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

### Token-Typen und Speicherorte

| Token-Typ | Speicherort | TTL | Rotationsstrategie |
|------------|------------------|-----|-------------------|
| **Access-Token** (Plattform) | Backend, verschlüsselt | 1–2 Stunden | Auto-Refresh mit Refresh-Token |
| **Refresh-Token** (Plattform) | Backend, verschlüsselt | 30–90 Tage | Rotation bei Verwendung |
| **API-Schlüssel** (Idiomark) | Backend, verschlüsselt | Kein Ablauf | Manuelle Rotation |
| **Session-Token** (Nutzer-Auth) | httpOnly-Cookie | 15 Minuten | Refresh bei Aktivität |
| **CSRF-Token** | Servergestützter Validator | Pro Session | Neuerzeugung bei sensiblen Operationen |

---

## Implementierungsrichtlinien

### 1. Frontend (Browser)

```typescript
// ✅ GOOD: No sensitive tokens stored
// Session handled by httpOnly cookie
const response = await fetch('/api/extract', {
  method: 'POST',
  credentials: 'include', // Sends session cookie
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ platform: 'twitter', username })
})

// ❌ BAD: Never do this
localStorage.setItem('twitter_token', token)
localStorage.setItem('api_key', apiKey)
```

### 2. Backend (Token-Vault)

```typescript
// Secure token storage interface
interface TokenVault {
  // Store encrypted token
  store(userId: string, platform: string, token: OAuthToken): Promise<void>

  // Retrieve token for API proxying
  retrieve(userId: string, platform: string): Promise<OAuthToken | null>

  // Revoke all tokens for user
  revokeAll(userId: string): Promise<void>

  // Rotate refresh token
  rotateRefreshToken(userId: string, platform: string): Promise<string>
}

// Encryption at rest
class EncryptedTokenVault implements TokenVault {
  private encryptionKey: Buffer

  async store(userId: string, platform: string, token: OAuthToken) {
    const encrypted = await this.encrypt(token)
    await db.tokens.create({
      userId,
      platform,
      accessToken: encrypted.accessToken,
      refreshToken: encrypted.refreshToken,
      expiresAt: token.expiresAt
    })
  }
}
```

### 3. Token-Proxy-Muster

```typescript
// Frontend requests data through our backend
// Backend adds the stored token to the outbound request
app.get('/api/proxy/twitter/user', async (req, res) => {
  const userId = req.session.userId

  // Retrieve stored token
  const token = await tokenVault.retrieve(userId, 'twitter')
  if (!token) {
    return res.status(401).json({ error: 'Not connected' })
  }

  // Make request to Twitter with token
  const twitterResponse = await fetch('https://api.twitter.com/2/users/me', {
    headers: { Authorization: `Bearer ${token.accessToken}` }
  })

  return res.json(await twitterResponse.json())
})
```

### 4. Session-Management

```typescript
// httpOnly cookie configuration
app.use(session({
  store: RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  cookie: {
    httpOnly: true,      // Not accessible to JavaScript
    secure: true,        // HTTPS only
    sameSite: 'strict',  // CSRF protection
    maxAge: 15 * 60 * 1000, // 15 minutes
    path: '/'
  },
  rolling: true,         // Reset expiration on activity
  resave: false,
  saveUninitialized: false
}))
```

---

## Sicherheits-Checkliste

### Für die Entwicklung
- [ ] Keine Access-Tokens im localStorage oder sessionStorage
- [ ] Keine Tokens in URLs oder Query-Parametern
- [ ] Session-Cookies sind httpOnly und secure
- [ ] CSRF-Tokens bei zustandsändernden Operationen
- [ ] HTTPS in der Produktion erzwungen

### Für das Backend
- [ ] Tokens verschlüsselt at rest (AES-256 oder besser)
- [ ] Datenbank-Zugangsdaten getrennt von App-Zugangsdaten
- [ ] Token-Rotation implementiert
- [ ] Zentraler Widerrufs-Endpunkt
- [ ] Audit-Protokollierung für Token-Operationen

### Für den OAuth-Flow
- [ ] PKCE verwenden (Proof Key for Code Exchange)
- [ ] State-Parameter gegen CSRF
- [ ] redirect_uri validieren
- [ ] Sichere, zufällige Redirect-URLs verwenden
- [ ] Kurzlebige Autorisierungscodes

---

## Plattformspezifische Besonderheiten

### Twitter/X
- Access-Tokens: 2 Stunden
- Erfordert Refresh-Token-Rotation
- Zusätzliche Sicherheitsanforderungen für API v2

### GitHub
- Access-Tokens: Gültig bis zum Widerruf (kein automatisches Ablaufen)
- Im Backend mit manueller Ablaufzeit speichern (30 Tage empfohlen)
- Unterstützt Token-Scopes

### Discord
- Access-Tokens: ca. 7 Tage
- Refresh-Tokens: 30 Tage
- Erfordert Webhook-Token-Speicherung für Bot-Anwendungen

---

## Migrationspfad

### Aktueller Zustand (falls localStorage im Einsatz ist)
1. **Sofort**: Backend-Endpunkte für Token-Speicherung ergänzen
2. **Migrieren**: Bestehende Tokens in Massenoperation ins Backend überführen
3. **Abkündigen**: Warnungen bei localStorage-Zugriff einblenden
4. **Entfernen**: localStorage-Token-Handling eliminieren

### Zeitplan
| Phase | Dauer | Aktion |
|-------|----------|--------|
| 1 | Sofort | Backend-Token-Vault bauen |
| 2 | 1 Woche | OAuth-Flow mit Backend-Speicher implementieren |
| 3 | 2 Wochen | Bestehende Nutzer migrieren |
| 4 | 1 Monat | localStorage-Muster abkündigen |
| 5 | 2 Monate | localStorage-Codepfade entfernen |

---

## Empfehlungen für Idiomark Connect

### Kernprinzip
> **„Der Browser ist eine nicht vertrauenswürdige Umgebung. Alle sensiblen Zugangsdaten müssen serverseitig mit kurzlebigen Session-Identifikatoren gespeichert werden."**

### Implementierungspriorität
1. **Phase 1** (MVP): Backend-Token-Vault mit httpOnly-Sessions
2. **Phase 2**: Token-Rotation und zentraler Widerruf
3. **Phase 3**: Multi-Device-Sync mit verschlüsseltem Backup
4. **Phase 4**: Hardware Security Module (HSM) für Enterprise

### Akzeptable Anwendungsfälle für localStorage
| Datentyp | localStorage OK? | Hinweise |
|-----------|------------------|-------|
| Session-ID (Token-Referenz) | ✅ Ja | Nur nicht-sensible Referenz |
| Nutzereinstellungen | ✅ Ja | Nicht-sensible Einstellungen |
| UI-Zustand | ✅ Ja | Temporärer UI-Zustand |
| Access-Tokens | ❌ NEIN | Backend verwenden |
| Refresh-Tokens | ❌ NEIN | Backend verwenden |
| API-Schlüssel | ❌ NEIN | Backend verwenden |
| Passwörter | ❌ NEIN | Niemals speichern |

---

## Referenzen

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [MDN: Web Storage API security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Stop using JWT for sessions](https://joeprevite.com/stop-using-jwt-for-sessions)

---

*Dokumentversion: 1.0*
*Zuletzt aktualisiert: 2026-02-12*
