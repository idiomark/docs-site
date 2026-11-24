---
title: Outlook
sidebar_label: Outlook
---

# @idiomark/adapter-outlook

Outlook-/Microsoft-365-Adapter für [Idiomark](https://github.com/your-repo/idiomark). Dieser Adapter ruft Daten aus Microsoft 365 über die Microsoft Graph API für die Persönlichkeitsanalyse ab.

## Funktionen

- **E-Mail-Analyse**: ruft gesendete, empfangene und Entwurfs-E-Mails mit vollem Inhalt und Metadaten ab
- **Kalender-Einblicke**: ruft Kalendertermine, Meetings und Verabredungen ab
- **Kontaktnetzwerk**: importiert Kontakte mit beruflichen und persönlichen Informationen
- **Aufgabenmanagement**: analysiert Outlook-Aufgaben und Microsoft-Todo-Elemente
- **Rich Metadata**: extrahiert Kategorien, Flags, Wichtigkeitsstufen und mehr

## Persönlichkeitssignale

Dieser Adapter extrahiert persönlichkeitsrelevante Daten aus:

### E-Mail-Schreibstil
- **Formalität**: Wortzahl, Satzstruktur und Zeichensetzungsmuster
- **Antwortmuster**: E-Mail-Frequenz, Antwortzeiten und Konversationsverhalten
- **Ton-Analyse**: Betreffzeilen, Begrüßungen und Grußformeln
- **Organisation**: Nutzung von Ordnern, Kategorien und Regeln

### Kalenderorganisation
- **Planungshorizont**: wie weit im Voraus Termine angesetzt werden
- **Zeitpräferenzen**: bevorzugte Meeting-Zeiten und -Tage
- **Meeting-Muster**: Frequenz von Einzel- gegenüber Gruppenmeetings
- **Pünktlichkeit**: Meeting-Teilnahme und Antwortmuster

### Aufgabenmanagement
- **Abschlussquote**: Verhältnis abgeschlossener zu aktiven Aufgaben
- **Prioritätenbehandlung**: Verteilung von Aufgaben mit hoher/mittlerer/niedriger Priorität
- **Durchhaltevermögen**: Aufgabenenwicklung und Überfälligkeitsmuster
- **Organisationsstil**: Nutzung von Kategorien und Erinnerungen

### Kommunikationspräferenzen
- **Direktheit**: E-Mail-Länge und -Komplexität
- **Netzwerkgröße**: Kontaktzahl und -verteilung
- **Beruflich vs. privat**: Balance von Arbeits- und persönlichen Kontakten
- **Reagibilität**: durchschnittliche Antwortzeiten

## Installation

```bash
npm install @idiomark/adapter-outlook
# or
pnpm add @idiomark/adapter-outlook
# or
yarn add @idiomark/adapter-outlook
```

## Authentifizierung

Dieser Adapter verwendet OAuth-2.0-Access-Tokens für die Authentifizierung mit der Microsoft Graph API.

### Einen Access-Token erhalten

1. **Registrieren Sie Ihre Anwendung** im [Azure-Portal](https://portal.azure.com/)
   - Navigieren Sie zu Azure Active Directory > App registrations
   - Erstellen Sie eine neue Registrierung
   - Notieren Sie sich die Application (client) ID

2. **API-Berechtigungen konfigurieren**:
   - Microsoft-Graph-Berechtigungen hinzufügen
   - Delegierte Berechtigungen (für Nutzerdaten):
     - `Mail.Read`
     - `Mail.ReadWrite`
     - `Calendar.Read`
     - `Contacts.Read`
     - `Tasks.Read`
     - `Tasks.ReadWrite`
   - Oder Anwendungsberechtigungen für Service-to-Service

3. **Access-Token beziehen** mit Ihrem bevorzugten OAuth-Flow:
   - Authorization Code Flow (empfohlen für Web-Apps)
   - Client Credentials Flow (für Hintergrunddienste)
   - Device Code Flow (für CLI-Tools)

### Den Adapter verwenden

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: 'your-oauth2-access-token',
  userId: 'optional-user-id',  // Will be fetched automatically
  tenantId: 'optional-tenant-id'  // For multi-tenant scenarios
})

// Authenticate
const isAuthenticated = await adapter.authenticate()

if (!isAuthenticated) {
  console.error('Authentication failed')
}
```

## Verwendung

### Grundlegende Verwendung

```typescript
import { OutlookAdapter, type OutlookFetchOptions } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: process.env.MICROSOFT_ACCESS_TOKEN!
})

// Fetch data with default options
const data = await adapter.fetchData({
  limit: 200,
  includeReplies: true
})

// Extract raw text with personality insights
const result = await adapter.extractRawText({
  limit: 200,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeSentEmails: true,
  includeReceivedEmails: true,
  includeCalendar: true,
  includeContacts: true,
  includeTasks: true,
  includeTodo: true
})

