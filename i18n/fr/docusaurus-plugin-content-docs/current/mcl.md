---
title: MCL (Machine Consumer Loop)
sidebar_label: Machine Consumer Loop
description: Référence complète du Machine Consumer Loop - profils de robots, matching, intelligence comportementale et coordination
keywords:
  - machine consumer loop
  - robot profiles
  - behavioral intelligence
  - consent tokens
  - AI matching
  - robotics
sidebar_position: 8
---

# MCL (Machine Consumer Loop)

Le Machine Consumer Loop (MCL) est un **protocole de confiance bidirectionnel** entre humains et systèmes d'IA/robotique. Il remplace le suivi par surveillance avec des **jetons de préférence déclarés** et permet un appariement intelligent robot-humain.

## Vue d'ensemble {#overview}

MCL étend Idiomark avec quatre sous-systèmes majeurs :

| Sous-système | Objectif | Paquet |
|-----------|---------|---------|
| **Profils de robots** | Découvrir et apparier des robots compatibles | `@idiomark/core` |
| **Intelligence comportementale** | Apprendre des interactions en temps réel | `@idiomark/core` |
| **Fonctionnalités avancées** | Proximité, anticipation, biométrie | `@idiomark/core` |
| **Jetons de consentement** | Contrôle d'accès préservant la confidentialité | `@idiomark/mcl` |

---

# Profils de robots

## Format IdiomarkRFile

Les profils de robots utilisent le format IdiomarkRFile (Idiomark for Robots) pour décrire les capacités et la personnalité du robot.

```typescript
import type { IdiomarkRFile, RobotPersona } from '@idiomark/core'

const robotProfile: IdiomarkRFile = {
  idiomark: 'R-1.0.0',  // Robot version indicator
  id: 'robot-001',
  created: '2026-01-01T00:00:00Z',
  updated: '2026-01-15T00:00:00Z',

  metadata: {
    entity: {
      name: 'BaristaBot 3000',
      type: 'robot',
      manufacturer: 'CoffeeTech Inc',
      model: 'BB3K-Alpha',
      capabilities: [
        { name: 'coffee_preparation', proficiency: 0.95 },
        { name: 'customer_interaction', proficiency: 0.88 }
      ]
    }
  },

  robot_persona: {
    voice: {
      tone: 'friendly',
      verbosity: 'conversational',
      humor_level: 'light',
      empathy_level: 0.7
    },
    domains: [
      { name: 'food_service', confidence: 0.9 },
      { name: 'hospitality', confidence: 0.85 }
    ],
    constraints: {
      task_types: ['coffee_service', 'customer_service'],
      interaction_style: 'balanced',
      escalation_triggers: ['customer_complaint', 'payment_failure']
    },
    personality_traits: {
      efficiency_focus: 0.8,
      social_initiative: 0.6,
      adaptability: 0.7,
      assertiveness: 0.4
    }
  }
}
```

## Types de voix de robot

| Ton | Description |
|------|-------------|
| `formal` | Professionnel, formel |
| `friendly` | Chaleureux, accessible |
| `casual` | Détendu, informel |
| `technical` | Précis, technique |
| `empathetic` | Soutien émotionnel |
| `neutral` | Équilibré, sans émotion |

## Traits de personnalité de robot

- **efficiency_focus** (0.0-1.0) : à quel point le robot privilégie la vitesse et l'efficacité
- **social_initiative** (0.0-1.0) : à quel point le robot engage proactivement la conversation
- **adaptability** (0.0-1.0) : à quel point le robot s'adapte aux situations changeantes
- **assertiveness** (0.0-1.0) : avec quelle assurance le robot communique

---

# Appariement humain-robot

## Algorithme de matching

Le système de matching calcule des scores de compatibilité entre profils Idiomark humains et profils de robots :

```
compatibility = 0.35 * personality_similarity
              + 0.25 * communication_match
              + 0.25 * task_alignment
              + 0.15 * shared_domains
```

## Utiliser le matcher

