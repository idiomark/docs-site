---
title: Devto
sidebar_label: Devto
---

# @idiomark/adapter-devto

Adaptateur DEV.to pour l'extraction Idiomark (Personality & Content Profile). Cet adaptateur récupère les articles de blog, commentaires et interactions utilisateur de DEV.to à des fins d'analyse de personnalité.

## Fonctionnalités

- **Posts** : articles de blog et contenus techniques
- **Comments** : discussions et réponses sur les articles
- **User Profile** : bio, localisation et liens sociaux
- **Tags** : sujets techniques et centres d'intérêt
- **Engagement** : réactions, commentaires et vues

## Authentification

L'adaptateur DEV.to utilise une authentification par clé d'API :

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-devto-api-key',
  username: 'username-here'
})
```

Obtenez votre clé d'API sur : https://dev.to/settings/account

## Utilisation

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-api-key',
  username: 'johndoe'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 50,
  includeComments: true,
  includeArticles: true
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

## Limites de débit

- **Limite de l'API** : 1 000 requêtes par heure et par IP
- **Intervalle minimal entre requêtes** : 1 seconde
- **Gestion automatique des limites** : intégrée

## Licence

BUSL 1.1
