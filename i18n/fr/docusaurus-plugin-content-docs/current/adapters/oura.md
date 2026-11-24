---
title: Oura
sidebar_label: Oura
---

# @idiomark/adapter-oura

Adaptateur Oura Ring pour l'extraction Idiomark (Personality Compute Protocol).

## Fonctionnalités

- **Personal Info** : profil utilisateur de base et données démographiques
- **Sleep Data** : scores de sommeil quotidiens, phases (REM, profond, léger), efficacité
- **Activity Data** : scores d'activité quotidiens, pas, calories, heures debout
- **Readiness** : scores de readiness quotidiens basés sur le sommeil et la récupération
- **Heart Rate** : FC au repos, HRV et schémas de fréquence cardiaque quotidiens
- **Sleep Sessions** : données détaillées des sessions de sommeil avec métriques HRV
- **Workouts** : détection automatique et manuelle des entraînements
- **Tags** : notes et tags utilisateur associés aux événements de santé

## Types de données

| Type de données | Description | Insights de personnalité |
|-----------|-------------|---------------------|
| Daily Sleep | Score de sommeil, efficacité, phases | Autodiscipline, schémas de sommeil |
| Daily Activity | Pas, calories, mouvement | Niveaux d'énergie, schémas d'activité |
| Readiness | Score de récupération et de readiness | Connaissance de soi, gestion du stress |
| Heart Rate | FC au repos, HRV, schémas | Conscience de la santé physique |
| Workouts | Séances d'exercice | Orientation vers les objectifs, discipline sportive |
| Tags | Notes utilisateur | Schémas d'introspection |

## Authentification

Cet adaptateur utilise l'authentification par personal access token OAuth2 avec l'API Oura v3.

```typescript
import { OuraAdapter } from '@idiomark/adapter-oura'

const adapter = new OuraAdapter({
  accessToken: 'your-access-token'
})
```

### Obtenir des jetons d'accès

1. Créez une application Oura sur https://cloud.ouraring.com/oauth/applications
2. Complétez le flux OAuth pour obtenir un jeton d'accès
3. Les jetons expirent ; implémentez une logique de refresh token

## Utilisation

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch sleep data with options
const sleepData = await adapter.fetchDailySleep({
  limit: 90,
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

Oura applique des limites de débit selon le palier d'abonnement :
- **Palier gratuit** : requêtes limitées par jour
- **Palier membre** : limites supérieures selon le niveau d'abonnement

Cet adaptateur implémente la limitation de débit et attend à l'approche des limites.

## Analyse de personnalité

L'adaptateur Oura fournit des insights sur :

- **Health Consciousness** : suivi du sommeil, surveillance de la HRV, objectifs d'activité
- **Self-Discipline** : horaires de sommeil réguliers, routines d'entraînement
- **Stress Patterns** : scores de readiness, tendances HRV dans le temps
- **Circadian Rhythm** : régularité de l'heure de coucher, schémas de réveil
- **Recovery Awareness** : réaction de l'utilisateur au stress physique
- **Goal Setting** : objectifs d'activité, objectifs de sommeil
- **Self-Monitoring** : usage des tags, comportement de suivi de santé

## Couverture API

| Endpoint | Accès | Type de données |
|----------|--------|-----------|
| `/usercollection/personalinfo` | Profile | Données de profil utilisateur |
| `/usercollection/daily_sleep` | Sleep | Scores de sommeil quotidiens |
| `/usercollection/daily_activity` | Activity | Scores d'activité quotidiens |
| `/usercollection/daily_readiness` | Readiness | Scores de readiness quotidiens |
| `/usercollection/heartrate` | Heart Rate | Données HRV et FC quotidiennes |
| `/usercollection/workout` | Workouts | Sessions d'entraînement |
| `/usercollection/tag` | Tags | Notes/tags utilisateur |

## Limitations

- N'accède qu'aux données de l'utilisateur authentifié
- Nécessite un anneau Oura et un compte actif
- Certaines données peuvent être limitées selon le palier d'abonnement
- La disponibilité des données historiques dépend de la durée de possession de l'appareil
- L'API Oura v3 est requise ; cet adaptateur utilise la dernière version

## Licence

BUSL 1.1

## Liens

- [Documentation de l'API Oura](https://cloud.ouraring.com/docs/authentication)
- [Documentation Idiomark](https://docs.idiomark.org)
