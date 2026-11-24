---
title: Medium
sidebar_label: Medium
---

# @idiomark/adapter-medium

Adaptateur Medium pour l'extraction Idiomark (Personality & Content Profile). Cet adaptateur récupère les articles longs, publications et interactions utilisateur de Medium à des fins d'analyse de personnalité.

## Fonctionnalités

- **Posts** : articles complets via flux RSS (public) ou API (authentifié)
- **Publications** : publications organisées auxquelles l'utilisateur contribue
- **Comments** : réponses et discussions sur les articles de l'utilisateur
- **Highlights** : passages surlignés par l'utilisateur dans les articles
- **Series** : collections d'histoires en plusieurs parties
- **Writing Style Analysis** : nombre de mots, temps de lecture, extraction de sujets

## Authentification

L'adaptateur Medium prend en charge deux modes de fonctionnement :

### 1. Mode flux RSS (sans authentification)

Récupère les articles publics via les flux RSS de Medium. Ne nécessite que le nom d'utilisateur.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  username: 'username-here'
})
```

### 2. Mode API OAuth (authentifié)

Accès complet au contenu de l'utilisateur, y compris commentaires et surlignages, via l'API OAuth de Medium.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-medium-access-token',
  username: 'username-here'
})
```

Pour obtenir un jeton d'accès, vous devez enregistrer une application auprès de Medium et compléter le flux OAuth 2.0. Consultez la [documentation OAuth de Medium](https://docs.medium.com/docs/oauth-20) pour plus de détails.

## Limitation de débit

L'adaptateur implémente un scraping respectueux avec des limites de débit configurables :

- **Accès au flux RSS** : 30 requêtes/minute maximum
- **Intervalle minimal entre requêtes** : 1 seconde
- **Gestion automatique des limites** : attend lorsque les limites sont atteintes

## Utilisation

### Utilisation de base (flux RSS)

```typescript
import { MediumAdapter, createMediumAdapter } from '@idiomark/adapter-medium'

// Create adapter with username only
const adapter = new MediumAdapter({
  username: 'johndoe'
})

// Fetch user's posts
await adapter.authenticate()
const content = await adapter.fetchData({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Get structured output for Idiomark analysis
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,
  includeReplies: false,
  includeHighlights: false,
  includeSeries: false
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

### Utilisation authentifiée (accès API complet)

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-access-token',
  username: 'johndoe'
})

await adapter.authenticate()

// Fetch all content types
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,   // Publications user contributes to
  includeReplies: true,        // Comments on user's posts
  includeHighlights: true,     // User's highlights
  includeSeries: true          // Multi-part series
})
```

### Fonctions utilitaires

```typescript
import { fetchUserPosts, fetchAuthenticatedPosts } from '@idiomark/adapter-medium'

// Quick fetch from RSS feed
const result = await fetchUserPosts('johndoe', {
  limit: 50
})

// Quick fetch with authentication
const result = await fetchAuthenticatedPosts('your-access-token', {
  limit: 50,
  includeReplies: true
})
```

## Types de données

| Type | Description | Auth requise |
|------|-------------|---------------|
| `post` | Articles et articles de blog | Non (RSS) |
| `publication` | Publications organisées | Partiel |
| `comment` | Discussions et réponses | Oui |
| `highlight` | Passages surlignés | Oui |
| `series` | Collections en plusieurs parties | Oui |

## Structure de sortie

```typescript
{
  rawContent: string[]           // Text content for analysis
  metadata: {
    sampleSize: number           // Number of items fetched
    timeframe: {
      from: string              // ISO date start
      to: string                // ISO date end
    }
    sources: string[]           // Data types included
  }
  personalitySignals?: {
    writingStyle: {
      avgWordCount: number      // Average words per article
      avgReadingTime: number    // Average reading time (minutes)
      topics: string[]          // Extracted topics/tags
    }
    interests: {
      tags: string[]            // All tags used
      publications: string[]    // Publications contributed to
    }
    engagement: {
      totalClaps: number       // Total claps received
      totalComments: number    // Total comments made
    }
  }
}
```

## Options de récupération

```typescript
interface MediumFetchOptions {
  limit?: number              // Maximum items to fetch (default: 50)
  startDate?: Date           // Filter posts after this date
  endDate?: Date             // Filter posts before this date
  includeReplies?: boolean    // Include comments (default: true)
  includePublications?: boolean // Include publications (default: true)
  includeHighlights?: boolean  // Include highlights (default: false)
  includeSeries?: boolean      // Include series (default: false)
}
```

## Gestion des limites de débit

```typescript
// Check rate limit status
const stats = adapter.getRateLimitStats()
console.log('Requests remaining:', stats.remainingPerMinute)

// Reset rate limiter (use with caution)
adapter.resetRateLimiter()
```

## Gestion des erreurs

L'adaptateur fournit des types d'erreurs spécifiques :

```typescript
import {
  MediumAdapterError,
  MediumAuthError,
  MediumFetchError,
  MediumRateLimitError
} from '@idiomark/adapter-medium'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof MediumAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof MediumRateLimitError) {
    console.error('Rate limit exceeded, please wait')
  } else if (error instanceof MediumFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Limitations

1. **Accès à l'API publique** : l'API publique de Medium est limitée. La plupart des fonctionnalités nécessitent une authentification OAuth.

2. **Scraping des publications** : les publications sont difficiles à scraper en raison du rendu JavaScript. Cette fonctionnalité est limitée sans accès API.

3. **Métriques d'engagement** : les nombres de claps et les métriques détaillées nécessitent un accès API et peuvent ne pas être disponibles pour tous les articles.

4. **Données historiques** : les flux RSS n'incluent généralement que les articles récents (10 à 20 derniers articles).

5. **Contenu privé** : seuls les articles publics sont accessibles via RSS. Les articles privés/brouillons nécessitent une authentification OAuth complète.

## Référence API

### Classe : MediumAdapter

Implémente l'interface `PlatformAdapter` de `@idiomark/core`.

#### Méthodes

- `authenticate(): Promise<boolean>` - S'authentifie auprès de Medium
- `fetchData(options): Promise<RawContent[]>` - Récupère tout le contenu
- `normalize(raw): NormalizedContent` - Normalise le contenu au format standard
- `fetchPosts(options): Promise<MediumPost[]>` - Récupère les articles
- `fetchPublications(options): Promise<MediumPublication[]>` - Récupère les publications
- `fetchComments(options): Promise<MediumComment[]>` - Récupère les commentaires
- `fetchHighlights(options): Promise<MediumHighlight[]>` - Récupère les surlignages
- `fetchSeries(): Promise<MediumSeries[]>` - Récupère les séries
- `getStructuredOutput(options): Promise<MediumAdapterOutput>` - Obtient la sortie formatée
- `getRateLimitStats()` - Obtient les statistiques de limitation de débit
- `resetRateLimiter()` - Réinitialise le limiteur de débit

### Fonctions factory

- `createMediumAdapter(options): MediumAdapter` - Crée une instance d'adaptateur
- `fetchUserPosts(username, options): Promise<MediumAdapterOutput>` - Récupération RSS rapide
- `fetchAuthenticatedPosts(token, options): Promise<MediumAdapterOutput>` - Récupération authentifiée rapide

## Licence

BUSL 1.1

## Liens

- [Documentation de l'API Medium](https://docs.medium.com/docs/api)
- [Documentation OAuth de Medium](https://docs.medium.com/docs/oauth-20)
- [Format du flux RSS](https://medium.com/feed/@username)
