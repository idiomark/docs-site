---
title: Bluesky
sidebar_label: Bluesky
---

# @idiomark/adapter-bluesky

Adaptateur Bluesky pour Idiomark (Personality Compression Protocol). Extrait les données de personnalité utilisateur de Bluesky via l'AT Protocol, y compris les publications, likes et abonnements.

## Fonctionnalités

- **User Profile** : nom affiché, bio, avatar, bannière
- **Posts (Skeets)** : contenu textuel, embeds, chaînes de réponses
- **Likes** : contenus favoris reflétant les centres d'intérêt
- **Follows** : connexions sociales et analyse de réseau

## Authentification

Utilise l'authentification OAuth/JWT de l'AT Protocol.

```typescript
import { BlueskyAdapter } from '@idiomark/adapter-bluesky'

const adapter = new BlueskyAdapter({
  accessJwt: 'your_access_jwt',
  refreshJwt: 'optional_refresh_jwt',
  did: 'did:plc:...' // optionnel, sera récupéré
})

await adapter.authenticate()
```

## Limites de débit

Limites de débit Bluesky :
- **Variables selon l'endpoint** (généralement généreuses)
- Les App Passwords sont recommandés pour l'accès tiers

L'adaptateur implémente un backoff en cas d'erreurs de limite de débit.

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
| `profile` | Profil AT Protocol avec DID et handle |
| `post` | Publications (skeets) avec texte et embeds |
| `like` | Publications aimées reflétant les préférences |

## AT Protocol

Cet adaptateur utilise l'AT Protocol (XRPC) :
- Identité décentralisée
- Graphe social portable
- Interopérable avec les autres applications AT Protocol

## Documentation de l'API

- [Documentation de l'API Bluesky](https://docs.bsky.app/)
- [Spécification AT Protocol](https://atproto.com/)
- [Schémas Lexicon](https://lexicons.dev/)

## Licence

BUSL 1.1
