---
title: MCL (Machine Consumer Loop)
sidebar_label: Machine Consumer Loop
description: Referencia completa del Machine Consumer Loop - perfiles de robots, matching, inteligencia conductual y coordinación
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

El Machine Consumer Loop (MCL) es un **protocolo de confianza bidireccional** entre humanos y sistemas de IA/robótica. Reemplaza el rastreo basado en vigilancia con **tokens de preferencia declarados** y permite el matching inteligente robot-humano.

## Resumen {#overview}

MCL extiende Idiomark con cuatro subsistemas principales:

| Subsistema | Propósito | Paquete |
|-----------|---------|---------|
| **Perfiles de robots** | Descubrir y encontrar robots compatibles | `@idiomark/core` |
| **Inteligencia conductual** | Aprender de las interacciones en tiempo real | `@idiomark/core` |
| **Características avanzadas** | Proximidad, anticipación, biometría | `@idiomark/core` |
| **Tokens de consentimiento** | Control de acceso que preserva la privacidad | `@idiomark/mcl` |

---

# Perfiles de robots

## Formato IdiomarkRFile

Los perfiles de robots usan el formato IdiomarkRFile (Idiomark para Robots) para describir las capacidades y la personalidad del robot.

```typescript
import type { IdiomarkRFile, RobotPersona } from '@idiomark/core'

const robotProfile: IdiomarkRFile = {
  idiomark: 'R-1.0.0',  // Indicador de versión de robot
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

## Tipos de voz de robot

| Tono | Descripción |
|------|-------------|
| `formal` | Profesional, de negocios |
| `friendly` | Cálido, cercano |
| `casual` | Relajado, informal |
| `technical` | Preciso, amigo de la jerga |
| `empathetic` | Con apoyo emocional |
| `neutral` | Equilibrado, sin emociones |

## Rasgos de personalidad de robot

- **efficiency_focus** (0.0-1.0): Cuánto prioriza el robot la velocidad y la eficiencia
- **social_initiative** (0.0-1.0): Con cuánta proactividad se involucra el robot en conversaciones
- **adaptability** (0.0-1.0): Qué tan bien se ajusta el robot a situaciones cambiantes
- **assertiveness** (0.0-1.0): Con cuánta confianza se comunica el robot

---

# Matching humano-robot

## Algoritmo de matching

El sistema de matching calcula puntuaciones de compatibilidad entre perfiles Idiomark humanos y perfiles de robots:

```
compatibility = 0.35 * personality_similarity
              + 0.25 * communication_match
              + 0.25 * task_alignment
              + 0.15 * shared_domains
```

## Usar el matcher

```typescript
import { findBestMatches, computeMatchScore } from '@idiomark/core'

// Encontrar los robots con mejor compatibilidad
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

// Cada match incluye:
// - robot_id
// - compatibility_score (0.0-1.0)
// - matching_factors (desglose detallado)
// - recommendation (confianza, satisfacción esperada, problemas potenciales)
```

## Estructura de la puntuación de match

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

# Inteligencia conductual

## Eventos conductuales

Registra interacciones para la detección de patrones:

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

## Tipos de evento

| Tipo | Descripción |
|------|-------------|
| `robot_interaction` | El usuario interactuó con un robot |
| `preference_change` | El usuario cambió una preferencia |
| `feedback_submitted` | El usuario envió retroalimentación |
| `match_accepted` | El usuario aceptó un match de robot |
| `match_rejected` | El usuario rechazó un match de robot |

## Detección de patrones

```typescript
import { PatternDetector, detectTimePatterns } from '@idiomark/core'

// Detectar patrones temporales
const timePatterns = detectTimePatterns(events)
// Devuelve: { detected: true, preferred_time: 'morning', confidence: 0.85 }

// Usar el detector completo
const detector = new PatternDetector({
  min_events: 3,
  confidence_threshold: 0.6
})

const results = detector.detectAllPatterns(events)
// results.time_patterns
// results.preference_patterns
// results.interaction_patterns
```

## Detección en el dispositivo (preservando la privacidad)

```typescript
import { OnDeviceDetector } from '@idiomark/core'

