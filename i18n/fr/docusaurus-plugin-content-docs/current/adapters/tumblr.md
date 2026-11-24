---
title: Tumblr
sidebar_label: Tumblr
---

# @idiomark/adapter-tumblr

Adaptateur Tumblr pour Idiomark — extrait les signaux de personnalité des publications, reblogs et notes Tumblr.

## Fonctionnalités

- **Post Extraction** : récupération des publications texte, photo, vidéo, audio et citation
- **Reblog Analysis** : suivi des contenus rebloggés et des chaînes de contenu
- **Note Extraction** : récupération des likes, réponses et reblogs
- **Tag Analysis** : extraction des hashtags et tags pour l'analyse des centres d'intérêt
- **Content Type Detection** : identification des différents types de publications
- **Personality Signals** : extraction du ton, des schémas de communication, des centres d'intérêt et des valeurs

## Installation

```bash
pnpm add @idiomark/adapter-tumblr
```

## Authentification

Tumblr utilise des clés d'API (OAuth 1.0a optionnel) :

1. Enregistrer une application sur [l'API Tumblr](https://www.tumblr.com/oauth/apps)
2. Obtenir votre OAuth Consumer Key (clé d'API)
3. Obtenir optionnellement un Access Token pour les requêtes authentifiées

```typescript
import { createTumblrAdapter } from '@idiomark/adapter-tumblr'

const adapter = createTumblrAdapter('your-api-key', {
  blogIdentifier: 'your-blog-name',
  accessToken: 'optional-access-token'
})
```

## Utilisation

```typescript
// Fetch user posts
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReblogs: true,
  includeNotes: true,
  postType: undefined // or 'text', 'photo', 'video', etc.
})

console.log(result.personalitySignals)
```

## Types de données

- `TumblrPost` - Tous les types de publications (texte, photo, vidéo, audio, citation, lien, chat, réponse)
- `TumblrNote` - Likes, reblogs et réponses
- `TumblrUser` - Informations utilisateur et blog

## Limites de débit

L'API Tumblr applique des limites de débit :
- API publique : environ 1 000 requêtes par heure et par IP
- Authentifié : environ 5 000 requêtes par heure et par utilisateur

## Licence

BUSL 1.1
