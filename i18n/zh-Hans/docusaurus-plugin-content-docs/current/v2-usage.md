# V2 使用指南 <VersionBadge status="beta" version="2.0" />

## 什么是 V2？

Idiomark V2 基于 心理语言学研究成果新增了**实验性人格维度**，与稳定的 V1 并行运行。

### 核心原则：元风格开发（Meta-Style Development）

```
V1 Core (Stable) ←→ Guaranteed compatibility, boring but reliable
                        ↓
V2 Beta (Experimental) ←→ Research-backed, data-driven, may graduate to V1
```

**V2 字段是可选的** —— 现有 Idiomark 文件无需任何改动即可正常工作。新文件可以包含 V2 数据以获得更丰富的人格表达。

---

## V2 人格维度

### 1. 大五人格（OCEAN）模型

科学验证最充分的人格模型：

```typescript
big_five?: {
  openness: number           // 0-1: curiosity, creativity, adventure
  conscientiousness: number  // 0-1: discipline, organization
  extraversion: number        // 0-1: social energy
  agreeableness: number       // 0-1: empathy, cooperation
  neuroticism: number        // 0-1: emotional stability (low=stable)
}
```

**为什么重要：**

- 比简单的"语气"标签更能预测行为
- 心理学研究的通用标准
- 覆盖了 V1 缺失的维度（求知欲、可靠性）

**示例提示词：**

> **高开放性**："Interesting angle! Let me explore that..."
> **低开放性**："Here's the standard approach that works."
> **高尽责性**："Let me structure this properly: first X, then Y."
> **低尽责性**："Whatever, let's just figure it out."

### 2. 语言标记

来自心理语言学研究的微妙语言模式：

```typescript
linguistic_markers?: {
  pronouns?: {
    first_person_singular: number   // "I" usage - self-focus
    first_person_plural: number     // "we" usage - group identity
    second_person: number           // "you" usage - audience focus
  },
  hedging?: {
    frequency: 'low' | 'medium' | 'high',
    common_hedges: ["maybe", "perhaps", "might be", "sort of"]
  },
  absolutist_language?: {
    frequency: number,
    common_absolutes: ["always", "never", "every", "impossible"]
  }
}
```

**为什么重要：**

- 代词使用揭示社交焦点（自我 vs 群体 vs 听众）
- 模糊限制语反映自信/确定程度
- 绝对化语言揭示决策风格

**示例提示词：**

> **高模糊限制**："I might suggest that we could perhaps consider..."
> **低模糊限制**："Here's what we should do."
> **高绝对化**："This is always the wrong approach."
> **低绝对化**："This often doesn't work well."

### 3. 沟通风格

```typescript
communication_style?: {
  question_frequency: number        // 0-1: how often they ask questions
  self_disclosure: number          // 0-1: how much personal info shared
  task_vs_social: number          // -1 to 1: task-focused vs social-focused
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed'
}
```

**为什么重要：**

- 揭示了 V1 的"语气"所遗漏的交互偏好
- 影响 AI 处理分歧和解释的方式

**示例提示词：**

> **高提问频率**：Ask clarifying questions, engage in back-and-forth
> **低提问频率**：Make statements, fewer questions
> **外交型冲突处理**："I see your point, however have you considered..."
> **直接型冲突处理**："That won't work because..."

### 4. 认知模式

```typescript
cognitive_patterns?: {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing'
  learning_preference: 'theoretical' | 'hands_on' | 'observational'
}
```

**为什么重要：**

- 一个人**怎么思考**和**思考什么**同样重要
- 影响解释风格与解决问题的路径

**示例提示词：**

> **分析型**："Let me break this down into components and analyze each."
> **直觉型**："My gut tells me this approach feels right."
> **大局观**："The overall strategy matters more than the details."
> **细节控**："Let me examine each aspect carefully."

### 5. 情绪模式

