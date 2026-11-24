---
title: Whoop
sidebar_label: Whoop
---

# @idiomark/adapter-whoop

Adaptateur Whoop pour l'extraction Idiomark (Personality Compute Protocol).

## Fonctionnalités

- **User Profile** : informations utilisateur de base et données démographiques
- **Daily Cycles** : scores de strain, récupération et sommeil pour chaque jour
- **Sleep Data** : phases de sommeil détaillées (REM, profond, léger), fréquence respiratoire, cycles de sommeil
- **Workouts** : séances d'exercice avec scores de strain, zones de fréquence cardiaque et dépense énergétique
- **Journal Entries** : journaux utilisateur pour la fatigue, le stress, la douleur et les comportements
- **Body Metrics** : suivi du poids, du pourcentage de masse grasse, de la masse maigre et de l'IMC

## Types de données

| Type de données | Description | Insights de personnalité |
|-----------|-------------|---------------------|
| Cycles | Scores quotidiens de strain/récupération | Gestion du stress, schémas de récupération |
| Sleep | Phases de sommeil, efficacité, HRV | Discipline du sommeil, connaissance de soi |
| Workouts | Strain d'activité, fréquence cardiaque, énergie | Orientation vers les objectifs, discipline sportive |
| Journal | Fatigue, stress et douleur auto-déclarés | Introspection, conscience émotionnelle |
| Body | Poids, tendances de composition corporelle | Souci de santé, image corporelle |

## Authentification

Cet adaptateur utilise l'authentification OAuth2 avec l'API Whoop.

```typescript
import { WhoopAdapter } from '@idiomark/adapter-whoop'

const adapter = new WhoopAdapter({
  accessToken: 'your-access-token'
})
```

### Obtenir des jetons d'accès

1. Enregistrez votre application sur le Whoop Developer Portal
2. Complétez le flux OAuth2 pour obtenir un jeton d'accès
3. Le jeton inclut le user_id pour les requêtes API

## Utilisation

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Fetch cycles (daily strain/recovery)
const cycles = await adapter.fetchCycles({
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

Whoop applique des limites de débit :
- **Limite de requêtes** : environ 1 000 requêtes par 15 minutes

Cet adaptateur implémente la limitation de débit et attend à l'approche des limites.

## Analyse de personnalité

L'adaptateur Whoop fournit des insights sur :

- **Recovery Discipline** : scores de récupération réguliers, écoute de son corps
- **Stress Management** : réaction de l'utilisateur aux périodes de strain élevé
- **Goal Orientation** : régularité des entraînements, objectifs de strain
- **Self-Awareness** : usage du journal, déclaration précise de la fatigue et du stress
- **Health Consciousness** : optimisation du sommeil, suivi corporel
- **Performance Focus** : gestion du strain, équilibre de la charge d'entraînement
- **Emotional Regulation** : schémas de suivi du stress et de la douleur

## Couverture API

| Endpoint | Accès | Type de données |
|----------|--------|-----------|
| `/users/profile/basic` | Profile | Données de profil utilisateur |
| `/cycles/users/{id}/cycles` | Cycles | Strain/récupération/sommeil quotidiens |
| `/activities/sleep/users/{id}/sleeps` | Sleep | Données de sommeil détaillées |
| `/activities/workouts/users/{id}/workouts` | Workouts | Séances d'exercice |
| `/metrics/body/users/{id}/body` | Body | Composition corporelle |
| `/journal-service/journal/users/{id}/journalEntries` | Journal | Entrées de journal utilisateur |

## Limitations

- N'accède qu'aux données de l'utilisateur authentifié
- Nécessite un abonnement Whoop actif
- La disponibilité des données historiques dépend de l'ancienneté du compte
- Certaines métriques peuvent ne pas être disponibles pour tous les utilisateurs (p. ex. composition corporelle)

## Licence

BUSL 1.1

## Liens

- [Documentation de l'API Whoop](https://developer.whoop.com/)
- [Documentation Idiomark](https://docs.idiomark.org)