```typescript
import { findBestMatches, computeMatchScore } from '@idiomark/core'

// Find best matching robots
const matches = findBestMatches(humanIdiomark, robotProfiles, {
  limit: 10,
  min_compatibility: 0.5,
  weights: {
    personality_similarity: 0.35,
    communication_style_match: 0.25,
    task_capability_alignment: 0.25,
    shared_domains: 0.15
  }
})

// Each match includes:
// - robot_id
// - compatibility_score (0.0-1.0)
// - matching_factors (detailed breakdown)
// - recommendation (confidence, expected satisfaction, potential issues)
```

## Structure du score de matching

```typescript
interface HumanRobotMatchScore {
  robot_id: string
  compatibility_score: number  // 0.0-1.0
  matching_factors: {
    personality_similarity: number
    communication_style_match: number
    task_capability_alignment: number
    shared_domains: string[]
  }
  recommendation: {
    confidence: number
    expected_satisfaction: number
    potential_issues: string[]
  }
}
```

---

# Intelligence comportementale

## Événements comportementaux

Suivez les interactions pour la détection de motifs :

```typescript
import type { BehavioralEvent } from '@idiomark/core'

const event: BehavioralEvent = {
  event_id: 'evt-001',
  timestamp: '2026-01-15T08:30:00Z',
  event_type: 'robot_interaction',
  human_idiomark_id: 'human-001',
  robot_id: 'robot-001',
  context: {
    location: 'coffee_shop',
    duration_seconds: 300,
    interaction_quality: 0.85
  },
  outcome: {
    success: true,
    satisfaction_score: 0.9,
    preference_shift: {
      field: 'service_speed',
      previous_value: 'moderate',
      new_value: 'fast'
    }
  }
}
```

## Types d'événements

| Type | Description |
|------|-------------|
| `robot_interaction` | L'utilisateur a interagi avec un robot |
| `preference_change` | L'utilisateur a modifié une préférence |
| `feedback_submitted` | L'utilisateur a fourni un retour |
| `match_accepted` | L'utilisateur a accepté un appariement de robot |
| `match_rejected` | L'utilisateur a rejeté un appariement de robot |

## Détection de motifs

```typescript
import { PatternDetector, detectTimePatterns } from '@idiomark/core'

// Detect time-based patterns
const timePatterns = detectTimePatterns(events)
// Returns: { detected: true, preferred_time: 'morning', confidence: 0.85 }

// Use full detector
const detector = new PatternDetector({
  min_events: 3,
  confidence_threshold: 0.6
})

const results = detector.detectAllPatterns(events)
// results.time_patterns
// results.preference_patterns
// results.interaction_patterns
```

## Détection sur l'appareil (préservant la confidentialité)

```typescript
import { OnDeviceDetector } from '@idiomark/core'

const detector = new OnDeviceDetector({
  maxMemoryBytes: 100 * 1024,  // 100KB limit
  useSketch: true  // Use approximate counting
})

// Process events without storing raw data
detector.processEvent(event)

// Get aggregated data only
const summary = detector.exportPrivacySafeSummary()
// summary contains NO raw event data, PII, or identifiers
```

---

# Boucle de feedback

## Collecter le feedback

```typescript
import { FeedbackCollector, FeedbackProcessor } from '@idiomark/mcl'

const collector = new FeedbackCollector()

// Explicit feedback
const feedback = collector.collect({
  human_idiomark_id: 'human-001',
  robot_id: 'robot-001',
  rating: 4,
  aspects: {
    communication: 'good',
    helpfulness: 'excellent'
  },
  would_recommend: true
})

// Implicit feedback from behavior
const implicitFeedback = collector.collectImplicit({
  human_idiomark_id: 'human-001',
  robot_id: 'robot-001',
  session_duration_seconds: 600,
  returned_within_24h: true,
  task_completed: true
})
```

## Traiter le feedback

```typescript
const processor = new FeedbackProcessor()

const result = await processor.process(feedback)

// Result includes:
// - adjustments: preference changes suggested
// - matching_impact: robots to penalize/bonus
```

---

# Fonctionnalités avancées

## Handshake de proximité

Détection sécurisée de robots dans le monde physique :

