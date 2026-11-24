---
title: Gmail
sidebar_label: Gmail
---

# @idiomark/adapter-gmail

Adaptateur Gmail pour Idiomark. Cet adaptateur extrait les communications par e-mail, fils de discussion, brouillons et schémas d'organisation des comptes Gmail à des fins d'analyse de personnalité.

## Fonctionnalités

- **Email Extraction** : récupération des e-mails envoyés, reçus et brouillons
- **Thread Analysis** : analyse des fils de discussion pour les schémas de conversation
- **Label Organization** : extraction des labels définis par l'utilisateur pour l'analyse des préférences d'organisation
- **Personality Signals** : détection des schémas de communication, du style d'écriture et des préférences d'interaction
- **OAuth2 Authentication** : authentification sécurisée avec l'API Gmail
- **Rate Limiting** : respect de la limite de 250 unités de quota par jour de Gmail

## Installation

```bash
pnpm install @idiomark/adapter-gmail
```

## Authentification

Cet adaptateur nécessite un jeton d'accès OAuth2 Gmail. Vous devrez :

1. Créer un projet dans la [Google Cloud Console](https://console.cloud.google.com/)
2. Activer l'API Gmail
3. Créer des identifiants OAuth 2.0
4. Obtenir un jeton d'accès

### Configuration d'OAuth2

Suivez le [guide d'authentification de l'API Gmail](https://developers.google.com/gmail/api/quickstart/nodejs) pour configurer l'authentification OAuth2.

## Utilisation

### Utilisation de base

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

### Utilisation avancée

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

### Analyse du contenu des messages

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

## Référence API

### GmailAdapter

#### Constructeur

```typescript
constructor(auth: GmailAuth)
```

**Paramètres :**
- `auth.accessToken` : jeton d'accès OAuth2 pour l'API Gmail
- `auth.userId` : ID utilisateur (défaut : `'me'` pour l'utilisateur authentifié)

#### Méthodes

##### `authenticate()`

S'authentifie auprès de Gmail et récupère le profil utilisateur.

```typescript
async authenticate(): Promise<boolean>
```

**Renvoie :** `true` si l'authentification a réussi, `false` sinon

##### `fetchData(options)`

Récupère toutes les données pertinentes pour l'analyse de personnalité.

```typescript
async fetchData(options: FetchOptions): Promise<RawContent[]>
```

**Paramètres :**
- `options.limit` : nombre maximal d'éléments à récupérer (défaut : 100)
- `options.startDate` : date de début pour le filtrage des messages
- `options.endDate` : date de fin pour le filtrage des messages
- `options.includeReplies` : inclure ou non les messages reçus (défaut : true)

**Renvoie :** tableau d'éléments de contenu brut

##### `fetchMessages(options)`

Récupère les messages avec une requête optionnelle.

```typescript
async fetchMessages(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailMessage[]>
```

**Exemples de requêtes :**
- `in:sent` - Messages du dossier Envoyés
- `in:inbox` - Messages de la boîte de réception
- `is:unread` - Messages non lus
- `has:attachment` - Messages avec pièces jointes
- `from:example@gmail.com` - Messages d'un expéditeur spécifique
- `subject:important` - Messages avec un objet spécifique

##### `fetchThreads(options)`

Récupère les fils de discussion pour l'analyse de conversation.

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

Récupère les brouillons d'e-mails.

```typescript
async fetchDrafts(options: {
  limit?: number
}): Promise<GmailDraft[]>
```

##### `fetchLabels()`

Récupère tous les labels définis par l'utilisateur.

```typescript
async fetchLabels(): Promise<GmailLabel[]>
```

##### `parseMessageContent(message)`

Analyse un message Gmail pour en extraire le contenu structuré.

```typescript
parseMessageContent(message: GmailMessage): GmailParsedContent | null
```

**Renvoie :** le contenu analysé, incluant :
- `from` : adresse e-mail de l'expéditeur
- `to` : adresses e-mail des destinataires
- `cc` : destinataires en copie
- `bcc` : destinataires en copie cachée
- `subject` : objet de l'e-mail
- `bodyPlain` : corps en texte brut
- `bodyHtml` : corps HTML
- `date` : date d'envoi
- `signature` : signature détectée
- `attachments` : informations sur les pièces jointes

##### `extractPersonalitySignals(messages, threads)`

Extrait les signaux de personnalité du contenu Gmail.

```typescript
extractPersonalitySignals(
  messages: GmailMessage[],
  threads: GmailThread[]
): GmailPersonalitySignals
```

**Renvoie :** les signaux de personnalité, incluant :
- `communicationPatterns` : délais de réponse, fréquence d'e-mails, préférences horaires
- `writingStyle` : schémas de salutation/conclusion, niveau de formalité, longueur typique
- `interactionPatterns` : destinataires, fréquence de réponse/transfert
- `topicPreferences` : sujets courants, mots-clés, domaines

##### `healthCheck()`

Vérifie la santé de l'adaptateur et la connectivité API.

```typescript
async healthCheck(): Promise<{
  healthy: boolean
  latency?: number
  error?: string
}>
```

##### `getMetrics()`

Obtient les métriques actuelles et l'usage du quota.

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

Réinitialise les données en cache.

```typescript
async reset(): Promise<void>
```

##### `dispose()`

Libère les ressources.

```typescript
async dispose(): Promise<void>
```

## Signaux de personnalité détectés

### Schémas de communication

- **Email Frequency** : fréquence d'envoi d'e-mails de l'utilisateur
- **Time of Day Preferences** : moments d'envoi habituels des e-mails
- **Day of Week Preferences** : jours les plus actifs
- **Average Response Time** : temps moyen de réponse aux e-mails

### Style d'écriture

- **Greeting Patterns** : formules de salutation courantes (Bonjour, Salut, Cher, etc.)
- **Closing Patterns** : formules de conclusion courantes (Cordialement, Merci, etc.)
- **Signature Usage** : signatures d'e-mail détectées
- **Formality Level** : formel, informel ou mixte
- **Typical Length** : longueur minimale, maximale et moyenne des e-mails

### Schémas d'interaction

- **To Recipients** : personnes fréquemment contactées directement
- **CC Recipients** : personnes fréquemment mises en copie
- **Reply Frequency** : fréquence de réponse vs initiation
- **Forward Frequency** : fréquence de transfert d'e-mails
- **Thread Initiation** : l'utilisateur démarre ou rejoint les conversations

### Préférences de sujets

- **Subjects** : objets d'e-mails courants
- **Common Keywords** : mots fréquemment utilisés
- **Domains** : organisations fréquemment contactées

## Limitation de débit

L'API Gmail a une limite de quota de **250 unités de quota par jour et par utilisateur**. Les différentes opérations consomment des quantités de quota variables :

| Opération | Coût en quota |
|-----------|------------|
| Get message | 1 |
| List messages | 1-100 |
| Get thread | 10 |
| List threads | 1-100 |
| Get draft | 5 |
| List drafts | 1-100 |
| Get attachment | 5 |
| Get labels | 1 |

Cet adaptateur suit automatiquement l'usage du quota et avertit à l'approche de la limite. Si le quota est épuisé, vous devrez attendre minuit (heure du Pacifique) pour sa réinitialisation.

## Gestion des erreurs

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

## Types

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

Consultez la section « Signaux de personnalité détectés » ci-dessus pour la structure complète.

## Référence des requêtes Gmail

L'adaptateur prend en charge la syntaxe de recherche de Gmail pour filtrer les messages :

| Requête | Description |
|-------|-------------|
| `in:sent` | Messages du dossier Envoyés |
| `in:inbox` | Messages de la boîte de réception |
| `is:unread` | Messages non lus |
| `is:read` | Messages lus |
| `is:starred` | Messages marqués d'une étoile |
| `has:attachment` | Messages avec pièces jointes |
| `from:email@example.com` | D'un expéditeur spécifique |
| `to:email@example.com` | À un destinataire spécifique |
| `subject:keyword` | Objet contenant le mot-clé |
| `after:YYYY/MM/DD` | Après une date spécifique |
| `before:YYYY/MM/DD` | Avant une date spécifique |
| `label:label-name` | Messages avec un label spécifique |

Pour plus d'opérateurs de recherche, consultez la [documentation des opérateurs de recherche Gmail](https://support.google.com/mail/answer/7190).

## Confidentialité et sécurité

- Cet adaptateur nécessite une authentification OAuth2 — ne partagez jamais les jetons d'accès
- Le contenu des e-mails peut contenir des informations sensibles
- Obtenez toujours le consentement approprié avant d'analyser les e-mails de quelqu'un
- Envisagez d'anonymiser ou de masquer les informations sensibles avant le stockage
- Respectez les lois sur la confidentialité applicables (RGPD, CCPA, etc.)

## Contribution

Les contributions sont les bienvenues ! Consultez les [guidelines de contribution Idiomark](../contributing.md) pour plus de détails.

## Licence

BUSL 1.1

## Liens

- [Documentation de l'API Gmail](https://developers.google.com/gmail/api/guides/)
- [Référence de l'API Gmail](https://developers.google.com/gmail/api/reference/rest)
- [Documentation Idiomark](../)
- [Guide de développement d'adaptateurs](../adapter-framework.md)
