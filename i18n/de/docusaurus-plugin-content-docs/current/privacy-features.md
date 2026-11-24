# Idiomark-Datenschutzfunktionen erklärt

> **Für normale Menschen, nicht für Kryptografen.**

---

## Warum Datenschutzfunktionen wichtig sind

Idiomark verarbeitet dein **Persönlichkeitsprofil** – wer du bist, wie du kommunizierst, was dir wichtig ist. Das sind sensible Daten. Wenn jemand daran kommt, kennt er dich besser als deine Freunde.

Diese Datenschutzfunktionen stellen sicher:
1. Dass der Code, den du installierst, tatsächlich der Code ist, den wir veröffentlicht haben
2. Dass deine vergangenen Unterhaltungen geheim bleiben, selbst wenn du gehackt wirst
3. Dass deine Sync-Daten Ende-zu-Ende verschlüsselt sind – nicht mal unsere Server können sie lesen

---

## Funktion 1: Reproducible Builds

### Das Problem

Du lädst `@idiomark/core` von npm herunter. Der Code auf GitHub sieht sicher aus. Aber...

**Woher weißt du, dass das npm-Paket wirklich aus diesem GitHub-Code gebaut wurde?**

```
GitHub Code ──build──> npm Package

        ??? Did anyone tamper with it ???
```

Jemand könnte:
- Den Build-Server hacken
- Code einschleusen, der deine Daten stiehlt
- Das „vergiftete" Paket veröffentlichen

Du würdest es nie merken. Es sieht legitim aus. Gleiche Versionsnummer. Gleicher Herausgeber. Aber es ist nicht das, was auf GitHub liegt.

### Die Lösung

Denk daran wie an ein **Rezept**:

1. **Alle verwenden exakt dasselbe Rezept** – gleiche Ofentemperatur, gleiche Zutaten, gleiche Zeiten
2. **Alle bekommen exakt dasselbe Ergebnis** – 100 Menschen backen es, 100 identische Kuchen
3. **Wir veröffentlichen einen „Fingerabdruck"** – eine mathematische Zusammenfassung dessen, was das Ergebnis sein muss
4. **Du verifizierst lokal** – back es selbst und vergleiche die Fingerabdrücke

```
Your Build ──fingerprint──> Hash A
                              │
                              ├── Match? ✅ You're safe
                              │
Our Published ─fingerprint─> Hash B
```

### Wie du sie verwendest

```bash
# Verify a specific package
idiomark verify @idiomark/core

# Output:
# 🔍 Verifying package integrity...
#    Package: @idiomark/core
#
#    Fetching published manifest...
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
```

#### Weitere Beispiele

```bash
# Verify with detailed file listing
idiomark verify @idiomark/core --verbose

# Output:
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
#
#    Files verified:
#    ✓ index.mjs
#    ✓ index.d.ts
#    ✓ crypto/index.mjs
#    ✓ crypto/index.d.ts
#    ... and 8 more

# Verify multiple packages
idiomark verify @idiomark/sdk
idiomark verify @idiomark/sync

# For development: verify against local build
idiomark verify @idiomark/core --local
```

#### Was passiert, wenn die Verifizierung fehlschlägt

```bash
idiomark verify @idiomark/core

# Output:
# ❌ @idiomark/core v1.0.0 FAILED
#
#    Mismatched files:
#    ✗ index.mjs (hash mismatch)
#    ✗ crypto/ratchet.mjs (missing)
#
# ⚠️  Package may have been tampered with!
#    Do not use this package. Reinstall from official sources.
```

Wenn die Verifizierung fehlschlägt, **verwende das Paket nicht** – da stimmt etwas nicht.

### Wogegen das schützt

| Bedrohung | Geschützt? |
|--------|------------|
| Hacker verändert Code auf npm | ✅ Ja |
| Kompromittierter Build-Server | ✅ Ja |
| Böswilliger npm-Mitarbeiter | ✅ Ja |
| Man-in-the-Middle-Angriff | ✅ Ja |
| Du veränderst deinen eigenen Code | ❌ Nein (das ist deine Sache) |

---

## Funktion 2: Forward Secrecy

### Das Problem

Die meisten Verschlüsselungen verwenden **einen Schlüssel** für alles. Wie ein Hausschlüssel.

```
Your Key ──opens──> All your messages, forever
```

Wenn jemand deinen Schlüssel stiehlt:
- ✅ Er kann die Nachrichten von **heute** lesen
- ✅ Er kann die Nachrichten von **morgen** lesen
- ✅ Er kann die Nachrichten von **vor 5 Jahren** lesen

**Ein Schlüssel = alles, was du je gesagt hast, ist offengelegt.**

### Die Lösung

