---
title: Gmail
sidebar_label: Gmail
---

# @idiomark/adapter-gmail

Gmail-Adapter für Idiomark. Dieser Adapter extrahiert E-Mail-Kommunikation, Konversationen, Entwürfe und Organisationsmuster aus Gmail-Konten für die Persönlichkeitsanalyse.

## Funktionen

- **E-Mail-Extraktion**: ruft gesendete E-Mails, empfangene E-Mails und Entwürfe ab
- **Konversationsanalyse**: analysiert E-Mail-Konversationen auf Gesprächsmuster
- **Label-Organisation**: extrahiert nutzerdefinierte Labels zur Analyse organisatorischer Präferenzen
- **Persönlichkeitssignale**: erkennt Kommunikationsmuster, Schreibstil und Interaktionspräferenzen
- **OAuth2-Authentifizierung**: sichere Authentifizierung mit der Gmail API
- **Ratenbegrenzung**: respektiert das Gmail-Limit von 250 Quota-Einheiten pro Tag

## Installation

```bash
pnpm install @idiomark/adapter-gmail
```

## Authentifizierung

Dieser Adapter erfordert einen Gmail-OAuth2-Access-Token. Sie müssen:

1. ein Projekt in der [Google Cloud Console](https://console.cloud.google.com/) anlegen
2. die Gmail API aktivieren
3. OAuth-2.0-Credentials erstellen
4. einen Access-Token beziehen

### OAuth2 einrichten

Folgen Sie dem [Gmail-API-Authentifizierungsleitfaden](https://developers.google.com/gmail/api/quickstart/nodejs), um die OAuth2-Authentifizierung einzurichten.

## Verwendung

### Grundlegende Verwendung

```typescript
import { GmailAdapter } from '@idiomark/adapter-gmail'

// Initialize with OAuth2 access token
const adapter = new GmailAdapter({
  accessToken: 'your-oauth2-access-token'
})

// Authenticate (optional - will happen automatically on first request)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Authentication failed')
}

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Normalize content
const normalized = content.map(item => adapter.normalize(item))
```

### Erweiterte Verwendung

```typescript
// Fetch specific types of content
const sentMessages = await adapter.fetchMessages({
  query: 'in:sent',
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

const threads = await adapter.fetchThreads({
  query: 'in:inbox',
  limit: 20
})

const drafts = await adapter.fetchDrafts({ limit: 10 })

const labels = await adapter.fetchLabels()

// Extract personality signals
const signals = adapter.extractPersonalitySignals(sentMessages, threads)
console.log('Writing style:', signals.writingStyle)
console.log('Communication patterns:', signals.communicationPatterns)
```

### Nachrichteninhalte parsen

```typescript
// Parse individual message for detailed analysis
const message = await adapter.fetchMessageById('message-id')
const parsed = adapter.parseMessageContent(message)

console.log('From:', parsed.from)
console.log('To:', parsed.to)
console.log('Subject:', parsed.subject)
console.log('Body:', parsed.bodyPlain)
console.log('Signature:', parsed.signature)
console.log('Attachments:', parsed.attachments)
```

## API-Referenz

### GmailAdapter

#### Konstruktor

```typescript
constructor(auth: GmailAuth)
```

**Parameter:**
- `auth.accessToken`: OAuth2-Access-Token für die Gmail API
- `auth.userId`: User-ID (Standard: `'me'` für den authentifizierten Nutzer)

#### Methoden

##### `authenticate()`

Authentifiziert bei Gmail und ruft das Nutzerprofil ab.

```typescript
async authenticate(): Promise<boolean>
```

**Gibt zurück:** `true`, wenn die Authentifizierung erfolgreich war, sonst `false`

##### `fetchData(options)`

Ruft alle relevanten Daten für die Persönlichkeitsanalyse ab.

```typescript
async fetchData(options: FetchOptions): Promise<RawContent[]>
```

**Parameter:**
- `options.limit`: maximale Anzahl abzurufender Elemente (Standard: 100)
- `options.startDate`: Startdatum zum Filtern der Nachrichten
- `options.endDate`: Enddatum zum Filtern der Nachrichten
- `options.includeReplies`: ob empfangene Nachrichten einbezogen werden (Standard: true)

**Gibt zurück:** Array mit Roheinhalten

##### `fetchMessages(options)`

Ruft Nachrichten mit optionaler Abfrage ab.

```typescript
async fetchMessages(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailMessage[]>
```

**Abfragebeispiele:**
- `in:sent` – Nachrichten im Ordner „Gesendet"
- `in:inbox` – Nachrichten im Posteingang
- `is:unread` – ungelesene Nachrichten
- `has:attachment` – Nachrichten mit Anhängen
- `from:example@gmail.com` – Nachrichten eines bestimmten Absenders
- `subject:important` – Nachrichten mit bestimmtem Betreff

##### `fetchThreads(options)`

Ruft E-Mail-Konversationen für die Gesprächsanalyse ab.

```typescript
async fetchThreads(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailThread[]>
```

##### `fetchDrafts(options)`

Ruft E-Mail-Entwürfe ab.

```typescript
async fetchDrafts(options: {
  limit?: number
}): Promise<GmailDraft[]>
```

##### `fetchLabels()`

Ruft alle nutzerdefinierten Labels ab.

```typescript
async fetchLabels(): Promise<GmailLabel[]>
```

##### `parseMessageContent(message)`

Parst eine Gmail-Nachricht, um strukturierte Inhalte zu extrahieren.

```typescript
parseMessageContent(message: GmailMessage): GmailParsedContent | null
```

**Gibt zurück:** geparste Inhalte, einschließlich:
- `from`: Absender-E-Mail-Adresse
- `to`: Empfänger-E-Mail-Adressen
- `cc`: CC-Empfänger
- `bcc`: BCC-Empfänger
- `subject`: E-Mail-Betreff
- `bodyPlain`: Textkörper im Klartext
- `bodyHtml`: HTML-Körper
- `date`: Sendedatum
- `signature`: erkannte Signatur
- `attachments`: Informationen zu Anhängen

##### `extractPersonalitySignals(messages, threads)`

Extrahiert Persönlichkeitssignale aus Gmail-Inhalten.

```typescript
extractPersonalitySignals(
  messages: GmailMessage[],
  threads: GmailThread[]
): GmailPersonalitySignals
```

**Gibt zurück:** Persönlichkeitssignale, einschließlich:
- `communicationPatterns`: Antwortzeiten, E-Mail-Frequenz, Zeitpräferenzen
- `writingStyle`: Begrüßungs-/Grußformel-Muster, Formalitätsgrad, typische Länge
- `interactionPatterns`: Empfänger, Antwort-/Weiterleitungsfrequenz
- `topicPreferences`: häufige Betreffs, Keywords, Domänen

##### `healthCheck()`

Prüft Adapter-Gesundheit und API-Konnektivität.

```typescript
async healthCheck(): Promise<{
  healthy: boolean
  latency?: number
  error?: string
}>
```

##### `getMetrics()`

Liefert aktuelle Metriken und die Quota-Nutzung.

```typescript
getMetrics(): {
  quotaUsed: number
  quotaLimit: number
  quotaRemaining: number
  requests: number
  resetTime: string
}
```

##### `reset()`

Setzt gecachte Daten zurück.

```typescript
async reset(): Promise<void>
```

##### `dispose()`

Gibt Ressourcen frei.

```typescript
async dispose(): Promise<void>
```

## Erkannte Persönlichkeitssignale

### Kommunikationsmuster

- **E-Mail-Frequenz**: wie oft der Nutzer E-Mails sendet
- **Tageszeit-Präferenzen**: wann E-Mails typischerweise gesendet werden
- **Wochentag-Präferenzen**: welche Tage am aktivsten sind
- **Durchschnittliche Antwortzeit**: Zeit bis zur Antwort auf E-Mails

### Schreibstil

- **Begrüßungsmuster**: häufige Begrüßungsformeln (Hi, Hello, Dear usw.)
- **Grußformeln am Ende**: häufige Schlussformeln (Regards, Thanks usw.)
- **Signaturnutzung**: erkannte E-Mail-Signaturen
- **Formalitätsgrad**: formell, locker oder gemischt
- **Typische Länge**: minimale, maximale und durchschnittliche E-Mail-Länge

### Interaktionsmuster

- **Direktempfänger**: Personen, die häufig direkt angeschrieben werden
- **CC-Empfänger**: Personen, die häufig auf CC gesetzt werden
- **Antwortfrequenz**: wie oft der Nutzer antwortet, statt selbst zu initiieren
- **Weiterleitungsfrequenz**: wie oft der Nutzer E-Mails weiterleitet
- **Konversationsinitiierung**: ob der Nutzer Gespräche startet oder sich ihnen anschließt

### Themenpräferenzen

- **Betreffs**: häufige E-Mail-Betreffs
- **Häufige Keywords**: oft verwendete Wörter
- **Domänen**: häufig kontaktierte Organisationen

## Ratenbegrenzung

Die Gmail API hat ein Quota-Limit von **250 Quota-Einheiten pro Tag und Nutzer**. Verschiedene Operationen verbrauchen unterschiedliche Quota-Mengen:

| Operation | Quota-Kosten |
|-----------|------------|
| Get message | 1 |
| List messages | 1–100 |
| Get thread | 10 |
| List threads | 1–100 |
| Get draft | 5 |
| List drafts | 1–100 |
| Get attachment | 5 |
| Get labels | 1 |

Dieser Adapter verfolgt die Quota-Nutzung automatisch und warnt bei Annäherung an das Limit. Ist die Quota erschöpft, müssen Sie bis Mitternacht (Pacific Time) warten, bis sie sich zurücksetzt.

## Fehlerbehandlung

```typescript
try {
  const content = await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error.message.includes('quota exhausted')) {
    console.error('Gmail quota exhausted. Please try again tomorrow.')
  } else if (error.message.includes('Authentication failed')) {
    console.error('Invalid or expired access token')
  } else {
    console.error('Error fetching Gmail data:', error.message)
  }
}
```

## Typen

### GmailAuth

```typescript
interface GmailAuth {
  accessToken: string
  userId?: string // Default: 'me'
}
```

### GmailProfile

```typescript
interface GmailProfile {
  emailAddress: string
  messagesTotal: number
  threadsTotal: number
  historyId: string
}
```

### GmailMessage

```typescript
interface GmailMessage {
  id: string
  threadId: string
  labelIds: string[]
  snippet: string
  historyId: string
  internalDate: string
  payload?: GmailMessagePayload
  sizeEstimate: number
}
```

### GmailThread

```typescript
interface GmailThread {
  id: string
  historyId: string
  messages: GmailMessage[]
}
```

### GmailPersonalitySignals

Die vollständige Struktur finden Sie im Abschnitt „Erkannte Persönlichkeitssignale" oben.

## Gmail-Abfragereferenz

Der Adapter unterstützt die Gmail-Suchsyntax zum Filtern von Nachrichten:

| Abfrage | Beschreibung |
|-------|-------------|
| `in:sent` | Nachrichten im Ordner „Gesendet" |
| `in:inbox` | Nachrichten im Posteingang |
| `is:unread` | ungelesene Nachrichten |
| `is:read` | gelesene Nachrichten |
| `is:starred` | mit Stern markierte Nachrichten |
| `has:attachment` | Nachrichten mit Anhängen |
| `from:email@example.com` | von bestimmtem Absender |
| `to:email@example.com` | an bestimmten Empfänger |
| `subject:keyword` | Betreff enthält Schlüsselwort |
| `after:YYYY/MM/DD` | nach bestimmtem Datum |
| `before:YYYY/MM/DD` | vor bestimmtem Datum |
| `label:label-name` | Nachrichten mit bestimmtem Label |

Weitere Suchoperatoren finden Sie in der [Gmail-Dokumentation zu Suchoperatoren](https://support.google.com/mail/answer/7190).

## Datenschutz und Sicherheit

- Dieser Adapter erfordert OAuth2-Authentifizierung – teilen Sie Access-Token niemals
- E-Mail-Inhalte können sensible Informationen enthalten
- Holen Sie immer eine ordnungsgemäße Einwilligung ein, bevor Sie die E-Mails anderer analysieren
- Anonymisieren oder schwärzen Sie sensible Informationen ggf. vor der Speicherung
- Beachten Sie die geltenden Datenschutzgesetze (DSGVO, CCPA usw.)

## Mitwirken

Beiträge sind willkommen! Details finden Sie in den [Idiomark-Contributing-Richtlinien](../contributing.md).

## Lizenz

BUSL 1.1

## Links

- [Gmail API Documentation](https://developers.google.com/gmail/api/guides/)
- [Gmail API Reference](https://developers.google.com/gmail/api/reference/rest)
- [Idiomark-Dokumentation](../)
- [Adapter-Entwicklungsleitfaden](../adapter-framework.md)
