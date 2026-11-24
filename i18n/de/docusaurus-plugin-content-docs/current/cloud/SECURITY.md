# Idiomark Cloud – Sicherheitshinweise

Sicherheitsüberlegungen und implementierte Schutzmaßnahmen.

## Bedrohungsmodell {#threat-model}

### Wogegen wir schützen

| Bedrohung | Gegenmaßnahme |
|--------|------------|
| Kontoübernahme | souveräne Schlüssel, ausschließlich OAuth-Authentifizierung |
| versehentliche Datenlöschung | Eingabebestätigung für destruktive Aktionen |
| Session-Hijacking | httpOnly-Cookies, Secure-Flag |
| unbefugter Zugriff | JWT-Ablauf, Abmeldefunktion |
| Informationspreisgabe | sensible Daten standardmäßig verborgen |

### Wogegen wir (noch) nicht schützen

| Bedrohung | Status | Plan |
|--------|--------|------|
| kompromittierter OAuth-Anbieter | teilweise | 2FA hinzufügen |
| physischer Gerätezugriff | nicht geschützt | Gerätevertrauen hinzufügen |
| Social Engineering | teilweise | Nutzer­schulung |

---

## Implementierte Sicherheitsmaßnahmen {#implemented-security-measures}

### 1. Souveräne Identität

Nutzer besitzen ihre kryptografischen Schlüssel:
- **privater Schlüssel** wird clientseitig generiert
- **privater Schlüssel** wird NUR EINMAL bei der Anmeldung an den Server gesendet
- **privater Schlüssel** wird in der Browser-Erweiterung des Nutzers gespeichert
- der Server speichert nur den **öffentlichen Schlüssel**

```
┌─────────────────────────────────────────────────┐
│                    SIGNUP                        │
│                                                  │
│  Browser generates Ed25519 key pair             │
│  Private key ──────────────────────────────┐    │
│                                             │    │
│  Public key ──► Sent to server             │    │
│  Private key ──► Returned to user ONCE     │    │
│                       │                        │
│                       ▼                        │
│  Server stores: public_key ONLY              │
│                                                  │
└─────────────────────────────────────────────────┘
```

### 2. Challenge-Response-Authentifizierung

Wiederkommende Nutzer weisen ihre Identität nach, ohne Geheimnisse zu übertragen:

```
1. Browser requests challenge
2. Server returns random string
3. Browser signs with private key
4. Server verifies with stored public key
5. JWT issued on success
```

**Warum das wichtig ist:**
- kein Passwort wird übertragen
- der private Schlüssel verlässt niemals den Browser
- die Challenge verhindert Replay-Angriffe

### 3. Abmelde-Schaltfläche

Nutzer können ihre Sitzung beenden:
- zu finden in der Navigationsleiste
- löscht das Session-Cookie
- leitet zur Startseite weiter
- erfordert erneute Authentifizierung

### 4. Löschschutz für Identitäten

Das Löschen einer Identität erfordert:
1. auf „Identität löschen" klicken
2. exakt eingeben: `DELETE MY IDENTITY`
3. die Schaltfläche wird nur bei übereinstimmendem Text aktiviert
4. auf „Für immer löschen" klicken

**Begründung:**
- verhindert versehentliche Klicks
- erzwingt eine bewusste Entscheidung
- gängiges Muster (GitHub, AWS)

### 5. Raw JSON standardmäßig verborgen

Profildaten im JSON-Format:
- verborgen hinter dem „Anzeigen/Ausblenden"-Umschalter
- wie das Anzeigen eines Passworts
- reduziert versehentliche Preisgabe von Daten

### 6. Eingabevalidierung

Alle Nutzereingaben werden validiert:
- OAuth-Anbieter-Whitelist
- Challenge-String-Format
- Signaturformat

---

## Datenklassifizierung

### Öffentliche Daten
- Persönlichkeitsdaten des Profils (voice, domains, values)
- öffentlicher Schlüssel
- Nutzername/Anzeigename

### Private Daten
- privater Schlüssel (im Besitz des Nutzers, nach der Anmeldung nie serverseitig gespeichert)
- OAuth-Tokens
- Session-Cookies

### Sensible Operationen
- Identität löschen
- Adapter trennen
- Profil exportieren

---

## Sicherheitsempfehlungen für Nutzer {#security-recommendations-for-users}

### Sollten Sie tun
✅ Speichern Sie Ihren privaten Schlüssel sicher (Passwort-Manager)
✅ Verwenden Sie einen Passwort-Manager für OAuth-Konten
✅ Melden Sie sich von gemeinsam genutzten Rechnern ab
✅ Prüfen Sie verbundene Adapter regelmäßig

### Sollten Sie nicht tun
❌ Teilen Sie Ihren privaten Schlüssel
❌ Nutzen Sie öffentliche/geteilte Rechner, ohne sich abzumelden
❌ Verbinden Sie OAuth-Konten, denen Sie nicht vertrauen
❌ Ignorieren Sie verdächtige Aktivitäten

---

## Sicherheitsprobleme melden {#reporting-security-issues}

Eine Schwachstelle gefunden? Bitte melden Sie sie verantwortungsvoll:

1. **Kein** öffentliches Issue eröffnen
2. E-Mail an: security@idiomark.org
3. Bitte beifügen:
   - Beschreibung der Schwachstelle
   - Schritte zur Reproduktion
   - potenzielle Auswirkungen
   - Ihre Kontaktdaten

Wir antworten innerhalb von 48 Stunden und veröffentlichen Fixes öffentlich, nachdem Nutzer Zeit zum Aktualisieren hatten.

---

## Sicherheits-Checkliste

Vor der Produktivsetzung:

- [ ] Alle Endpunkte erfordern Authentifizierung (außer öffentliche)
- [ ] JWT-Secrets sind stark und werden rotiert
- [ ] ausschließlich HTTPS
- [ ] httpOnly-Cookies für Sitzungen
- [ ] Ratenbegrenzung auf Auth-Endpunkten
- [ ] Eingabevalidierung auf allen Endpunkten
- [ ] Fehlermeldungen geben keine Informationen preis
- [ ] Protokollierung von Sicherheitsereignissen
- [ ] Session-Timeout konfiguriert
- [ ] 2FA verfügbar (zukünftig)

---

## Kürzliche Sicherheitsverbesserungen

| Datum | Verbesserung |
|------|-------------|
| 2026-02-18 | Abmelde-Schaltfläche hinzugefügt |
| 2026-02-18 | Löschen erfordert Eingabe­bestätigung |
| 2026-02-18 | Raw JSON hinter Umschalter verborgen |
| 2026-02-18 | Challenge-Response-Authentifizierung |

---

## Sicherheits-Roadmap

### Q1 2026
- [ ] Zwei-Faktor-Authentifizierung
- [ ] Gerätevertrauen/-tracking
- [ ] Sitzungsverwaltungs-UI
- [ ] Audit-Log

### Q2 2026
- [ ] Hardware-Key-Unterstützung (YubiKey)
- [ ] biometrische Authentifizierung
- [ ] Erkennung verdächtiger Aktivitäten
