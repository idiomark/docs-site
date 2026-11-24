---
title: Steam
sidebar_label: Steam
---

# Adaptateur Steam pour Idiomark

Récupère la bibliothèque de jeux, les succès, les avis et les données de profil depuis l'API Web Steam à des fins d'analyse de personnalité.

## Fonctionnalités

- ✅ Bibliothèque de jeux avec statistiques de temps de jeu
- ✅ Données de succès (schémas de complétion)
- ✅ Avis utilisateur (contenu textuel riche pour la personnalité)
- ✅ Contributions au Workshop (signaux de créativité)
- ✅ Liste d'amis (connexions sociales)
- ✅ Informations de profil
- ✅ Limitation de débit (300 requêtes/minute)
- ✅ Résolution automatique du Steam ID depuis les URL vanity

## Authentification

Nécessite une **Steam Web API Key** :

1. Obtenez votre clé d'API sur [steamcommunity.com/dev](https://steamcommunity.com/dev)
2. Enregistrez-vous avec votre compte Steam
3. Utilisez la clé avec cet adaptateur

```typescript
import { createSteamAdapter } from '@idiomark/adapter-steam'

const adapter = createSteamAdapter('YOUR_API_KEY', {
  steamId: '76561198000000000', // Optional
  username: 'gaben' // Optional vanity URL
})

// Authenticate
await adapter.authenticate()

// Fetch data
const data = await adapter.getStructuredOutput({
  includeLibrary: true,
  includeAchievements: true,
  includeReviews: true,
  includeWorkshop: true
})
```

## Signaux de personnalité extraits

| Type de signal | Description |
|-------------|-------------|
| **Playstyle** | complétionniste, explorateur, compétitif, social ou occasionnel |
| **Genre Preferences** | genres de jeux les plus joués |
| **Dedication** | faible, moyenne, élevée ou extrême (selon le temps de jeu) |
| **Achievement Rate** | pourcentage de succès débloqués |
| **Social Gaming** | analyse du temps de jeu coopétitif vs compétitif |
| **Communication** | analyse du texte des avis (sentiment, vocabulaire) |
| **Creativity** | contributions au Workshop et mods |

## Endpoints API utilisés

| Endpoint | Objectif |
|----------|---------|
| `ISteamUser/GetPlayerSummaries` | Données de profil |
| `IPlayerService/GetOwnedGames` | Bibliothèque de jeux |
| `ISteamUserStats/GetPlayerAchievements` | Succès |
| `ISteamUser/GetReviews` | Avis utilisateur |
| `ISteamRemoteStorage/GetPublishedFileDetails` | Éléments du Workshop |
| `ISteamUser/GetFriendList` | Liste d'amis |
| `ISteamUser/ResolveVanityURL` | Nom d'utilisateur vers Steam ID |

## Limites de débit

- **300 requêtes par minute** (limite conservatrice)
- Environ 100 000 appels par jour (limite réelle de Steam)
- Throttling automatique intégré

## Types de données

```typescript
interface SteamProfileStats {
  totalGames: number
  totalPlaytime: number // Hours
  favoriteGenres: string[]
  achievementCount: number
  achievementCompletionRate: number
  reviewCount: number
  workshopContributions: number
  friendCount: number
  accountAge: number // Days
  mostPlayedGames: Array<{
    name: string
    playtime: number
  }>
  genrePreferences: Array<{
    genre: string
    totalPlaytime: number
    gameCount: number
  }>
}
```

## Licence

BUSL 1.1