Statt eines Schlüssels verwendest du **einen neuen Schlüssel für jede einzelne Nachricht**. Und vernichtest ihn danach.

```
Message 1 ──Key A──> Encrypt ──Send──> DELETE Key A
Message 2 ──Key B──> Encrypt ──Send──> DELETE Key B
Message 3 ──Key C──> Encrypt ──Send──> DELETE Key C
```

Wenn jetzt jemand dein Gerät stiehlt:

- ✅ Er kann die Nachrichten von **heute** lesen (der aktuelle Schlüssel existiert)
- ❌ Er KANN gestern nicht lesen (Schlüssel gelöscht)
- ❌ Er KANN letzten Monat nicht lesen (Schlüssel gelöscht)
- ❌ Er KANN letztes Jahr nicht lesen (Schlüssel gelöscht)

**Die Vergangenheit bleibt geheim. Das ist „Forward"-Secrecy.**

### Aber wie entschlüsselt die Gegenseite?

Gute Frage! Hier liegt der Trick:

1. Du und dein Gegenüber teilen einen **geheimen Seed** (einmalig, sicher ausgetauscht)
2. Beide können aus diesem Seed **denselben Schlüsselbaum wachsen lassen**
3. Wenn du Schlüssel #5 brauchst, erzeugen beide ihn aus dem Seed – kein Senden nötig
4. Nach der Verwendung von Schlüssel #5 löschen beide ihn
5. Wenn du Schlüssel #6 brauchst, erzeugen beide ihn auf dieselbe Weise

```
Secret Seed
    │
    ├── You generate: Key 1, Key 2, Key 3...
    │
    └── Friend generates: Key 1, Key 2, Key 3...

    (Same keys! No sending! Both delete after use!)
```

Es ist, als hättest du beide dasselbe Rezept. Jeder kann „Schlüssel #5" backen, wann immer er ihn braucht. Aber sobald er verwendet ist, sagt das Rezept: „wirf ihn weg." Ein Hacker, der das Rezept **heute** stiehlt, kann nicht rekonstruieren, wie „Schlüssel #1 bis #1000" aussahen – die wurden gebacken, benutzt und weggeworfen.

### Wogegen das schützt

| Bedrohung | Geschützt? |
|--------|------------|
| Gerät wird heute gestohlen | ✅ Vergangene Nachrichten sicher |
| Passwort kompromittiert | ✅ Vergangene Nachrichten sicher |
| Staat beschlagnahmt Laptop | ✅ Vergangene Nachrichten sicher |
| Aktueller Schlüssel geleakt | ✅ Nur aktuelle Nachrichten offengelegt |
| Jemand zeichnet jahrelang verschlüsselten Traffic auf und bekommt dann den Schlüssel | ✅ Kann alten Traffic trotzdem nicht entschlüsseln |

### Visuelle Zusammenfassung

```
WITHOUT Forward Secrecy:
═══════════════════════

Key compromised ──────────────────────────────────> 🔴 ALL messages exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Exposed:   [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]  😱


WITH Forward Secrecy:
════════════════════

Key compromised ──────────────────────────────────> 🟡 Only NOW exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Keys:      [del] [del] [del] [del] [del] [del] [active]
Exposed:                                    [Jul] only  😌
```

---

## Funktion 3: Secure Sync

### Das Problem

Du möchtest dein Idiomark-Profil geräteübergreifend synchronisieren. Aber...

**Wie synchronisierst du, ohne dem Server deine Daten preiszugeben?**

```
Your Device ──sync──> Server ──sync──> Your Other Device

        ??? Can the server read your data ???
```

Klassisches Sync: Der Server sieht alles. Selbst wenn die Daten „at rest" verschlüsselt sind, kann der Server sie bei Bedarf entschlüsseln.

### Die Lösung

**Ende-zu-Ende-Verschlüsselung mit Forward Secrecy.**

```
Your Device ──encrypted──> Server ──encrypted──> Your Other Device

        The server only sees encrypted blobs
        It can NEVER read your data
```

Zusätzlich verwendet jede Sync-Nachricht einen anderen Schlüssel. Selbst wenn also:
- Der Server gehackt wird
- Dein Gerät gestohlen wird
- Jemand den gesamten Traffic aufzeichnet

...bleiben deine vergangenen Syncs geheim.

### Wie es funktioniert

Wenn zwei Geräte synchronisieren möchten:

1. **Sie reichen sich die Hand** – sie tauschen öffentliche Schlüssel aus (dürfen öffentlich geteilt werden)
2. **Sie leiten gemeinsame Geheimnisse ab** – beide Geräte berechnen dieselben Verschlüsselungsschlüssel
3. **Jeder Sync verwendet einen neuen Schlüssel** – alte Schlüssel werden nach der Verwendung gelöscht
4. **Der Server reicht nur Nachrichten weiter** – er kann nichts entschlüsseln