console.log(result.metadata.personalityInsights)
```

### Erweiterte Optionen

```typescript
const options: OutlookFetchOptions = {
  // General options
  limit: 500,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,

  // Outlook-specific options
  includeSentEmails: true,      // Fetch sent emails
  includeReceivedEmails: true,   // Fetch received emails
  includeCalendar: true,         // Fetch calendar events
  includeContacts: true,         // Fetch contacts
  includeTasks: true,            // Fetch Outlook tasks
  includeTodo: true,             // Fetch Microsoft Todo items
  includeDrafts: false,          // Include draft emails
  folderNames: [],               // Specific mail folders
  categories: []                 // Filter by categories
}

const data = await adapter.fetchData(options)
```

### Individueller Datenabruf

Sie können auch bestimmte Datentypen abrufen:

```typescript
// Fetch only sent emails
const sentEmails = await adapter.fetchSentEmails({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch calendar events
const events = await adapter.fetchEvents({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch contacts
const contacts = await adapter.fetchContacts({
  limit: 200
})

// Fetch tasks
const tasks = await adapter.fetchTasks({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch inbox rules (organizational patterns)
const rules = await adapter.fetchInboxRules()

// Fetch categories (how user organizes information)
const categories = await adapter.fetchCategories()
```

### Health Check

```typescript
const health = await adapter.healthCheck()
console.log(health)
// { healthy: true, latency: 245 }
```

### Metriken abrufen

```typescript
const metrics = adapter.getMetrics()
console.log(metrics)
// {
//   requests: 45,
//   cacheHits: 1,
//   cacheMisses: 0,
//   retries: 0,
//   errors: 0,
//   avgLatency: 0
// }
```

## Zurückgegebene Daten

Jedes Datenelement enthält:

- **id**: eindeutige Kennung
- **type**: Inhaltstyp (email, event, contact, task, todo)
- **text**: Textinhalt für die Analyse
- **created_at**: Erstellungszeitstempel
- **author**: Autoreninformationen
- **metrics**: Engagement-Metriken (wenn verfügbar)
- **metadata**: plattformspezifische Metadaten

### E-Mail-Metadaten

```typescript
{
  subject: string
  importance: 'low' | 'normal' | 'high'
  isRead: boolean
  isDraft: boolean
  hasAttachments: boolean
  from: string
  sender: string
  toRecipients: string
  ccRecipients: string
  bccRecipients: string
  sentDateTime: string
  receivedDateTime: string
  conversationId: string
  webLink: string
  wordCount: number
  sentenceCount: number
}
```

### Termin-Metadaten

```typescript
{
  subject: string
  location: string
  isAllDay: boolean
  showAs: string
  importance: string
  start: string
  end: string
  duration: number  // minutes
  attendeeCount: number
  attendees: string
  isOrganizer: boolean
  responseRequested: boolean
  recurrence: string
  webLink: string
  onlineMeetingUrl: string
}
```

### Aufgaben-Metadaten

```typescript
{
  title: string
  status: 'notStarted' | 'inProgress' | 'completed' | 'waitingOnOthers' | 'deferred'
  importance: string
  dueDateTime: string
  startDateTime: string
  completedDateTime: string
  hasAttachments: boolean
  isReminderOn: boolean
  recurrence: string
}
```

## Persönlichkeits­einblicke

Der Adapter berechnet automatisch Persönlichkeits­einblicke:

```typescript
{
  emailStyle: {
    avgWordCount: 45,
    avgSentenceCount: 3,
    formalityScore: 0.7,
    responsePattern: 'frequent'  // 'frequent' | 'moderate' | 'selective'
  },
  calendarOrganization: {
    avgMeetingsPerDay: 3.2,
    preferredMeetingTimes: ['9:00', '10:00', '14:00'],
    planningHorizon: 'long-term'  // 'long-term' | 'medium-term' | 'short-term'
  },
  taskManagement: {
    completionRate: 85,
    priorityPattern: 'balanced',
    organizationalStyle: 'highly-organized'
  },
  communicationPreferences: {
    directness: 0.6,
    emailFrequency: 'moderate',
    contactNetworkSize: 234
  }
}
```

## Ratenbegrenzung

Die Microsoft Graph API hat großzügige Rate Limits:
- **Delegierte Berechtigungen**: 20.000 Anfragen pro 10 Minuten
- **Anwendungsberechtigungen**: 10.000 Anfragen pro 10 Minuten

Dieser Adapter behandelt die Ratenbegrenzung automatisch mit:
- Anfrage-Drosselung bei Annäherung an die Limits
- automatischer Wiederholung mit exponentiellem Backoff
- ordnungsgemäßer Behandlung von 429-Antworten (Too Many Requests)

## Fehlerbehandlung

```typescript
try {
  const data = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    // Handle auth errors
  } else if (error.message.includes('rate limit')) {
    // The adapter handles this automatically
  } else {
    console.error('Error:', error)
  }
}
```

## API-Referenz

### `OutlookAdapter`

#### Konstruktor

```typescript
constructor(auth: OutlookAuth)
```

#### Methoden

- **`authenticate(): Promise<boolean>`** – authentifiziert mit der Microsoft Graph API
- **`fetchData(options): Promise<RawContent[]>`** – ruft alle Daten ab
- **`normalize(raw): NormalizedContent`** – normalisiert Inhalte in das Standardformat
- **`extractRawText(options): Promise<OutlookAdapterOutput>`** – extrahiert Text mit Persönlichkeits­einblicken
- **`fetchUserProfile(): Promise<OutlookUser | null>`** – ruft das Nutzerprofil ab
- **`fetchSentEmails(options): Promise<OutlookMessage[]>`** – ruft gesendete E-Mails ab
- **`fetchReceivedEmails(options): Promise<OutlookMessage[]>`** – ruft empfangene E-Mails ab
- **`fetchDrafts(options): Promise<OutlookMessage[]>`** – ruft Entwurfs-E-Mails ab
- **`fetchEvents(options): Promise<OutlookEvent[]>`** – ruft Kalendertermine ab
- **`fetchContacts(options): Promise<OutlookContact[]>`** – ruft Kontakte ab
- **`fetchTasks(options): Promise<OutlookTask[]>`** – ruft Aufgaben ab
- **`fetchTodoTasks(options): Promise<OutlookTodoTask[]>`** – ruft Todo-Elemente ab
- **`fetchInboxRules(): Promise<OutlookRule[]>`** – ruft Posteingangsregeln ab
- **`fetchCategories(): Promise<OutlookCategory[]>`** – ruft Kategorien ab
- **`healthCheck(): Promise<object>`** – prüft die Adapter-Gesundheit
- **`getMetrics(): object`** – liefert Nutzungsmetriken
- **`reset(): Promise<void>`** – setzt gecachte Daten zurück
- **`dispose(): Promise<void>`** – gibt Ressourcen frei

## Typdefinitionen

```typescript
interface OutlookAuth {
  accessToken: string
  userId?: string
  tenantId?: string
}

interface OutlookFetchOptions extends FetchOptions {
  includeSentEmails?: boolean
  includeReceivedEmails?: boolean
  includeCalendar?: boolean
  includeContacts?: boolean
  includeTasks?: boolean
  includeTodo?: boolean
  includeDrafts?: boolean
  folderNames?: string[]
  categories?: string[]
}

interface OutlookAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    personalityInsights?: PersonalityInsights
  }
}
```

## Beispiele

### Beispiel 1: E-Mail-Schreibstil analysieren

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({ accessToken: token })
await adapter.authenticate()

// Fetch only sent emails for writing style analysis
const emails = await adapter.fetchSentEmails({ limit: 200 })

// Calculate writing metrics
const totalWords = emails.reduce((sum, email) => {
  const text = email.body?.content || ''
  return sum + text.split(/\s+/).length
}, 0)

const avgWordsPerEmail = totalWords / emails.length
console.log(`Average: ${avgWordsPerEmail} words per email`)
```

### Beispiel 2: Kalenderorganisation analysieren

```typescript
// Fetch calendar events for the past year
const events = await adapter.fetchEvents({
  limit: 100,
  startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  endDate: new Date()
})

// Analyze meeting patterns
const hourCounts: Record<number, number> = {}
events.forEach(event => {
  if (event.start?.dateTime) {
    const hour = new Date(event.start.dateTime).getHours()
    hourCounts[hour] = (hourCounts[hour] || 0) + 1
  }
})

console.log('Meeting frequency by hour:', hourCounts)
```

### Beispiel 3: Aufgabenabschlussquote

```typescript
// Fetch tasks
const tasks = await adapter.fetchTasks({ limit: 100 })

// Calculate completion rate
const completed = tasks.filter(t => t.status === 'completed').length
const rate = (completed / tasks.length) * 100

console.log(`Task completion rate: ${rate.toFixed(1)}%`)
```

## Microsoft-Graph-API-Dokumentation

- [Microsoft Graph API Overview](https://docs.microsoft.com/graph/overview)
- [Mail API](https://docs.microsoft.com/graph/api/resources/mail-api-overview)
- [Calendar API](https://docs.microsoft.com/graph/api/resources/calendar-api-overview)
- [Contacts API](https://docs.microsoft.com/graph/api/resources/contacts-api)
- [Tasks API](https://docs.microsoft.com/graph/api/resources/task-api-overview)
- [Authentication](https://docs.microsoft.com/graph/auth/auth-concepts)

## Lizenz

BUSL 1.1

## Mitwirken

Beiträge sind willkommen! Bitte lesen Sie unsere Contributing-Richtlinien, bevor Sie PRs einreichen.

## Support

Für Probleme und Fragen:
- GitHub Issues: [Issue erstellen](https://github.com/your-repo/idiomark/issues)
- Dokumentation: [Idiomark-Dokumentation](https://docs.idiomark.org)
