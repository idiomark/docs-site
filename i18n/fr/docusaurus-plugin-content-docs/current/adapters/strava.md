---
title: Strava
sidebar_label: Strava
---

# @idiomark/adapter-strava

Adaptateur Strava pour l'extraction Idiomark (Personality Compute Protocol).

## Fonctionnalités

- **User Profile** : récupération des données de profil athlète, y compris nom, localisation, clubs et équipement
- **Activities** : récupération des activités de course, cyclisme, natation et autres sports avec métriques détaillées
- **Routes** : accès aux itinéraires GPS et parcours créés par l'utilisateur
- **Comments** : récupération des commentaires publiés sur les activités
- **Statistics** : obtention de statistiques complètes sur la vie et l'activité récente

## Types de données

| Type de données | Description | Insights de personnalité |
|-----------|-------------|---------------------|
| Activities | Courses, sorties vélo, nages avec distance, durée, dénivelé | Orientation vers les objectifs, persévérance, discipline |
| Routes | Itinéraires GPS et parcours planifiés | Comportement de planification, schémas d'exploration |
| Comments | Commentaires d'activité et kudos | Engagement social, style d'encouragement |
| Stats | Statistiques cumulées et de l'année en cours | Engagement à long terme, focus sur la réussite |

## Authentification

Cet adaptateur utilise l'authentification OAuth2 avec Strava.

```typescript
import { StravaAdapter } from '@idiomark/adapter-strava'

const adapter = new StravaAdapter({
  accessToken: 'your-access-token',
  refreshToken: 'your-refresh-token' // optional
})
```

### Obtenir des jetons d'accès

1. Créez une application Strava sur https://www.strava.com/settings/api
2. Complétez le flux OAuth pour obtenir un jeton d'accès
3. Les jetons expirent après 6 heures ; utilisez le refresh token pour en obtenir de nouveaux

## Utilisation

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activities with options
const activities = await adapter.fetchActivities({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## Limites de débit

Strava applique les limites de débit suivantes :
- **Court terme** : 100 requêtes par 15 minutes
- **Long terme** : 1 000 requêtes par jour

Cet adaptateur gère automatiquement les limites de débit et attend à l'approche des limites.

## Analyse de personnalité

L'adaptateur Strava fournit des insights sur :

- **Goal Orientation** : fréquence d'activité, comportement de fixation d'objectifs
- **Persistence** : régularité dans le temps, séries, défis relevés
- **Social Engagement** : kudos donnés/reçus, participation aux clubs
- **Achievement Focus** : suivi des records personnels, compétition par segment, défis
- **Discipline** : entraînements matinaux, régularité de l'entraînement
- **Risk Taking** : VTT, itinéraires techniques, sports extrêmes

## Couverture API

| Endpoint | Accès | Type de données |
|----------|--------|-----------|
| `/athlete` | Profile | Données de profil utilisateur |
| `/athlete/activities` | Activities | Liste des activités |
| `/athlete/routes` | Routes | Itinéraires créés |
| `/activities/{id}/comments` | Comments | Commentaires d'activité |
| `/athletes/{id}/stats` | Stats | Statistiques cumulées |

## Limitations

- N'accède qu'aux données de l'utilisateur authentifié
- Les activités privées sont incluses mais non accessibles pour les autres utilisateurs
- Certaines fonctionnalités premium peuvent nécessiter un abonnement Strava
- L'accès aux données historiques dépend de l'ancienneté du compte Strava de l'utilisateur

## Licence

BUSL 1.1

## Liens

- [Documentation de l'API Strava](https://developers.strava.com/docs/reference/)
- [Documentation Idiomark](https://docs.idiomark.org)
