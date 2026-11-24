---
title: Hackernews
sidebar_label: Hackernews
---

# @idiomark/adapter-hackernews

Adaptateur Hacker News pour l'extraction Idiomark (Personality & Content Profile). Cet adaptateur récupère les soumissions, commentaires et activités utilisateur de Hacker News à des fins d'analyse de personnalité.

## Fonctionnalités

- **Submissions** : publications et liens soumis par l'utilisateur
- **Comments** : discussions et réponses
- **Upvoted Items** : histoires votées par l'utilisateur
- **User Profile** : karma, ancienneté du compte, bio

## Authentification

Aucune authentification requise — Hacker News dispose d'une API publique.

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'username-here'
})
```

## Utilisation

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'pg'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeSubmissions: true
})

console.log('Items fetched:', result.rawContent.length)
console.log('Interests:', result.personalitySignals?.interests)
```

## Limites de débit

- **Limite de l'API** : 10 000 requêtes par jour
- **Intervalle minimal entre requêtes** : 100 ms

## Licence

BUSL 1.1
