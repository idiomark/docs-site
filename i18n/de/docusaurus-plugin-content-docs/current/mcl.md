---
title: MCL (Machine Consumer Loop)
sidebar_label: Machine Consumer Loop
description: Vollständige Referenz für den Machine Consumer Loop - Roboterprofile, Matching, Behavioral Intelligence und Koordination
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

Der Machine Consumer Loop (MCL) ist ein **bidirektionales Vertrauensprotokoll** zwischen Menschen und KI-/Robotik-Systemen. Er ersetzt überwachungsbasiertes Tracking durch **deklarierte Präferenz-Tokens** und ermöglicht intelligentes Roboter-Mensch-Matching.

## Überblick {#overview}

MCL erweitert Idiomark um vier große Subsysteme:

| Subsystem | Zweck | Paket |
|-----------|---------|---------|
| **Roboterprofile** | Kompatible Roboter entdecken und matchen | `@idiomark/core` |
| **Behavioral Intelligence** | In Echtzeit aus Interaktionen lernen | `@idiomark/core` |
| **Erweiterte Features** | Nähe, antizipatorisch, Biometrie | `@idiomark/core` |
| **Consent-Tokens** | Datenschutzwahrende Zugriffskontrolle | `@idiomark/mcl` |

---

# Roboterprofile

## IdiomarkRFile-Format

Roboterprofile verwenden das IdiomarkRFile-Format (Idiomark for Robots), um Robotfähigkeiten und -persönlichkeit zu beschreiben.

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

## Roboter-Voice-Typen

| Ton | Beschreibung |
|------|-------------|
| `formal` | Professionell, geschäftsartig |
| `friendly` | Warm, zugänglich |
| `casual` | Entspannt, informell |
| `technical` | Präzise, Fachjargon-freundlich |
| `empathetic` | Emotional unterstützend |
| `neutral` | Ausgewogen, unemotional |

## Roboter-Persönlichkeitsmerkmale

- **efficiency_focus** (0.0-1.0): Wie sehr der Roboter Geschwindigkeit und Effizienz priorisiert
- **social_initiative** (0.0-1.0): Wie proaktiv der Roboter das Gespräch sucht
- **adaptability** (0.0-1.0): Wie gut sich der Roboter an veränderte Situationen anpasst
- **assertiveness** (0.0-1.0): Wie selbstbewusst der Roboter kommuniziert

---

# Mensch-Roboter-Matching

## Matching-Algorithmus

Das Matching-System berechnet Kompatibilitätswerte zwischen menschlichen Idiomark-Profilen und Roboterprofilen:

```
compatibility = 0.35 * personality_similarity
              + 0.25 * communication_match
              + 0.25 * task_alignment
              + 0.15 * shared_domains
```

## Den Matcher verwenden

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

## Match-Score-Struktur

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

# Behavioral Intelligence

## Verhaltensereignisse

Interaktionen für die Mustererkennung tracken:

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

## Ereignistypen

| Typ | Beschreibung |
|------|-------------|
| `robot_interaction` | Nutzer interagierte mit einem Roboter |
| `preference_change` | Nutzer änderte eine Präferenz |
| `feedback_submitted` | Nutzer gab Feedback ab |
| `match_accepted` | Nutzer akzeptierte ein Roboter-Match |
| `match_rejected` | Nutzer lehnte ein Roboter-Match ab |

## Mustererkennung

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

## On-Device-Erkennung (datenschutzwahrend)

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

# Feedback-Schleife

## Feedback sammeln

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

## Feedback verarbeiten

```typescript
const processor = new FeedbackProcessor()

const result = await processor.process(feedback)

// Result includes:
// - adjustments: preference changes suggested
// - matching_impact: robots to penalize/bonus
```

---

# Erweiterte Features

## Näherungs-Handshake

Sichere Roboterkennung in der physischen Welt:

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

## Antizipatorischer Dienst

