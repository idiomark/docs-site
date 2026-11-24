---
title: Reddit
sidebar_label: Reddit
---

# @idiomark/adapter-reddit

Adaptateur Reddit pour Idiomark (Personality Compression Protocol). Extrait les données de personnalité utilisateur de Reddit, y compris les publications, commentaires, upvotes et activité sur les subreddits.

## Fonctionnalités

- **User Profile** : bio, statistiques de karma, métadonnées du compte
- **Posts** : titres, contenus, upvotes, commentaires des publications soumises
- **Comments** : discussions en fil avec profondeur et contexte
- **Upvoted Content** : reflète les centres d'intérêt et préférences de l'utilisateur
- **Subreddit Activity** : communautés avec lesquelles l'utilisateur interagit

## Authentification

Utilise OAuth 2.0 avec un Bearer token.

```typescript
import { RedditAdapter } from '@idiomark/adapter-reddit'

const adapter = new RedditAdapter({
  accessToken: 'your_access_token',
  username: 'optional_username'
})

await adapter.authenticate()
```

## Limites de débit

Reddit applique des limites de débit :
- **60 requêtes par minute** (authentifié)
- En-têtes : `x-ratelimit-remaining`, `x-ratelimit-reset`

L'adaptateur gère automatiquement les limites de débit avec backoff exponentiel.

## Utilisation

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Types de données

| Type | Description |
|------|-------------|
| `profile` | Profil utilisateur et statistiques de karma |
| `post` | Publications Reddit avec titres, contenus et métriques |
| `comment` | Commentaires avec profondeur de fil et réponses |
| `subreddit` | Métadonnées et descriptions de subreddit |
| `upvoted` | Contenus votés par l'utilisateur (reflète les centres d'intérêt) |

## Documentation de l'API

- [Reddit OAuth 2.0](https://www.reddit.com/dev/api/oauth)
- [Reddit JSON API](https://www.reddit.com/dev/api/)

## Licence

BUSL 1.1
