---
title: Outlook
sidebar_label: Outlook
---

# @idiomark/adapter-outlook

Adaptateur Outlook/Microsoft 365 pour [Idiomark](https://github.com/your-repo/idiomark). Cet adaptateur récupère les données de Microsoft 365 via l'API Microsoft Graph à des fins d'analyse de personnalité.

## Fonctionnalités

- **Email Analysis** : récupération des e-mails envoyés, reçus et brouillons avec contenu complet et métadonnées
- **Calendar Insights** : récupération des événements d'agenda, réunions et rendez-vous
- **Contact Network** : import des contacts avec informations professionnelles et personnelles
- **Task Management** : analyse des tâches Outlook et des éléments Microsoft Todo
- **Rich Metadata** : extraction des catégories, indicateurs, niveaux d'importance, etc.

## Signaux de personnalité

Cet adaptateur extrait les données pertinentes pour la personnalité depuis :

### Style d'écriture des e-mails
- **Formality** : nombre de mots, structure des phrases et schémas de ponctuation
- **Response Patterns** : fréquence des e-mails, délais de réponse, comportement de fil
- **Tone Analysis** : objets, salutations et signatures
- **Organization** : usage des dossiers, catégories et règles

### Organisation de l'agenda
- **Planning Horizon** : anticipation de la planification des événements
- **Time Preferences** : horaires et jours de réunion préférés
- **Meeting Patterns** : fréquence des réunions individuelles vs de groupe
- **Punctuality** : assiduité aux réunions et schémas de réponse

### Gestion des tâches
- **Completion Rate** : ratio de tâches terminées vs actives
- **Priority Handling** : répartition des tâches haute/moyenne/basse priorité
- **Follow-through** : ancienneté des tâches et schémas de retard
- **Organizational Style** : usage des catégories et rappels

### Préférences de communication
- **Directness** : longueur et complexité des e-mails
- **Network Size** : nombre et répartition des contacts
- **Professional vs. Personal** : équilibre entre connexions professionnelles et personnelles
- **Responsiveness** : délais de réponse moyens

## Installation

```bash
npm install @idiomark/adapter-outlook
# or
pnpm add @idiomark/adapter-outlook
# or
yarn add @idiomark/adapter-outlook
```

## Authentification

Cet adaptateur utilise des jetons d'accès OAuth 2.0 pour l'authentification avec l'API Microsoft Graph.

### Obtenir un jeton d'accès

1. **Enregistrez votre application** sur le [portail Azure](https://portal.azure.com/)
   - Allez dans Azure Active Directory &gt; App registrations
   - Créez une nouvelle inscription
   - Notez l'Application (client) ID

2. **Configurez les permissions API** :
   - Ajoutez les permissions Microsoft Graph
   - Permissions déléguées (pour les données utilisateur) :
     - `Mail.Read`
     - `Mail.ReadWrite`
     - `Calendar.Read`
     - `Contacts.Read`
     - `Tasks.Read`
     - `Tasks.ReadWrite`
   - Ou permissions d'application pour les scénarios service à service

3. **Obtenez un jeton d'accès** via le flux OAuth de votre choix :
   - Authorization Code Flow (recommandé pour les applications web)
   - Client Credentials Flow (pour les services en arrière-plan)
   - Device Code Flow (pour les outils CLI)

### Utilisation de l'adaptateur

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

## Utilisation

### Utilisation de base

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

### Options avancées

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

### Récupération de données individuelles

Vous pouvez également récupérer des types de données spécifiques :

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

### Vérification de santé

```typescript
const health = await adapter.healthCheck()
console.log(health)
// { healthy: true, latency: 245 }
```

### Obtention des métriques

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

## Données renvoyées

Chaque élément de données inclut :

- **id** : identifiant unique
- **type`** : type de contenu (email, event, contact, task, todo)
- **text** : contenu textuel pour l'analyse
- **created_at** : horodatage de création
- **author** : informations sur l'auteur
- **metrics** : métriques d'engagement (lorsque disponibles)
- **metadata** : métadonnées spécifiques à la plateforme

### Métadonnées d'e-mail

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

### Métadonnées d'événement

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

### Métadonnées de tâche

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

## Insights de personnalité

L'adaptateur calcule automatiquement des insights de personnalité :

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

## Limitation de débit

L'API Microsoft Graph dispose de limites de débit généreuses :
- **Permissions déléguées** : 20 000 requêtes par 10 minutes
- **Permissions d'application** : 10 000 requêtes par 10 minutes

Cet adaptateur gère automatiquement la limitation de débit avec :
- throttling des requêtes à l'approche des limites
- nouvelle tentative automatique avec backoff exponentiel
- gestion appropriée des réponses 429 (Too Many Requests)

## Gestion des erreurs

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

## Référence API

### `OutlookAdapter`

#### Constructeur

```typescript
constructor(auth: OutlookAuth)
```

#### Méthodes

- **`authenticate(): Promise<boolean>`** - S'authentifie auprès de l'API Microsoft Graph
- **`fetchData(options): Promise<RawContent[]>`** - Récupère toutes les données
- **`normalize(raw): NormalizedContent`** - Normalise le contenu au format standard
- **`extractRawText(options): Promise<OutlookAdapterOutput>`** - Extrait le texte avec insights de personnalité
- **`fetchUserProfile(): Promise<OutlookUser | null>`** - Récupère le profil utilisateur
- **`fetchSentEmails(options): Promise<OutlookMessage[]>`** - Récupère les e-mails envoyés
- **`fetchReceivedEmails(options): Promise<OutlookMessage[]>`** - Récupère les e-mails reçus
- **`fetchDrafts(options): Promise<OutlookMessage[]>`** - Récupère les brouillons
- **`fetchEvents(options): Promise<OutlookEvent[]>`** - Récupère les événements d'agenda
- **`fetchContacts(options): Promise<OutlookContact[]>`** - Récupère les contacts
- **`fetchTasks(options): Promise<OutlookTask[]>`** - Récupère les tâches
- **`fetchTodoTasks(options): Promise<OutlookTodoTask[]>`** - Récupère les éléments todo
- **`fetchInboxRules(): Promise<OutlookRule[]>`** - Récupère les règles de boîte de réception
- **`fetchCategories(): Promise<OutlookCategory[]>`** - Récupère les catégories
- **`healthCheck(): Promise<object>`** - Vérifie la santé de l'adaptateur
- **`getMetrics(): object`** - Obtient les métriques d'usage
- **`reset(): Promise<void>`** - Réinitialise les données en cache
- **`dispose(): Promise<void>`** - Libère les ressources

## Définitions de types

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

## Exemples

### Exemple 1 : analyser le style d'écriture des e-mails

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

### Exemple 2 : analyse de l'organisation de l'agenda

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

### Exemple 3 : taux d'achèvement des tâches

```typescript
// Fetch tasks
const tasks = await adapter.fetchTasks({ limit: 100 })

// Calculate completion rate
const completed = tasks.filter(t => t.status === 'completed').length
const rate = (completed / tasks.length) * 100

console.log(`Task completion rate: ${rate.toFixed(1)}%`)
```

## Documentation de l'API Microsoft Graph

- [Vue d'ensemble de l'API Microsoft Graph](https://docs.microsoft.com/graph/overview)
- [API Mail](https://docs.microsoft.com/graph/api/resources/mail-api-overview)
- [API Calendar](https://docs.microsoft.com/graph/api/resources/calendar-api-overview)
- [API Contacts](https://docs.microsoft.com/graph/api/resources/contacts-api)
- [API Tasks](https://docs.microsoft.com/graph/api/resources/task-api-overview)
- [Authentification](https://docs.microsoft.com/graph/auth/auth-concepts)

## Licence

BUSL 1.1

## Contribution

Les contributions sont les bienvenues ! Veuillez lire nos guidelines de contribution avant de soumettre des PRs.

## Support

Pour les problèmes et questions :
- GitHub Issues : [Créer une issue](https://github.com/your-repo/idiomark/issues)
- Documentation : [Docs Idiomark](https://docs.idiomark.org)
