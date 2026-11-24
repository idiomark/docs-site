---
title: Twitter
sidebar_label: Twitter
---

# @idiomark/adapter-twitter

Adaptateur Twitter/X pour le système d'extraction Idiomark (Personality Profile Protocol).

## Aperçu

Cet adaptateur récupère les données de l'API v2 de Twitter et extrait les signaux de personnalité pour analyse. Il prend en charge la récupération de :

- informations de profil utilisateur
- tweets de l'utilisateur (avec filtrage par date)
- réponses aux tweets
- retweets (comme signaux d'intérêts)
- tweets aimés (comme signaux de valeurs)

## Installation

```bash
npm install @idiomark/adapter-twitter
```

## Authentification

### Obtenir un Bearer Token Twitter

Pour utiliser cet adaptateur, vous avez besoin d'un Bearer Token de l'API Twitter depuis le portail développeur Twitter :

1. Rendez-vous sur [developer.twitter.com](https://developer.twitter.com/)
2. Créez un compte développeur ou connectez-vous
3. Créez un nouveau Project/App
4. Allez dans **Keys and tokens**
5. Générez un **Bearer Token** (sous « Authentication tokens »)
6. Copiez le jeton — vous en aurez besoin pour initialiser l'adaptateur

### Paliers d'accès API

L'API Twitter v2 dispose de différents paliers d'accès avec des limites de débit variables :

| Palier | Requêtes | Fenêtre | Coût | Fonctionnalités |
|------|----------|--------|------|----------|
| **Free** | 15 | 15 minutes | Gratuit | Consultation de tweets et d'utilisateurs |
| **Basic** | 100 | 24 heures | 100 $/mois | Recherche, retweets, likes |
| **Pro** | 300 | 3 heures | 5 000 $/mois | Recherche complète, filtrage |
| **Enterprise** | 1000+ | 1 heure | Sur mesure | Tout + streaming |

**Remarque :** spécifiez votre palier lors de la création de l'adaptateur pour une limitation de débit précise :

```typescript
const adapter = createTwitterAdapter(bearerToken, { tier: 'free' })
```

## Démarrage rapide

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

// Initialize with your bearer token
const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!, {
  tier: 'free' // or 'basic', 'pro', 'enterprise'
})

// Fetch structured output for personality analysis
const result = await adapter.getStructuredOutput({
  limit: 100,              // Maximum tweets to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})

console.log(result)
```

## Référence API

### TwitterAdapter

Classe principale pour la récupération de données depuis Twitter.

#### Constructeur

```typescript
new TwitterAdapter(auth: TwitterAuth, tier?: TwitterAPITier)
```

**Paramètres :**
- `auth.bearerToken` - Votre Bearer Token de l'API Twitter
- `auth.userId` - (optionnel) ID utilisateur Twitter
- `auth.username` - (optionnel) nom d'utilisateur Twitter
- `tier` - palier d'accès API : `'free' | 'basic' | 'pro' | 'enterprise'` (défaut : `'free'`)

#### Méthodes

##### `authenticate()`

S'authentifie auprès de l'API Twitter et récupère les informations utilisateur.

```typescript
await adapter.authenticate()
```

Renvoie `Promise<boolean>` — true si l'authentification réussit.

##### `fetchData(options)`

Récupère le contenu brut depuis Twitter.

```typescript
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})
```

Renvoie `Promise<RawContent[]>`

##### `fetchUser()`

Récupère les informations détaillées du profil utilisateur.

```typescript
const user = await adapter.fetchUser()
console.log(user) // TwitterUser
```

##### `normalize(raw)`

Normalise un tweet brut au format standard Idiomark.

```typescript
const normalized = adapter.normalize(rawTweet)
```

##### `getStructuredOutput(options)`

Récupère et renvoie une sortie structurée avec les signaux de personnalité.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true
})

console.log(output)
// {
//   rawContent: string[],
//   metadata: { sampleSize, timeframe, sources, ... },
//   personalitySignals: { voice, communication, interests, values, humor }
// }
```

##### `getRateLimitStats()`

Obtient l'état actuel de la limite de débit.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   tier: 'free',
//   requestsMade: 5,
//   maxRequests: 15,
//   remaining: 10,
//   resetsAt: Date
// }
```

### Fonctions utilitaires

#### `createTwitterAdapter(bearerToken, options)`

Fonction factory pour créer une nouvelle instance d'adaptateur.

```typescript
const adapter = createTwitterAdapter(bearerToken, {
  userId: '123456789',
  username: 'username',
  tier: 'free'
})
```

#### `fetchUserTweets(bearerToken, options)`

Récupération rapide sans créer d'instance d'adaptateur.

```typescript
const result = await fetchUserTweets(bearerToken, {
  limit: 50,
  includeLikes: true
})
```

## Types de données

### TwitterAdapterOutput

```typescript
interface TwitterAdapterOutput {
  rawContent: string[]              // All tweet text content
  metadata: {
    sampleSize: number              // Total number of items
    timeframe: {
      from: string                  // ISO date
      to: string                    // ISO date
    }
    sources: string[]               // ['twitter']
    tweetCount: number              // Original tweets
    replyCount: number              // Replies
    retweetCount: number            // Retweets
    likeCount: number               // Liked tweets
  }
  personalitySignals?: {
    voice: {
      hashtags: string[]            // Top 20 hashtags
      emojiUsage: Array<{           // Top 10 emojis with counts
        emoji: string
        count: number
      }>
      commonPhrases: string[]       // Common 2-3 word phrases
    }
    communication: {
      threadCount: number           // Self-replies (threads)
      replyCount: number            // Total replies
      selfReplyCount: number        // Replies to own tweets
    }
    interests: {
      hashtags: string[]            // Top hashtags
      mentions: string[]            // Top 20 mentioned accounts
      domains: string[]             // Domains from shared URLs
    }
    values: {
      likedTopics: string[]         // Topics from liked tweets
      retweetedTopics: string[]     // Topics from retweets
    }
    humor: {
      sarcasmIndicators: string[]   // Detected sarcasm patterns
      jokePatterns: string[]        // Joke tweet samples
    }
  }
}
```

### TwitterFetchOptions

```typescript
interface TwitterFetchOptions {
  limit?: number                   // Max tweets (default: 100)
  startDate?: Date                 // Filter by start date
  endDate?: Date                   // Filter by end date
  includeReplies?: boolean         // Fetch replies (default: false)
  includeRetweets?: boolean        // Fetch retweets (default: false)
  includeLikes?: boolean           // Fetch liked tweets (default: false)
  maxRepliesPerTweet?: number      // Max replies per tweet (default: 10)
  maxLikes?: number                // Max likes to fetch (default: 100)
}
```

## Gestion des erreurs

L'adaptateur fournit des types d'erreurs spécifiques :

```typescript
import {
  TwitterAdapterError,
  TwitterRateLimitError,
  TwitterAuthError,
  TwitterFetchError
} from '@idiomark/adapter-twitter'

try {
  const result = await adapter.getStructuredOutput()
} catch (error) {
  if (error instanceof TwitterRateLimitError) {
    console.log(`Rate limited. Retry after: ${error.retryAfter}ms`)
  } else if (error instanceof TwitterAuthError) {
    console.log('Authentication failed. Check your bearer token.')
  } else if (error instanceof TwitterFetchError) {
    console.log(`Fetch error: ${error.message}`)
  }
}
```

## Limitation de débit

L'adaptateur inclut une limitation de débit automatique :

- attend automatiquement lorsque les limites sont atteintes
- suit les requêtes restantes
- configurable par palier API
- journalise des avertissements à l'approche des limites

Pour vérifier votre état actuel :

```typescript
const stats = adapter.getRateLimitStats()
console.log(`${stats.remaining} requests remaining`)
console.log(`Resets at: ${stats.resetsAt}`)
```

## Extraction des signaux de personnalité

L'adaptateur extrait automatiquement les signaux de personnalité du contenu récupéré :

### Analyse de la voix
- Fréquence et schémas des hashtags
- Usage des emojis par fréquence
- Expressions courantes (extraction de n-grammes)

### Schémas de communication
- Détection de threads (auto-réponses)
- Fréquence des réponses
- Schémas d'engagement

### Centres d'intérêt et domaines
- Sujets issus des hashtags
- Mentions influentes
- Domaines liés

### Valeurs
- Sujets issus des tweets aimés
- Sujets issus des contenus retweetés

### Humour et sarcasme
- Détection d'indicateurs de sarcasme (`/s`, `jk`, etc.)
- Détection de schémas humoristiques (jeux de mots, mise en place/chute)

## Exemples d'utilisation

### Utilisation de base

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!)

// Fetch last 90 days of tweets
const result = await adapter.getStructuredOutput({
  limit: 200,
  includeReplies: true,
  includeRetweets: true
})

console.log(`Fetched ${result.metadata.sampleSize} items`)
console.log(`Top hashtags: ${result.personalitySignals?.voice.hashtags}`)
```

### Récupération avec filtre de dates

```typescript
// Fetch tweets from a specific date range
const result = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  limit: 500
})
```

### Obtention du profil utilisateur

```typescript
const user = await adapter.fetchUser()
console.log(`@${user.username}: ${user.description}`)
console.log(`Followers: ${user.public_metrics?.followers_count}`)
```

### Normalisation de tweets individuels

```typescript
const content = await adapter.fetchData({ limit: 10 })
for (const item of content) {
  const normalized = adapter.normalize(item)
  console.log({
    id: normalized.id,
    type: normalized.type,
    text: normalized.text,
    hashtags: normalized.metadata?.hashtags
  })
}
```

### Exemple de gestion d'erreurs

```typescript
import { TwitterRateLimitError, TwitterAuthError } from '@idiomark/adapter-twitter'

async function fetchWithRetry() {
  try {
    return await adapter.getStructuredOutput({ limit: 100 })
  } catch (error) {
    if (error instanceof TwitterRateLimitError) {
      console.log('Rate limited, waiting...')
      await new Promise(r => setTimeout(r, error.retryAfter || 60000))
      return fetchWithRetry() // Retry
    } else if (error instanceof TwitterAuthError) {
      console.error('Invalid credentials')
      throw error
    }
    throw error
  }
}
```

## Limitations

- **Palier gratuit** : seulement 15 requêtes par 15 minutes
- **Search API** : nécessite le palier Basic ou supérieur
- **Archive complète** : nécessite le palier Enterprise
- **Streaming** : non pris en charge dans cet adaptateur

## Licence

BUSL 1.1

## Contribution

Les contributions sont les bienvenues ! Veuillez d'abord lire les guidelines de contribution.

## Support

Pour les problèmes liés à :
- **cet adaptateur** : ouvrez une issue sur GitHub
- **l'API Twitter** : consultez la [documentation de l'API Twitter](https://developer.twitter.com/en/docs/twitter-api)
- **Idiomark** : voir la documentation du package principal
