---
title: Whatsapp
sidebar_label: Whatsapp
---

# @idiomark/adapter-whatsapp

WhatsApp-Adapter für das Idiomark-System (Personality Compression Protocol). Dieser Adapter extrahiert persönlichkeitsrelevante Daten aus WhatsApp-Chat-Exporten, einschließlich Nachrichteninhalten, Zeitstempeln, Kommunikationsmustern und Gruppeninteraktionen.

## Über den WhatsApp-Zugriff

WhatsApp stellt **keine** öffentliche API für den Zugriff auf den Chatverlauf bereit. Dieser Adapter unterstützt mehrere Umwege:

1. **E-Mail-Chat-Export** (empfohlen) – exportiert Chats direkt aus WhatsApp
2. **Datenbank-Export** – mit Tools von Drittanbietern aus WhatsApp-Backups extrahieren
3. **Zukünftig: Session-Dateien** – mit whatsapp-web.js oder ähnlichen Bibliotheken (geplant)

## Installation

```bash
npm install @idiomark/adapter-whatsapp
```

## Ihre Chatdaten erhalten

### Methode 1: E-Mail-Chat-Export (empfohlen)

Der einfachste Weg, Ihre WhatsApp-Chats zu exportieren:

1. Öffnen Sie WhatsApp auf Ihrem Telefon
2. Öffnen Sie den Chat, den Sie exportieren möchten
3. Tippen Sie auf das Drei-Punkte-Menü (Android) oder den Chatnamen (iOS)
4. Wählen Sie **Mehr** oder **Chat-Info**
5. Wählen Sie **Chat exportieren**
6. Wählen Sie **Ohne Medien** (empfohlen für die Persönlichkeitsanalyse)
7. Senden Sie sich die Datei per E-Mail selbst oder speichern Sie sie im Cloud-Speicher

Der Export ist eine `.txt`-Datei mit Nachrichten in diesem Format:
```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Jane Smith: This is a reply
```

### Methode 2: Mehrere Exporte

Für eine bessere Persönlichkeitsanalyse exportieren Sie mehrere Konversationen:
- private Chats mit engen Freunden/Familie
- Gruppen-Chats, in denen Sie aktiv sind
- Arbeits-/berufliche Konversationen

Legen Sie alle exportierten `.txt`-Dateien in ein einzelnes Verzeichnis.

### Methode 3: Datenbank-Export (fortgeschritten)

Mit Tools wie [WhatsApp Viewer](https://github.com/andreas-mausch/WhatsAppViewer) oder ähnlichen:

1. Sichern Sie Ihre WhatsApp-Daten von Ihrem Telefon
2. Verwenden Sie das Tool, um Nachrichten ins JSON-Format zu extrahieren
3. Speichern Sie den Export für die Verwendung mit diesem Adapter

*Hinweis: Unterstützung für den Datenbank-Export ist für ein zukünftiges Update geplant.*

## Verwendung

### Grundlegende Verwendung – einzelner Chat-Export

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/WhatsApp Chat with John Doe.txt'
})

// Authenticate (loads and parses the export)
await adapter.authenticate()

// Fetch all messages with default options
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} messages`)
console.log(`Communication patterns:`, metadata.communicationPatterns)
```

### Erweiterte Verwendung – Verzeichnis mit mehreren Chats

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/whatsapp-exports/', // Directory with .txt files
})

await adapter.authenticate()

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of messages
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Get statistics
const stats = await adapter.getStatistics()
console.log(`Total messages: ${stats.totalMessages}`)
console.log(`My messages: ${stats.myMessages}`)
console.log(`Total chats: ${stats.totalChats}`)
```

### Kommunikationsmuster analysieren

```typescript
const { rawContent, metadata } = await adapter.extractRawText({
  limit: 1000
})

// Access personality-relevant patterns
const patterns = metadata.communicationPatterns