```typescript
emotional_patterns?: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic'
  expressiveness: number              // 0-1: how freely emotions shown
  emotional_contagion: number        // 0-1: picks up others' emotions
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

**为什么重要：**

- 单靠"热情度"太粗糙
- 情绪幅度让回复更像真人
- 基线语气影响整体回复的色彩

**示例提示词：**

> **乐观基线**：Generally positive, looks for opportunities
> **现实基线**：Balanced optimism/pessimism, acknowledges constraints
> **高表达性**：Uses emotional language, shows feelings
> **低表达性**：More reserved, less emotional language

### 6. 社交动态

```typescript
social_dynamics?: {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'situational'
  status_orientation: number           // 0-1: how much hierarchy matters
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    taboo_topics: string[]
  }
}
```

**为什么重要：**

- 揭示一个人在群体/层级中的行事方式
- 幽默指向是非常人格化的特征

**示例提示词：**

> **指令型领导**："Here's what we need to do."
> **协作型领导**："What are your thoughts on this approach?"
> **高等级意识**：Uses formal language, references authority
> **自嘲式幽默**：Makes self the joke, builds rapport

---

## 使用 V2 进行提取

### 通过 CLI

```bash
# 提取 V2 维度（实验性）
idiomark extract --twitter --output me.idiomark.json --experimental

# 查看提取到了哪些 V2 字段
idiomark info me.idiomark.json
```

### 以编程方式

```typescript
import { PersonalityAnalyzer, analyzeText } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  enableV2: true, // 启用实验性维度
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// 启用后 result.personality 会包含 V2 字段
console.log(result.personality.big_five); // V2 数据
console.log(result.personality.voice); // V1 数据（始终存在）
```

---

## 使用 V2 进行消费

### 支持 V2 的提示词构建

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// 有 V2 时自动使用，否则回退到 V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage);

// 如果存在 idiomarkFile.personality_v2：
// → 使用包含全部实验性维度的增强 V2 提示词
// 如果只有 idiomarkFile.personality：
// → 使用 V1 提示词（向后兼容）
```

### V2 人格提示词条目

存在 V2 数据时，系统提示词会包含：

```markdown
## Big Five Personality Traits (OCEAN)

**Openness:** high (75%) - curiosity/adventure
**Conscientiousness:** moderate (50%) - organization/discipline
...

## Linguistic Markers

**Pronoun Usage:**

- First person singular ("I"): 65%
- First person plural ("we"): 12%
  ...

## Communication Style

**Question Frequency:** high
**Self-Disclosure:** moderate
**Conflict Approach:** diplomatic
...
```

---

## 迁移路径

### 阶段 1：现在（并行）

- ✅ V2 数据在 Idiomark 文件中可选
- ✅ V1 与 V2 共存
- ✅ 消费端自动检测

### 阶段 2：数据收集

- 📊 追踪哪些 V2 维度被使用
- 📊 测量用户满意度
- 📊 监控 LLM 输出质量

### 阶段 3：转正

被证明有价值的维度将进入 V1 核心：

| V2 维度              | 成功指标                               | 转正标准                  |
| ------------------- | -------------------------------------- | ------------------------- |
| 大五人格            | >80% 正面反馈                          | 在 V1.1.0 中成为标准      |
| 语言标记            | 与用户感知有明显相关性                 | 加入 V1 voice             |
| 沟通风格            | >10k 次使用                            | 固化进核心                |
| 认知模式            | 请求率高                               | 从实验性转正              |

### 阶段 4：V1.1.0 发布

转正的 V2 功能将成为稳定 V1 的一部分：

```json
{
  "idiomark": "1.1.0",
  "personality": {
    // V1 core + graduated V2 features
    "voice": {
      /* original */
    },
    "big_five": {
      /* was V2, now V1 */
    },
    "linguistic_markers": {
      /* was V2, now V1 */
    }
  }
}
```

---

## 示例

### 完整的 V2 Idiomark 文件

