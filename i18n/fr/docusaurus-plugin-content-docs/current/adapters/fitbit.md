---
title: Fitbit
sidebar_label: Fitbit
---

# @idiomark/adapter-fitbit

Adaptateur Fitbit pour l'extraction Idiomark (Personality Compute Protocol).

## Fonctionnalités

- **User Profile** : informations utilisateur de base et données démographiques
- **Activity Summaries** : pas quotidiens, calories, étages, minutes actives
- **Activity Logs** : journaux d'entraînement détaillés avec GPS et zones de fréquence cardiaque
- **Sleep Data** : efficacité du sommeil, phases (REM, profond, léger), régularité du sommeil
- **Heart Rate** : fréquence cardiaque au repos, zones de fréquence cardiaque, tendances quotidiennes
- **Weight** : suivi du poids, de l'IMC et du pourcentage de masse grasse
- **Badges** : badges de réussite et objectifs atteints
- **Friends** : connexions sociales et comparaison d'activité

## Types de données

| Type de données | Description | Insights de personnalité |
|-----------|-------------|---------------------|
| Activity Summary | Pas, calories, distance quotidiens | Orientation vers les objectifs, régularité |
| Activity Logs | Entraînements individuels | Discipline sportive, préférences sportives |
| Sleep | Phases de sommeil, efficacité | Schémas de sommeil, attention portée à soi |
| Heart Rate | FC au repos, zones | Conscience de la santé physique |
| Weight | Poids, tendances d'IMC | Souci de santé |
| Badges | Réussites obtenues | Achèvement d'objectifs, nature compétitive |

## Authentification

Cet adaptateur utilise l'authentification OAuth2 avec l'API Web Fitbit.

```typescript
import { FitbitAdapter } from '@idiomark/adapter-fitbit'

const adapter = new FitbitAdapter({
  accessToken: 'your-access-token'
})
```

### Obtenir des jetons d'accès

1. Créez une application Fitbit sur https://dev.fitbit.com/apps
2. Complétez le flux OAuth2 pour obtenir un jeton d'accès
3. Les jetons expirent généralement après 8 heures (implémentez une logique de refresh)

## Utilisation

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch activity logs
const activities = await adapter.fetchActivityLogs({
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

Fitbit applique des limites de débit :
- **Limite de requêtes** : 150 requêtes par heure

Cet adaptateur implémente la limitation de débit et attend à l'approche des limites.

## Analyse de personnalité

L'adaptateur Fitbit fournit des insights sur :

- **Health Consciousness** : objectifs de pas, suivi du poids, optimisation du sommeil
- **Goal Orientation** : régularité dans l'atteinte des objectifs quotidiens, badges obtenus
- **Discipline** : régularité des entraînements, schémas d'activité dans le temps
- **Self-Monitoring** : journalisation détaillée, suivi complet
- **Social Motivation** : activité des amis, défis, engagement sur les classements
- **Sleep Awareness** : suivi du sommeil, heures de coucher et de lever
- **Achievement Focus** : collection de badges, jalons d'objectifs

## Couverture API

| Endpoint | Accès | Type de données |
|----------|--------|-----------|
| `/user/-/profile.json` | Profile | Données de profil utilisateur |
| `/user/-/activities/date/{date}/1d.json` | Activity | Résumé quotidien |
| `/user/-/activities/list.json` | Workouts | Journaux d'activité |
| `/user/-/sleep/list.json` | Sleep | Journaux de sommeil |
| `/user/-/activities/heart/date/{date}/1d.json` | Heart Rate | Données de FC quotidiennes |
| `/user/-/body/log/weight/list.json` | Weight | Journaux de poids |
| `/user/-/badges.json` | Badges | Réussites utilisateur |
| `/user/-/friends.json` | Social | Liste d'amis |

## Limitations

- N'accède qu'aux données de l'utilisateur authentifié
- Nécessite un appareil et un compte Fitbit actifs
- Les données historiques dépendent de la durée de possession de l'appareil
- Certaines fonctionnalités peuvent nécessiter un abonnement Fitbit Premium
- Les données intraday (à la minute) peuvent être soumises à des limites de débit supplémentaires

## Licence

BUSL 1.1

## Liens

- [Documentation de l'API Fitbit](https://dev.fitbit.com/build/reference/web-api/)
- [Documentation Idiomark](https://docs.idiomark.org)
