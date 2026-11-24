---
title: MCL（机器消费循环）
sidebar_label: Machine Consumer Loop
description: 机器消费循环（Machine Consumer Loop）完整参考 - 机器人档案、匹配、行为智能与协调
keywords:
  - machine consumer loop
  - robot profiles
  - behavioral intelligence
  - consent tokens
  - AI matching
  - robotics
sidebar_position: 8
---

# MCL（机器消费循环）

机器消费循环（Machine Consumer Loop，MCL）是人类与 AI/机器人系统之间的**双向信任协议**。它用**声明式偏好 token** 取代基于监控的追踪，并支持智能的人机匹配。

## 概述 {#overview}

MCL 在 Idiomark 之上扩展出四个主要子系统：

| 子系统 | 用途 | 包 |
|-----------|---------|---------|
| **机器人档案** | 发现并匹配合适的机器人 | `@idiomark/core` |
| **行为智能** | 从交互中实时学习 | `@idiomark/core` |
| **高级特性** | 近场、预测式、生物特征 | `@idiomark/core` |
| **同意 token** | 隐私保护的访问控制 | `@idiomark/mcl` |

---

# 机器人档案

## IdiomarkRFile 格式

机器人档案使用 IdiomarkRFile 格式（Idiomark for Robots）来描述机器人的能力与个性。

```typescript
import type { IdiomarkRFile, RobotPersona } from '@idiomark/core'

const robotProfile: IdiomarkRFile = {
  idiomark: 'R-1.0.0',  // 机器人版本标识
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

## 机器人语气类型

| 语气 | 描述 |
|------|-------------|
| `formal` | 专业、商务化 |
| `friendly` | 温暖、亲切 |
| `casual` | 轻松、非正式 |
| `technical` | 精确、偏术语 |
| `empathetic` | 情感支持型 |
| `neutral` | 中立、不带情绪 |

## 机器人个性特质

- **efficiency_focus**（0.0-1.0）：机器人对速度和效率的优先程度
- **social_initiative**（0.0-1.0）：机器人主动发起对话的积极程度
- **adaptability**（0.0-1.0）：机器人应对变化情况的适应能力
- **assertiveness**（0.0-1.0）：机器人表达自我的自信程度

---

# 人机匹配

## 匹配算法

匹配系统会计算人类 Idiomark 档案与机器人档案之间的兼容度得分：

```
compatibility = 0.35 * personality_similarity
              + 0.25 * communication_match
              + 0.25 * task_alignment
              + 0.15 * shared_domains
```

## 使用匹配器

```typescript
import { findBestMatches, computeMatchScore } from '@idiomark/core'

// 找出最匹配的机器人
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

// 每个匹配结果包含：
// - robot_id
// - compatibility_score（0.0-1.0）
// - matching_factors（详细分解）
// - recommendation（置信度、预期满意度、潜在问题）
```

## 匹配得分结构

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

# 行为智能

## 行为事件

记录交互以进行模式检测：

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

## 事件类型

| 类型 | 描述 |
|------|-------------|
| `robot_interaction` | 用户与机器人发生了交互 |
| `preference_change` | 用户修改了某项偏好 |
| `feedback_submitted` | 用户提交了反馈 |
| `match_accepted` | 用户接受了某个机器人匹配 |
| `match_rejected` | 用户拒绝了某个机器人匹配 |

## 模式检测

```typescript
import { PatternDetector, detectTimePatterns } from '@idiomark/core'

// 检测基于时间的模式
const timePatterns = detectTimePatterns(events)
// 返回：{ detected: true, preferred_time: 'morning', confidence: 0.85 }

// 使用完整检测器
const detector = new PatternDetector({
  min_events: 3,
  confidence_threshold: 0.6
})

const results = detector.detectAllPatterns(events)
// results.time_patterns
// results.preference_patterns
// results.interaction_patterns
```

## 端上检测（隐私保护）

```typescript
import { OnDeviceDetector } from '@idiomark/core'

