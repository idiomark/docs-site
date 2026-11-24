---
title: MCL (머신 컨슈머 루프)
sidebar_label: Machine Consumer Loop
description: 머신 컨슈머 루프의 완전한 레퍼런스 - 로봇 프로필, 매칭, 행동 인텔리전스, 조율
keywords:
  - machine consumer loop
  - robot profiles
  - behavioral intelligence
  - consent tokens
  - AI matching
  - robotics
sidebar_position: 8
---

# MCL (머신 컨슈머 루프)

머신 컨슈머 루프(MCL)는 인간과 AI/로보틱스 시스템 사이의 **양방향 신뢰 프로토콜**입니다. 감시 기반 추적을 **선호도 선언 토큰**으로 대체하고 지능적인 로봇-인간 매칭을 가능하게 합니다.

## 개요 {#overview}

MCL은 네 가지 주요 서브시스템으로 Idiomark를 확장합니다:

| 서브시스템 | 목적 | 패키지 |
|-----------|---------|---------|
| **로봇 프로필** | 호환되는 로봇 탐색 및 매칭 | `@idiomark/core` |
| **행동 인텔리전스** | 상호작용에서 실시간 학습 | `@idiomark/core` |
| **고급 기능** | 근접성, 예측 서비스, 생체 인식 | `@idiomark/core` |
| **동의 토큰** | 프라이버시 보호 접근 제어 | `@idiomark/mcl` |

---

# 로봇 프로필

## IdiomarkRFile 형식

로봇 프로필은 IdiomarkRFile 형식(로봇용 Idiomark)을 사용해 로봇의 능력과 성격을 기술합니다.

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

## 로봇 보이스 유형

| 톤 | 설명 |
|------|-------------|
| `formal` | 전문적, 비즈니스풍 |
| `friendly` | 따뜻함, 친근함 |
| `casual` | 편안함, 비공식적 |
| `technical` | 정확함, 전문 용어 친화적 |
| `empathetic` | 감정적으로 지지적 |
| `neutral` | 균형 잡힘, 감정 없음 |

## 로봇 성격 특성

- **efficiency_focus** (0.0-1.0): 로봇이 속도와 효율을 얼마나 우선하는지
- **social_initiative** (0.0-1.0): 로봇이 대화에 얼마나 능동적으로 참여하는지
- **adaptability** (0.0-1.0): 로봇이 변화하는 상황에 얼마나 잘 적응하는지
- **assertiveness** (0.0-1.0): 로봇이 얼마나 자신 있게 소통하는지

---

# 인간-로봇 매칭

## 매칭 알고리즘

매칭 시스템은 인간 Idiomark 프로필과 로봇 프로필 간의 호환성 점수를 계산합니다:

```
compatibility = 0.35 * personality_similarity
              + 0.25 * communication_match
              + 0.25 * task_alignment
              + 0.15 * shared_domains
```

## 매처(Matcher) 사용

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

## 매치 점수 구조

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

# 행동 인텔리전스

## 행동 이벤트

패턴 감지를 위해 상호작용을 추적합니다:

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

## 이벤트 유형

| 유형 | 설명 |
|------|-------------|
| `robot_interaction` | 사용자가 로봇과 상호작용함 |
| `preference_change` | 사용자가 선호도를 변경함 |
| `feedback_submitted` | 사용자가 피드백을 제공함 |
| `match_accepted` | 사용자가 로봇 매치를 수락함 |
| `match_rejected` | 사용자가 로봇 매치를 거절함 |

## 패턴 감지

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

## 온디바이스 감지 (프라이버시 보호)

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

# 피드백 루프

## 피드백 수집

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

## 피드백 처리

```typescript
const processor = new FeedbackProcessor()

const result = await processor.process(feedback)

// Result includes:
// - adjustments: preference changes suggested
// - matching_impact: robots to penalize/bonus
```

---

# 고급 기능

## 근접 핸드셰이크

