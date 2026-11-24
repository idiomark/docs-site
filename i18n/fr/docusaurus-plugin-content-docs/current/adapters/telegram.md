---
title: Telegram
sidebar_label: Telegram
---

# @idiomark/adapter-telegram

Adaptateur Telegram pour l'extraction Idiomark.

## Fonctionnalités

- **Messages** : messages texte des chats privés et de groupe
- **Edits** : suivi des messages modifiés et de leur historique d'édition
- **Forwarded Content** : identification et suivi des messages transférés
- **Channels** : récupération des publications de canal et métadonnées
- **Rate Limiting** : gestion intégrée de la limite de 30 messages/seconde de Telegram

## Authentification

Utilise une authentification par Bot token via l'API Telegram Bot.

Obtenez votre bot token auprès de [@BotFather](https://t.me/botfather) sur Telegram.

## Limites de débit

- **Requests** : 30 par seconde pour les bots
- **Paliers pris en charge** : bot et userbot
- **Documentation** : https://core.telegram.org/bots/api

## Utilisation

```typescript
import { TelegramAdapter, createTelegramAdapter } from '@idiomark/adapter-telegram'

// Using the class directly
const adapter = new TelegramAdapter({
  botToken: 'your_bot_token'
})

// Or using the convenience function
const adapter = createTelegramAdapter('your_bot_token', {
  tier: 'bot' // or 'userbot'
})

// Authenticate
await adapter.authenticate()

// Fetch messages
const messages = await adapter.fetchMessages({
  limit: 100,
  includeForwarded: true
})

// Fetch channel posts
const channelPosts = await adapter.fetchChannelPosts({
  limit: 50,
  channelIds: ['@mychannel']
})

// Fetch edited messages
const editedMessages = await adapter.fetchEditedMessages({
  limit: 50
})

// Get structured output for Idiomark analysis
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeChannelPosts: true,
  includeEditedMessages: true,
  includeForwarded: true
})
```

## Types de données

| Type | Description |
|------|-------------|
| `message` | Messages directs avec entités (hashtags, mentions, URL) |
| `channel_post` | Publications de canaux |
| `edited_message` | Messages ayant été modifiés |
| `forwarded` | Messages transférés depuis d'autres chats/utilisateurs |

## Options

| Option | Type | Défaut | Description |
|---------|-------|----------|-------------|
| `limit` | `number` | `100` | Nombre maximal de messages à récupérer |
| `startDate` | `Date` | - | Ne récupérer que les messages après cette date |
| `endDate` | `Date` | - | Ne récupérer que les messages avant cette date |
| `channelIds` | `string[]` | - | ID/noms d'utilisateur spécifiques des canaux à interroger |
| `includeChannelPosts` | `boolean` | `false` | Inclure les publications de canaux dans les résultats |
| `includeEditedMessages` | `boolean` | `false` | Inclure les messages modifiés dans les résultats |
| `includeForwarded` | `boolean` | `true` | Inclure les messages transférés dans les résultats |

## Gestion des erreurs

L'adaptateur inclut des types d'erreurs spécifiques :

- `TelegramAdapterError` - Classe d'erreur de base
- `TelegramAuthError` - Échecs d'authentification
- `TelegramRateLimitError` - Limite de débit dépassée
- `TelegramFetchError` - Erreurs de récupération de données

## Signaux de personnalité

L'adaptateur extrait les signaux de personnalité suivants :

- **Voice** : hashtags, usage des emojis, expressions courantes
- **Communication** : nombre de messages, schémas de réponse, fréquence d'édition
- **Interests** : sujets issus des hashtags et mentions
- **Sharing** : analyse des messages transférés

## Licence

BUSL 1.1