const detector = new OnDeviceDetector({
  maxMemoryBytes: 100 * 1024,  // 100KB 上限
  useSketch: true  // 使用近似计数
})

// 处理事件但不存储原始数据
detector.processEvent(event)

// 只导出聚合数据
const summary = detector.exportPrivacySafeSummary()
// summary 不包含任何原始事件数据、PII 或标识符
```

---

# 反馈闭环

## 收集反馈

```typescript
import { FeedbackCollector, FeedbackProcessor } from '@idiomark/mcl'

const collector = new FeedbackCollector()

// 显式反馈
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

// 来自行为的隐式反馈
const implicitFeedback = collector.collectImplicit({
  human_idiomark_id: 'human-001',
  robot_id: 'robot-001',
  session_duration_seconds: 600,
  returned_within_24h: true,
  task_completed: true
})
```

## 处理反馈

```typescript
const processor = new FeedbackProcessor()

const result = await processor.process(feedback)

// 结果包含：
// - adjustments：建议的偏好变更
// - matching_impact：需要降权/加分的机器人
```

---

# 高级特性

## 近场握手

安全的物理世界机器人检测：

```typescript
import { ProximityHandshake, ProximityDetector } from '@idiomark/core'

const detector = new ProximityDetector()

// 通过 NFC、BLE 或 QR 检测
const detection = detector.detect({
  method: 'nfc',
  signal_strength: 0.9,
  device_id: 'phone-001'
})

// 完整握手协议
const handshake = new ProximityHandshake()

// 1. 机器人检测到人类
const detection = handshake.detect({ method: 'nfc', ... })

// 2. 机器人生成挑战
const challenge = handshake.generateChallenge({
  robot_id: 'robot-001',
  requested_sections: [13],
  purpose: 'restaurant_service'
})

// 3. 人类用 token 响应
const response = handshake.createResponse({
  human_idiomark_id: 'human-001',
  challenge_nonce: challenge.nonce,
  consent_token: 'token-abc',
  idiomark_data_hash: 'hash-xyz'
})

// 4. 机器人验证
const verification = await handshake.verify({ challenge, response })
```

## 预测式服务

在用户显式提出请求之前预判其需求：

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

// 返回按可能性排序的预判需求
anticipations.forEach(need => {
  console.log(`${need.need_type}: ${need.likelihood * 100}% likely`)
  console.log(`Actions: ${need.recommended_actions.map(a => a.action_type)}`)
})
```

## 生物特征集成（仅限 opt-in）

:::warning Privacy Critical
生物特征功能**严格遵循 opt-in**。系统只存储加密 hash，绝不存储原始生物特征数据。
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
    face_hash: 'sha256:abc123...',  // 只存 hash，不存原始图像！
    confidence_threshold: 0.85,
    allowed_locations: ['trusted_restaurant']
  },
  voice_biometrics: {
    enabled: false  // 用户未 opt-in
  },
  live_metrics: {
    enabled: true,
    accessible_by: ['MEDICAL_ROBOT', 'EMERGENCY_SERVICE'],  // 受限访问！
    metrics: {
      heart_rate: 72,
      stress_level: 'low'
    },
    refresh_interval_seconds: 60
  }
}

const validation = validateBiometricsSection(bioSection)
```

## 多机器人协调

```typescript
import { RobotCoordinator } from '@idiomark/core'

const coordinator = new RobotCoordinator()

// 注册机器人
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

// 分配任务
const assignments = coordinator.assignTasks([
  { id: 'task-001', type: 'coffee', priority: 'high' },
  { id: 'task-002', type: 'food_service', priority: 'normal' }
])

// 检测冲突
const conflicts = coordinator.detectConflicts()
```

---

# 同意 Token

## 核心创新

**Idiomark-MCL 之前：**
```
User visits site → Site tracks behavior → Site guesses preferences → Shows ads
                              └────────────── CREEPY ──────────────┘
```

**使用 Idiomark-MCL 之后：**
```
User presents token → Algorithm reads preferences → Shows relevant offers
                              └────────────── NOT CREEPY ──────────┘
