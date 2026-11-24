---
title: Threads
sidebar_label: Threads
---

# @idiomark/adapter-threads

Adaptateur Threads.net pour Idiomark — extrait les signaux de personnalité des publications, réponses et médias Threads.

## Fonctionnalités

- **Post Extraction** : récupération des threads de l'utilisateur avec leur contenu textuel
- **Reply Analysis** : extraction des réponses et conversations en fil
- **Quote Posts** : suivi des contenus cités/republiés
- **Media Detection** : identification des publications image, vidéo et carrousel
- **Rate Limiting** : limiteur de débit intégré pour la conformité API
- **Personality Signals** : extraction du ton, des schémas de communication, des centres d'intérêt et des valeurs

## Installation

```bash
pnpm add @idiomark/adapter-threads
```

## Authentification

Threads utilise OAuth 2.0. Vous aurez besoin de :

1. Enregistrer une application sur [Meta for Developers](https://developers.facebook.com/)
2. Activer l'API Threads
3. Obtenir votre jeton d'accès

```typescript
import { createThreadsAdapter } from '@idiomark/adapter-threads'

const adapter = createThreadsAdapter('your-access-token')
```

## Utilisation

```typescript
// Fetch user threads
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true,
  includeQuotes: true,
  includeMedia: true
})

console.log(result.personalitySignals)
```

## Types de données

- `ThreadsPost` - Publications principales de thread
- `ThreadsReply` - Réponses aux publications
- `ThreadsUser` - Informations de profil utilisateur
- `ThreadsMedia` - Pièces jointes multimédias (images, vidéos, carrousels)

## Limites de débit

L'API Threads applique des limites de débit :
- Par défaut : 200 requêtes par heure
- Nécessite une authentification appropriée

## Licence

BUSL 1.1