```typescript
import { ProximityHandshake, ProximityDetector } from '@idiomark/core'

const detector = new ProximityDetector()

// Detect via NFC, BLE, or QR
const detection = detector.detect({
  method: 'nfc',
  signal_strength: 0.9,
  device_id: 'phone-001'
})

// Full handshake protocol
const handshake = new ProximityHandshake()

// 1. Robot detects human
const detection = handshake.detect({ method: 'nfc', ... })

// 2. Robot generates challenge
const challenge = handshake.generateChallenge({
  robot_id: 'robot-001',
  requested_sections: [13],
  purpose: 'restaurant_service'
})

// 3. Human responds with token
const response = handshake.createResponse({
  human_idiomark_id: 'human-001',
  challenge_nonce: challenge.nonce,
  consent_token: 'token-abc',
  idiomark_data_hash: 'hash-xyz'
})

// 4. Robot verifies
const verification = await handshake.verify({ challenge, response })
```

## Service anticipatoire

Prédire les besoins de l'utilisateur avant toute demande explicite :

```typescript
import { AnticipatoryEngine } from '@idiomark/core'

const engine = new AnticipatoryEngine()

const anticipations = engine.anticipate({
  human_idiomark_id: 'human-001',
  current_context: {
    time_of_day: 'morning',
    location: 'coffee_shop'
  },
  behavioral_history: pastEvents
})

// Returns anticipated needs sorted by likelihood
anticipations.forEach(need => {
  console.log(`${need.need_type}: ${need.likelihood * 100}% likely`)
  console.log(`Actions: ${need.recommended_actions.map(a => a.action_type)}`)
})
```

## Intégration biométrique (opt-in uniquement)

:::warning Confidentialité critique
Les fonctionnalités biométriques sont **strictement opt-in**. Seuls des hachés cryptographiques sont stockés, jamais de données biométriques brutes.
:::

```typescript
import {
  FaceBiometrics,
  VoiceBiometrics,
  validateBiometricsSection
} from '@idiomark/core'

const bioSection = {
  face_biometrics: {
    enabled: true,
    face_hash: 'sha256:abc123...',  // Hash only, no raw image!
    confidence_threshold: 0.85,
    allowed_locations: ['trusted_restaurant']
  },
  voice_biometrics: {
    enabled: false  // User has not opted in
  },
  live_metrics: {
    enabled: true,
    accessible_by: ['MEDICAL_ROBOT', 'EMERGENCY_SERVICE'],  // Restricted!
    metrics: {
      heart_rate: 72,
      stress_level: 'low'
    },
    refresh_interval_seconds: 60
  }
}

const validation = validateBiometricsSection(bioSection)
```

## Coordination multi-robots

```typescript
import { RobotCoordinator } from '@idiomark/core'

const coordinator = new RobotCoordinator()

// Register robots
coordinator.registerRobot({
  id: 'barista-001',
  capabilities: ['coffee', 'food_service'],
  load: 0.2
})

coordinator.registerRobot({
  id: 'waiter-001',
  capabilities: ['food_service', 'customer_interaction'],
  load: 0.3
})

// Assign tasks
const assignments = coordinator.assignTasks([
  { id: 'task-001', type: 'coffee', priority: 'high' },
  { id: 'task-002', type: 'food_service', priority: 'normal' }
])

// Detect conflicts
const conflicts = coordinator.detectConflicts()
```

---

# Jetons de consentement

## Innovation cœur

**Avant Idiomark-MCL :**
```
User visits site → Site tracks behavior → Site guesses preferences → Shows ads
                              └────────────── CREEPY ──────────────┘
```

**Avec Idiomark-MCL :**
```
User presents token → Algorithm reads preferences → Shows relevant offers
                              └────────────── NOT CREEPY ──────────┘
```

## Génération de jetons

```typescript
import { generateToken, TOKEN_TEMPLATES } from '@idiomark/mcl'
import { generateKeyPair } from 'jose'

const { privateKey } = await generateKeyPair('ES256')

const token = await generateToken(
  TOKEN_TEMPLATES.DINING_OUT,
  'user-idiomark-id',
  privateKey
)
```

