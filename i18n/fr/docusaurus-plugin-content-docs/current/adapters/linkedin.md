---
title: Linkedin
sidebar_label: Linkedin
---

# @idiomark/adapter-linkedin

Adaptateur LinkedIn pour l'extraction Idiomark.

## Fonctionnalités

- **User Profile** : titre professionnel, résumé, spécialité, postes, expérience
- **Posts** : contenus longs avec pièces jointes multimédias
- **Comments** : discussions en fil
- **Connections** : contacts du réseau professionnel

## Authentification

Utilise OAuth 2.0 avec un jeton d'accès.

## Limites de débit

- **Requests** : 500 par jour (variable selon l'endpoint)
- **Fenêtre** : jour
- **Documentation** : https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow

## Utilisation

```typescript
import { LinkedInAdapter } from '@idiomark/adapter-linkedin'

const adapter = new LinkedInAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## Types de données

| Type | Description |
|------|-------------|
| `profile` | Profil utilisateur avec informations professionnelles |
| `post` | Publications LinkedIn au contenu riche |
| `comment` | Commentaires et discussions |

## Licence

BUSL 1.1
