---
title: Signal
sidebar_label: Signal
---

# Adaptateur Signal pour Idiomark

Adaptateur Idiomark (Personality Capture Protocol) pour l'extraction des signaux de personnalité depuis la base de données SQLite locale de Signal Desktop.

## Aperçu

Signal ne fournit pas d'API publique ; cet adaptateur lit donc directement la base de données SQLite locale utilisée par Signal Desktop. Cela permet une analyse de personnalité complète basée sur :

- le contenu des messages et les schémas temporels
- le style de communication et la longueur des messages
- les réactions et schémas de réponse
- le comportement de citation/réponse
- la dynamique des groupes vs messages directs
- le comportement d'édition et le raffinement des messages
- les schémas d'usage des emojis

## Prérequis

### Installation de Signal Desktop

Vous devez avoir [Signal Desktop](https://signal.org/download/) installé et synchronisé avec votre compte Signal. L'adaptateur lit le fichier de base de données local créé par Signal Desktop.

### Emplacement de la base de données

Signal Desktop stocke sa base de données SQLite aux emplacements suivants :

| Plateforme | Chemin |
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

### Dépendances

Cet adaptateur utilise `better-sqlite3` pour l'accès à la base de données, ce qui nécessite une compilation native. Vous devrez peut-être installer des outils de build :

```bash
# Windows
npm install -g windows-build-tools

# macOS
xcode-select --install

# Linux
sudo apt-get install build-essential
```

## Utilisation

### Utilisation de base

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

### Utilisation de la fonction utilitaire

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

### Obtention des informations de la base de données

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

## Options de récupération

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

## Structure de sortie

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

## Signaux de personnalité extraits

L'adaptateur extrait les signaux de personnalité suivants :

### Voix
- **Emoji Usage** : fréquence et types d'emojis utilisés
- **Common Phrases** : expressions répétées de 2-3 mots
- **Message Patterns** : longueur, temporalité et structure

### Style de communication
- **Message Count** : nombre total de messages envoyés/reçus
- **Reply Behavior** : fréquence des citations/réponses
- **Edit Frequency** : fréquence de raffinement des messages
- **Reaction Patterns** : réactions données et reçues

### Centres d'intérêt et dynamiques sociales
- **Topics** : thèmes de discussion courants
- **Contacts** : personnes les plus fréquemment contactées
- **Activity Patterns** : moments de plus grande activité

## Gestion des erreurs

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

## Implémentation de PlatformAdapter

Cet adaptateur implémente l'intégralité de l'interface `PlatformAdapter` :

- **authenticate()** : valide que le fichier de base de données existe et est accessible
- **fetchData(options)** : récupère les messages, conversations et données de profil
- **normalize(raw)** : convertit le contenu Signal brut au format Idiomark
- **healthCheck()** : vérifie la connectivité à la base de données
- **reset()** : vide le cache et rouvre la connexion
- **dispose()** : ferme la connexion à la base de données
- **getMetrics()** : renvoie les statistiques de l'adaptateur

## Considérations de confidentialité

**Important** : cet adaptateur lit des données de communication personnelles depuis votre base Signal locale. Soyez conscient que :

1. **Contenu sensible** : les messages peuvent contenir des informations personnelles, privées ou sensibles
2. **Informations de contact** : les numéros de téléphone et noms de vos contacts sont accessibles
3. **Métadonnées média** : les informations sur les médias partagés sont incluses
4. **Verrou de base de données** : Signal Desktop devra peut-être être fermé pendant la lecture

### Recommandations

- N'analysez que les données pour lesquelles vous avez l'autorisation d'accès
- Considérez les implications éthiques de l'analyse de personnalité
- Stockez les fichiers Idiomark générés de manière sécurisée
- Ne partagez pas le contenu brut des messages sans consentement

## Dépannage

### Base de données introuvable

```
Error: Signal database not found at /path/to/db.sqlite
```

**Solution** : assurez-vous que Signal Desktop est installé et a été utilisé au moins une fois. Vérifiez que le chemin de la base de données est correct pour votre plateforme.

### Base de données verrouillée

```
Error: Database is locked
```

**Solution** : fermez Signal Desktop avant d'exécuter l'adaptateur, ou faites une copie du fichier de base de données pour lire depuis celle-ci.

### Erreurs de build du module natif

```
Error: Cannot find module 'better-sqlite3'
```

**Solution** : reconstruisez les dépendances natives :

```bash
npm rebuild better-sqlite3
```

### Aucun message trouvé

Si aucun message n'est renvoyé, vérifiez que :
1. le fichier de base de données provient de la bonne installation de Signal Desktop
2. votre compte Signal contient des messages (les nouvelles installations peuvent être vides)
3. les filtres de plage de dates incluent les dates réelles des messages

## Licence

BUSL 1.1 - Consultez le fichier LICENSE pour plus de détails

## Contribution

Les contributions sont les bienvenues ! Veuillez lire les guidelines de contribution avant de soumettre des PRs.

## Packages liés

- [@idiomark/core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core) - Types et utilitaires du protocole Idiomark
- [@idiomark/cli](https://github.com/idiomark/idiomarkengine/tree/main/packages/cli) - Outil CLI pour l'extraction Idiomark

## Support

Pour les problèmes, questions ou contributions, consultez le [dépôt Idiomark](https://github.com/idiomark/idiomarkengine).
