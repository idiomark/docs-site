# Idiomark V2 策略：Meta 式并行开发

## 理念 {#philosophy}

我们不搞"破坏性变更"或大版本折腾，而是采用 **Meta/Facebook 式做法**：

- **V1 核心（稳定）** - 久经考验、向后兼容，平淡但可靠
- **V2 Beta（实验）** - 有研究支撑的维度并行运行
- **数据驱动的毕业机制** - 用量与反馈决定哪些功能从 V2 → V1

正确的发布方式就是这样：**稳定产品 + beta 实验同时运行**。

---

## 架构 {#architecture}

### Idiomark 文件结构 {#idiomark-file-structure}

```typescript
interface IdiomarkFile {
  idiomark: string              // "1.0.0" or "2.0.0-beta"
  personality: Personality  // V1 core (always present)
  personality_v2?: PersonalityV2  // V2 experimental (optional)
}
```

### 人格版本 {#personality-versions}

| 版本 | 状态 | 字段 | 使用时机 |
|----------|----------|---------|-------------|
| **V1** | 稳定 | `voice`、`patterns`、`domains`、`values`、`knowledge` | 生产环境，兼容性有保证 |
| **V2** | Beta | `big_five`、`linguistic_markers`、`communication_style`、`cognitive_patterns`、`emotional_patterns`、`social_dynamics` | 实验、研究验证 |

### 回退行为 {#fallback-behavior}

```typescript
// Readers/generators automatically use V2 if available, fall back to V1
export function buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options) {
  const personality = idiomarkFile.personality_v2 || idiomarkFile.personality
  return idiomarkFile.personality_v2
    ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
    : buildResponsePrompt(idiomarkFile.personality, message, options)
}
```

---

## V2 实验维度 {#v2-experimental-dimensions}

### 1. 大五人格（OCEAN）模型 {#1-big-five-ocean-model}

有研究支撑的人格心理学标准：

```typescript
big_five: {
  openness: number           // curiosity, creativity, adventure
  conscientiousness: number  // discipline, organization
  extraversion: number        // social energy
  agreeableness: number       // empathy, cooperation
  neuroticism: number        // emotional stability (low = stable)
}
```

**为什么**：心理学中被研究最多的人格模型，优于自定义的语气属性。

**成功指标**：LLM 输出在人格上感觉更"连贯"

---

### 2. 语言标记 {#2-linguistic-markers}

来自心理语言学研究的微妙语言模式：

```typescript
linguistic_markers: {
  pronouns: {
    first_person_singular: number  // "I" = self-focus
    first_person_plural: number    // "we" = group identity
  },
  hedging: {
    frequency: 'low' | 'medium' | 'high'
    common_hedges: ["maybe", "perhaps", "might be"]
  },
  absolutist_language: {
    frequency: number
    common_absolutes: ["always", "never", "every"]
  }
}
```

**为什么**：研究表明代词/模糊限制语模式对人格有很强的预测力。

**成功指标**：生成的回复匹配模糊限制语/绝对化语言模式

---

### 3. 沟通风格 {#3-communication-style}

```typescript
communication_style: {
  question_frequency: number
  self_disclosure: number
  task_vs_social: number           // -1 (task) to 1 (social)
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant'
}
```

**为什么**：捕捉简单"语气"无法覆盖的互动风格。

**成功指标**：聊天感觉更自然/更一致

---

### 4. 认知模式 {#4-cognitive-patterns}

```typescript
cognitive_patterns: {
  thinking_style: 'analytical' | 'intuitive' | 'creative'
  decision_making: 'quick' | 'deliberate' | 'data_driven'
  information_processing: 'detailed' | 'big_picture'
}
```

**为什么**：一个人如何思考（HOW）与他思考什么（WHAT）同样重要。

**成功指标**：回复呈现一致的推理模式

---

### 5. 情绪模式 {#5-emotional-patterns}

```typescript
emotional_patterns: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic'
  expressiveness: number
  emotional_contagion: number       // picks up others' emotions
}
```

**为什么**：单靠"热情"一个属性太粗糙。

**成功指标**：情绪跨度感觉更像真人

---

### 6. 社交动态 {#6-social-dynamics}

```typescript
social_dynamics: {
  leadership_style: 'directive' | 'collaborative' | 'supportive'
  status_orientation: number
  humor_targets: {
    self_deprecating: boolean
    targets_others: boolean
  }
}
```

**为什么**：反映人们如何处理层级/群体关系。

**成功指标**：社交互动感觉真实

---

## 毕业标准 {#graduation-criteria}

每个 V2 维度都有明确的**成功指标**。当数据显示：

| 指标阈值 | 动作 |
|-----------------|--------|
| >80% 正面反馈 | 考虑毕业为 V1 核心 |
| &gt;10k 次使用且 &lt;10% 回退 | 在 V1 中设为标准 |
| 与用户满意度有明确相关性 | 纳入下一个 minor 版本 |

这就是**不破坏的前提下持续迭代**的方法。

---

## 用法 {#usage}

### 面向用户 {#for-users}

```typescript
import { IdiomarkReader, loadReader } from '@idiomark/core'

// Load a Idiomark file - automatically uses V2 if available
const reader = await loadReader('./my-personality.idiomark.json')

// Check if V2 data is present
const summary = reader.getPersonalitySummary()
// summary will include V2 fields if personality_v2 exists

// Generate response - automatically uses best available personality data
const response = await reader.respond("What's your opinion?")
```

### 面向开发者 {#for-developers}

```typescript
import { buildResponsePromptFromIdiomarkFile } from '@idiomark/core'

// Automatically uses V2 or falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage, {
  userName: 'User',
  task: 'Answer the question'
})

// Send to LLM...
```

---

## 版本策略 {#versioning-strategy}

### Idiomark 版本字符串 {#idiomark-version-strings}

- `1.0.0` - 仅 V1 核心（稳定）
- `1.1.0` - V1 核心 + 部分已毕业的 V2 功能
- `2.0.0-beta` - V2 实验功能启用
- `2.0.0` - V2 转为稳定（未来）

### 迁移路径 {#migration-path}

1. **阶段 1**（现在）：V2 数据可选，并行提取
2. **阶段 2**：追踪 V2 维度的指标
3. **阶段 3**：将成功的 V2 功能毕业到 V1
4. **阶段 4**：V1.1.0 将经过验证的 V2 功能纳入核心

---

## 研究来源 {#research-sources}

- [LMLPA: Language Model Linguistic Personality Assessment](https://direct.mit.edu/coli/article/51/2/599/127544/LMLPA-Language-Model-Linguistic-Personality) - MIT
- [Extracting Personality Traits from Online Texts (IJIRSET, 2026)](https://www.ijirset.com/upload/2026/january/62_Extracting%20Personality%20Traits%20from%20Online%20Traits.pdf)
- [Big Five personality model](https://en.wikipedia.org/wiki/Big_Five_personality_traits) - OCEAN
- [Psycholinguistic markers research](https://www.researchgate.net/publication/397105791_Linguistic_feature_selection_for_personality_trait_identification_from_textual_data) - 人格识别的特征选择研究

---

## 总结 {#summary}

- ✅ V1 保持稳定，永不破坏
- ✅ V2 实验并行运行
- ✅ 向后兼容 - 旧文件仍然可用
- ✅ 向前兼容 - 新代码能检测并使用 V2
- ✅ 数据驱动 - 指标决定哪些功能毕业
- ✅ 研究支撑 - 维度源自真实心理语言学研究

**人格的正确发布方式，就是这样。**
