---
title: Slack
sidebar_label: Slack
---

# @idiomark/adapter-slack

Adaptateur Slack pour l'extraction Idiomark — implémentation complète avec intégration Web API.

## Fonctionnalités

- **Messages** : messages de salon, DM et MPIM
- **Reactions** : réactions emoji aux messages (extraites comme contenu)
- **Threads** : prise en charge complète des conversations en fil
- **Files** : analyse du partage de documents et médias
- **Rate Limiting** : gestion des limites de débit par palier
- **Personality Signals** : ton, communication, centres d'intérêt, collaboration

## Authentification

Utilise une authentification par Bot token (OAuth) :

```typescript
const adapter = new SlackAdapter({
  botToken: 'xoxb-your-bot-token'
})
```

### Scopes de bot requis

| Scope | Objectif |
|-------|---------|
| `channels:history` | Messages des salons publics |
| `groups:history` | Messages des salons privés |
| `im:history` | Messages directs |
| `mpim:history` | Messages directs de groupe |
| `channels:read` | Lister les salons |
| `users:read` | Profils utilisateur |
| `files:read` | Informations sur les fichiers |

## Limites de débit

Implémente la limitation de débit par paliers de Slack :

| Palier | Limite | Endpoints |
|------|-------|-----------|
| 1 | 1/min | auth.test |
| 2 | 20/min | conversations.info, users.info |
| 3 | 50/min | conversations.history, replies |
| 4 | 200/min | conversations.list |

## Utilisation

```typescript
import { SlackAdapter } from '@idiomark/adapter-slack'

const adapter = new SlackAdapter({
  botToken: process.env.SLACK_BOT_TOKEN
})

await adapter.authenticate()
const result = await adapter.extractRawText({
  limit: 100,
  includeReplies: true,
  includeReactions: true
})

console.log(`Extracted ${result.metadata.sampleSize} items`)
console.log(`Personality signals:`, result.personalitySignals)
```

## Types de données

| Type | Description |
|------|-------------|
| `message` | Messages de salon/DM |
| `reply` | Réponses en fil |
| `reaction` | Réactions emoji |
| `file` | Documents partagés |
| `profile` | Données de profil utilisateur |

## Signaux de personnalité

- **Voice** : usage des emojis, expressions courantes
- **Communication** : nombre de fils, schémas de réponse
- **Interests** : salons, mentions, domaines
- **Collaboration** : fichiers partagés, salons fréquentés

## Référence API

Consultez les exemples d'utilisation ci-dessus pour les principales méthodes de l'API.

## Licence

BUSL 1.1
