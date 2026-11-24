---
title: Signal
sidebar_label: Signal
---

# Signal-Adapter für Idiomark

Ein Idiomark-Adapter (Personality Capture Protocol) zum Extrahieren von Persönlichkeitssignalen aus der lokalen SQLite-Datenbank von Signal Desktop.

## Überblick

Signal stellt keine öffentliche API bereit, daher liest dieser Adapter direkt aus der lokalen SQLite-Datenbank, die Signal Desktop verwendet. Dies ermöglicht eine umfassende Persönlichkeitsanalyse auf Grundlage von:

- Nachrichteninhalten und zeitlichen Mustern
- Kommunikationsstil und Nachrichtenlänge
- Reaktionen und Antwortmustern
- Zitat-/Antwortverhalten
- Dynamik von Gruppen- gegenüber Direktnachrichten
- Bearbeitungsverhalten und Nachrichtenüberarbeitung
- Emoji-Nutzungsmustern

## Voraussetzungen

### Signal-Desktop-Installation

Sie müssen [Signal Desktop](https://signal.org/download/) installiert und mit Ihrem Signal-Konto synchronisiert haben. Der Adapter liest aus der lokalen Datenbankdatei, die Signal Desktop erstellt.

### Speicherort der Datenbank

Signal Desktop speichert seine SQLite-Datenbank an folgenden Orten:

| Plattform | Pfad |
|----------|------|
| **Windows** | `%AppData%\Signal\sql\db.sqlite` |
| **macOS** | `~/Library/Application Support/Signal/sql/db.sqlite` |
| **Linux** | `~/.config/Signal/sql/db/db.sqlite` |

## Installation

```bash
npm install @idiomark/adapter-signal
# or
pnpm add @idiomark/adapter-signal
# or
yarn add @idiomark/adapter-signal
```

### Abhängigkeiten

Dieser Adapter verwendet `better-sqlite3` für den Datenbankzugriff, was eine native Kompilierung erfordert. Ggf. müssen Sie Build-Tools installieren:

```bash
# Windows
npm install -g windows-build-tools

# macOS
xcode-select --install

# Linux
sudo apt-get install build-essential
```

## Verwendung

### Grundlegende Verwendung

```typescript
import { SignalAdapter, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Find the default Signal database path
const dbPath = findSignalDatabasePath()

if (!dbPath) {
  console.error('Signal database not found. Please ensure Signal Desktop is installed.')
  process.exit(1)
}

// Create adapter instance
const adapter = new SignalAdapter({
  databasePath: dbPath,
  phoneNumber: '+1234567890' // Optional: your phone number
})

// Authenticate (validates database file)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Failed to authenticate with Signal database')
  process.exit(1)
}

// Fetch messages and conversations
const content = await adapter.fetchData({
  includeDirectMessages: true,
  includeGroupMessages: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  maxMessagesPerConversation: 100
})

// Normalize content for Idiomark analysis
const normalized = content.map(c => adapter.normalize(c))

// Extract personality signals
const signals = adapter.extractPersonalitySignals(content)
console.log('Personality signals:', signals)

// Get structured output
const output = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log('Sample size:', output.metadata.sampleSize)
console.log('Messages:', output.metadata.statistics.messages)

// Clean up
await adapter.dispose()
```

### Komfortfunktion verwenden

```typescript
import { fetchSignalMessages, findSignalDatabasePath } from '@idiomark/adapter-signal'

const dbPath = findSignalDatabasePath()

if (dbPath) {
  const output = await fetchSignalMessages(dbPath, {
    includeDirectMessages: true,
    includeGroupMessages: false,
    startDate: new Date('2024-01-01'),
    endDate: new Date(),
    minMessageLength: 10
  })

  console.log('Raw content:', output.rawContent)
  console.log('Statistics:', output.metadata.statistics)
}
```

### Datenbankinformationen abrufen

```typescript
import { getSignalDatabaseInfo, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Auto-detect database
const dbPath = findSignalDatabasePath()

// Get database info
const info = getSignalDatabaseInfo(dbPath)

console.log('Database path:', info.path)
console.log('Database exists:', info.exists)
console.log('Database size:', info.size, 'bytes')
console.log('Message count:', info.messageCount)
console.log('Conversation count:', info.conversationCount)
```

## Abruf-Optionen

```typescript
interface SignalFetchOptions {
  // Include direct messages (1-on-1 conversations)
  includeDirectMessages?: boolean  // default: true

  // Include group conversations
  includeGroupMessages?: boolean   // default: true

  // Include story replies
  includeStories?: boolean         // default: false

  // Include reactions in the data
  includeReactions?: boolean        // default: true

  // Include attachment metadata
  includeAttachments?: boolean      // default: true

  // Include quote/reply information
  includeQuotes?: boolean           // default: true

  // Include message edits
  includeEdits?: boolean            // default: true

  // Maximum messages per conversation
  maxMessagesPerConversation?: number  // default: 1000

  // Filter by conversation IDs
  conversationIds?: string[]

  // Filter by date range
  startDate?: Date
  endDate?: Date

  // Minimum message length (to filter out noise)
  minMessageLength?: number         // default: 1

  // Include expired/disappeared messages
  includeExpiredMessages?: boolean  // default: false
}
```

## Ausgabestruktur

```typescript
interface SignalAdapterOutput {
  rawContent: string[]              // Array of message texts
  metadata: {
    sampleSize: number              // Total content items
    timeframe: {
      from: string                  // ISO date string
      to: string                    // ISO date string
    }
    sources: string[]               // ['signal']
    statistics: {
      messages: {
        totalMessages: number
        incomingMessages: number
        outgoingMessages: number
        editedMessages: number
        messagesWithReactions: number
        messagesWithAttachments: number
        messagesWithQuotes: number
        directMessages: number
        groupMessages: number
        averageMessageLength: number
        mostActiveConversations: Array<{
          conversationId: string
          name?: string
          messageCount: number
        }>
        hourlyDistribution: Array<{
          hour: number
          count: number
        }>
        dailyDistribution: Array<{
          day: number
          count: number
        }>
      }
      conversations: {
        totalConversations: number
        directConversations: number
        groupConversations: number
        activeConversations: number
        archivedConversations: number
        pinnedConversations: number
        totalUnreadMessages: number
      }
    }
  }
}
```

## Extrahierte Persönlichkeitssignale

Der Adapter extrahiert folgende Persönlichkeitssignale:

### Stimme
- **Emoji-Nutzung**: Häufigkeit und Typen verwendeter Emojis
- **Häufige Phrasen**: wiederholte 2–3-Wort-Phrasen
- **Nachrichtenmuster**: Länge, Zeitpunkt und Struktur

### Kommunikationsstil
- **Nachrichtenanzahl**: insgesamt gesendete/empfangene Nachrichten
- **Antwortverhalten**: Häufigkeit von Zitaten/Antworten
- **Bearbeitungshäufigkeit**: wie oft Nachrichten überarbeitet werden
- **Reaktionsmuster**: Vergeben und Empfangen von Reaktionen

### Interessen & soziale Dynamik
- **Themen**: häufige Diskussionsthemen
- **Kontakte**: am häufigsten kontaktierte Personen
- **Aktivitätsmuster**: wann die Person am aktivsten ist

## Fehlerbehandlung

```typescript
import {
  SignalAdapterError,
  SignalDatabaseError,
  SignalAuthError,
  SignalConfigError
} from '@idiomark/adapter-signal'

try {
  const adapter = new SignalAdapter({ databasePath: '/path/to/db.sqlite' })
  await adapter.authenticate()
} catch (error) {
  if (error instanceof SignalAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof SignalDatabaseError) {
    console.error('Database error:', error.message, error.details)
  } else if (error instanceof SignalConfigError) {
    console.error('Configuration error:', error.message)
  } else {
    console.error('Unknown error:', error)
  }
}
```

## PlatformAdapter-Implementierung

Dieser Adapter implementiert das vollständige `PlatformAdapter`-Interface:

- **authenticate()**: prüft, ob die Datenbankdatei existiert und zugänglich ist
- **fetchData(options)**: ruft Nachrichten, Konversationen und Profildaten ab
- **normalize(raw)**: konvertiert rohe Signal-Inhalte ins Idiomark-Format
- **healthCheck()**: prüft die Datenbankkonnektivität
- **reset()**: leert den Cache und öffnet die Verbindung neu
- **dispose()**: schließt die Datenbankverbindung
- **getMetrics()**: liefert Adapter-Statistiken

## Datenschutz­aspekte

**Wichtig**: Dieser Adapter liest persönliche Kommunikationsdaten aus Ihrer lokalen Signal-Datenbank. Beachten Sie:

1. **Sensible Inhalte**: Nachrichten können persönliche, private oder sensible Informationen enthalten
2. **Kontaktinformationen**: Telefonnummern und Namen Ihrer Kontakte sind zugänglich
3. **Medien-Metadaten**: Informationen zu geteilten Medien sind enthalten
4. **Datenbanksperre**: Signal Desktop muss ggf. während des Lesens geschlossen sein

### Empfehlungen

- Analysieren Sie nur Daten, auf deren Zugriff Sie berechtigt sind
- Bedenken Sie die ethischen Implikationen der Persönlichkeitsanalyse
- Speichern Sie generierte Idiomark-Dateien sicher
- Teilen Sie rohe Nachrichteninhalte nicht ohne Einwilligung

## Fehlerbehebung

### Datenbank nicht gefunden

```
Error: Signal database not found at /path/to/db.sqlite
```

**Lösung**: Stellen Sie sicher, dass Signal Desktop installiert ist und mindestens einmal verwendet wurde. Prüfen Sie, ob der Datenbankpfad für Ihre Plattform korrekt ist.

### Datenbank gesperrt

```
Error: Database is locked
```

**Lösung**: Schließen Sie Signal Desktop, bevor Sie den Adapter ausführen, oder erstellen Sie eine Kopie der Datenbankdatei zum Lesen.

### Build-Fehler beim nativen Modul

```
Error: Cannot find module 'better-sqlite3'
```

**Lösung**: Bauen Sie die nativen Abhängigkeiten neu:

```bash
npm rebuild better-sqlite3
```

### Keine Nachrichten gefunden

Wenn keine Nachrichten zurückgegeben werden, prüfen Sie:
1. ob die Datenbankdatei von der richtigen Signal-Desktop-Installation stammt
2. ob Ihr Signal-Konto Nachrichten hat (neue Installationen können leer sein)
3. ob die Datumsbereichsfilter tatsächliche Nachrichtendaten einschließen

## Lizenz

BUSL 1.1 – Details finden Sie in der LICENSE-Datei

## Mitwirken

Beiträge sind willkommen! Bitte lesen Sie die Contributing-Richtlinien, bevor Sie PRs einreichen.

## Verwandte Pakete

- [@idiomark/core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core) – Idiomark-Kernprotokoll-Typen und -Utilities
- [@idiomark/cli](https://github.com/idiomark/idiomarkengine/tree/main/packages/cli) – CLI-Tool für die Idiomark-Extraktion

## Support

Für Probleme, Fragen oder Beiträge besuchen Sie das [Idiomark-Repository](https://github.com/idiomark/idiomarkengine).
