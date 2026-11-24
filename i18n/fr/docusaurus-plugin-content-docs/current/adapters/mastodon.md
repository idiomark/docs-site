---
title: Mastodon
sidebar_label: Mastodon
---

# @idiomark/adapter-mastodon

Adaptateur Mastodon pour Idiomark (Personality Compression Protocol). Extrait les données de personnalité utilisateur de Mastodon et du Fediverse, y compris les pouets, réponses, boosts et favoris.

## Fonctionnalités

- **User Profile** : bio, champs, nombre d'abonnés, statut de vérification
- **Toots** : publications avec contenu, médias et métadonnées
- **Boosts** : contenus partagés reflétant les centres d'intérêt
- **Favorites** : contenus aimés reflétant les préférences
- **Replies** : conversations en fil avec contexte

## Authentification

Utilise une authentification par Bearer token OAuth 2.0.

```typescript
import { MastodonAdapter } from '@idiomark/adapter-mastodon'

const adapter = new MastodonAdapter({
  accessToken: 'your_access_token',
  instance: 'mastodon.social', // ou toute instance Mastodon
  username: 'optional_username'
})

await adapter.authenticate()
```

## Limites de débit

Les limites de débit Mastodon varient selon l'instance :
- **Généralement 300 requêtes par 5 minutes**
- En-têtes : `x-ratelimit-remaining`, `x-ratelimit-reset`

L'adaptateur gère automatiquement les limites de débit avec backoff.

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
| `profile` | Profil utilisateur avec bio et champs |
| `toot` | Publications avec contenu, médias et engagement |
| `favorite` | Publications aimées reflétant les préférences |
| `boost` | Publications rebloggées reflétant l'amplification |

## Compatibilité Fediverse

Cet adaptateur fonctionne avec toute instance compatible Mastodon :
- mastodon.social
- fosstodon.org
- mastodon.online
- Et plus de 1 000 autres instances

## Documentation de l'API

- [API REST Mastodon](https://docs.joinmastodon.org/)
- [Limites de débit Mastodon](https://docs.joinmastodon.org/client/limitations)

## Licence

BUSL 1.1