Nutzerbedürfnisse vor einer expliziten Anfrage vorhersagen:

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

## Biometrische Integration (nur Opt-in)

:::warning Datenschutz-kritisch
Biometrische Features sind **strikt opt-in**. Es werden nur kryptografische Hashes gespeichert, niemals rohe biometrische Daten.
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

## Multi-Roboter-Koordination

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

# Consent-Tokens

## Kerninnovation

**Vor Idiomark-MCL:**
```
User visits site → Site tracks behavior → Site guesses preferences → Shows ads
                              └────────────── CREEPY ──────────────┘
```

**Mit Idiomark-MCL:**
```
User presents token → Algorithm reads preferences → Shows relevant offers
                              └────────────── NOT CREEPY ──────────┘
```

## Token-Generierung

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

## Vordefinierte Templates

| Template | Abschnitte | Dauer | Anwendungsfall |
|----------|----------|----------|----------|
| `DINING_OUT` | 1, 7, 13 | 4 Stunden | Restaurant-Service |
| `SHOPPING` | 1, 7 | 30 Tage | Handels-Empfehlungen |
| `MEDICAL_EMERGENCY` | 1, 10, 14 | Niemals | Ersthelfer |

## Token-Validierung

```typescript
import { validateToken } from '@idiomark/mcl'

const result = await validateToken(token, 'expected-idiomark-id', publicKey)

if (result.valid) {
  const allowedSections = result.payload.permissions.sections_allowed
  // Only access those sections
}
```

---

# API-Referenz

## Roboter-API-Endpunkte

| Methode | Endpunkt | Beschreibung |
|--------|----------|-------------|
| GET | `/api/v1/robots` | Roboter mit Filterung auflisten |
| POST | `/api/v1/robots` | Roboterprofil erstellen |
| GET | `/api/v1/robots/:id` | Roboterprofil abrufen |
| PUT | `/api/v1/robots/:id` | Roboterprofil aktualisieren |
| DELETE | `/api/v1/robots/:id` | Roboterprofil löschen |
| POST | `/api/v1/robots/match` | Passende Roboter finden |
| GET | `/api/v1/robots/:id/metrics` | Leistungsmetriken abrufen |

## IdiomarkA-Analytics-Endpunkte

| Methode | Endpunkt | Beschreibung |
|--------|----------|-------------|
| POST | `/api/v1/idiomarka/events` | Verhaltensereignis aufzeichnen |
| GET | `/api/v1/idiomarka/events/:human_idiomark_id` | Ereignisse mit Filterung abrufen |
| GET | `/api/v1/idiomarka/analytics/:human_idiomark_id` | Aggregierte Analysen abrufen |
| POST | `/api/v1/idiomarka/robots/:robot_id/effectiveness` | Effektivität aktualisieren |

---

# TypeScript-Typen

Alle Typen werden aus `@idiomark/core` und `@idiomark/mcl` exportiert:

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

# Sicherheits-Bewährte Praktiken

## Schlüsselverwaltung

:::caution
Gib deinen privaten Schlüssel niemals preis. Verwende Umgebungsvariablen oder sicheren Secret-Storage.
:::

## Richtlinien zur Token-Lebensdauer

| Anwendungsfall | Empfohlen |
|----------|-------------|
| Restaurant | 4 Stunden |
| Shopping | 24 Stunden - 30 Tage |
| Notfall | Läuft nie ab |

## Prinzip der geringsten Privilegien

Immer nur die minimal benötigten Abschnitte anfragen:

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

## Verwandte Pakete

- [SDK](./sdk.md) - High-Level-Client für Idiomark-Operationen
- [Core](./format.md) - Idiomark-Dateiformat und Typen
- [Access Control](./access-control.md) - Enterprise-Berechtigungen

## Weiterführende Lektüre

- [MCL-Design-Dokument](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-machine-consumer-loop-design.md)
- [Implementierungsplan](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-implementation-plan.md)