if (patterns) {
  console.log('Message frequency:', patterns.messageFrequency)
  console.log('Average message length:', patterns.avgMessageLength)
  console.log('Emoji usage:', patterns.emojiUsage)
  console.log('Most active hours:', patterns.activeHours)
}
```

### Mit bestimmten Daten arbeiten

```typescript
// Get all chats
const chats = await adapter.getChats()
console.log(`Found ${chats.length} conversations`)

// Get all contacts
const contacts = await adapter.getContacts()
console.log(`Interacted with ${contacts.length} contacts`)

// Get messages from a specific chat
const chatMessages = await adapter.getChatMessages('chat_abc123')
console.log(`Chat has ${chatMessages.length} messages`)

// Get only messages sent by you
const myMessages = await adapter.getMyMessages()
console.log(`You sent ${myMessages.length} messages`)
```

## Datenquellen

Der Adapter extrahiert Persönlichkeitssignale aus:

### 1. Nachrichteninhalt
- Textinhalt aller von Ihnen gesendeten Nachrichten
- Sprachmuster und Wortschatz
- emotionale Ausdrücke (Emojis, Ausrufezeichen)
- Frage-gegenüber-Aussage-Muster
- Verwendung von Abkürzungen und Slang

### 2. Zeitliche Muster
- Tageszeit, zu der Sie am aktivsten sind
- Wochentag-Präferenzen
- Nachrichtenfrequenz über die Zeit
- Antwortzeiten (im Gruppenkontext)

### 3. Kommunikationsstil
- durchschnittliche Nachrichtenlänge
- Emoji-Nutzungshäufigkeit und -typen
- Zeichensetzungsmuster
- Frageverhalten
- Antwort-/Weiterleitungsverhalten

### 4. Soziale Muster
- Anzahl aktiver Konversationen
- Gruppen- gegenüber Einzelchat-Quote
- Kommunikationsvolumen pro Kontakt
- Muster bei der Chat-Initiierung

### 5. Profilinformationen
- Statusnachrichten
- Über-mich-/Bio-Text
- Profilbild-Auswahl (nur Metadaten)

## Erkannte Persönlichkeitssignale

Der Adapter erfasst diese persönlichkeitsrelevanten Signale:

### Kommunikationsstil
- **Direktheit**: Verhältnis direkter Aussagen gegenüber Fragen
- **Expressivität**: Emoji-Nutzungshäufigkeit
- **Formalität**: Abkürzungsverwendung, Satzstruktur
- **Emotionaler Ton**: Ausrufezeichen, emotionale Wörter

### Zeitliche Muster
- **Chronotyp**: Morgen- oder Nachtmensch (basierend auf Nachrichtenzeiten)
- **Konsistenz**: regelmäßige Nachrichtenmuster gegenüber sporadischen
- **Reagibilität**: Nachrichtenantwortmuster

### Soziales Verhalten
- **Extraversion**: Anzahl der Konversationen, Nachrichtenvolumen
- **Gruppenorientierung**: Präferenz für Einzel- gegenüber Gruppen-Chats
- **Initiative**: Konversationen starten gegenüber antworten

### Inhaltsmuster
- **Themen**: aus verwendeten Wörtern und Phrasen
- **Selbstoffenbarung**: Teilen persönlicher Informationen
- **Unterstützung**: ermutigende Antworten, hilfreiche Nachrichten

## Unterstützung von Exportformaten

### Unterstützte Formate

| Format | Endung | Status | Hinweise |
|--------|-----------|--------|-------|
| E-Mail-Chat-Export | `.txt` | ✅ Unterstützt | primäre Methode |
| JSON-Datenbank-Export | `.json` | 🚧 Geplant | für v1.1 |
| Crypt12-Backup | `.db` | 🚧 Geplant | für v1.2 |
| whatsapp-web.js-Session | `.json` | 🚧 Geplant | für v2.0 |

### WhatsApp-Exportdateiformat

Der Adapter erwartet das Standardformat des WhatsApp-E-Mail-Exports:

```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Messages to this chat are now secured with end-to-end encryption.
[12/31/23, 9:43:00 AM] Jane Smith: This is a reply with an emoji 😀
[12/31/23, 9:44:30 AM] John Doe: Check this link! https://example.com
```

**Wichtige Merkmale:**
- Datumsformat: M/D/YY oder M/D/YYYY
- Zeitformat: H:MM:SS AM/PM
- Autorenname gefolgt von Doppelpunkt
- Systemnachrichten werden automatisch herausgefiltert

## Konfigurationsoptionen

### Authentifizierungstypen

```typescript
interface WhatsAppAuth {
  type: 'local-export' | 'session-file' | 'qr-code' | 'paired-device'
  exportPath?: string      // For local-export: path to file or directory
  sessionPath?: string     // For session-file: path to saved session
  phoneNumber?: string     // For qr-code/paired: phone to link
  clientId?: string        // Optional: session identifier
}
```

### Abruf-Optionen

```typescript
interface FetchOptions {
  limit?: number           // Max messages to fetch
  startDate?: Date         // Start of date range
  endDate?: Date           // End of date range
  includeReplies?: boolean // Include quoted/replied messages
}
```

## Ausgabeformat

### Struktur der Rohinhalte

Jede Nachricht wird konvertiert zu:

```typescript
{
  id: string              // Unique message ID
  type: 'message' | 'reply'
  text: string            // Message text content
  created_at: string      // ISO timestamp
  author: {
    id: string
    username: string
    name: string
  }
  metadata: {
    chatId: string
    isFromMe: boolean
    isQuoted: boolean
    isQuestion: boolean
    exclamationCount: number
    emojiCount: number
    emojis: string[]
    hourOfDay: number
    dayOfWeek: number
    messageLength: number
    wordCount: number
  }
}
```

### Adapter-Ausgabe

```typescript
interface WhatsAppAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    communicationPatterns?: {
      messageFrequency: {
        daily: number
        hourly: Record<number, number>
      }
      avgResponseTime: number
      avgMessageLength: number
      emojiUsage: number
      activeHours: Record<number, number>
    }
  }
}
```

## Fehlerbehandlung

```typescript
import { WhatsAppAdapterError } from '@idiomark/adapter-whatsapp'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof WhatsAppAdapterError) {
    switch (error.code) {
      case 'FILE_NOT_FOUND':
        console.error('Export file not found:', error.message)
        break
      case 'INVALID_EXPORT_FORMAT':
        console.error('Invalid WhatsApp export format')
        break
      case 'PARSE_ERROR':
        console.error('Failed to parse export:', error.details)
        break
      case 'AUTH_FAILED':
        console.error('Authentication failed')
        break
      case 'UNSUPPORTED_FORMAT':
        console.error('This format is not yet supported')
        break
    }
  }
}
```

## Beispiele

### Vollständige Persönlichkeitsextraktion

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractWhatsAppPersonality(exportPath: string) {
  const adapter = new WhatsAppAdapter({
    type: 'local-export',
    exportPath
  })

  await adapter.authenticate()

  // Get last 6 months of messages
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 2000
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: 'WhatsApp User',
      type: 'human',
      sources: ['whatsapp']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return {
    idiomark,
    communicationPatterns: metadata.communicationPatterns
  }
}
```