```

## Token 生成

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

## 预定义模板

| 模板 | Sections | 有效期 | 使用场景 |
|----------|----------|----------|----------|
| `DINING_OUT` | 1, 7, 13 | 4 小时 | 餐厅服务 |
| `SHOPPING` | 1, 7 | 30 天 | 零售推荐 |
| `MEDICAL_EMERGENCY` | 1, 10, 14 | 永不过期 | 应急救援人员 |

## Token 验证

```typescript
import { validateToken } from '@idiomark/mcl'

const result = await validateToken(token, 'expected-idiomark-id', publicKey)

if (result.valid) {
  const allowedSections = result.payload.permissions.sections_allowed
  // 只访问这些 sections
}
```

---

# API 参考

## 机器人 API 端点

| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| GET | `/api/v1/robots` | 列出机器人，支持过滤 |
| POST | `/api/v1/robots` | 创建机器人档案 |
| GET | `/api/v1/robots/:id` | 获取机器人档案 |
| PUT | `/api/v1/robots/:id` | 更新机器人档案 |
| DELETE | `/api/v1/robots/:id` | 删除机器人档案 |
| POST | `/api/v1/robots/match` | 查找匹配的机器人 |
| GET | `/api/v1/robots/:id/metrics` | 获取性能指标 |

## IdiomarkA 分析端点

| 方法 | 端点 | 描述 |
|--------|----------|-------------|
| POST | `/api/v1/idiomarka/events` | 记录行为事件 |
| GET | `/api/v1/idiomarka/events/:human_idiomark_id` | 获取事件，支持过滤 |
| GET | `/api/v1/idiomarka/analytics/:human_idiomark_id` | 获取聚合分析 |
| POST | `/api/v1/idiomarka/robots/:robot_id/effectiveness` | 更新有效性 |

---

# TypeScript 类型

所有类型均从 `@idiomark/core` 和 `@idiomark/mcl` 导出：

```typescript
// 机器人类型
import type {
  IdiomarkRFile,
  RobotPersona,
  RobotVoice,
  RobotCapability,
  HumanRobotMatchScore,
  MatchingFactors,
  MatchRecommendation
} from '@idiomark/core'

// 行为类型
import type {
  BehavioralEvent,
  BehavioralStream,
  PatternMatch,
  BehavioralFeedback
} from '@idiomark/core'

// 匹配函数
import {
  findBestMatches,
  computeMatchScore,
  cosineSimilarity,
  jaccardSimilarity,
  DEFAULT_WEIGHTS,
  ALGORITHM_VERSION
} from '@idiomark/core'

// 同意 token 类型
import type {
  TokenTemplate,
  TokenPayload,
  TokenValidationResult
} from '@idiomark/mcl'
```

---

# 安全最佳实践

## 密钥管理

:::caution
绝不要暴露你的私钥。请使用环境变量或安全的密钥存储。
:::

## Token 有效期指南

| 使用场景 | 建议值 |
|----------|-------------|
| 餐厅 | 4 小时 |
| 购物 | 24 小时 - 30 天 |
| 紧急情况 | 永不过期 |

## 最小权限原则

始终只请求所需的最少 sections：

```typescript
// 好：只要需要的
const template = {
  sections: [13],  // 只要 MCL-Preferences
  purpose: 'menu_filtering'
}

// 坏：全部都要
const badTemplate = {
  sections: [1,2,3,4,5,6,7,8,9,10,11,12,13,14]  // 太多了！
}
```

---

## 相关包

- [SDK](./sdk.md) - Idiomark 操作的高层客户端
- [Core](./format.md) - Idiomark 文件格式与类型
- [访问控制](./access-control.md) - 企业级权限

## 延伸阅读

- [MCL 设计文档](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-machine-consumer-loop-design.md)
- [实施计划](https://github.com/idiomark/idiomark/blob/main/docs/plans/2026-02-14-idiomark-mcl-implementation-plan.md)
