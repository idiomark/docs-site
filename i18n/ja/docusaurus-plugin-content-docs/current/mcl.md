---
title: MCL（Machine Consumer Loop）
sidebar_label: Machine Consumer Loop
description: Machine Consumer Loop の完全なリファレンス — ロボットプロファイル、マッチング、行動インテリジェンス、コーディネーション
keywords:
  - machine consumer loop
  - robot profiles
  - behavioral intelligence
  - consent tokens
  - AI matching
  - robotics
sidebar_position: 8
---

# MCL（Machine Consumer Loop）

Machine Consumer Loop（MCL）は、人間と AI/ロボティクスシステムの間の **双方向の信頼プロトコル** です。監視ベースのトラッキングを **宣言型のプリファレンストークン** に置き換え、知的なロボット-人間マッチングを可能にします。

## 概要 {#overview}

MCL は Idiomark を 4 つの主要サブシステムで拡張します:

| サブシステム | 目的 | パッケージ |
|-----------|---------|---------|
| **Robot Profiles** | 互換性のあるロボットの発見とマッチング | `@idiomark/core` |
| **Behavioral Intelligence** | インタラクションからのリアルタイム学習 | `@idiomark/core` |
| **Advanced Features** | 近接、予測、バイオメトリクス | `@idiomark/core` |
| **Consent Tokens** | プライバシー保護型のアクセス制御 | `@idiomark/mcl` |

---

# Robot Profiles

## IdiomarkRFile フォーマット

ロボットプロファイルは、ロボットの能力とパーソナリティを記述するために IdiomarkRFile フォーマット（Idiomark for Robots）を使用します。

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

## ロボットのボイスタイプ

| トーン | 説明 |
|------|-------------|
| `formal` | プロフェッショナル、ビジネスライク |
| `friendly` | 温かく、親しみやすい |
| `casual` | リラックス、インフォーマル |
| `technical` | 正確、専門用語を好む |
| `empathetic` | 感情的にサポートする |
| `neutral` | バランス、感情を見せない |

## ロボットのパーソナリティ特性

- **efficiency_focus**（0.0-1.0）: ロボットが速度と効率をどれだけ優先するか
- **social_initiative**（0.0-1.0）: ロボットが会話にどれだけ積極的に関わるか
- **adaptability**（0.0-1.0）: 変化する状況への適応度
- **assertiveness**（0.0-1.0）: ロボットがどれだけ自信を持って伝えるか

---

# Human-Robot Matching

## マッチングアルゴリズム

マッチングシステムは、人間の Idiomark プロファイルとロボットプロファイルの互換性スコアを計算します:

```
compatibility = 0.35 * personality_similarity
              + 0.25 * communication_match
              + 0.25 * task_alignment
              + 0.15 * shared_domains
```

## マッチャーの利用

```typescript
import { findBestMatches, computeMatchScore } from '@idiomark/core'

// 最も相性の良いロボットを見つける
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

// 各マッチには以下が含まれます:
// - robot_id
// - compatibility_score (0.0-1.0)
// - matching_factors (detailed breakdown)
// - recommendation (confidence, expected satisfaction, potential issues)
```

## マッチスコアの構造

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

## 行動イベント

パターン検出のためにインタラクションを追跡します:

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

## イベントタイプ

| タイプ | 説明 |
|------|-------------|
| `robot_interaction` | ユーザーがロボットとやり取りした |
| `preference_change` | ユーザーがプリファレンスを変更した |
| `feedback_submitted` | ユーザーがフィードバックを提供した |
| `match_accepted` | ユーザーがロボットのマッチを受け入れた |
| `match_rejected` | ユーザーがロボットのマッチを拒否した |

## パターン検出

```typescript
import { PatternDetector, detectTimePatterns } from '@idiomark/core'

// 時間ベースのパターンを検出
const timePatterns = detectTimePatterns(events)
// Returns: { detected: true, preferred_time: 'morning', confidence: 0.85 }

// フルのディテクターを使用
const detector = new PatternDetector({
  min_events: 3,
  confidence_threshold: 0.6
})

const results = detector.detectAllPatterns(events)
// results.time_patterns
// results.preference_patterns
// results.interaction_patterns
```

## オンデバイス検出（プライバシー保護）

```typescript
import { OnDeviceDetector } from '@idiomark/core'

const detector = new OnDeviceDetector({
  maxMemoryBytes: 100 * 1024,  // 100KB limit
  useSketch: true  // Use approximate counting
})

// 生データを保存せずにイベントを処理
detector.processEvent(event)

// 集約データのみを取得
const summary = detector.exportPrivacySafeSummary()
// summary contains NO raw event data, PII, or identifiers
```

---

# Feedback Loop

## フィードバックの収集

```typescript
import { FeedbackCollector, FeedbackProcessor } from '@idiomark/mcl'

const collector = new FeedbackCollector()

// 明示的なフィードバック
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

// 行動からの暗黙的なフィードバック
const implicitFeedback = collector.collectImplicit({
  human_idiomark_id: 'human-001',
  robot_id: 'robot-001',
  session_duration_seconds: 600,
  returned_within_24h: true,
  task_completed: true
})
```

## フィードバックの処理

```typescript
const processor = new FeedbackProcessor()

const result = await processor.process(feedback)

// Result includes:
// - adjustments: preference changes suggested
// - matching_impact: robots to penalize/bonus
```

---

# Advanced Features

## Proximity Handshake

物理世界における安全なロボット検出:

