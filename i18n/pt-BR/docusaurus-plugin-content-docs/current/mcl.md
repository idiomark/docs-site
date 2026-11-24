---
title: MCL (Machine Consumer Loop)
sidebar_label: Machine Consumer Loop
description: Referência completa do Machine Consumer Loop — perfis de robôs, matching, inteligência comportamental e coordenação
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

O Machine Consumer Loop (MCL) é um **protocolo de confiança bidirecional** entre humanos e sistemas de IA/robótica. Ele substitui o rastreamento baseado em vigilância por **tokens de preferência declarada** e habilita o matching inteligente entre robôs e humanos.

## Visão geral

O MCL estende o Idiomark com quatro subsistemas principais:

| Subsistema | Propósito | Pacote |
|-----------|---------|---------|
| **Perfis de robôs** | Descobrir e encontrar robôs compatíveis | `@idiomark/core` |
| **Inteligência comportamental** | Aprender com interações em tempo real | `@idiomark/core` |
| **Recursos avançados** | Proximidade, antecipação, biometria | `@idiomark/core` |
| **Tokens de consentimento** | Controle de acesso com preservação de privacidade | `@idiomark/mcl` |

---

# Perfis de robôs

## Formato IdiomarkRFile

Os perfis de robôs usam o formato IdiomarkRFile (Idiomark para Robôs) para descrever capacidades e personalidade do robô.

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

## Tipos de voz de robô

| Tom | Descrição |
|------|-------------|
| `formal` | Profissional, formal |
| `friendly` | Caloroso, acessível |
| `casual` | Relaxado, informal |
| `technical` | Preciso, amigo do jargão técnico |
| `empathetic` | Apoio emocional |
| `neutral` | Equilibrado, sem emoção |

## Traços de personalidade de robôs

- **efficiency_focus** (0.0-1.0): quanto o robô prioriza velocidade e eficiência
- **social_initiative** (0.0-1.0): quão proativamente o robô inicia conversas
- **adaptability** (0.0-1.0): quão bem o robô se ajusta a situações em mudança
- **assertiveness** (0.0-1.0): quão confiante o robô se comunica

---

# Matching humano-robô

## Algoritmo de matching

O sistema de matching calcula scores de compatibilidade entre perfis Idiomark humanos e perfis de robôs:

```
compatibility = 0.35 * personality_similarity
              + 0.25 * communication_match
              + 0.25 * task_alignment
              + 0.15 * shared_domains
```

## Usando o matcher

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

## Estrutura do score de match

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

# Inteligência comportamental

## Eventos comportamentais

Rastreie interações para detecção de padrões:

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

## Tipos de eventos

| Tipo | Descrição |
|------|-------------|
| `robot_interaction` | O usuário interagiu com um robô |
| `preference_change` | O usuário alterou uma preferência |
| `feedback_submitted` | O usuário forneceu feedback |
| `match_accepted` | O usuário aceitou um match com robô |
| `match_rejected` | O usuário rejeitou um match com robô |

## Detecção de padrões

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

## Detecção no dispositivo (com preservação de privacidade)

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

# Loop de feedback

## Coletando feedback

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

## Processando feedback

```typescript
const processor = new FeedbackProcessor()

const result = await processor.process(feedback)

// Result includes:
// - adjustments: preference changes suggested
// - matching_impact: robots to penalize/bonus
```

---

# Recursos avançados

## Handshake de proximidade

Detecção segura de robôs no mundo físico:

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

## Serviço antecipatório

Preveja as necessidades do usuário antes da requisição explícita:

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

## Integração biométrica (apenas opt-in)

:::warning Crítico para privacidade
Recursos biométricos são **estritamente opt-in**. Apenas hashes criptográficos são armazenados, nunca dados biométricos brutos.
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

## Coordenação de múltiplos robôs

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

# Tokens de consentimento

## A inovação principal

**Antes do Idiomark-MCL:**
```
User visits site → Site tracks behavior → Site guesses preferences → Shows ads
                              └────────────── CREEPY ──────────────┘
```

**Com o Idiomark-MCL:**
```
User presents token → Algorithm reads preferences → Shows relevant offers
                              └────────────── NOT CREEPY ──────────┘
```

## Geração de tokens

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

## Templates predefinidos

| Template | Seções | Duração | Caso de uso |
|----------|----------|----------|----------|
| `DINING_OUT` | 1, 7, 13 | 4 horas | Serviço de restaurante |
| `SHOPPING` | 1, 7 | 30 dias | Recomendações de varejo |
| `MEDICAL_EMERGENCY` | 1, 10, 14 | Nunca expira | Primeiros socorristas |

## Validação de tokens

```typescript
import { validateToken } from '@idiomark/mcl'

const result = await validateToken(token, 'expected-idiomark-id', publicKey)

if (result.valid) {
  const allowedSections = result.payload.permissions.sections_allowed
  // Only access those sections
}
```

---

# Referência da API

## Endpoints da API de robôs

| Método | Endpoint | Descrição |
|--------|----------|-------------|
| GET | `/api/v1/robots` | Lista robôs com filtros |
| POST | `/api/v1/robots` | Cria perfil de robô |
| GET | `/api/v1/robots/:id` | Obtém perfil de robô |
| PUT | `/api/v1/robots/:id` | Atualiza perfil de robô |
| DELETE | `/api/v1/robots/:id` | Exclui perfil de robô |
| POST | `/api/v1/robots/match` | Encontra robôs compatíveis |
| GET | `/api/v1/robots/:id/metrics` | Obtém métricas de desempenho |

## Endpoints de analytics do IdiomarkA

| Método | Endpoint | Descrição |
|--------|----------|-------------|
| POST | `/api/v1/idiomarka/events` | Registra evento comportamental |
| GET | `/api/v1/idiomarka/events/:human_idiomark_id` | Obtém eventos com filtros |
| GET | `/api/v1/idiomarka/analytics/:human_idiomark_id` | Obtém analytics agregados |
| POST | `/api/v1/idiomarka/robots/:robot_id/effectiveness` | Atualiza efetividade |

---

# Tipos TypeScript

Todos os tipos são exportados de `@idiomark/core` e `@idiomark/mcl`:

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

# Boas práticas de segurança

## Gerenciamento de chaves

:::caution
Nunca exponha a sua chave privada. Use variáveis de ambiente ou armazenamento seguro de segredos.
:::

## Diretrizes de tempo de vida dos tokens

| Caso de uso | Recomendado |
|----------|-------------|
| Restaurante | 4 horas |
| Compras | 24 horas a 30 dias |
| Emergência | Nunca expira |

## Princípio do menor privilégio

Sempre solicite apenas as seções mínimas necessárias:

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

## Pacotes relacionados

- [SDK](./sdk.md) — cliente de alto nível para operações Idiomark
- [Core](./format.md) — formato e tipos do arquivo Idiomark
- [Access Control](./access-control.md) — permissões empresariais

## Leitura adicional

- [Documento de Design do MCL](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-machine-consumer-loop-design.md)
- [Plano de Implementação](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-implementation-plan.md)
