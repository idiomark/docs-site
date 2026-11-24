# Idiomark V2 毕业标准时间线

**版本**: 1.0.0 | **最后更新**: 2026-02-11 | **状态**: 生效中

---

## 执行摘要 {#executive-summary}

本文档定义将 V2 实验功能毕业为稳定 V1 核心的标准、时间线与流程。V2 维度必须先用数据证明其价值，才能纳入稳定协议。

**核心原则**：毕业由数据驱动，而非主观意见。指标显示出明确价值时，功能才会毕业。

---

## 毕业框架 {#graduation-framework}

### 毕业流水线 {#the-graduation-pipeline}

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    V2 TO V1 GRADUATION PIPELINE                         │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────┐    ┌─────────┐    ┌─────────┐    ┌─────────┐          │
│  │ V2      │───▶│ COLLECT │───▶│ ANALYZE │───▶│ DECIDE  │          │
│  │ RELEASE │    │ DATA    │    │ METRICS│    │         │          │
│  └─────────┘    └────┬────┘    └────┬────┘    └────┬────┘          │
│                      │              │              │                      │
│                      ▼              ▼              ▼                      │
│                 ┌─────────┐   ┌─────────┐   ┌─────────┐             │
│                 │  1000+  │   │Stat Sig │   │GRADUATE│             │
│                 │extractions│   │p < 0.05│   │OR ITER │             │
│                 └─────────┘   └─────────┘   └─────────┘             │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 毕业决策流程 {#graduation-decision-flow}

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│  START: V2 dimension released in beta                                    │
│         │                                                               │
│         ▼                                                               │
│    ┌─────────────┐                                                       │
│    │ Collect for  │                                                       │
│    │ 30 days min │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐     NO      ┌─────────────┐                           │
│    │ Minimum     │────────────▶│ Continue    │                           │
│    │ 1000        │             | collecting  │                           │
│    │ extractions?│             | for 30 more │                           │
│    └──────┬──────┘             | days       │                           │
│           │ YES                └─────────────┘                           │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ Calculate   │                                                       │
│    │ metrics     │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│           ▼                                                              │
│    ┌─────────────┐                                                       │
│    │ All criteria │                                                       │
│    │ met?        │                                                       │
│    └──────┬──────┘                                                       │
│           │                                                              │
│     ┌─────┴─────┐                                                        │
│     │ YES       │ NO                                                       │
│     ▼          ▼                                                          │
│ ┌────────┐ ┌────────┐                                                      │
│ │GRADUATE││ ITERATE│                                                      │
│ │ TO V1  ││ PROMPT │                                                      │
│ └────────┘ └────────┘                                                      │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 各维度的毕业标准 {#graduation-criteria-by-dimension}

### 维度 1：大五人格（OCEAN） {#dimension-1-big-five-ocean}

**毕业可能性**：高 | **预期时间线**：第 3-4 个月

| 标准 | 阈值 | 权重 | 状态 |
|-----------|-----------|---------|--------|
| **提取成功率** | > 98% | 10% | ⬜ |
| **研究验证** | 相关系数 r > 0.7 | 25% | ⬜ |
| **用户偏好** | > 60% 偏好 V2 输出 | 20% | ⬜ |
| **使用量** | > 1,000 次提取 | 15% | ⬜ |
| **性能** | < 500ms 开销 | 10% | ⬜ |
| **真实感评分** | > 4.0/5.0 | 20% | ⬜ |
| **总计** | 加权得分 > 70% | 100% | ⬜ |

**为什么可能性高**：
- 科学基础扎实（大五人格是黄金标准）
- 验证路径清晰（IPIP-NEO 相关性）
- 用户对人格深度需求强烈

**毕业检查清单**：
- [ ] 已从 1,000+ 档案中提取
- [ ] 已对照 IPIP-NEO 量表验证（n > 50）
- [ ] 全部 5 项特质的相关系数 r > 0.7
- [ ] A/B 测试中用户偏好 > 60%
- [ ] 性能开销 < 500ms
- [ ] 文档完整
- [ ] 迁移路径已测试

**目标毕业日期**：2026-05

---

### 维度 2：语言标记 {#dimension-2-linguistic-markers}

**毕业可能性**：高 | **预期时间线**：第 4-5 个月

| 标准 | 阈值 | 权重 | 状态 |
|-----------|-----------|---------|--------|
| **对照 LIWC 的准确率** | > 95% 准确率 | 30% | ⬜ |
| **提取成功率** | > 99%（基于规则） | 15% | ⬜ |
| **性能** | 10k 词 < 50ms | 20% | ⬜ |
| **用户反馈** | 正面反馈 > 70% | 15% | ⬜ |
| **使用量** | > 500 次提取 | 10% | ⬜ |
| **文档** | 完整示例 | 10% | ⬜ |
| **总计** | 加权得分 > 70% | 100% | ⬜ |

**为什么可能性高**：
- 基于规则（不依赖 LLM）
- 性能快
- 已对照 LIWC 研究验证

**毕业检查清单**：
- [ ] 已在 100+ 文本上对照 LIWC2015 测试
- [ ] 代词检测准确率 > 95%
- [ ] 模糊限制语/绝对化语言检测准确率 > 90%
- [ ] 10,000 词性能 < 50ms
- [ ] 正面用户反馈 > 70%

**目标毕业日期**：2026-06

---

### 维度 3：沟通风格 {#dimension-3-communication-style}

**毕业可能性**：中 | **预期时间线**：第 5-6 个月

| 标准 | 阈值 | 权重 | 状态 |
|-----------|-----------|---------|--------|
| **提取成功率** | > 95% | 15% | ⬜ |
| **用户偏好** | > 55% 偏好 V2 | 25% | ⬜ |
| **使用量** | > 1,000 次提取 | 15% | ⬜ |
| **A/B 测试显著性** | p < 0.05 | 20% | ⬜ |
| **回复质量** | > 4.0/5.0 | 15% | ⬜ |
| **文档** | 完整示例 | 10% | ⬜ |
| **总计** | 加权得分 > 70% | 100% | ⬜ |

**为什么可能性中等**：
- 研究基础弱于大五人格
- 提取的主观性更强
- 用户偏好可能因使用场景而异

**目标毕业日期**：2026-07

---

### 维度 4：认知模式 {#dimension-4-cognitive-patterns}

**毕业可能性**：中 | **预期时间线**：第 6-8 个月

| 标准 | 阈值 | 权重 | 状态 |
|-----------|-----------|---------|--------|
| **提取成功率** | > 90% | 15% | ⬜ |
| **专家验证** | > 70% 一致 | 30% | ⬜ |
| **用户偏好** | > 55% 偏好 V2 | 25% | ⬜ |
| **使用量** | > 500 次提取 | 10% | ⬜ |
| **文档** | 完整示例 | 10% | ⬜ |
| **案例研究** | 3 个以上有记录的示例 | 10% | ⬜ |
| **总计** | 加权得分 > 70% | 100% | ⬜ |

**为什么可能性中偏低**：
- 难以客观验证
- 比其他维度更抽象
- 可能无法跨使用场景泛化

**目标毕业日期**：2026-08

---

### 维度 5：情绪模式 {#dimension-5-emotional-patterns}

**毕业可能性**：中 | **预期时间线**：第 7-9 个月

| 标准 | 阈值 | 权重 | 状态 |
|-----------|-----------|---------|--------|
| **提取成功率** | > 90% | 15% | ⬜ |
| **用户偏好** | > 55% 偏好 V2 | 30% | ⬜ |
| **使用量** | > 500 次提取 | 15% | ⬜ |
| **回复质量** | > 3.8/5.0 | 20% | ⬜ |
| **用例清晰度** | 应用场景明确 | 10% | ⬜ |
| **文档** | 完整示例 | 10% | ⬜ |
| **总计** | 加权得分 > 70% | 100% | ⬜ |

**目标毕业日期**：2026-09

---

### 维度 6：社交动态 {#dimension-6-social-dynamics}

**毕业可能性**：低/中 | **预期时间线**：第 8-10 个月

| 标准 | 阈值 | 权重 | 状态 |
|-----------|-----------|---------|--------|
| **提取成功率** | > 85% | 15% | ⬜ |
| **用户偏好** | > 50% 偏好 V2 | 25% | ⬜ |
| **使用量** | > 300 次提取 | 15% | ⬜ |
| **专家验证** | > 60% 一致 | 25% | ⬜ |
| **用例清晰度** | 应用场景明确 | 10% | ⬜ |
| **文档** | 完整示例 | 10% | ⬜ |
| **总计** | 加权得分 > 70% | 100% | ⬜ |

**为什么可能性较低**：
- 最抽象的维度
- 难以验证
- 可能不适用于所有场景

**目标毕业日期**：2026-10

---

## 时间线总结 {#timeline-summary}

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                      GRADUATION TIMELINE                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  2026-05           2026-06           2026-07           2026-08       │
│  │                  │                  │                  │               │
│  ▼                  ▼                  ▼                  ▼               │
│  ┌────────┐        ┌────────┐        ┌────────┐        ┌────────┐      │
│  │BIG FIVE│────────▶│LINGUISTIC│────────▶│COMM     │────────▶│COGNITIVE│      │
│  │V1.1    │        │MARKERS  │        │STYLE    │        │PATTERNS │      │
│  │         │        │V1.1      │        │V1.1     │        │V1.1     │      │
│  └────────┘        └────────┘        └────────┘        └────────┘      │
│                                                                         │
│  2026-09           2026-10                                            │
│  │                  │                                                  │
│  ▼                  ▼                                                  │
│  ┌────────┐        ┌────────┐                                            │
│  │EMOTIONAL│────────▶│SOCIAL   │                                            │
│  │PATTERNS │        │DYNAMICS │                                            │
│  │V1.1?    │        │V1.1?    │                                            │
│  └────────┘        └────────┘                                            │
│                                                                         │
│  Legend:                                                                  │
│    ───────  Expected graduation                                           │
│    ─ ─ ─ ─  Possible graduation (data dependent)                            │
│    ?        Uncertain (may not graduate)                                    │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 毕业流程 {#graduation-process}

### 第 1 步：数据收集（至少 30 天） {#step-1-data-collection}

- 追踪提取成功率
- 监控使用统计
- 收集用户反馈
- 运行 A/B 测试

### 第 2 步：指标计算（收集后第 1 周） {#step-2-metrics-calculation}

```typescript
interface GraduationMetrics {
  dimension: string
  collectionPeriod: {
    start: Date
    end: Date
    extractions: number
  }

  performance: {
    successRate: number
    avgDuration: number
    overheadMs: number
  }

  quality: {
    userPreference: number  // % prefer V2
    avgRating: number
    statisticallySignificant: boolean
  }

  validation: {
    researchCorrelation?: number  // For Big Five
    liwcAccuracy?: number        // For Linguistic Markers
    expertAgreement?: number     // For subjective dimensions
  }

  summary: {
    weightedScore: number
    passesThreshold: boolean
    recommendation: 'GRADUATE' | 'ITERATE' | 'EXTEND' | 'DEPRECATE'
  }
}
```

### 第 3 步：毕业评审（每两周会议） {#step-3-graduation-review}

**参会者**：
- 核心团队负责人
- 数据分析师
- 质量保障
- 文档（如涉及毕业）

**议程**：
1. 审查每个维度的指标
2. 讨论用户反馈
3. 评估研究验证
4. 作出毕业决定
5. 规划后续步骤

### 第 4 步：毕业执行（如获批准） {#step-4-graduation-execution}

#### 4.1 更新类型 {#update-types}

```typescript
// packages/core/src/types-v1.1.ts
export interface PersonalityV1_1 extends Personality {
  // V1 core (unchanged)
  voice: Voice
  patterns: Patterns
  domains: Domain[]
  values: Value[]
  knowledge: Knowledge

  // Graduated V2 features
  big_five?: BigFivePersonality  // Graduated from V2
  linguistic_markers?: LinguisticMarkers  // Graduated from V2
}
```

#### 4.2 更新提示词 {#update-prompts}

```typescript
// V1.1 prompt now includes graduated dimensions
export function buildResponsePromptV1_1(
  personality: PersonalityV1_1,
  message: string,
  options: PromptOptions
): string {
  let prompt = buildV1Core(personality, message, options)

  // Add graduated dimensions if present
  if (personality.big_five) {
    prompt += buildBigFivePrompt(personality.big_five)
  }

  if (personality.linguistic_markers) {
    prompt += buildLinguisticMarkersPrompt(personality.linguistic_markers)
  }

  return prompt
}
```

#### 4.3 迁移指南 {#migration-guide}

```typescript
// packages/core/src/migration/v1-to-v1.1.ts
export function migrateV1ToV1_1(idiomarkV1: IdiomarkFile): IdiomarkFileV1_1 {
  // If file already has personality_v2, copy graduated fields
  if ('personality_v2' in idiomarkV1 && idiomarkV1.personality_v2) {
    return {
      ...idiomarkV1,
      idiomark: '1.1.0',
      personality: {
        ...idiomarkV1.personality,
        big_five: idiomarkV1.personality_v2.big_five,
        linguistic_markers: idiomarkV1.personality_v2.linguistic_markers
      },
      personality_v2: undefined  // Clean up
    }
  }

  // Otherwise, just update version
  return {
    ...idiomarkV1,
    idiomark: '1.1.0'
  }
}
```

#### 4.4 发布说明 {#release-notes}

```markdown
# Idiomark 1.1.0 Release Notes

## Graduated Features

### Big Five (OCEAN) Personality
- Graduated from experimental V2 to stable V1
- Based on Costa & McCrae Five Factor Model
- Validated against IPIP-NEO inventory (r > 0.7)

### Linguistic Markers
- Graduated from experimental V2 to stable V1
- Based on LIWC2015 research
- Pronoun usage, hedging, absolutist language detection

## Migration

Existing Idiomark files work unchanged. To use new features:
- Re-extract with `--include-v1.1` flag
- Or run migration tool on existing V2 files

## API Changes

```typescript
// New V1.1 personality interface
import type { PersonalityV1_1 } from '@idiomark/core'

const personality: PersonalityV1_1 = {
  // V1 fields
  voice: { ... },
  // NEW: Graduated V2 fields
  big_five: { ... },
  linguistic_markers: { ... }
}
```
```

---

## 未毕业的处理方式 {#non-graduation-outcomes}

### ITERATE：改进并重新测试 {#iterate-improve-and-retest}

**适用情形**：
- 指标接近但尚未达标
- 已找到明确的改进路径

**动作**：
- 优化提取提示词
- 调整算法
- 数据收集期延长 30 天
- 重新评估

### EXTEND：延长收集期 {#extend-extend-collection-period}

**适用情形**：
- 收集的数据不足
- 用量在增长但未达阈值

**动作**：
- 再收集 30 天
- 每周监控指标
- 延长期结束时重新评估

### DEPRECATE：从 V2 中移除 {#deprecate-remove-from-v2}

**适用情形**：
- 指标持续糟糕
- 用户兴趣低
- 存在更好的替代方案

**动作**：
- 在 V2 中标记为弃用
- 从文档中移除
- 从下一个 V2 版本中移除

---

## 治理 {#governance}

### 毕业委员会 {#graduation-committee}

**成员**：
- 技术负责人（主席）
- 数据分析师
- 质量保障
- 用户倡导者（可选）

**职权**：
- ≥ 3/4 赞成票即可批准毕业
- 可一致要求补充数据
- 技术负责人拥有否决权

### 申诉流程 {#appeals-process}

若某维度未被毕业：
1. 委员会提供书面理由
2. 社区可携数据提交申诉
3. 委员会在 2 周内重新评估

---

## 追踪看板 {#tracking-dashboard}

```typescript
// Public dashboard at https://idiomark.org/v2/progress
interface GraduationDashboard {
  dimensions: Array<{
    name: string
    status: 'BETA' | 'IN_REVIEW' | 'GRADUATED' | 'DEPRECATED'
    metrics: GraduationMetrics
    targetDate: Date
    progress: number  // % to graduation threshold
  }>

  summary: {
    totalGraduated: number
    inBeta: number
    underReview: number
    deprecated: number
  }
}
```

---

## 总结 {#summary}

| 维度 | 目标月份 | 可能性 | 状态 |
|-----------|--------------|-------------|--------|
| 大五人格 | 2026-05 | 高 | Beta |
| 语言标记 | 2026-06 | 高 | Beta |
| 沟通风格 | 2026-07 | 中 | Beta |
| 认知模式 | 2026-08 | 中 | Beta |
| 情绪模式 | 2026-09 | 中 | Beta |
| 社交动态 | 2026-10 | 低/中 | Beta |

**下一个里程碑**：2026-05 进行首个维度的毕业评审

---

**文档负责人**：Idiomark 毕业委员会
**审查周期**：每两周
**最后更新**：2026-02-11
**下次审查**：2026-03-01
