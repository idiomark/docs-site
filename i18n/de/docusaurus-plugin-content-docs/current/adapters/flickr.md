---
title: Flickr
sidebar_label: Flickr
---

# @idiomark/adapter-flickr

Flickr-Adapter für die Idiomark-Extraktion.

## Funktionen

- **Fotos**: Uploads und Metadaten des Nutzers
- **Kommentare**: Diskussion und Engagement
- **Favoriten**: gespeicherte Fotos
- **Alben**: organisierte Fotosammlungen
- **Gruppen**: Community-Teilnahme
- **Tags**: Foto-Metadaten und Kategorisierung

## Authentifizierung

Verwendet OAuth 1.0a mit Key.

## Rate Limits

- **Anfragen**: 3600 pro Stunde (authentifiziert)
- **Dokumentation**: https://www.flickr.com/services/api/

## Verwendung

```typescript
import { FlickrAdapter } from '@idiomark/adapter-flickr'

const adapter = new FlickrAdapter({
  apiKey: 'your_api_key'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Datentypen

| Typ | Beschreibung |
|------|-------------|
| `photo` | Uploads des Nutzers |
| `comment` | Diskussion und Engagement |
| `favorite` | gespeicherte Fotos |
| `album` | Fotosammlungen |

## Lizenz

BUSL 1.1
