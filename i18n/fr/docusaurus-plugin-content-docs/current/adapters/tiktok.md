---
title: Tiktok
sidebar_label: Tiktok
---

# @idiomark/adapter-tiktok

Adaptateur TikTok pour l'extraction Idiomark (Personality from Content Protocol) via web scraping.

## Aperçu

TikTok ne fournit pas d'API publique pour les applications tierces. Cet adaptateur utilise des techniques de web scraping pour extraire les données de l'interface web de TikTok, avec des en-têtes appropriés, une limitation de débit et une gestion d'erreurs garantissant un fonctionnement fiable.

**Remarque :** en raison de la limitation de débit agressive de TikTok et de ses mesures anti-scraping, cet adaptateur doit être utilisé avec parcimonie et peut nécessiter des mises à jour au fur et à mesure que TikTok modifie son interface web.

## Fonctionnalités

- **User Profiles** : récupération des informations utilisateur, y compris bio, nombre d'abonnés, statut de vérification
- **Videos** : extraction du contenu vidéo, légendes, statistiques (vues, likes, partages, commentaires)
- **Comments** : récupération des commentaires des vidéos pour l'extraction des signaux de personnalité
- **Music** : suivi des choix musicaux et de l'usage des sons dans les vidéos
- **Hashtags** : analyse des schémas de hashtags et des contenus en tendance
- **Effects** : extraction des schémas d'usage des filtres et effets
- **Personality Signals** : analyse complète incluant :
  - Voice (usage des emojis, style de légende, argot)
  - Communication (fréquence de publication, niveau d'interaction)
  - Interests (genres musicaux, hashtags, sujets)
  - Values (créativité, authenticité, engagement communautaire)
  - Humor (schémas d'emojis, participation aux tendances/défis)
  - Behavior (horaires de publication, fréquence des duos/stitchs)

## Installation

```bash
npm install @idiomark/adapter-tiktok
```

## Authentification

L'authentification TikTok nécessite un cookie de session obtenu depuis votre navigateur :

### Obtenir votre cookie de session

1. Connectez-vous à TikTok dans votre navigateur web
2. Ouvrez les Developer Tools (F12)
3. Allez dans l'onglet Network
4. Rafraîchissez la page
5. Repérez une requête vers tiktok.com
6. Copiez la valeur de l'en-tête `Cookie`

### Utilisation de l'adaptateur

```typescript
import { TikTokAdapter, createTikTokAdapter } from '@idiomark/adapter-tiktok'

// Method 1: Using the class
const adapter = new TikTokAdapter({
  sessionCookie: 'your_session_cookie_here',
  username: 'target_username', // Optional - can use '@username' format
  csrfToken: 'optional_csrf_token'
})

// Method 2: Using the factory function
const adapter = createTikTokAdapter('your_session_cookie', {
  username: 'target_username',
  csrfToken: 'optional_csrf_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true
})
```

## Référence API

### TikTokAdapter

#### Constructeur

```typescript
new TikTokAdapter(auth: TikTokAuth)
```

**Paramètres :**
- `sessionCookie` : requis. Cookie de session issu de l'authentification navigateur
- `username` : nom d'utilisateur cible (sans le @)
- `apiKey` : optionnel. Clé d'API pour certains endpoints
- `csrfToken` : optionnel. Jeton CSRF pour les requêtes POST

#### Méthodes

##### `authenticate(): Promise<boolean>`

Valide l'authentification et récupère le profil utilisateur.

```typescript
const authenticated = await adapter.authenticate()
console.log(authenticated) // true if successful
```

##### `fetchData(options?: FetchOptions): Promise<RawContent[]>`

Récupère tout le contenu disponible pour l'utilisateur cible.

```typescript
const content = await adapter.fetchData({
  limit: 50,
  includeVideos: true,
  includeComments: true
})
```

##### `fetchVideos(options?: TikTokFetchOptions): Promise<TikTokVideo[]>`

Récupère les vidéos du profil utilisateur.

```typescript
const videos = await adapter.fetchVideos({
  limit: 30
})
```

##### `fetchComments(options?: TikTokFetchOptions): Promise<TikTokComment[]>`

Récupère les commentaires des vidéos de l'utilisateur.

```typescript
const comments = await adapter.fetchComments({
  videoLimit: 5,
  commentLimit: 100
})
```

##### `getStructuredOutput(options?: TikTokFetchOptions): Promise<TikTokAdapterOutput>`

Renvoie des données structurées optimisées pour l'analyse de personnalité Idiomark.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log(output.personalitySignals)
```

##### `getRateLimitStats()`

Renvoie l'état actuel de la limitation de débit.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   requestsMade: 15,
//   maxRequests: 30,
//   remaining: 15,
//   resetsAt: Date
// }
```

### TikTokFetchOptions

```typescript
interface TikTokFetchOptions {
  limit?: number              // Max items to fetch (default: 30)
  startDate?: Date            // Start date for content filtering
  endDate?: Date              // End date for content filtering
  includeVideos?: boolean     // Include videos (default: true)
  includeComments?: boolean   // Include comments (default: false)
  includeReplies?: boolean    // Include comment replies
  includeMusic?: boolean      // Include music metadata
  includeHashtags?: boolean   // Include hashtag data
  includeEffects?: boolean     // Include effect data
  includeDuets?: boolean       // Include duet videos
  includeStitches?: boolean   // Include stitch videos
  videoLimit?: number         // Limit videos to process
  commentLimit?: number       // Limit comments per video
  scrapeLikes?: boolean       // Attempt to scrape liked videos
  scrapeShares?: boolean      // Attempt to scrape shared videos
}
```

## Signaux de personnalité

L'adaptateur extrait les signaux de personnalité suivants :

### Voix
- **Emoji Usage** : fréquence et types d'emojis utilisés
- **Common Phrases** : expressions répétées dans les légendes
- **Slang Detection** : schémas d'argot propres à TikTok
- **Caption Style** : catégorisation (humoristique, inspirant, informatif, etc.)

### Communication
- **Posting Frequency** : nombre moyen de publications par jour
- **Comment Style** : schémas d'engagement dans les commentaires
- **Interaction Level** : engagement global avec l'audience

### Centres d'intérêt
- **Music Genres** : pistes audio et artistes utilisés
- **Hashtag Patterns** : hashtags les plus fréquemment utilisés
- **Effects Usage** : préférences de filtres et d'effets
- **Content Topics** : thèmes dominants du contenu

### Valeurs
- **Creativity Score** : basé sur l'usage des effets et l'originalité
- **Authenticity Score** : basé sur l'argot et les schémas de langage naturel
- **Community Engagement** : métriques d'interaction dans les commentaires
- **Collaboration Level** : participation aux duos et stitchs

### Humour
- **Emoji Patterns** : usage d'emojis liés à l'humour
- **Trend Participation** : suivi des tendances virales
- **Challenge Participation** : participation aux défis de hashtags
- **Joke Patterns** : détection de schémas de contenu humoristique

### Comportement
- **Posting Schedule** : heures et jours de pointe de publication
- **Duet Frequency** : collaboration via les duos
- **Stitch Frequency** : contenus de réponse et de réaction
- **Response Time** : délai de réponse aux commentaires
- **Effect Usage** : statistiques d'usage des filtres et effets
- **Consistency Score** : régularité du calendrier de publication

## Limitation de débit

TikTok est agressif en matière de limitation de débit. L'adaptateur inclut une limitation intégrée :

- **Requêtes maximales** : 30 par minute (réglage conservateur)
- **Attente automatique** : attend automatiquement lorsque la limite est atteinte
- **Backoff exponentiel** : en cas d'erreurs de limite de débit

### Bonnes pratiques

1. **Requêtes par lots** : récupérez un maximum de données à chaque session
2. **Mettez en cache les résultats** : stockez les données localement pour éviter les requêtes répétées
3. **Surveillez les limites** : utilisez `getRateLimitStats()` pour suivre l'usage
4. **Gérez les erreurs** : interceptez et traitez toujours `TikTokRateLimitError`

```typescript
try {
  const data = await adapter.fetchData({ limit: 50 })
} catch (error) {
  if (error instanceof TikTokRateLimitError) {
    console.log('Rate limited. Wait before retrying.')
    // Wait for retryAfter duration
    await new Promise(resolve => setTimeout(resolve, error.retryAfter || 60000))
  }
}
```

## Gestion des erreurs

L'adaptateur fournit des types d'erreurs spécifiques :

```typescript
import {
  TikTokAdapterError,
  TikTokRateLimitError,
  TikTokAuthError,
  TikTokFetchError
} from '@idiomark/adapter-tiktok'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof TikTokAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof TikTokRateLimitError) {
    console.error('Rate limited. Wait:', error.retryAfter)
  } else if (error instanceof TikTokFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## Types de données

### TikTokUser

```typescript
interface TikTokUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  verified: boolean
  followerCount: number
  followingCount: number
  likesCount: number
  videoCount: number
  isPrivate: boolean
  isBusiness: boolean
}
```

### TikTokVideo

```typescript
interface TikTokVideo {
  id: string
  desc: string
  createTime: string
  author: TikTokUser
  music: TikTokMusic
  stats: TikTokVideoStats
  duration: number
  hashtags: TikTokHashtag[]
  effects: TikTokEffect[]
  duetEnabled: boolean
  stitchEnabled: boolean
}
```

### TikTokComment

```typescript
interface TikTokComment {
  id: string
  text: string
  user: TikTokUser
  createTime: string
  likes: number
  isPinned: boolean
  isReply: boolean
  replies?: TikTokComment[]
}
```

## Exemples d'utilisation

### Analyse de profil de base

```typescript
import { TikTokAdapter } from '@idiomark/adapter-tiktok'

const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'example_user'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({
  limit: 50,
  includeVideos: true,
  includeComments: true
})

console.log('Personality Signals:', result.personalitySignals)
console.log('Metadata:', result.metadata)
```

### Analyse des tendances

```typescript
const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'trending_creator'
})