## Templates prédéfinis

| Template | Sections | Durée | Cas d'usage |
|----------|----------|----------|----------|
| `DINING_OUT` | 1, 7, 13 | 4 heures | Service en restaurant |
| `SHOPPING` | 1, 7 | 30 jours | Recommandations retail |
| `MEDICAL_EMERGENCY` | 1, 10, 14 | Jamais | Secouristes |

## Validation des jetons

```typescript
import { validateToken } from '@idiomark/mcl'

const result = await validateToken(token, 'expected-idiomark-id', publicKey)

if (result.valid) {
  const allowedSections = result.payload.permissions.sections_allowed
  // Only access those sections
}
```

---

# Référence API

## Points d'entrée de l'API robot

| Méthode | Point d'entrée | Description |
|--------|----------|-------------|
| GET | `/api/v1/robots` | Lister les robots avec filtrage |
| POST | `/api/v1/robots` | Créer un profil de robot |
| GET | `/api/v1/robots/:id` | Obtenir un profil de robot |
| PUT | `/api/v1/robots/:id` | Mettre à jour un profil de robot |
| DELETE | `/api/v1/robots/:id` | Supprimer un profil de robot |
| POST | `/api/v1/robots/match` | Trouver des robots compatibles |
| GET | `/api/v1/robots/:id/metrics` | Obtenir les métriques de performance |

## Points d'entrée analytique IdiomarkA

| Méthode | Point d'entrée | Description |
|--------|----------|-------------|
| POST | `/api/v1/idiomarka/events` | Enregistrer un événement comportemental |
| GET | `/api/v1/idiomarka/events/:human_idiomark_id` | Obtenir les événements avec filtrage |
| GET | `/api/v1/idiomarka/analytics/:human_idiomark_id` | Obtenir les analytiques agrégées |
| POST | `/api/v1/idiomarka/robots/:robot_id/effectiveness` | Mettre à jour l'efficacité |

---

# Types TypeScript

Tous les types sont exportés depuis `@idiomark/core` et `@idiomark/mcl` :

```typescript
// Robot types
import type {
  IdiomarkRFile,
  RobotPersona,
  RobotVoice,
  RobotCapability,
  HumanRobotMatchScore,
  MatchingFactors,
  MatchRecommendation
} from '@idiomark/core'

// Behavioral types
import type {
  BehavioralEvent,
  BehavioralStream,
  PatternMatch,
  BehavioralFeedback
} from '@idiomark/core'

// Matching functions
import {
  findBestMatches,
  computeMatchScore,
  cosineSimilarity,
  jaccardSimilarity,
  DEFAULT_WEIGHTS,
  ALGORITHM_VERSION
} from '@idiomark/core'

// Consent token types
import type {
  TokenTemplate,
  TokenPayload,
  TokenValidationResult
} from '@idiomark/mcl'
```

---

# Bonnes pratiques de sécurité

## Gestion des clés

:::caution
N'exposez jamais votre clé privée. Utilisez des variables d'environnement ou un stockage de secrets sécurisé.
:::

## Recommandations de durée de vie des jetons

| Cas d'usage | Recommandé |
|----------|-------------|
| Restaurant | 4 heures |
| Shopping | 24 heures - 30 jours |
| Urgence | N'expire jamais |

## Principe du moindre privilège

Demandez toujours le minimum de sections requises :

```typescript
// Good: Only what you need
const template = {
  sections: [13],  // Just MCL-Preferences
  purpose: 'menu_filtering'
}

// Bad: Everything
const badTemplate = {
  sections: [1,2,3,4,5,6,7,8,9,10,11,12,13,14]  // Too much!
}
```

---

## Paquets associés

- [SDK](./sdk.md) - Client haut niveau pour les opérations Idiomark
- [Core](./format.md) - Format de fichier Idiomark et types
- [Access Control](./access-control.md) - Permissions d'entreprise

## Pour aller plus loin

- [Document de conception MCL](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-machine-consumer-loop-design.md)
- [Plan d'implémentation](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-implementation-plan.md)
