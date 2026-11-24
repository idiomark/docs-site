---
title: Discord
sidebar_label: Discord
---

# @idiomark/adapter-discord

Adaptateur Discord pour Idiomark (Personality Compression Protocol). Extrait les données de personnalité utilisateur de Discord, y compris les messages, réactions, présence et activité de guilde.

## Fonctionnalités

- **User Profile** : nom d'utilisateur, discriminator, statut de bot
- **Messages** : messages de salon avec réactions et contexte
- **Guild Activity** : adhésion et participation aux serveurs
- **Reactions** : réactions emoji reflétant les schémas d'engagement

## Authentification

Utilise une authentification par Bot Token.

```typescript
import { DiscordAdapter } from '@idiomark/adapter-discord'

const adapter = new DiscordAdapter({
  botToken: 'your_bot_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## Limites de débit

Discord applique des limites de débit :
- **50 requêtes par seconde** (globale)
- En-têtes : `x-ratelimit-remaining`, `x-ratelimit-reset`

L'adaptateur gère automatiquement les limites de débit.

## Utilisation

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## Types de données

| Type | Description |
|------|-------------|
| `profile` | Profil utilisateur avec discriminator |
| `message` | Messages Discord avec réactions |
| `guild` | Métadonnées de serveur/guilde |

## Documentation de l'API

- [Documentation de l'API Discord](https://discord.com/developers/docs/intro)
- [Limites de débit Discord](https://discord.com/developers/docs/topics/rate-limits)

## Licence

BUSL 1.1
