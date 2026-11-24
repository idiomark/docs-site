# Idiomark V2 实施路线图

**版本**: 1.0.0 | **最后更新**: 2026-02-11 | **状态**: 规划进行中

---

## 执行摘要 {#executive-summary}

本文档概述 Idiomark V2 实验功能的具体实施路线图。与高层级的产品路线图不同，本文档聚焦于验证 V2 人格维度所需的**技术里程碑**、**功能交付**与**数据收集**。

**核心原则**：V2 功能与稳定的 V1 并行运行。成功以数据衡量，而非交付。

---

## 时间线概览 {#timeline-overview}

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         V2 IMPLEMENTATION TIMELINE                        │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Q1 2026                    Q2 2026                    Q3 2026           │
│  │                            │                            │              │
│  ▼                            ▼                            ▼              │
│  ┌─────────┐    ┌─────────────┐    ┌───────────────┐    ┌─────────┐   │
│  │  Phase  │───▶│   Phase 2  │───▶│   Phase 3    │───▶│ Phase 4 │   │
│  │    1    │    │ (Data &    │    │ (Validation & │    │(Graduate│   │
│  │          │    │  Collect)  │    │  Refinement)  │    │   V1.1) │   │
│  └─────────┘    └─────────────┘    └───────────────┘    └─────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 阶段 1：基础（第 1-4 周）| 2026-02 {#phase-1-foundation}

**目标**：搭建 V2 基础设施，启用并行提取

### 1.1 核心类型系统（第 1 周） {#core-type-system}

**负责人**：核心团队 | **优先级**：P0

```typescript
// packages/core/src/types-v2.ts
export interface PersonalityV2 {
  big_five?: BigFivePersonality
  linguistic_markers?: LinguisticMarkers
  communication_style?: CommunicationStyle
  cognitive_patterns?: CognitivePatterns
  emotional_patterns?: EmotionalPatterns
  social_dynamics?: SocialDynamics
}

export interface IdiomarkFileV2 extends IdiomarkFile {
  personality_v2?: PersonalityV2
}
```

**交付物**：
- [ ] 包含全部 V2 接口的 `types-v2.ts`
- [ ] 兼容 TypeScript 严格模式
- [ ] 所有字段的 JSDoc 文档
- [ ] 类型校验的单元测试

**成功标准**：
- 类型定义编译无错误
- 所有 V2 字段有完整文档
- 与 V1 IdiomarkFile 向后兼容

---

### 1.2 提取管线 V2（第 2-3 周） {#extraction-pipeline-v2}

**负责人**：核心团队 | **优先级**：P0

**架构**：

```
                          ┌──────────────────────┐
                          │   PersonalityAnalyzer  │
                          │   (V1 + V2 Mode)     │
                          └──────────┬───────────┘
                                     │
                    ┌────────────────┴────────────────┐
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Analyzer     │             │  V2 Analyzer    │
           │  (Stable)        │             │  (Experimental) │
           └────────┬─────────┘�             └────────┬────────┘
                    │                                 │
           ┌────────▼─────────┐             ┌────────▼────────┐
           │  V1 Prompt       │             │  V2 Prompt      │
           │  Builder         │             │  Builder         │
           └──────────────────┘             └─────────────────┘
```

**交付物**：
- [ ] 支持可选启用的 V2 分析器类
- [ ] `analyzeText()` 支持 `enableV2: boolean` 标志
- [ ] V2 提示词构建器（`buildResponsePromptV2`）
- [ ] 自动回退逻辑（V2 → V1）
- [ ] 回退场景的集成测试

**代码示例**：

```typescript
// packages/core/src/analyzer.ts
export class PersonalityAnalyzer {
  constructor(options: {
    provider: LLMProvider
    apiKey: string
    enableV2?: boolean  // NEW: V2 opt-in
  }) {
    this.enableV2 = options.enableV2 ?? false
  }

  async analyze(textSamples: string[]): Promise<AnalysisResult> {
    const v1Result = await this.analyzeV1(textSamples)

    if (!this.enableV2) {
      return v1Result
    }

    // Run V2 analysis in parallel
    const v2Result = await this.analyzeV2(textSamples)

    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  }
}
```

**成功标准**：
- V1 与 V2 可独立运行
- V2 分析产出有效的 `PersonalityV2` 输出
- V2 失败时可回退到 V1
- 每次分析的性能开销 < 200ms

---

### 1.3 CLI V2 支持（第 4 周） {#cli-v2-support}

**负责人**：CLI 团队 | **优先级**：P1

**交付物**：
- [ ] `idiomark extract` 的 `--experimental` 标志
- [ ] `idiomark info` 在存在 V2 数据时予以展示
- [ ] `idiomark chat` 自动使用 V2 提示词
- [ ] `idiomark validate` 检查 V2 schema

**用法示例**：

```bash
# Extract with V2 dimensions
idiomark extract --twitter --output me.idiomark.json --experimental

# View V2 data
idiomark info me.idiomark.json
# → Shows both V1 and V2 personality sections

# Chat with V2 personality
idiomark chat me.idiomark.json
# → Automatically detects and uses V2 if available
```

**成功标准**：
- 所有 CLI 命令都能妥善处理 V2 数据
- `--experimental` 标志文档清晰
- V2 提取失败时的错误信息能指引用户

---

## 阶段 2：数据收集与验证（第 5-12 周）| 2026-03 - 2026-04 {#phase-2-data-collection}

**目标**：收集使用数据并验证 V2 维度

### 2.1 大五人格实现（第 5-6 周） {#big-five-implementation}

**负责人**：核心团队 | **优先级**：P0

**研究依据**：[Big Five personality traits](https://en.wikipedia.org/wiki/Big_Five_personality_traits)

**实现**：

```typescript
// packages/core/src/prompts.ts
const BIG_FIVE_EXTRACTION_PROMPT = `
Analyze the following text and extract Big Five personality traits (OCEAN):

For each trait, provide:
1. Score (0.0 - 1.0)
2. Confidence (0.0 - 1.0)
3. Evidence (2-3 quotes supporting score)

Traits:
- Openness: Curiosity, creativity, preference for variety
- Conscientiousness: Organization, discipline, reliability
- Extraversion: Social energy, assertiveness, enthusiasm
- Agreeableness: Empathy, cooperation, trust in others
- Neuroticism: Emotional stability (LOW score = stable)

Text to analyze:
{text_samples}

Output JSON:
{
  "big_five": {
    "openness": {"score": 0.75, "confidence": 0.85, "evidence": ["..."]},
    "conscientiousness": {...},
    "extraversion": {...},
    "agreeableness": {...},
    "neuroticism": {...}
  }
}
`
```

**交付物**：
- [ ] 大五人格提取提示词
- [ ] LLM 服务商集成
- [ ] 基于示例人格的单元测试
- [ ] 对照已知人格的验证

**成功标准**：
- 提取产出有效的 OCEAN 分数
- 置信度分数与文本质量相关
- 能区分已知的人格类型

---

### 2.2 语言标记（第 7-8 周） {#linguistic-markers}

**负责人**：核心团队 | **优先级**：P1

**研究依据**：[Linguistic Inquiry and Word Count (LIWC)](https://liwc.wpengine.com/)

**实现方案**：

```typescript
// packages/core/src/analyzers/linguistic-markers.ts
export class LinguisticMarkerAnalyzer {
  private pronounPatterns = {
    firstPersonSingular: /\b(I|me|my|mine|myself)\b/gi,
    firstPersonPlural: /\b(we|us|our|ours|ourselves)\b/gi,
    secondPerson: /\b(you|your|yours|yourself|yourselves)\b/gi
  }

  private hedgeWords = [
    'maybe', 'perhaps', 'possibly', 'might', 'could',
    'sort of', 'kind of', 'somewhat', 'rather'
  ]

  private absolutistWords = [
    'always', 'never', 'every', 'all', 'none', 'impossible',
    'absolutely', 'completely', 'totally', 'entirely'
  ]

  analyze(text: string): LinguisticMarkers {
    const wordCount = text.split(/\s+/).length

    // Count pronouns
    const firstSingular = (text.match(this.pronounPatterns.firstPersonSingular) || []).length
    const firstPlural = (text.match(this.pronounPatterns.firstPersonPlural) || []).length
    const second = (text.match(this.pronounPatterns.secondPerson) || []).length

    // Count hedging
    const hedgeCount = this.hedgeWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    // Count absolutist language
    const absolutistCount = this.absolutistWords.reduce((count, word) => {
      return count + (text.toLowerCase().split(word.toLowerCase()).length - 1)
    }, 0)

    return {
      pronouns: {
        first_person_singular: firstSingular / wordCount,
        first_person_plural: firstPlural / wordCount,
        second_person: second / wordCount
      },
      hedging: {
        frequency: this.classifyFrequency(hedgeCount / wordCount),
        common_hedges: this.extractCommonHedges(text)
      },
      absolutist_language: {
        frequency: absolutistCount / wordCount,
        common_absolutes: this.extractCommonAbsolutes(text)
      }
    }
  }

  private classifyFrequency(ratio: number): 'low' | 'medium' | 'high' {
    if (ratio < 0.02) return 'low'
    if (ratio < 0.05) return 'medium'
    return 'high'
  }
}
```

**交付物**：
- [ ] LinguisticMarkerAnalyzer 类
- [ ] 模式匹配的单元测试
- [ ] 对照 LIWC 研究的验证
- [ ] 性能基准（目标：1000 词 < 50ms）

**成功标准**：
- 代词计数准确
- 模糊限制语/绝对化语言检测精确率 > 90%
- 达到性能目标
- 已对照研究数据集验证

---

### 2.3 沟通风格（第 9-10 周） {#communication-style}

**负责人**：核心团队 | **优先级**：P1

**实现**：

```typescript
// packages/core/src/analyzers/communication-style.ts
const COMMUNICATION_STYLE_PROMPT = `
Analyze communication style from the following text:

Metrics to extract:
1. Question Frequency: % of sentences that are questions
2. Self-Disclosure: Amount of personal information shared (0-1)
3. Task vs Social: -1 (purely task-focused) to 1 (purely social)
4. Conflict Approach: direct | diplomatic | avoidant | collaborative
5. Explanation Style: terse | concise | balanced | detailed

Text:
{text_samples}

Output JSON:
{
  "communication_style": {
    "question_frequency": 0.25,
    "self_disclosure": 0.4,
    "task_vs_social": -0.2,
    "conflict_approach": "diplomatic",
    "explanation_style": "detailed",
    "confidence": 0.78
  }
}
`
```

**交付物**：
- [ ] 沟通风格提取提示词
- [ ] LLM 集成
- [ ] 分类逻辑
- [ ] 不同风格的测试用例

---

### 2.4 认知与情绪模式（第 11-12 周） {#cognitive-emotional-patterns}

**负责人**：核心团队 | **优先级**：P2

**交付物**：
- [ ] 认知模式分析器
- [ ] 情绪模式分析器
- [ ] 组合提取管线
- [ ] 验证框架

---

## 阶段 3：验证与优化（第 13-20 周）| 2026-05 - 2026-06 {#phase-3-validation}

**目标**：度量质量并基于数据迭代

### 3.1 A/B 测试框架（第 13-14 周） {#ab-testing-framework}

**负责人**：数据团队 | **优先级**：P0

**架构**：

```typescript
// packages/core/src/testing/ab-test.ts
export interface ABTestConfig {
  name: string
  description: string
  variants: {
    control: { prompt: string }  // V1 prompt
    treatment: { prompt: string }  // V2 prompt
  }
  metrics: ['preference' | 'quality' | 'accuracy']
}

export class ABTestRunner {
  async runTest(
    personality: PersonalityV2,
    testCases: TestCase[]
  ): Promise<ABTestResults> {
    // Generate responses with both V1 and V2 prompts
    // Collect human evaluations
    // Calculate statistical significance
  }
}
```

**交付物**：
- [ ] A/B 测试框架
- [ ] 评估标准
- [ ] 统计显著性计算器
- [ ] 结果看板

**成功标准**：
- 每天可运行 100+ 个测试用例
- 显著差异的统计置信度 > 95%
- 结果可视化清晰

---

### 3.2 质量指标看板（第 15-16 周） {#quality-metrics-dashboard}

**负责人**：数据团队 | **优先级**：P1

**需要追踪的指标**：

| 指标 | 描述 | 目标 |
|--------|-------------|--------|
| **提取成功率** | 完成的提取占比 | > 98% |
| **V2 数据覆盖率** | 含 V2 数据的提取占比 | > 80% |
| **用户偏好** | 盲测中 V2 对 V1 的偏好率 | > 60% |
| **回复质量** | 人工评分的回复质量 | > 4/5 |
| **置信度校准** | 置信度与实际准确率之差 | ± 10% |
| **性能开销** | V2 分析的额外耗时 | < 200ms |

**交付物**：
- [ ] 指标收集管线
- [ ] 看板 UI（web）
- [ ] 自动化报告
- [ ] 异常告警系统

---

### 3.3 迭代周期（第 17-20 周） {#iteration-cycles}

**负责人**：核心团队 | **优先级**：P0

**周期流程**：

```
┌─────────────────────────────────────────────────────────────┐
│                    VALIDATION CYCLE                        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. COLLECT     →  Gather A/B test data                    │
│  2. ANALYZE     →  Identify underperforming dimensions       │
│  3. REFACTOR    →  Improve prompts/algorithms               │
│  4. RETEST      →  Validate improvements                    │
│  5. DECIDE      →  Graduate, iterate, or deprecate         │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

**交付物**：
- [ ] 每周分析报告
- [ ] 基于数据的提示词改进
- [ ] 算法优化
- [ ] 毕业建议

---

## 阶段 4：毕业到 V1（第 21-24 周）| 2026-07 {#phase-4-graduation}

**目标**：将通过验证的 V2 功能提升为稳定的 V1

### 4.1 毕业标准检查清单 {#graduation-criteria-checklist}

每个 V2 维度毕业前需完成：

| 标准 | 阈值 | 状态 |
|-----------|-----------|--------|
| **提取质量** | > 80% 人工评分准确率 | ⬜ |
| **用户偏好** | > 60% 偏好 V2 输出 | ⬜ |
| **使用量** | 30 天内 > 1,000 次提取 | ⬜ |
| **性能** | < 200ms 开销 | ⬜ |
| **文档** | 完整指南与示例 | ⬜ |
| **测试** | > 90% 代码覆盖率 | ⬜ |
| **稳定性** | 失败率 < 1% | ⬜ |

---

### 4.2 V1.1.0 发布计划 {#v1-1-0-release-plan}

**负责人**：发布负责人 | **优先级**：P0

**文件格式变更**：

```typescript
// Idiomark 1.1.0 - V1 core + graduated V2 features
export interface IdiomarkFileV1_1 extends IdiomarkFile {
  idiomark: "1.1.0"

  // V1 core (unchanged)
  personality: Personality

  // Graduated V2 features now in core
  personality_extended?: {
    // Dimensions that graduated from V2
    big_five?: BigFivePersonality  // Likely first graduate
    linguistic_markers?: LinguisticMarkers  // Likely second
  }
}
```

**迁移指南**：

```typescript
// Automatic migration for existing files
export function migrateV2ToV1_1(idiomarkV2: IdiomarkFileV2): IdiomarkFileV1_1 {
  return {
    ...idiomarkV2,
    idiomark: "1.1.0",
    personality_extended: {
      big_five: idiomarkV2.personality_v2?.big_five,
      linguistic_markers: idiomarkV2.personality_v2?.linguistic_markers
    }
  }
}
```

**交付物**：
- [ ] 迁移工具
- [ ] 向后兼容垫片
- [ ] 文档更新
- [ ] 发布说明
- [ ] 变更日志

**成功标准**：
- 所有现有 Idiomark 文件均可读取
- 迁移完成且不丢失数据
- 用户升级路径清晰

---

## 风险管理 {#risk-management}

### 技术风险 {#technical-risks}

| 风险 | 影响 | 缓解措施 | 负责方 |
|------|--------|------------|--------|
| **V2 提取失败** | 高 | 优雅回退到 V1 | 核心 |
| **V2 质量差** | 高 | 发布前 A/B 测试 | 数据 |
| **性能退化** | 中 | 缓存、懒加载 | 核心 |
| **类型混淆** | 中 | 严格 TypeScript、运行时校验 | 核心 |

### 运营风险 {#operational-risks}

| 风险 | 影响 | 缓解措施 | 负责方 |
|------|--------|------------|--------|
| **采用率低** | 中 | 清晰的文档与示例 | 文档 |
| **支持负担** | 中 | 自助诊断 | 核心 |
| **误导性数据** | 高 | 置信度分数、免责声明 | 数据 |

---

## 资源需求 {#resource-requirements}

### 工程投入 {#engineering-effort}

| 阶段 | 时长 | 工程师 | 总周数 |
|-------|----------|------------|-------------|
| 阶段 1 | 4 周 | 2 | 8 |
| 阶段 2 | 8 周 | 2 | 16 |
| 阶段 3 | 8 周 | 1 | 8 |
| 阶段 4 | 4 周 | 2 | 8 |
| **总计** | **24 周** | **约 2 FTE** | **40 周** |

### 基础设施 {#infrastructure}

- [ ] A/B 测试存储（PostgreSQL）
- [ ] 指标数据库（TimescaleDB）
- [ ] 结果看板（Next.js）
- [ ] 评估管线（Python 脚本）

---

## 里程碑与依赖 {#milestones-and-dependencies}

```
┌───────────────────────────────────────────────────────────────────────────┐
│                      MILESTONE TIMELINE                                │
├───────────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  WK 4                   WK 12                   WK 24                 │
│  │                         │                       │                    │
│  ▼                         ▼                       ▼                    │
│  ┌──────────┐        ┌──────────┐         ┌──────────┐             │
│  │V1+V2 CLI │        │All V2    │         │V1.1      │             │
│  │Working   │────────▶│Dimensions │────────▶│Release   │             │
│  │          │        │Extracting │         │          │             │
│  └──────────┘        └──────────┘         └──────────┘             │
│                                                                       │
└───────────────────────────────────────────────────────────────────────────┘
```

**关键路径**：
1. 类型 → 提取管线 → CLI（阶段 1）
2. 大五人格 → 语言标记 → 沟通风格（阶段 2）
3. A/B 框架 → 数据收集 → 分析（阶段 3）
4. 毕业 → 迁移 → V1.1 发布（阶段 4）

---

## 成功指标 {#success-metrics}

### 阶段 1 成功标准 {#phase-1-success}
- [ ] 100% 的 CLI 命令能处理 V2 数据
- [ ] V2 提取产出有效结果
- [ ] 100% 的失败场景可回退到 V1

### 阶段 2 成功标准 {#phase-2-success}
- [ ] 全部 6 个 V2 维度已实现
- [ ] 完成 > 500 次测试提取
- [ ] 提取成功率 > 70%

### 阶段 3 成功标准 {#phase-3-success}
- [ ] > 1,000 次 A/B 测试评估
- [ ] > 2 个维度达到统计显著性
- [ ] 毕业建议明确

### 阶段 4 成功标准 {#phase-4-success}
- [ ] ≥ 2 个 V2 维度毕业到 V1
- [ ] V1.1.0 发布且向后兼容
- [ ] > 90% 的用户迁移成功

---

## 后续步骤 {#next-steps}

1. **立即（本周）**：
   - [ ] 审查并批准本路线图
   - [ ] 分配阶段 1 的工单
   - [ ] 搭建项目追踪

2. **短期（未来 2 周）**：
   - [ ] 完成 types-v2.ts
   - [ ] 实现提取管线
   - [ ] 添加 CLI --experimental 标志

3. **中期（未来 8 周）**：
   - [ ] 完成全部 V2 维度
   - [ ] 上线 A/B 测试框架
   - [ ] 开始数据收集

---

**文档负责人**：Idiomark 核心团队
**审查周期**：阶段 1-2 期间每周，阶段 3-4 期间每两周
**最后更新**：2026-02-11
**下次审查**：2026-02-18