### Kommunikationsstile vergleichen

```typescript
async function compareCommunicationStyles(
  user1Path: string,
  user2Path: string
) {
  const [user1, user2] = await Promise.all([
    analyzeUser(user1Path),
    analyzeUser(user2)
  ])

  return {
    user1: {
      avgMessageLength: user1.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user1.metadata.communicationPatterns?.emojiUsage,
      activeHours: user1.metadata.communicationPatterns?.activeHours
    },
    user2: {
      avgMessageLength: user2.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user2.metadata.communicationPatterns?.emojiUsage,
      activeHours: user2.metadata.communicationPatterns?.activeHours
    }
  }
}

async function analyzeUser(path: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath: path })
  await adapter.authenticate()
  return adapter.extractRawText({ limit: 1000 })
}
```

### Chat-Aktivität über die Zeit analysieren

```typescript
async function analyzeActivityTrends(exportPath: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath })
  await adapter.authenticate()

  const stats = await adapter.getStatistics()
  const messages = await adapter.getMyMessages()

  // Group by hour of day
  const hourlyActivity = new Map<number, number>()
  for (const msg of messages) {
    const hour = new Date(msg.timestamp).getHours()
    hourlyActivity.set(hour, (hourlyActivity.get(hour) || 0) + 1)
  }

  // Find peak hours
  const sortedHours = Array.from(hourlyActivity.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return {
    totalMessages: stats.totalMessages,
    myMessages: stats.myMessages,
    dateRange: stats.dateRange,
    peakHours: sortedHours,
    hourlyDistribution: Object.fromEntries(hourlyActivity)
  }
}
```