```json
{
  "idiomark": "2.0.0-beta",
  "id": "idiomark_v2_example",
  "personality": {
    // V1 core (always present)
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.85 },
      "formality": 0.3,
      "humor": 0.7
    },
    "patterns": {
      "sentence_length": { "mean": 14.2, "stddev": 4.5 },
      "emoji_usage": { "frequency": "high", "top_emojis": ["🚀", "💻", "🔥"] }
    },
    "domains": [{ "name": "software_development", "confidence": 0.9 }],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.95 }
    ],
    "knowledge": {
      "frequent_terms": ["component", "hook", "state", "interface"],
      "topics": { "primary": ["web_development", "react"] }
    },

    // V2 experimental (optional)
    "big_five": {
      "openness": 0.82,
      "conscientiousness": 0.71,
      "extraversion": 0.58,
      "agreeableness": 0.64,
      "neuroticism": 0.35,
      "confidence": 0.87
    },

    "linguistic_markers": {
      "hedging": {
        "frequency": "medium",
        "common_hedges": ["maybe", "kind of", "I think"]
      },
      "absolutist_language": {
        "frequency": 0.15,
        "common_absolutes": ["always", "never"]
      }
    },

    "communication_style": {
      "question_frequency": 0.72,
      "self_disclosure": 0.45,
      "conflict_approach": "diplomatic",
      "explanation_style": "detailed"
    },

    "cognitive_patterns": {
      "thinking_style": "analytical",
      "decision_making": "data_driven",
      "information_processing": "detailed",
      "learning_preference": "hands_on"
    },

    "emotional_patterns": {
      "baseline_tone": "optimistic",
      "expressiveness": 0.68,
      "emotional_contagion": 0.72
    },

    "social_dynamics": {
      "leadership_style": "collaborative",
      "status_orientation": 0.32,
      "humor_targets": {
        "self_deprecating": true,
        "targets_others": false
      }
    }
  }
}
```

---

## CLI 用法

```bash
# 与 V2 增强人格对话
idiomark chat profile-v2.idiomark.json

# CLI 会自动检测并使用可用的 V2 数据

# 生成单条回复
idiomark respond profile-v2.idiomark.json "What's your take on this?"

# 以 V2 人格启动服务器
idiomark serve profile-v2.idiomark.json -p 3000
```

---

## 编程方式使用

```typescript
import {
  IdiomarkReader,
  loadReader,
  buildResponsePromptFromIdiomarkFile,
} from "@idiomark/core";

// 加载 Idiomark 文件 —— 自动检测 V2
const reader = await loadReader("./profile.idiomark.json");

// 检查是否存在 V2 数据
const hasV2 = reader.getPersonalitySummary().big_five !== undefined;

// 生成回复 —— 自动使用 V2 或 V1
const response = await reader.respond(
  "Tell me about your decision-making process",
);

// 支持 V2 的提示词构建
const prompt = buildResponsePromptFromIdiomarkFile(
  reader["idiomarkFile"], // 访问内部的 IdiomarkFile
  "What's your approach to problem-solving?",
);
```

---

## 回退行为

系统**向后且向前兼容**：

1. **旧 Idiomark 文件（仅 V1）**：使用 V1 提示词构建器
2. **新 Idiomark 文件（V1 + V2）**：使用 V2 增强提示词构建器
3. **仅 V2 文件**（未来）：只使用 V2 维度

```typescript
// buildResponsePromptFromIdiomarkFile 中的自动回退
const personality = idiomarkFile.personality_v2 || idiomarkFile.personality;

return personality.big_five
  ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
  : buildResponsePrompt(idiomarkFile.personality, message, options);
```

---

## 测试 V2

```bash
# 用 V2 数据创建测试 Idiomark 文件
cp examples/demo.idiomark.json test-v2.idiomark.json

# 编辑加入 V2 维度
#（添加 big_five、linguistic_markers 等）

# 用 chat 命令测试
idiomark chat test-v2.idiomark.json

# 确认 V2 正在被使用
# 系统提示词中应出现 V2 条目
```

---

## FAQ

**问：V2 会破坏我现有的 Idiomark 文件吗？**
答：不会。V2 完全可选且向后兼容。现有文件无需改动即可工作。

**问：我应该始终使用 V2 吗？**
答：需要增强人格维度时用 V2。基础人格场景 V1 就够了。

**问：我怎么知道 V2 生效了？**
答：检查推理服务器日志中的系统提示词，或开启详细模式。V2 条目会出现。

**问：可以混用 V1 和 V2 数据吗？**
答：可以。V1 核心 + 部分V2 维度完全可行。系统会用实际存在的数据。

**问：如何把 V2 功能转正为 V1？**
答：追踪成功指标（用户反馈、输出质量）。当某个维度被证明有价值后，在下一个次版本中转正。

---

## 另请参阅

- [V2 策略](./engineering/v2-strategy.md) - 元风格开发策略
- `types-v2.ts` - V2 类型定义
- `personality-prompt.ts` - V2 提示词构建器

---

**状态**：实验性 —— 将根据数据和反馈进行调整。
