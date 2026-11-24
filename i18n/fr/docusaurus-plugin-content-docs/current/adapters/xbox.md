---
title: Xbox
sidebar_label: Xbox
---

# Adaptateur Xbox pour Idiomark

Récupère la bibliothèque de jeux, les succès, les clips et les données de profil depuis l'API Xbox Live à des fins d'analyse de personnalité.

## Fonctionnalités

- ✅ Profil avec gamerscore et ancienneté
- ✅ Bibliothèque de jeux avec données de succès
- ✅ Suivi de la progression des succès
- ✅ Clips de jeu (signaux de création de contenu)
- ✅ Fil d'activité
- ✅ Liste d'amis et connexions sociales
- ✅ Limitation de débit (200 requêtes/minute)
- ✅ Authentification OAuth 2.0 via Microsoft Identity Platform

## Authentification

Nécessite un jeton d'accès **Microsoft OAuth 2.0** :

1. Enregistrez votre application sur le [portail Azure](https://portal.azure.com/)
2. Configurez le flux de redirection OAuth 2.0
3. L'utilisateur autorise et vous recevez un jeton d'accès
4. Utilisez le jeton avec cet adaptateur

```typescript
import { createXboxAdapter } from '@idiomark/adapter-xbox'

const adapter = createXboxAdapter('YOUR_ACCESS_TOKEN', {
  userId: 'xuid(123456789)', // Optional
  gamertag: 'Gamertag' // Optional
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeProfile: true,
  includeGames: true,
  includeAchievements: true,
  includeClips: true,
  includeActivity: true
})
```

## Signaux de personnalité extraits

| Type de signal | Description |
|-------------|-------------|
| **Playstyle** | axé sur les succès, social, compétitif, occasionnel ou créateur |
| **Genre Preferences** | genres de jeux les plus joués |
| **Dedication** | basé sur le gamerscore par jour |
| **Creativity** | fréquence de création de clips |
| **Social Gaming** | focus multijoueur, activité en groupe |
| **Values** | assiduité, créativité, engagement social, esprit de compétition |

## Endpoints API utilisés

| Endpoint | Objectif |
|----------|---------|
| Achievements API | Succès utilisateur |
| Profile API | Profil utilisateur et gamerscore |
| Titles API | Bibliothèque de jeux |
| Activity API | Fil d'activité |
| Clips API | Clips de jeu |
| People/Social API | Liste d'amis |

## Limites de débit

- **200 requêtes par minute** (limite conservatrice)
- Throttling automatique intégré

## Types de données

```typescript
interface XboxProfileStats {
  totalGames: number
  totalGamerscore: number
  totalAchievements: number
  achievementCompletionRate: number
  clipCount: number
  screenshotCount: number
  friendCount: number
  accountAge: number // Days
  favoriteGenres: string[]
  mostPlayedGames?: Array<{
    name: string
    gamerscore: number
  }>
  activityLevel: 'low' | 'medium' | 'high'
}
```

## Flux d'authentification

L'adaptateur Xbox nécessite un jeton d'accès OAuth 2.0. Pour une utilisation en production :

1. **Enregistrer l'application** sur le portail Azure
2. **Rediriger l'utilisateur** vers la connexion Microsoft
3. **Recevoir le callback** avec le code d'autorisation
4. **Échanger le code** contre un jeton d'accès
5. **Obtenir le XUID** depuis le service de profil Xbox

## Licence

BUSL 1.1
