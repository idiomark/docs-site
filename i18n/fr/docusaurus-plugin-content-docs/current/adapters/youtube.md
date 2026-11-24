---
title: Youtube
sidebar_label: Youtube
---

# @idiomark/adapter-youtube

Adaptateur YouTube pour Idiomark (Personality Compression Protocol). Extrait les données de personnalité utilisateur de YouTube, y compris les vidéos, commentaires, descriptions et informations de chaîne.

## Fonctionnalités

- **Channel Info** : nombre d'abonnés, nombre de vues, description de la chaîne
- **Videos** : titres, descriptions, vues, likes, commentaires
- **Comments** : discussions en fil avec métriques d'engagement
- **Playlists** : playlists utilisateur et activité

## Authentification

Utilise une authentification par clé d'API.

```typescript
import { YouTubeAdapter } from '@idiomark/adapter-youtube'

const adapter = new YouTubeAdapter({
  apiKey: 'your_api_key',
  channelId: 'your_channel_id'
})

await adapter.authenticate()
```

## Limites de débit

YouTube applique des quotas :
- **10 000 unités de quota par jour**
- La plupart des appels API coûtent environ 100 unités chacun

L'adaptateur suit l'utilisation du quota et avertit à l'approche des limites.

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
| `channel` | Métadonnées et statistiques de chaîne YouTube |
| `video` | Vidéos avec titres, descriptions et métriques |
| `comment` | Commentaires avec likes et réponses |

## Documentation de l'API

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [Calculateur de quota YouTube](https://developers.google.com/youtube/v3/determine_quota_cost)

## Licence

BUSL 1.1
