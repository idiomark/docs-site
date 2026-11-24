---
title: Flickr
sidebar_label: Flickr
---

# @idiomark/adapter-flickr

Adaptateur Flickr pour l'extraction Idiomark.

## Fonctionnalités

- **Photos** : téléversements utilisateur et métadonnées
- **Comments** : discussions et engagements
- **Favorites** : photos enregistrées
- **Albums** : collections de photos organisées
- **Groups** : participation communautaire
- **Tags** : métadonnées et catégorisation des photos

## Authentification

Utilise OAuth 1.0a avec une clé.

## Limites de débit

- **Requests** : 3 600 par heure (authentifié)
- **Documentation** : https://www.flickr.com/services/api/

## Utilisation

```typescript
import { FlickrAdapter } from '@idiomark/adapter-flickr'

const adapter = new FlickrAdapter({
  apiKey: 'your_api_key'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Types de données

| Type | Description |
|------|-------------|
| `photo` | Téléversements utilisateur |
| `comment` | Discussions et engagements |
| `favorite` | Photos enregistrées |
| `album` | Collections de photos |

## Licence

BUSL 1.1
