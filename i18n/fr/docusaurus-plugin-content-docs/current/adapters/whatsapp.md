---
title: Whatsapp
sidebar_label: Whatsapp
---

# @idiomark/adapter-whatsapp

Adaptateur WhatsApp pour le système Idiomark (Personality Compression Protocol). Cet adaptateur extrait les données pertinentes pour la personnalité des exports de chats WhatsApp, y compris le contenu des messages, horodatages, schémas de communication et interactions de groupe.

## À propos de l'accès WhatsApp

WhatsApp ne fournit **pas** d'API publique pour accéder à l'historique des chats. Cet adaptateur prend en charge plusieurs solutions de contournement :

1. **Email Chat Export** (recommandé) - Exporter les chats directement depuis WhatsApp
2. **Database Export** - Utiliser des outils tiers pour extraire depuis les sauvegardes WhatsApp
3. **À venir : Session Files** - Utiliser whatsapp-web.js ou des bibliothèques similaires (prévu)

## Installation

```bash
npm install @idiomark/adapter-whatsapp
```

## Obtenir vos données de chat

### Méthode 1 : Email Chat Export (recommandé)

La façon la plus simple d'exporter vos chats WhatsApp :

1. Ouvrez WhatsApp sur votre téléphone
2. Ouvrez le chat que vous souhaitez exporter
3. Appuyez sur le menu à trois points (Android) ou sur le nom du chat (iOS)
4. Sélectionnez **More** ou **Chat Info**
5. Sélectionnez **Export chat**
6. Choisissez **Without media** (recommandé pour l'analyse de personnalité)
7. Envoyez-vous le fichier par e-mail ou enregistrez-le dans un stockage cloud

L'export sera un fichier `.txt` avec les messages dans ce format :
```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Jane Smith: This is a reply
```

### Méthode 2 : exports multiples

Pour une meilleure analyse de personnalité, exportez plusieurs conversations :
- chats personnels avec amis proches/famille
- chats de groupe où vous êtes actif
- conversations professionnelles

Placez tous les fichiers `.txt` exportés dans un seul répertoire.

### Méthode 3 : Database Export (avancé)

Avec des outils comme [WhatsApp Viewer](https://github.com/andreas-mausch/WhatsAppViewer) ou similaires :

1. Sauvegardez vos données WhatsApp depuis votre téléphone
2. Utilisez l'outil pour extraire les messages au format JSON
3. Enregistrez l'export pour l'utiliser avec cet adaptateur

*Remarque : la prise en charge de l'export de base de données est prévue dans une future mise à jour.*

## Utilisation

### Utilisation de base - export d'un seul chat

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

### Utilisation avancée - répertoire de plusieurs chats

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

### Analyse des schémas de communication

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

### Travail avec des données spécifiques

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

## Sources de données

L'adaptateur extrait les signaux de personnalité depuis :

### 1. Contenu des messages
- contenu textuel de tous les messages que vous avez envoyés
- schémas de langage et vocabulaire
- expressions émotionnelles (emojis, points d'exclamation)
- schémas question vs affirmation
- usage des abréviations et de l'argot

### 2. Schémas temporels
- moment de la journée où vous êtes le plus actif
- préférences de jours de la semaine
- fréquence des messages dans le temps
- délais de réponse (en contexte de groupe)

### 3. Style de communication
- longueur moyenne des messages
- fréquence et types d'emojis
- schémas de ponctuation
- comportement de questionnement
- comportement de réponse/transfert

### 4. Schémas sociaux
- nombre de conversations actives
- ratio chats de groupe vs individuels
- volume de communication par contact
- schémas d'initiation de chat

### 5. Informations de profil
- messages de statut
- texte About/bio
- choix de photo de profil (métadonnées uniquement)

## Signaux de personnalité détectés

L'adaptateur capture ces signaux pertinents pour la personnalité :

### Style de communication
- **Directness** : ratio d'affirmations directes vs questions
- **Expressiveness** : fréquence d'usage des emojis
- **Formality** : usage des abréviations, structure des phrases
- **Emotional Tone** : points d'exclamation, mots émotionnels

### Schémas temporels
- **Chronotype** : profil matin/soir (basé sur les heures des messages)
- **Consistency** : schémas de messagerie réguliers vs sporadiques
- **Responsiveness** : schémas de réponse aux messages

### Comportement social
- **Extroversion** : nombre de conversations, volume de messages
- **Group Orientation** : préférence chat individuel vs groupe
- **Initiative** : démarrer des conversations vs répondre

### Schémas de contenu
- **Topics** : issus des mots et expressions utilisés
- **Self-Disclosure** : partage d'informations personnelles
- **Supportiveness** : réponses encourageantes, messages utiles

## Formats d'export pris en charge

### Formats pris en charge

| Format | Extension | Statut | Notes |
|--------|-----------|--------|-------|
| Email Chat Export | `.txt` | ✅ Pris en charge | Méthode principale |
| JSON Database Export | `.json` | 🚧 Prévu | Pour v1.1 |
| Crypt12 Backup | `.db` | 🚧 Prévu | Pour v1.2 |
| whatsapp-web.js Session | `.json` | 🚧 Prévu | Pour v2.0 |

### Format du fichier d'export WhatsApp

L'adaptateur attend le format d'export e-mail WhatsApp standard :

```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Messages to this chat are now secured with end-to-end encryption.
[12/31/23, 9:43:00 AM] Jane Smith: This is a reply with an emoji 😀
[12/31/23, 9:44:30 AM] John Doe: Check this link! https://example.com
```

**Caractéristiques clés :**
- Format de date : M/D/YY ou M/D/YYYY
- Format horaire : H:MM:SS AM/PM
- Nom de l'auteur suivi de deux points
- Les messages système sont filtrés automatiquement

## Options de configuration

### Types d'authentification

```typescript
interface WhatsAppAuth {
  type: 'local-export' | 'session-file' | 'qr-code' | 'paired-device'
  exportPath?: string      // For local-export: path to file or directory
  sessionPath?: string     // For session-file: path to saved session
  phoneNumber?: string     // For qr-code/paired: phone to link
  clientId?: string        // Optional: session identifier
}
```

### Options de récupération

```typescript
interface FetchOptions {
  limit?: number           // Max messages to fetch
  startDate?: Date         // Start of date range
  endDate?: Date           // End of date range
  includeReplies?: boolean // Include quoted/replied messages
}
```

## Format de sortie

### Structure du contenu brut

Chaque message est converti en :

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

### Sortie de l'adaptateur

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

## Gestion des erreurs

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

## Exemples

### Extraction de personnalité complète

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

### Comparer les styles de communication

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

### Analyser l'activité des chats dans le temps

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

## Référence API

### Méthodes

| Méthode | Description |
|--------|-------------|
| `authenticate()` | Charge et valide les données d'export |
| `fetchData(options)` | Récupère les messages sous forme de RawContent |
| `normalize(raw)` | Convertit en NormalizedContent |
| `extractRawText(options)` | Obtient le texte + schémas de communication |
| `getChats()` | Obtient les métadonnées de toutes les conversations |
| `getContacts()` | Obtient tous les contacts |
| `getChatMessages(chatId)` | Obtient les messages d'un chat spécifique |
| `getMyMessages()` | Obtient uniquement les messages envoyés par l'utilisateur |
| `getStatistics()` | Obtient les statistiques globales |
| `healthCheck()` | Vérifie l'état de l'adaptateur |
| `reset()` | Vide les données en cache |
| `dispose()` | Libère les ressources |

## Limitations

1. **Pas d'accès en temps réel** : fonctionne uniquement avec des données exportées, pas WhatsApp en direct
2. **Export manuel requis** : l'utilisateur doit exporter les chats manuellement
3. **Pas de médias** : les fichiers multimédias ne sont pas analysés (texte uniquement)
4. **Sens unique** : n'analyse actuellement que les messages envoyés PAR vous, pas reçus
5. **Délais de réponse** : le calcul précis des délais de réponse nécessite des messages consécutifs
6. **Chiffrement** : le chiffrement de bout en bout empêche tout accès côté serveur

## Confidentialité et sécurité

- tout le traitement se fait localement sur votre machine
- aucune donnée n'est envoyée à des serveurs externes
- les fichiers d'export ne contiennent que vos propres messages (vous les avez déjà partagés avec vos contacts)
- envisagez de retirer les informations sensibles avant l'analyse
- respectez la confidentialité des autres personnes dans vos chats

## Feuille de route

### v1.1 (prévu)
- prise en charge du format d'export de base de données JSON
- regroupement des contacts et analyse des relations
- intégration de l'analyse de sentiment

### v1.2 (prévu)
- prise en charge des fichiers de sauvegarde Crypt12
- détection multilingue
- regroupement par sujets

### v2.0 (futur)
- intégration whatsapp-web.js pour un accès en direct
- surveillance en temps réel
- analyse spécifique aux groupes
- détection de bots

## Contribution

Les contributions sont les bienvenues ! Axes d'intérêt :
- analyseurs supplémentaires de formats d'export
- algorithmes améliorés de détection de schémas
- améliorations d'analyse spécifiques aux langues
- optimisations de performance pour les grands exports

Consultez le dépôt Idiomark principal pour les guidelines de contribution.

## Licence

BUSL 1.1

## Liens

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [Guide d'export WhatsApp](https://faq.whatsapp.com/general/how-to-save-and-export-your-chat-history/)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) (intégration future)

## Remerciements

Cet adaptateur fonctionne avec le format d'export e-mail WhatsApp standard. WhatsApp est une marque de WhatsApp Inc.