```
Device A: "Here's my public key"
Device B: "Here's mine too"
Both:     *secretly compute the same keys*
Device A: "Here's encrypted sync data (Key #1)"
Both:     *delete Key #1*
Device B: "Here's encrypted reply (Key #2)"
Both:     *delete Key #2*
```

### Wogegen das schützt

| Bedrohung | Geschützt? |
|--------|------------|
| Server liest deine Daten | ✅ Ja |
| Server gehackt | ✅ Vergangene Syncs sicher |
| Dein Gerät gestohlen | ✅ Vergangene Syncs sicher |
| Netzwerk-Traffic aufgezeichnet | ✅ Kann später nicht entschlüsselt werden |
| Böswilliger Server-Admin | ✅ Kann deine Daten nicht lesen |

---

## TL;DR

| Funktion | Klartext | Warum es wichtig ist |
|---------|---------------|----------------|
| **Reproducible Builds** | Verifiziere, dass niemand den Code manipuliert hat, den du heruntergeladen hast | Vertraue der Software, die du ausführst |
| **Forward Secrecy** | Wenn du heute gehackt wirst, bleibt deine Vergangenheit geheim | Deine Historie ist geschützt |
| **Secure Sync** | Deine Sync-Daten sind Ende-zu-Ende mit Forward Secrecy verschlüsselt | Nicht mal der Server kann deine Daten lesen |

---

## Für Entwickler: Secure Sync verwenden

Idiomark Sync umfasst jetzt Ende-zu-Ende-verschlüsselte Synchronisation mit Forward Secrecy. So verwendest du sie:

### Eine sichere Session einrichten

```typescript
import { SecureSyncSession } from '@idiomark/sync'

// Alice (initiator) creates an offer
const aliceSession = new SecureSyncSession()
const offer = await aliceSession.createOffer()

// Send offer to Bob (via any channel - it's safe to share)
sendToBob(offer)

// Bob (responder) accepts the offer
const bobSession = new SecureSyncSession()
const answer = await bobSession.acceptOffer(offer)

// Send answer back to Alice
sendToAlice(answer)

// Alice completes the handshake
await aliceSession.completeHandshake(answer)

// Now both can send encrypted messages!
```

### Verschlüsselte Daten senden

```typescript
// Alice sends a sync update
const encrypted = await aliceSession.send({
  type: 'sync',
  data: { /* your sync data */ },
  timestamp: Date.now()
})

// Bob receives and decrypts
const decrypted = await bobSession.receive(encrypted)
console.log(decrypted.data) // { /* your sync data */ }
```

### Warum das sicher ist

1. **Jede Nachricht verwendet einen anderen Schlüssel** – selbst wenn jemand einen Schlüssel bekommt, kann er die anderen Nachrichten nicht lesen
2. **Schlüssel werden nach der Verwendung gelöscht** – vergangene Nachrichten können nicht entschlüsselt werden
3. **Der Server sieht nie Klartext** – nur verschlüsselte Blobs
4. **Der Session-Zustand kann gespeichert werden** – aber er ist mit deinem eigenen Schlüssel verschlüsselt

### Session-Zustand speichern

```typescript
// Save session for later (encrypt with your own key)
const savedState = await aliceSession.exportState('my-secret-password')

// Later, restore the session
const newSession = new SecureSyncSession()
await newSession.importState(savedState, 'my-secret-password')

// Continue where you left off
const encrypted = await newSession.send({ ... })
```

### Was unter der Haube passiert

```
Alice                                          Bob
  │                                              │
  │───── Offer (public key) ────────────────────>│
  │                                              │
  │<──── Answer (public key) ───────────────────│
  │                                              │
  │    Both derive SAME encryption keys         │
  │    from the exchanged public keys           │
  │                                              │
  │───── Encrypted Message #1 ─────────────────>│
  │       (Key A, then delete Key A)            │
  │                                              │
  │<──── Encrypted Message #2 ─────────────────│
  │       (Key B, then delete Key B)            │
  │                                              │
```

Selbst wenn jemand alle verschlüsselten Nachrichten aufzeichnet UND später dein Gerät stiehlt, kann er die alten Nachrichten **nicht** entschlüsseln – diese Schlüssel sind weg.

---

## Für Entwickler

Falls du die technischen Details möchtest:

- **Reproducible Builds**: [ADR-011](/engineering/adr#adr-011)
- **Forward Secrecy**: [ADR-012](/engineering/adr#adr-012)

---

*Fragen? Öffne ein Issue auf GitHub oder tritt unserem Discord bei.*
