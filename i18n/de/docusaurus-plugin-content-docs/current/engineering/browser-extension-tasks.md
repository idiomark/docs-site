# Idiomark-Browsererweiterung – Verbleibende Aufgaben

## ✅ Fertig (nur lokal)
- [x] Plattformerkennung (ChatGPT, Claude, Perplexity)
- [x] Lokale Profilspeicherung (chrome.storage.local)
- [x] Aufbau des Persönlichkeits-Prompts
- [x] Profilinjektion über Content Scripts
- [x] Visueller Indikator (Badge für aktives Profil)
- [x] Beispielprofile enthalten
- [x] Behandlung der SPA-Navigation

## 🚧 Fehlende Komponenten

### Hohe Priorität

#### 1. Idiomark-Cloud-API-Backend
**Status:** Blockiert durch externe API-Bereitstellung
**Dateien:** Keine (neuer Dienst)
**Aufwand:** 2–3 Tage

**Benötigte Endpunkte:**
```
POST   /api/v1/auth/oauth          - OAuth token exchange
GET    /api/v1/profiles           - List user profiles
POST   /api/v1/profiles           - Upload profile
PUT    /api/v1/profiles/:id        - Update profile
DELETE /api/v1/profiles/:id     - Delete profile
POST   /api/v1/profiles/:id/share  - Generate share token
GET    /api/v1/profiles/import/:token - Import shared profile
```

**Tech-Stack:** Fastify/Express + PostgreSQL + Redis

---

#### 2. Echte Verschlüsselung (Libsodium)
**Status:** Nur Template
**Dateien:** `packages/browser-extension/src/services/cloud-api.ts`
**Aufwand:** 1 Tag

**Aktuell:**
```typescript
private encryptProfile(profile: IdiomarkProfile): string {
  // TODO: Implement proper encryption using Libsodium
  return btoa(JSON.stringify(profile))  // ❌ Not real encryption
}
```

**Benötigt:**
```typescript
import { crypto_secretbox, crypto_secretbox_easy } from 'libsodium-wrappers'

export class EncryptionService {
  async encryptProfile(profile: IdiomarkProfile, key: Uint8Array): Promise<EncryptedProfile> {
    const message = msgpack.encode(profile)
    const nonce = randombytes_buf(crypto_secretbox_NONCEBYTES)
    // ... actual Libsodium encryption
  }

  async decryptProfile(encrypted: EncryptedProfile, key: Uint8Array): Promise<IdiomarkProfile> {
    // ... actual Libsodium decryption
  }
}
```

---

#### 3. X (Twitter)-Plattformunterstützung
**Status:** Nicht begonnen
**Dateien:** `src/content-scripts/x.ts` muss erstellt werden
**Aufwand:** 4–6 Stunden

**Plattformspezifika:**
- Tweet-Composer-Injektion (keine Chat-Oberfläche)
- Umgang mit dem Zeichenlimit (280 Zeichen)
- Hashtag-Einfügelogik
- Andere UI-Selektoren (Grok-Integration)

---

#### 4. Copilot-Plattformunterstützung
**Status:** Nicht begonnen
**Dateien:** `src/content-scripts/copilot.ts` muss erstellt werden
**Aufwand:** 4–6 Stunden

**Plattformspezifika:**
- Bing-Chat-Integration
- Microsoft-Konto-OAuth
- Andere Struktur des Gesprächskontexts

---

### Mittlere Priorität

#### 5. Profil-Editor-UI
**Status:** Nur Template (popup.html existiert, aber rudimentär)
**Dateien:** `src/popup.ts`, `src/popup.html`, `src/popup.css`
**Aufwand:** 3–5 Tage

**Benötigte Features:**
- Echtzeit-Slider für Persönlichkeit (Tonalität, Formalität, Humor usw.)
- Live-Vorschau des generierten Prompts
- Visueller Trait-Builder
- Emoji-Picker für Top-Emojis
- Editor für Wissensdomänen
- Editor für Wertungen (Sentiment) von Werten

---

#### 6. Nutzungsanalysen
**Status:** Nicht begonnen
**Dateien:** `packages/browser-extension/src/services/analytics.ts`
**Aufwand:** 2–3 Tage

**Zu trackende Ereignisse:**
- Profilinjektions-Ereignisse
- Plattformnutzung (welche Plattformen am häufigsten genutzt werden)
- Fehlerraten
- Sync-Erfolg/Fehlschlag
- Profilerstellung/-löschung

**Datenschutz:** Anonym, nur lokal (keine Benutzerdaten werden an Server gesendet)

---

### Niedrige Priorität (Nice to Have)

#### 7. Profilfreigabe/Export
**Status:** Nicht begonnen
**Aufwand:** 2–3 Tage

**Features:**
- Profil als .idiomark-Datei exportieren
- Share-Link in die Zwischenablage kopieren
- QR-Code für den mobilen Import
- Umschalter öffentlich/privat für Profile

---

#### 8. Veröffentlichung im Chrome Web Store
**Status:** Noch nicht bereit
**Aufwand:** 1 Woche

**Checkliste:**
- [ ] Store-Eintrag erstellen (Screenshots, Beschreibung)
- [ ] $5 Entwicklergebühr zahlen
- [ ] Datenschutzerklärungs-Seite
- [ ] Nutzungsbedingungen
- [ ] Zur Prüfung einreichen
- [ ] Review-Prozess begleiten

---

## Empfohlene Agentenzuweisung

**Agent 1: Cloud-API-Backend** (Allzweck-Agent)
- Fastify/Express-API-Server bauen
- Alle Endpunkte implementieren
- PostgreSQL-Schema einrichten
- Redis-Caching-Schicht
- OAuth-Token-Handhabung

**Agent 2: X-Plattform-Content-Script** (Allzweck-Agent)
- `src/content-scripts/x.ts` erstellen
- Tweet-Composer-Erkennung implementieren
- Umgang mit dem Zeichenlimit
- Hashtag/Mention-Logik
- Injektion in der Grok-Oberfläche testen

**Agent 3: Libsodium-Verschlüsselung** (Allzweck-Agent)
- Base64-Kodierung durch echte Verschlüsselung ersetzen
- Schlüsselpaare generieren
- Profile ver-/entschlüsseln
- Mit dem Cloud-API-Client integrieren

---

## Ausführungsreihenfolge

1. **Agent 1 starten** (Cloud-API) – Blockiert von Agenten 2 & 3 (brauchen Verschlüsselung + API für das Teilen)
2. **Agent 2 starten** (X-Plattform) – Unabhängig
3. **Agent 3 starten** (Verschlüsselung) – Nachdem Agent 1 die API-Endpunkte bereit hat

---

## Zeitschätzung

| Aufgabe | Aufwand | Abhängigkeiten |
|-------|----------|--------------|
| Cloud-API-Backend | 2–3 Tage | Keine |
| X-Plattformunterstützung | 4–6 Stunden | Keine |
| Libsodium-Verschlüsselung | 1 Tag | Cloud-API (zum Testen) |
| **Kritischer Pfad gesamt** | **~5–7 Tage** | |

---

*Bereit, Agenten zu starten. Mit welchem soll ich beginnen?*