안전한 물리 세계 로봇 감지:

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

## 예측 서비스

명시적 요청 전에 사용자의 필요를 예측합니다:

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

## 생체 인식 통합 (옵트인 전용)

:::warning 프라이버시 핵심
생체 인식 기능은 **엄격하게 옵트인**입니다. 저장되는 것은 암호학적 해시뿐이며, 원본 생체 데이터는 절대 저장하지 않습니다.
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

## 멀티 로봇 조율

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

# 동의 토큰

## 핵심 혁신

**Idiomark-MCL 이전:**
```
User visits site → Site tracks behavior → Site guesses preferences → Shows ads
                              └────────────── CREEPY ──────────────┘
```

**Idiomark-MCL 사용 시:**
```
User presents token → Algorithm reads preferences → Shows relevant offers
                              └────────────── NOT CREEPY ──────────┘
```

## 토큰 생성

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

## 사전 정의된 템플릿

| 템플릿 | 섹션 | 기간 | 용도 |
|----------|----------|----------|----------|
| `DINING_OUT` | 1, 7, 13 | 4시간 | 레스토랑 서비스 |
| `SHOPPING` | 1, 7 | 30일 | 리테일 추천 |
| `MEDICAL_EMERGENCY` | 1, 10, 14 | 만료 없음 | 응급 구조대 |

## 토큰 검증

```typescript
import { validateToken } from '@idiomark/mcl'

const result = await validateToken(token, 'expected-idiomark-id', publicKey)

if (result.valid) {
  const allowedSections = result.payload.permissions.sections_allowed
  // Only access those sections
}
```

---

# API 레퍼런스

## 로봇 API 엔드포인트

| 메서드 | 엔드포인트 | 설명 |
|--------|----------|-------------|
| GET | `/api/v1/robots` | 필터링으로 로봇 목록 조회 |
| POST | `/api/v1/robots` | 로봇 프로필 생성 |
| GET | `/api/v1/robots/:id` | 로봇 프로필 조회 |
| PUT | `/api/v1/robots/:id` | 로봇 프로필 갱신 |
| DELETE | `/api/v1/robots/:id` | 로봇 프로필 삭제 |
| POST | `/api/v1/robots/match` | 매칭되는 로봇 찾기 |
| GET | `/api/v1/robots/:id/metrics` | 성능 지표 조회 |

## IdiomarkA 분석 엔드포인트

| 메서드 | 엔드포인트 | 설명 |
|--------|----------|-------------|
| POST | `/api/v1/idiomarka/events` | 행동 이벤트 기록 |
| GET | `/api/v1/idiomarka/events/:human_idiomark_id` | 필터링으로 이벤트 조회 |
| GET | `/api/v1/idiomarka/analytics/:human_idiomark_id` | 집계된 분석 조회 |
| POST | `/api/v1/idiomarka/robots/:robot_id/effectiveness` | 효과성 갱신 |

---

# TypeScript 타입

모든 타입은 `@idiomark/core`와 `@idiomark/mcl`에서 내보내집니다:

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

# 보안 모범 사례

## 키 관리

:::caution
비공개 키를 절대 노출하지 마세요. 환경 변수나 안전한 시크릿 저장소를 사용하세요.
:::

## 토큰 수명 가이드라인

| 용도 | 권장값 |
|----------|-------------|
| 레스토랑 | 4시간 |
| 쇼핑 | 24시간 - 30일 |
| 응급 상황 | 만료 없음 |

## 최소 권한 원칙

항상 필요한 최소한의 섹션만 요청하세요:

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

## 관련 패키지

- [SDK](./sdk.md) - Idiomark 연산을 위한 고수준 클라이언트
- [Core](./format.md) - Idiomark 파일 형식과 타입
- [Access Control](./access-control.md) - 엔터프라이즈 권한

## 더 읽을거리

- [MCL 설계 문서](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-machine-consumer-loop-design.md)
- [구현 계획](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-implementation-plan.md)
