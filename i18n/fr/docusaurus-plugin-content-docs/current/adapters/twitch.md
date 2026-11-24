---
title: Twitch
sidebar_label: Twitch
---

# @idiomark/adapter-twitch

Adaptateur Twitch pour l'extraction Idiomark.

## Fonctionnalités

- **Streams** : diffusions vidéo en direct
- **VODs** : contenus vidéo à la demande
- **Clips** : moments marquants des streams
- **Chat** : chat en temps réel pendant les streams
- **Channels** : chaînes communautaires

## Authentification

Utilise OAuth 2.0 avec un jeton d'accès utilisateur.

## Limites de débit

- **Requests** : 800 par minute
- **Documentation** : https://dev.twitch.tv/docs/api

## Utilisation

```typescript
import { TwitchAdapter } from '@idiomark/adapter-twitch'

const adapter = new TwitchAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Types de données

| Type | Description |
|------|-------------|
| `stream` | Diffusions vidéo en direct |
| `vod` | Vidéo à la demande |
| `clip` | Moments marquants |
| `chat` | Messages en temps réel |
| `channel` | Publications de chaîne |

## Licence

BUSL 1.1
