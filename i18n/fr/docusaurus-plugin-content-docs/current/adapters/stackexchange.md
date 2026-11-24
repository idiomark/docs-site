---
title: Stackexchange
sidebar_label: Stackexchange
---

# @idiomark/adapter-stackexchange

Adaptateur Stack Exchange pour Idiomark (Personality Compression Protocol). Extrait les données de personnalité utilisateur du réseau Stack Exchange (Stack Overflow, Super User, etc.), y compris les questions, réponses, commentaires et réputation.

## Fonctionnalités

- **User Profile** : réputation, badges, statistiques du compte
- **Questions** : titres, descriptions, tags, votes, réponses
- **Answers** : solutions de code, explications, statut d'acceptation
- **Comments** : discussions et clarifications techniques

## Authentification

Utilise une clé d'API ou une authentification OAuth 2.0.

```typescript
import { StackExchangeAdapter } from '@idiomark/adapter-stackexchange'

const adapter = new StackExchangeAdapter({
  apiKey: 'your_api_key', // optionnel
  accessToken: 'your_access_token', // optionnel
  accountId: 'user_account_id',
  site: 'stackoverflow' // par défaut, prend en charge les 170+ sites
})

await adapter.authenticate()
```

## Limites de débit

Stack Exchange applique des quotas :
- **300 requêtes par jour** (par IP)
- Limites supérieures pour les applications authentifiées avec jeton d'accès

L'adaptateur suit le quota et avertit à l'approche des limites.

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
| `profile` | Réputation, badges et statistiques utilisateur |
| `question` | Questions avec tags, votes et réponses |
| `answer` | Réponses avec code et statut d'acceptation |
| `comment` | Commentaires et discussions techniques |

## Sites pris en charge

Cet adaptateur fonctionne avec les 170+ sites Stack Exchange :
- Stack Overflow
- Super User
- Server Fault
- Mathematics
- Physics
- Et plus de 160 autres

## Documentation de l'API

- [API Stack Exchange](https://api.stackexchange.com/)
- [Documentation de l'API Stack Exchange](https://api.stackexchange.com/docs)

## Licence

BUSL 1.1
