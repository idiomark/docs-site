---
title: Instagram
sidebar_label: Instagram
---

# @idiomark/adapter-instagram

Adaptateur Instagram pour l'extraction Idiomark via l'Instagram Graph API.

## Fonctionnalités

- **User Profile** : biographie, site web, nombre d'abonnés/abonnements, nombre de médias
- **Posts** : photos, vidéos et albums carrousel avec légendes et hashtags
- **Stories** : contenus éphémères de 24 heures avec mentions et stickers
- **Comments** : discussions et engagements avec prise en charge des réponses
- **Reels** : filtrage des contenus vidéo courts
- **Hashtags** : extraction et analyse de l'usage des hashtags

## Authentification

Utilise OAuth 2.0 avec un jeton d'accès de l'Instagram Graph API.

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

const adapter = new InstagramAdapter({
  accessToken: 'your_access_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Limites de débit

- **Requests** : 200 par heure par jeton d'accès utilisateur
- **En-tête de limite de débit** : `x-ratelimit-remaining` et `x-ratelimit-reset`
- **Retry** : nouvelle tentative automatique avec backoff exponentiel en cas de dépassement de la limite
- **Documentation** : https://developers.facebook.com/docs/instagram-api/

## Utilisation

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

// Initialize adapter
const adapter = new InstagramAdapter({
  accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
})

// Authenticate
await adapter.authenticate()

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true,
  includeStories: true,
  includeReels: true,
  includeComments: true
})

// Or use specific methods
const posts = await adapter.fetchPosts({ limit: 50 })
const stories = await adapter.fetchStories({ limit: 25 })
const comments = await adapter.fetchComments({ limit: 100 })
const reels = await adapter.fetchReels({ limit: 25 })

// Extract raw text for personality analysis
const result = await adapter.extractRawText({ limit: 100 })
console.log(result.rawContent)
console.log(result.metadata)

// Health check
const health = await adapter.healthCheck()

// Get metrics
const metrics = adapter.getMetrics()
console.log(`Requests: ${metrics.requests}`)
console.log(`Calls remaining: ${metrics.callsRemaining}`)
console.log(`Reset time: ${new Date(metrics.resetTime)}`)
```

## Types de données

| Type | Description |
|------|-------------|
| `profile` | Informations de profil utilisateur |
| `post` | Publications (photos, vidéos, albums carrousel) |
| `story` | Stories éphémères |
| `comment` | Commentaires et réponses |
| `reel` | Contenus vidéo courts |

## Référence API

### `authenticate(): Promise<boolean>`

Valide le jeton d'accès et récupère le profil utilisateur.

### `fetchData(options: FetchOptions): Promise<RawContent[]>`

Récupère tous les types de contenu pour l'analyse de personnalité.

Options :
- `limit` : nombre maximal d'éléments à récupérer (défaut : 50)
- `startDate` : filtrer le contenu après cette date
- `endDate` : filtrer le contenu avant cette date
- `includeReplies` : inclure les réponses aux commentaires (défaut : true)
- `includeStories` : inclure les stories (défaut : true)
- `includeReels` : inclure les reels (défaut : true)
- `includeComments` : inclure les commentaires (défaut : true)

### `fetchPosts(options): Promise<InstagramMedia[]>`

Récupère les publications multimédias de l'utilisateur, y compris photos, vidéos et albums carrousel.

### `fetchStories(options): Promise<InstagramStory[]>`

Récupère les stories éphémères de l'utilisateur (expirent après 24 heures).

### `fetchComments(options): Promise<InstagramComment[]>`

Récupère les commentaires sur les médias de l'utilisateur avec réponses imbriquées.

### `fetchReels(options): Promise<InstagramMedia[]>`

Récupère les reels (contenus vidéo courts).

### `normalize(raw: RawContent): NormalizedContent`

Convertit le contenu Instagram brut au format normalisé Idiomark.

### `healthCheck(): Promise<{ healthy: boolean; latency?: number; error?: string }>`

Vérifie la santé de l'adaptateur et la connectivité API.

### `getMetrics(): Metrics`

Obtient les métriques actuelles de limite de débit et les statistiques de requêtes.

### `reset(): Promise<void>`

Réinitialise l'état de l'adaptateur et le suivi de la limite de débit.

### `dispose(): Promise<void>`

Efface les données sensibles et réinitialise l'état.

## Structure du contenu

Chaque élément de contenu inclut :
- `id` : identifiant unique
- `type` : type de contenu (profile, post, comment)
- `text` : légende, texte de commentaire ou infos de profil
- `created_at` : horodatage ISO
- `author` : informations utilisateur
- `metrics` : likes, commentaires, partages
- `metadata` : données spécifiques à la plateforme (type de média, hashtags, etc.)

## Gestion des erreurs

L'adaptateur gère :
- les erreurs de limite de débit (429) avec nouvelle tentative automatique
- les erreurs d'authentification (401) avec messages clairs
- les erreurs réseau avec journalisation
- les données invalides avec dégradation progressive

## Licence

BUSL 1.1