```typescript
import { ProximityHandshake, ProximityDetector } from '@idiomark/core'

const detector = new ProximityDetector()

// NFC、BLE、QR で検出
const detection = detector.detect({
  method: 'nfc',
  signal_strength: 0.9,
  device_id: 'phone-001'
})

// フルのハンドシェイクプロトコル
const handshake = new ProximityHandshake()

// 1. ロボットが人間を検出
const detection = handshake.detect({ method: 'nfc', ... })

// 2. ロボットがチャレンジを生成
const challenge = handshake.generateChallenge({
  robot_id: 'robot-001',
  requested_sections: [13],
  purpose: 'restaurant_service'
})

// 3. 人間がトークンで応答
const response = handshake.createResponse({
  human_idiomark_id: 'human-001',
  challenge_nonce: challenge.nonce,
  consent_token: 'token-abc',
  idiomark_data_hash: 'hash-xyz'
})

// 4. ロボットが検証
const verification = await handshake.verify({ challenge, response })
```

## Anticipatory Service

明示的なリクエストの前にユーザーのニーズを予測します:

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

// 予測されたニーズを可能性順に返す
anticipations.forEach(need => {
  console.log(`${need.need_type}: ${need.likelihood * 100}% likely`)
  console.log(`Actions: ${need.recommended_actions.map(a => a.action_type)}`)
})
```

## バイオメトリクス統合（オプトインのみ）

:::warning プライバシーに関わる重要事項
バイオメトリクス機能は **厳格にオプトイン** です。保存されるのは暗号学的ハッシュのみで、生のバイオメトリクスデータは決して保存しません。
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

## マルチロボットコーディネーション

```typescript
import { RobotCoordinator } from '@idiomark/core'

const coordinator = new RobotCoordinator()

// ロボットを登録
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

// タスクを割り当て
const assignments = coordinator.assignTasks([
  { id: 'task-001', type: 'coffee', priority: 'high' },
  { id: 'task-002', type: 'food_service', priority: 'normal' }
])

// 競合を検出
const conflicts = coordinator.detectConflicts()
```

---

# Consent Tokens

## 核心的なイノベーション

**Idiomark-MCL 以前:**
```
User visits site → Site tracks behavior → Site guesses preferences → Shows ads
                              └────────────── CREEPY ──────────────┘
```

**Idiomark-MCL では:**
```
User presents token → Algorithm reads preferences → Shows relevant offers
                              └────────────── NOT CREEPY ──────────┘
```

## トークンの生成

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

## 定義済みテンプレート

| テンプレート | セクション | 期間 | ユースケース |
|----------|----------|----------|----------|
| `DINING_OUT` | 1, 7, 13 | 4 時間 | レストランサービス |
| `SHOPPING` | 1, 7 | 30 日 | 小売のおすすめ |
| `MEDICAL_EMERGENCY` | 1, 10, 14 | 無期限 | 第一次 responder |

## トークンの検証

```typescript
import { validateToken } from '@idiomark/mcl'

const result = await validateToken(token, 'expected-idiomark-id', publicKey)

if (result.valid) {
  const allowedSections = result.payload.permissions.sections_allowed
  // Only access those sections
}
```

---

# API リファレンス

## Robot API エンドポイント

| メソッド | エンドポイント | 説明 |
|--------|----------|-------------|
| GET | `/api/v1/robots` | フィルタリング付きでロボットを一覧表示 |
| POST | `/api/v1/robots` | ロボットプロファイルを作成 |
| GET | `/api/v1/robots/:id` | ロボットプロファイルを取得 |
| PUT | `/api/v1/robots/:id` | ロボットプロファイルを更新 |
| DELETE | `/api/v1/robots/:id` | ロボットプロファイルを削除 |
| POST | `/api/v1/robots/match` | マッチするロボットを検索 |
| GET | `/api/v1/robots/:id/metrics` | パフォーマンスメトリクスを取得 |

## IdiomarkA アナリティクスエンドポイント

| メソッド | エンドポイント | 説明 |
|--------|----------|-------------|
| POST | `/api/v1/idiomarka/events` | 行動イベントを記録 |
| GET | `/api/v1/idiomarka/events/:human_idiomark_id` | フィルタリング付きでイベントを取得 |
| GET | `/api/v1/idiomarka/analytics/:human_idiomark_id` | 集約されたアナリティクスを取得 |
| POST | `/api/v1/idiomarka/robots/:robot_id/effectiveness` | 有効性を更新 |

---

# TypeScript の型

すべての型は `@idiomark/core` と `@idiomark/mcl` からエクスポートされます:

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

# セキュリティのベストプラクティス

## 鍵管理

:::caution
秘密鍵を公開しないでください。環境変数または安全なシークレットストレージを使用してください。
:::

## トークン有効期間のガイドライン

| ユースケース | 推奨値 |
|----------|-------------|
| レストラン | 4 時間 |
| ショッピング | 24 時間〜30 日 |
| 緊急時 | 無期限 |

## 最小権限の原則

常に必要最小限のセクションを要求してください:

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

## 関連パッケージ

- [SDK](./sdk.md) - Idiomark 操作のハイレベルクライアント
- [Core](./format.md) - Idiomark ファイルフォーマットと型
- [アクセス制御](./access-control.md) - エンタープライズ権限

## さらに読む

- [MCL Design Document](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-machine-consumer-loop-design.md)
- [Implementation Plan](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-implementation-plan.md)