const { personalitySignals } = await adapter.getStructuredOutput({
  limit: 100
})

// Analyze trend participation
console.log('Trend Participation:', personalitySignals.humor.trendParticipation)
console.log('Challenge Participation:', personalitySignals.humor.challengeParticipation)
console.log('Top Hashtags:', personalitySignals.interests.hashtags)
```

### Analyse des préférences musicales

```typescript
const { personalitySignals } = await adapter.getStructuredOutput()

// Analyze music choices
console.log('Music Genres:', personalitySignals.interests.musicGenres)

// Correlate with posting style
console.log('Caption Style:', personalitySignals.voice.captionStyle)
console.log('Posting Schedule:', personalitySignals.behavior.postingSchedule)
```

## Limitations

1. **Pas d'API officielle** : repose sur le web scraping, qui peut cesser de fonctionner si TikTok modifie son interface
2. **Limitation de débit** : des limites agressives exigent un usage conservateur
3. **Authentification** : les cookies de session expirent et nécessitent un rafraîchissement
4. **Comptes privés** : impossible d'accéder au contenu des comptes privés que vous ne suivez pas
5. **Données historiques** : accès limité aux contenus anciens

## Contribution

Pour contribuer à cet adaptateur :

1. **Testez avec parcimonie** : utilisez des limites de débit réalistes
2. **Documentez les changements** : mettez à jour le README pour toute nouvelle fonctionnalité
3. **Gérez les erreurs** : implémentez toujours une gestion d'erreurs appropriée
4. **Respectez la vie privée** : n'exposez pas les identifiants utilisateur

## Mentions légales

Cet adaptateur est destiné à des fins éducatives et de recherche uniquement. Les utilisateurs sont responsables de :
- la conformité aux conditions d'utilisation de TikTok
- le respect de la vie privée des utilisateurs et du droit d'auteur
- l'usage éthique et légal des données
- l'obtention des autorisations nécessaires pour la collecte de données

## Licence

BUSL 1.1

## Support

Pour les problèmes et questions :
- GitHub Issues : [idiomark](https://github.com/idiomark/idiomarkengine)
- Documentation : voir `/packages/adapters/tiktok/docs`

## Journal des versions

### v1.0.0
- Version initiale
- Implémentation du web scraping
- Récupération des profils, vidéos et commentaires
- Extraction des signaux de personnalité
- Limitation de débit et gestion d'erreurs