const detector = new OnDeviceDetector({
  maxMemoryBytes: 100 * 1024,  // Límite de 100KB
  useSketch: true  // Usar conteo aproximado
})

// Procesar eventos sin almacenar datos en crudo
detector.processEvent(event)

// Obtener solo los datos agregados
const summary = detector.exportPrivacySafeSummary()
// summary NO contiene datos de eventos en crudo, PII ni identificadores
```

---

# Bucle de retroalimentación

## Recoger retroalimentación

```typescript
import { FeedbackCollector, FeedbackProcessor } from '@idiomark/mcl'

const collector = new FeedbackCollector()

// Retroalimentación explícita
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

// Retroalimentación implícita del comportamiento
const implicitFeedback = collector.collectImplicit({
  human_idiomark_id: 'human-001',
  robot_id: 'robot-001',
  session_duration_seconds: 600,
  returned_within_24h: true,
  task_completed: true
})
```

## Procesar la retroalimentación

```typescript
const processor = new FeedbackProcessor()

const result = await processor.process(feedback)

// El resultado incluye:
// - adjustments: cambios de preferencia sugeridos
// - matching_impact: robots a penalizar/bonificar
```

---

# Características avanzadas

## Handshake de proximidad

Detección segura de robots en el mundo físico:

```typescript
import { ProximityHandshake, ProximityDetector } from '@idiomark/core'

const detector = new ProximityDetector()

// Detectar vía NFC, BLE o QR
const detection = detector.detect({
  method: 'nfc',
  signal_strength: 0.9,
  device_id: 'phone-001'
})

// Protocolo de handshake completo
const handshake = new ProximityHandshake()

// 1. El robot detecta al humano
const detection = handshake.detect({ method: 'nfc', ... })

// 2. El robot genera un challenge
const challenge = handshake.generateChallenge({
  robot_id: 'robot-001',
  requested_sections: [13],
  purpose: 'restaurant_service'
})

// 3. El humano responde con un token
const response = handshake.createResponse({
  human_idiomark_id: 'human-001',
  challenge_nonce: challenge.nonce,
  consent_token: 'token-abc',
  idiomark_data_hash: 'hash-xyz'
})

// 4. El robot verifica
const verification = await handshake.verify({ challenge, response })
```

## Servicio anticipatorio

Predice las necesidades del usuario antes de una petición explícita:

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

// Devuelve las necesidades anticipadas ordenadas por probabilidad
anticipations.forEach(need => {
  console.log(`${need.need_type}: ${need.likelihood * 100}% likely`)
  console.log(`Actions: ${need.recommended_actions.map(a => a.action_type)}`)
})
```

## Integración biométrica (solo con consentimiento explícito)

:::warning Privacidad crítica
Las funciones biométricas son **estrictamente opt-in**. Solo se almacenan hashes criptográficos, nunca datos biométricos en crudo.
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
    face_hash: 'sha256:abc123...',  // Solo hash, ¡sin imagen en crudo!
    confidence_threshold: 0.85,
    allowed_locations: ['trusted_restaurant']
  },
  voice_biometrics: {
    enabled: false  // El usuario no ha dado su consentimiento
  },
  live_metrics: {
    enabled: true,
    accessible_by: ['MEDICAL_ROBOT', 'EMERGENCY_SERVICE'],  // ¡Restringido!
    metrics: {
      heart_rate: 72,
      stress_level: 'low'
    },
    refresh_interval_seconds: 60
  }
}

const validation = validateBiometricsSection(bioSection)
```

## Coordinación multi-robot

```typescript
import { RobotCoordinator } from '@idiomark/core'

const coordinator = new RobotCoordinator()

// Registrar robots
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

// Asignar tareas
const assignments = coordinator.assignTasks([
  { id: 'task-001', type: 'coffee', priority: 'high' },
  { id: 'task-002', type: 'food_service', priority: 'normal' }
])

// Detectar conflictos
const conflicts = coordinator.detectConflicts()
```

---

# Tokens de consentimiento

## Innovación central

**Antes de Idiomark-MCL:**
```
User visits site → Site tracks behavior → Site guesses preferences → Shows ads
                              └────────────── CREEPY ──────────────┘
