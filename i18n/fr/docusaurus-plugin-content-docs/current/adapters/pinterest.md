---
title: Pinterest
sidebar_label: Pinterest
---

# @idiomark/adapter-pinterest

Adaptateur Pinterest pour l'extraction Idiomark (Personality & Communication Protocol).

## Fonctionnalités

- **Pins** : épingles visuelles avec descriptions, liens et métadonnées
- **Boards** : collections organisées reflétant les centres d'intérêt et les schémas d'organisation
- **Board Sections** : sous-collections au sein des boards
- **Comments** : discussions sur les pins
- **User Profile** : informations et statistiques du compte
- **Personality Signals** : analyse des préférences esthétiques, des centres d'intérêt et des schémas de communication

## Authentification

Utilise OAuth 2.0 avec un jeton d'accès de l'API Pinterest v5.

### Obtenir un jeton d'accès

1. Créez un compte développeur Pinterest sur https://developers.pinterest.com/
2. Créez une nouvelle application dans le portail Pinterest Developers
3. Utilisez le flux OAuth 2.0 pour obtenir un jeton d'accès
4. Passez le jeton d'accès à l'adaptateur

## Limites de débit

L'API Pinterest v5 autorise :
- **1 000 requêtes par heure** pour les requêtes authentifiées
- Le limiteur de débit gère automatiquement l'attente à l'approche des limites
- Utilisez `getRateLimitStats()` pour vérifier l'état actuel de la limite de débit

Documentation : https://developers.pinterest.com/docs/api/v5/

## Utilisation

### Utilisation de base

```typescript
import { PinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = new PinterestAdapter({
  accessToken: 'your_access_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.fetchData({ limit: 100 })

// Get structured output with personality signals
const structured = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeLikes: true
})

console.log(structured.metadata)
console.log(structured.personalitySignals)
```

### Utilisation de la fonction factory

```typescript
import { createPinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = createPinterestAdapter('your_access_token', {
  userId: 'optional_user_id',
  username: 'optional_username'
})

const data = await adapter.fetchData({ limit: 50 })
```

### Récupération rapide de données

```typescript
import { fetchUserPinterestData } from '@idiomark/adapter-pinterest'

const result = await fetchUserPinterestData('your_access_token', {
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeComments: true,
  includeBoards: true
})
```

## Méthodes

### `authenticate(): Promise<boolean>`

S'authentifie auprès de l'API Pinterest et récupère le profil utilisateur.

### `fetchData(options): Promise<RawContent[]>`

Récupère toutes les données pertinentes pour l'analyse de personnalité.

**Options :**
- `limit` : nombre maximal d'éléments à récupérer (défaut : 100)
- `startDate` : filtrer le contenu créé après cette date
- `endDate` : filtrer le contenu créé avant cette date
- `includeComments` : inclure les commentaires sur les pins (défaut : false)
- `includeLikes` : inclure les pins aimés (défaut : false)
- `includeBoards` : inclure les boards de l'utilisateur (défaut : true)
- `maxPins` : nombre maximal de pins à récupérer
- `maxBoards` : nombre maximal de boards à récupérer
- `maxComments` : nombre maximal de commentaires à récupérer
- `maxLikes` : nombre maximal de likes à récupérer

### `fetchPins(options): Promise<PinterestPin[]>`

Récupère les pins du profil utilisateur avec prise en charge de la pagination.

### `fetchBoards(options): Promise<PinterestBoard[]>`

Récupère les boards du profil utilisateur avec prise en charge de la pagination.

### `fetchBoardSections(boardId, options): Promise<PinterestBoardSection[]>`

Récupère les sections d'un board spécifique.

### `fetchBoardPins(boardId, options): Promise<PinterestPin[]>`

Récupère les pins d'un board spécifique.

### `fetchComments(options): Promise<PinterestComment[]>`

Récupère les commentaires sur les pins de l'utilisateur.

### `fetchLikes(options): Promise<PinterestLike[]>`

Récupère les pins aimés/enregistrés par l'utilisateur.

### `fetchUser(): Promise<PinterestUser>`

Récupère les informations de profil utilisateur.

### `getStructuredOutput(options): Promise<PinterestAdapterOutput>`

Récupère les données et renvoie une sortie structurée avec les signaux de personnalité.

### `getRateLimitStats()`

Renvoie les statistiques actuelles de limite de débit :
- `requestsMade` : nombre de requêtes effectuées dans la fenêtre actuelle
- `maxRequests` : nombre maximal de requêtes autorisées par fenêtre
- `remaining` : requêtes restantes dans la fenêtre actuelle
- `resetsAt` : moment de réinitialisation de la fenêtre de limite de débit

### `normalize(raw): NormalizedContent`

Normalise le contenu Pinterest brut au format standard Idiomark.

## Types de données

### Pin

Représente une épingle visuelle avec :
- `id` : identifiant unique
- `title` : titre du pin
- `description` : description du pin
- `link` : URL source
- `media` : informations média (images, vidéo)
- `created_at` : horodatage de création
- `metrics` : métriques d'engagement (enregistrements, commentaires)

### Board

Représente une collection organisée avec :
- `id` : identifiant unique
- `name` : nom du board
- `description` : description du board
- `category` : catégorie du board
- `pin_count` : nombre de pins dans le board
- `follower_count` : nombre d'abonnés
- `privacy` : paramètre de confidentialité (PUBLIC, SECRET, etc.)

### Comment

Représente une discussion sur un pin avec :
- `id` : identifiant unique
- `text` : texte du commentaire
- `created_at` : horodatage de création
- `likes` : nombre de likes
- `reply_count` : nombre de réponses

### Personality Signals

L'adaptateur extrait des signaux de personnalité incluant :

- **Voice** : expressions courantes, longueur des descriptions, catégories
- **Interests** : noms des boards, domaines des pins, catégories
- **Aesthetic** : nombre de pins/boards, usage de médias riches, couleurs préférées
- **Communication** : schémas de commentaires, analyse de sentiment

## Gestion des erreurs

L'adaptateur fournit des types d'erreurs spécifiques :

```typescript
import {
  PinterestAdapterError,
  PinterestRateLimitError,
  PinterestAuthError,
  PinterestFetchError
} from '@idiomark/adapter-pinterest'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof PinterestRateLimitError) {
    console.log('Rate limit exceeded, please wait')
  } else if (error instanceof PinterestAuthError) {
    console.log('Authentication failed, check your token')
  } else if (error instanceof PinterestFetchError) {
    console.log('Fetch error:', error.message)
  }
}
```

## Licence

BUSL 1.1