## API-Referenz

### Methoden

| Methode | Beschreibung |
|--------|-------------|
| `authenticate()` | lädt und validiert die Exportdaten |
| `fetchData(options)` | ruft Nachrichten als RawContent ab |
| `normalize(raw)` | konvertiert zu NormalizedContent |
| `extractRawText(options)` | liefert Text + Kommunikationsmuster |
| `getChats()` | liefert Metadaten aller Konversationen |
| `getContacts()` | liefert alle Kontakte |
| `getChatMessages(chatId)` | liefert Nachrichten eines bestimmten Chats |
| `getMyMessages()` | liefert nur vom Nutzer gesendete Nachrichten |
| `getStatistics()` | liefert Gesamtstatistiken |
| `healthCheck()` | prüft den Adapter-Status |
| `reset()` | leert gecachte Daten |
| `dispose()` | gibt Ressourcen frei |

## Einschränkungen

1. **Kein Echtzeitzugriff**: funktioniert nur mit exportierten Daten, nicht mit Live-WhatsApp
2. **Manueller Export erforderlich**: der Nutzer muss Chats manuell exportieren
3. **Keine Medien**: Mediendateien werden nicht analysiert (nur Text)
4. **Eine Richtung**: derzeit werden nur VON Ihnen gesendete Nachrichten analysiert, nicht empfangene
5. **Antwortzeiten**: eine genaue Berechnung der Antwortzeiten erfordert aufeinanderfolgende Nachrichten
6. **Verschlüsselung**: Ende-zu-Ende-Verschlüsselung bedeutet keinen serverseitigen Zugriff

## Datenschutz & Sicherheit

- Die gesamte Verarbeitung erfolgt lokal auf Ihrem Rechner
- Es werden keine Daten an externe Server gesendet
- Exportdateien enthalten nur Ihre eigenen Nachrichten (Sie haben sie bereits mit Ihren Kontakten geteilt)
- Entfernen Sie ggf. sensible Informationen vor der Analyse
- Respektieren Sie die Privatsphäre anderer in Ihren Chats

## Roadmap

### v1.1 (geplant)
- Unterstützung des JSON-Datenbank-Exportformats
- Kontaktgruppierung und Beziehungsanalyse
- Integration der Sentiment-Analyse

### v1.2 (geplant)
- Unterstützung von Crypt12-Backup-Dateien
- Sprachenerkennung
- Themen-Clustering

### v2.0 (zukünftig)
- whatsapp-web.js-Integration für Live-Zugriff
- Echtzeit-Überwachung
- gruppenspezifische Analyse
- Bot-Erkennung

## Mitwirken

Beiträge sind willkommen! Interessante Bereiche:
- zusätzliche Parser für Exportformate
- verbesserte Algorithmen zur Mustererkennung
- sprachspezifische Analyseverbesserungen
- Leistungsoptimierungen für große Exporte

Richtlinien für Beiträge finden Sie im Haupt-Repository von Idiomark.

## Lizenz

BUSL 1.1

## Links

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [WhatsApp Export Guide](https://faq.whatsapp.com/general/how-to-save-and-export-your-chat-history/)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) (zukünftige Integration)

## Danksagungen

Dieser Adapter funktioniert mit dem standardmäßigen WhatsApp-E-Mail-Exportformat. WhatsApp ist eine Marke der WhatsApp Inc.