```

**Con Idiomark-MCL:**
```
User presents token → Algorithm reads preferences → Shows relevant offers
                              └────────────── NOT CREEPY ──────────┘
```

## Generación de tokens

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

## Plantillas predefinidas

| Plantilla | Secciones | Duración | Caso de uso |
|----------|----------|----------|----------|
| `DINING_OUT` | 1, 7, 13 | 4 horas | Servicio de restaurante |
| `SHOPPING` | 1, 7 | 30 días | Recomendaciones de venta al detal |
| `MEDICAL_EMERGENCY` | 1, 10, 14 | Nunca | Primeros respondedores |

## Validación de tokens

```typescript
import { validateToken } from '@idiomark/mcl'

const result = await validateToken(token, 'expected-idiomark-id', publicKey)

if (result.valid) {
  const allowedSections = result.payload.permissions.sections_allowed
  // Acceder solo a esas secciones
}
```

---

# Referencia de la API

## Endpoints de la API de robots

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| GET | `/api/v1/robots` | Listar robots con filtrado |
| POST | `/api/v1/robots` | Crear perfil de robot |
| GET | `/api/v1/robots/:id` | Obtener perfil de robot |
| PUT | `/api/v1/robots/:id` | Actualizar perfil de robot |
| DELETE | `/api/v1/robots/:id` | Eliminar perfil de robot |
| POST | `/api/v1/robots/match` | Encontrar robots compatibles |
| GET | `/api/v1/robots/:id/metrics` | Obtener métricas de rendimiento |

## Endpoints de analíticas IdiomarkA

| Método | Endpoint | Descripción |
|--------|----------|-------------|
| POST | `/api/v1/idiomarka/events` | Registrar evento conductual |
| GET | `/api/v1/idiomarka/events/:human_idiomark_id` | Obtener eventos con filtrado |
| GET | `/api/v1/idiomarka/analytics/:human_idiomark_id` | Obtener analíticas agregadas |
| POST | `/api/v1/idiomarka/robots/:robot_id/effectiveness` | Actualizar efectividad |

---

# Tipos de TypeScript

Todos los tipos se exportan desde `@idiomark/core` y `@idiomark/mcl`:

```typescript
// Tipos de robots
import type {
  IdiomarkRFile,
  RobotPersona,
  RobotVoice,
  RobotCapability,
  HumanRobotMatchScore,
  MatchingFactors,
  MatchRecommendation
} from '@idiomark/core'

// Tipos conductuales
import type {
  BehavioralEvent,
  BehavioralStream,
  PatternMatch,
  BehavioralFeedback
} from '@idiomark/core'

// Funciones de matching
import {
  findBestMatches,
  computeMatchScore,
  cosineSimilarity,
  jaccardSimilarity,
  DEFAULT_WEIGHTS,
  ALGORITHM_VERSION
} from '@idiomark/core'

// Tipos de tokens de consentimiento
import type {
  TokenTemplate,
  TokenPayload,
  TokenValidationResult
} from '@idiomark/mcl'
```

---

# Buenas prácticas de seguridad

## Gestión de claves

:::caution
Nunca expongas tu clave privada. Usa variables de entorno o almacenamiento seguro de secretos.
:::

## Pautas de vida útil de los tokens

| Caso de uso | Recomendado |
|----------|-------------|
| Restaurante | 4 horas |
| Compras | 24 horas - 30 días |
| Emergencia | Nunca expira |

## Principio de mínimo privilegio

Solicita siempre el mínimo de secciones requeridas:

```typescript
// Bien: solo lo que necesitas
const template = {
  sections: [13],  // Solo MCL-Preferences
  purpose: 'menu_filtering'
}

// Mal: todo
const badTemplate = {
  sections: [1,2,3,4,5,6,7,8,9,10,11,12,13,14]  // ¡Demasiado!
}
```

---

## Paquetes relacionados

- [SDK](./sdk.md) - Cliente de alto nivel para operaciones Idiomark
- [Core](./format.md) - Formato de archivo Idiomark y tipos
- [Control de acceso](./access-control.md) - Permisos empresariales

## Lecturas adicionales

- [Documento de diseño de MCL](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-machine-consumer-loop-design.md)
- [Plan de implementación](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-implementation-plan.md)
