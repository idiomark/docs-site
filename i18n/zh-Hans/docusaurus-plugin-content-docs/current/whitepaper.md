# Idiomark 白皮书
## Idiomark v1.0

**状态**：动态文档 | **版本**：1.1.0 | **日期**：2026 年 2 月

*本白皮书阐述 Idiomark 的愿景与技术规范。当前的实现状态与详细里程碑请参阅[路线图](/roadmap)。*

---

## 摘要

**智能互操作（Intelligent Interoperability）** 指 AI 系统能够跨平台交换、解读并运用人格与行为数据，而不受平台锁定限制的能力。它介于身份（你是谁）与应用（你做什么）之间，带来"Cheers 效应"—— 无论你走到哪里，一切都认识你 —— 而无需把数据拱手交给封闭花园。

Idiomark 是智能互操作的**参考实现** —— 一个开放标准，以结构化、机器可读的格式表达人类人格与沟通风格。Idiomark 让持久、可移植的人格档案成为可能：可以从**任何**数字足迹中提取，并注入**任何** AI 系统。

我们的愿景是**通用人格捕捉（universal personality capture）**：以足够真实的方式表达任何人的沟通风格，让 AI 交互与和本人对话无从区分。通过为跨**无限**平台和应用捕捉、存储、消费人格特征提供标准化方法，Idiomark 着手弥合 AI 能力与人类沟通期望之间日益扩大的断层。

本文档概述 Idiomark 作为 AI 系统中人格表达新兴标准的技术规范、架构、实现模式与宏大愿景 —— 目标是支持人类表达自我的**每一个**平台。

---

## 目录

1. [引言](#1-introduction)
2. [问题陈述](#2-problem-statement)
3. [解决方案概述](#3-solution-overview)
4. [技术规范](#4-technical-specification)
5. [系统架构](#5-system-architecture)
6. [人格模型](#6-personality-model)
7. [实现模式](#7-implementation-patterns)
8. [安全与隐私](#8-security-and-privacy)
9. [用例](#9-use-cases)
10. [路线图：迈向通用人格捕捉](#10-roadmap-toward-universal-personality-capture)
11. [结论](#11-conclusion)

---

## 1. 引言 {#1-introduction}

### 1.1 缺失的标准

人机交互的许多方面早已有了既定标准：

| 领域 | 标准 | 用途 |
|---------|-----------|---------|
| 认证 | OAuth 2.0、OpenID Connect | 身份验证 |
| 数据交换 | JSON:API、GraphQL | 结构化数据传输 |
| 消息传递 | ActivityPub、Matrix | 联邦通信 |
| 支付 | ISO 8583、EMV | 金融交易 |

**人格表达至今没有对应的标准。**

### 1.2 为什么人格重要

随着 AI 系统深入以下领域：
- **客户服务**：自动化支持中的品牌一致性
- **内容创作**：生成内容中的真实声音
- **个人助理**：熟悉、可信的交互
- **社交平台**：引人入胜、个性化的体验

表达和注入人格的能力将成为基本要求，而不是一项功能。

### 1.3 Idiomark 愿景

> **"智能互操作的参考实现"** —— 一个让任何 AI 系统都能以真实、个性化声音沟通的通用标准。

AI 身份的协议栈：

| 层 | 协议 | 用途 |
|-------|----------|---------|
| **你是谁** | OAuth | 身份验证 |
| **你能做什么** | MCP | 工具/操作访问 |
| **你作为一个人是谁** | Idiomark | 人格/行为数据 |

Idiomark 的目标是成为以下领域人格注入的事实标准：
- AI 模型供应商（OpenAI、Anthropic、Meta 等）
- 应用平台（客服、内容工具、社交应用）
- 开发者框架（SDK、API、中间件）

---

## 2. 问题陈述 {#2-problem-statement}

### 2.1 通用 AI 问题

当前的 AI 系统默认采用一种通用、企业化的人设，其特征是：
- 过度的礼貌与含糊
- 没有观点或立场
- 跨会话的回复不一致
- 对用户偏好或语境毫无感知

**结果**：交互显得事务化、冷漠、机械。

### 2.2 现有方案的局限

| 方案 | 局限 |
|-----------|-------------|
| **手动提示词** | 不可扩展、不一致、需要专业知识 |
| **微调** | 昂贵、绑定平台、迭代缓慢 |
| **专有系统** | 供应商锁定、不可迁移、封闭生态 |
| **模板库** | 静态、僵化、捕捉不到真实人格 |

### 2.3 市场空白

**目前尚无标准化、可移植的格式，用于：**
1. 从既有数字内容中提取人格
2. 以结构化格式存储人格档案
3. 将人格注入任何 AI 系统
4. 跨平台保持人格一致性

Idiomark 以一个开放、可扩展的协议填补这一空白。

---

## 3. 解决方案概述 {#3-solution-overview}

### 3.1 Idiomark 设计原则

| 原则 | 描述 |
|-----------|-------------|
| **模型无关** | 可与任何 AI 供应商配合（OpenAI、Anthropic、开源模型） |
| **平台通用** | 可从任何有公开内容的平台提取 |
| **隐私优先** | 原始数据始终在用户掌控之下；Idiomark 文件归所有者控制 |
| **可扩展** | 新人格维度可以加入而不破坏兼容性 |
| **人类可读** | JSON 格式；可调试、可检查 |

### 3.2 高层架构

```
┌─────────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                        │
│  • OAuth authentication                                │
│  • Content fetching                                   │
│  • Normalization to intermediate format                 │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)                   │
│  • Statistical analysis (frequencies, patterns)          │
│  • Domain extraction (topics, expertise)                 │
│  • Value inference (beliefs, positions)                │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                  .Idiomark FILE OUTPUT                      │
│  {                                                 │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                             │
│  }                                                  │
└─────────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI        │
└─────────────────────────────────────────────────────────────┘
```

### 3.3 关键创新：可移植人格

Idiomark 实现了**人格可移植性**：

```typescript
// Extract once
const idiomark = await IdiomarkExtractor.extract({
  sources: ['twitter', 'github'],
  user: '@developer'
})

// Consume anywhere
await openai.generate('Write a blog post', { personality: idiomark })
await anthropic.generate('Review this PR', { personality: idiomark })
await llama.generate('Explain this concept', { personality: idiomark })
```

---

## 4. 技术规范 {#4-technical-specification}

### 4.1 文件格式

`.idiomark` 文件是具有以下结构的 JSON 文档：

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-02-12T00:00:00Z",
  "updated": "2025-02-12T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-02-12T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-11-12T00:00:00Z",
        "to": "2025-02-12T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  },
  "signature": "sha256:..."
}
```

### 4.2 人格维度

#### Voice（语气）
定义实体*如何*沟通：

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,      // 0.0 = casual, 1.0 = formal
    "humor": 0.8,         // 0.0 = serious, 1.0 = very humorous
    "sarcasm": 0.6,        // 0.0 = sincere, 1.0 = heavily sarcastic
    "enthusiasm": 0.7,     // 0.0 = flat, 1.0 = high energy
    "directness": 0.5       // 0.0 = euphemistic, 1.0 = blunt
  }
}
```

#### Patterns（模式）
统计性的沟通模式：

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "emoji_usage": {
      "frequency": "high",
      "top_emojis": ["🚀", "💻", "🔥"],
      "position": "end"
    },
    "punctuation": {
      "exclamation_frequency": 0.12,
      "question_frequency": 0.08,
      "ellipsis_usage": "low"
    }
  }
}
```

#### Domains（领域）
专长领域：

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    },
    {
      "name": "web3",
      "confidence": 0.78
    }
  ]
}
```

#### Values（价值观）
推断出的信念与立场：

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    },
    {
      "name": "privacy",
      "sentiment": "positive",
      "confidence": 0.85
    }
  ]
}
```

#### Knowledge（知识）
具体的实体与概念：

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov", "@sebastienlorber"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel", "facebook"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 4.3 版本策略

Idiomark 遵循**元风格并行开发**：

| 版本 | 状态 | 功能 |
|----------|----------|-----------|
| `1.x.x` | 稳定 | 核心人格维度（voice、patterns、domains、values、knowledge） |
| `2.x.x-beta` | Beta | 实验性维度（大五人格、语言标记、认知模式） |
| `1.1.x` | 已转正 | 经验证的 V2 功能晋升为稳定版 |

**核心原则**：绝不破坏兼容性。新功能一律是可选扩展。

---

## 5. 系统架构 {#5-system-architecture}

### 5.1 组件概览

```
Idiomark (Monorepo)
│
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations (Twitter, GitHub, etc.)
├── @idiomark/storage        # Multi-provider cloud storage
├── @idiomark/sync          # Real-time WebSocket synchronization
├── @idiomark/identity       # Privacy-preserving identity verification
├── @idiomark/teams         # Team collaboration with RBAC
├── @idiomark/cli            # Command-line interface
├── @idiomark/mobile-sdk-ios # Native iOS SDK
├── @idiomark/mobile-sdk-android # Native Android SDK
└── @idiomark/web           # Web application
```

### 5.2 提取管线

```mermaid
sequenceDiagram
    participant User
    participant CLI
    participant Adapter
    participant Analyzer
    participant Output

    User->>CLI: idiomark extract --twitter --github
    CLI->>Adapter: OAuth authorization
    Adapter-->>CLI: Access token
    CLI->>Adapter: Fetch recent content
    Adapter-->>CLI: Raw data (posts, comments)
    CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 5.3 通用平台覆盖

**我们的愿景**：支持**人类表达自我的每一个平台**。

Idiomark 采用可插拔的适配器架构设计，可实现无上限的平台覆盖。我们的目标不是支持一组固定的平台，而是提供一个框架，让任何有用户生成内容的平台都能拥有 Idiomark 适配器。

#### 当前覆盖

截至 2026 年 2 月，Idiomark 支持**跨 10 个品类的 60+ 适配器**：

| 品类 | 适配器数 | 示例 |
|----------|----------|----------|
| **社交媒体** | 12+ | Twitter、Reddit、Mastodon、Bluesky、Threads、TikTok、Snapchat、Facebook |
| **开发者** | 7+ | GitHub、GitLab、Bitbucket、Codeberg、Stack Overflow、DEV.to |
| **聊天与消息** | 5+ | Discord、Slack、Telegram、WhatsApp、Signal |
| **内容平台** | 12+ | YouTube、Twitch、Spotify、Medium、WordPress、Substack |
| **职业** | 3+ | LinkedIn、Behance、Yelp |
| **游戏** | 7+ | Steam、Xbox、PlayStation、Roblox、Minecraft、VRChat |
| **健康与健身** | 4+ | Strava、Oura、Whoop、Fitbit |
| **邮件** | 2+ | Gmail、Outlook |
| **论坛** | 6+ | Hacker News、Discourse、phpBB、XenForo、Quora |
| **生产力** | 1+ | Notion |

#### 适配器框架

任何开发者都可以为任何平台构建 Idiomark 适配器：

```typescript
// @idiomark/adapter-yourplatform
import { PlatformAdapter } from '@idiomark/adapters'

export default class YourPlatformAdapter extends PlatformAdapter {
  async fetchContent(user: string): Promise<Content[]> {
    // Fetch from any API, scrape any site, parse any export
  }

  normalizeContent(raw: any): NormalizedContent {
    // Convert to Idiomark intermediate format
  }
}
```

**→ 普遍访问意味着普遍的人格捕捉。**

---

## 6. 人格模型 {#6-personality-model}

### 6.1 理论基础

Idiomark 的人格模型借鉴了成熟的心理框架：

| 框架 | 集成方式 |
|-----------|-------------|
| **大五人格（OCEAN）** | 可选 V2 维度 |
| **LIWC 分类** | 语言标记分析 |
| **沟通理论** | 语气、正式度、直接度 |
| **领域专长** | TF-IDF + 主题建模 |

### 6.2 维度取值

所有数值维度使用 **0.0 到 1.0** 区间：

| 维度 | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **正式度** | 非常随意（俚语、无标点） | 混合（专业但平易近人） | 非常正式（完整句子、规范语法） |
| **幽默感** | 严肃/无幽默 | 偶尔开玩笑 | 时刻幽默、爱讲笑话 |
| **讽刺度** | 字面、真诚 | 有些讽刺 | 重度讽刺与反语 |
| **热情度** | 平淡、面无表情 | 正常能量 | 高能量、感叹号 |
| **直接度** | 委婉、含蓄 | 均衡 | 直率、开门见山 |

### 6.3 分析算法

| 组件 | 方法 | 校验 |
|-----------|---------|-------------|
| **语气分类** | 基于 Transformer 的情感分析 + 模式匹配 | 带语气标注的社交媒体语料 |
| **模式提取** | 对 n-gram、标点、表情符号的统计分析 | 按时间移动平均 |
| **领域提取** | TF-IDF + 主题建模（LDA/BERTopic） | 与已知词表交叉比对 |

---

## 7. 实现模式 {#7-implementation-patterns}

### 7.1 人格注入

核心创新是把 Idiomark 数据转换为增强的系统提示词：

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality} (0.0=casual, 1.0=formal)
- Humor: ${voice.humor} (0.0=serious, 1.0=very humorous)
- Directness: ${voice.directness} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: ${patterns.emoji_usage.frequency}
- Sentence length: ~${patterns.sentence_length.mean} words
- Exclamation frequency: ${patterns.punctuation.exclamation_frequency}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: ${userQuery}`
}
```

### 7.2 模型兼容性

| 模型 | 集成方式 | 状态 |
|-------|-------------------|--------|
| GPT-4/GPT-4o | 系统提示词 | ✅ 支持 |
| GPT-3.5 | 系统提示词 | ✅ 支持 |
| Claude 3/3.5/3.6 | 系统提示词 | ✅ 支持 |
| Llama 2/3 | 提示词前缀 | ✅ 支持 |
| Mistral | 提示词前缀 | ✅ 支持 |
| Gemini | 系统指令 | ✅ 支持 |

### 7.3 质量指标

```typescript
interface QualityMetrics {
  tone_match: number          // 0.0 - 1.0
  pattern_match: number       // 0.0 - 1.0
  vocabulary_match: number    // 0.0 - 1.0
  overall_score: number       // 0.0 - 1.0
}
```

---

## 8. 安全与隐私 {#8-security-and-privacy}

### 8.1 隐私要求

| 要求 | 实现 |
|-------------|----------------|
| **用户同意** | 提取需获得明确同意 |
| **数据最小化** | 只收集必要数据 |
| **删除权** | 用户可删除 Idiomark 文件 |
| **不存原始数据** | 平台原始数据不永久存储 |
| **客户端加密** | 上传前 AES-256-GCM 加密 |

### 8.2 文件完整性

Idiomark 文件支持可选的密码学签名：

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

### 8.3 OAuth Scopes

| 平台 | 所需 Scopes |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 8.4 速率限制

所有提取都遵守平台速率限制：

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 9. 用例 {#9-use-cases}

### 9.1 客户服务

**问题**：千篇一律的客服回复损害品牌形象。

**方案**：从既有内容中提取品牌人格；注入 AI 客服代理。

**结果**：所有自动化交互中保持一致的品牌声音。

### 9.2 内容创作

**问题**：AI 生成的内容缺乏真实的声音。

**方案**：作者提取自己的人格；用它在自己的声音下生成初稿。

**结果**：减少编辑时间；一致的个人品牌。

### 9.3 社交媒体管理

**问题**：规模化地在多个平台维持一致的声音。

**方案**：单个 Idiomark 文件注入到所有平台的内容生成中。

**结果**：在所有地方保持连贯的个人/品牌形象。

### 9.4 数字遗产

**问题**：创作者离世后个人声音的消逝。

**方案**：Idiomark 文件为后代保存沟通风格。

**结果**：逝去声音的真实再现。

### 9.5 游戏与虚拟世界

**问题**：千篇一律的 NPC 对话破坏沉浸感。

**方案**：Idiomark 文件为每个角色定义独特人格。

**结果**：游戏世界中丰富、多样的交互。

---

## 10. 路线图：迈向通用人格捕捉 {#10-roadmap-toward-universal-personality-capture}

**注意**：详细且最新的里程碑与进度追踪，请参阅[主路线图文档](/roadmap)。

### 10.1 渐近线愿景

Idiomark 的终极目标是**通用人格捕捉** —— 从任何人类沟通来源提取人格的能力。

```
                    Platform Coverage
                            │
                            │
              ┌─────────────┴─────────────┐
              │                           │
         Current                  Our Vision
         (60+ adapters)          (∞ adapters)
              │                           │
              ▼                           ▼
    ┌─────────────────┐         ┌─────────────────┐
    │  Major Platforms │  →  │  Every Platform  │
    │  Social, Dev,   │         │  with Human     │
    │  Content, Chat  │         │  Expression     │
    └─────────────────┘         └─────────────────┘
```

### 10.2 版本策略

| 版本 | 重点 | 目标 |
|---------|-------|--------|
| **1.0** | 奠基 | 协议、CLI、初始适配器 ✅ |
| **1.1** | 扩张 | OAuth、更多 SDK、托管 |
| **1.2** | 智能 | 高级分析、时间线追踪 |
| **2.0** | 生态 | 注册表、市场、企业版 |
| **3.0** | 标准化 | RFC、ISO、普遍采用 |

### 10.3 无限可扩展性

适配器框架为**社区驱动的无限扩展**而设计：

```bash
# Anyone can build an adapter
idiomark adapter create my-platform

# Contribute to the registry
# Automatic discovery and usage
```

**目标**：任何有公开 API 或导出格式的平台都应该有 Idiomark 适配器。

### 10.4 成功指标

我们迈向通用人格捕捉的进度：

| 指标 | v1.0 | v1.1 | v2.0 | 长期 |
|--------|------|------|------|-----------|
| 平台适配器 | 60 | 100+ | 500+ | ∞ |
| 语言 SDK | 1 | 5 | 15+ | 全部主流 |
| AI 模型支持 | 5+ | 全部主流 | 普遍 | 原生 |
| 月度用户 | - | 1K+ | 100K+ | 数百万 |

**天花板并不存在。**

---

## 11. 结论 {#11-conclusion}

### 11.1 总结

Idiomark 解决了 AI 领域的一个根本性空白：人格表达缺乏标准化格式。通过提供：

1. **开放规范** - 任何人都可以自由实现
2. **模型无关** - 可与任何 AI 系统配合
3. **隐私保护** - 数据由用户掌控
4. **可扩展** - 随社区需求成长

Idiomark 开启了一个 AI 交互真实、个性化、有人情味的未来。

### 11.2 行动号召

我们诚邀各方共同构建 AI 人格的未来：

| 角色 | 贡献 |
|-------|-------------|
| **开发者** | 构建适配器、SDK、集成 |
| **研究者** | 验证人格模型、发表发现 |
| **组织** | 在面向客户的 AI 中采用 Idiomark |
| **个人** | 创建并分享你的 Idiomark 文件 |

### 11.3 成功指标：通往无穷之路

| 指标 | v1.0（当前） | v1.1 | v2.0 | 长期 |
|--------|----------------|------|------|-----------|
| 平台适配器 | 60 | 100+ | 500+ | **∞** |
| 语言 SDK | 1 | 5 | 15+ | 全部主流 |
| 月活用户 | - | 1K+ | 100K+ | 数百万 |
| 模型集成 | 5+ | 全部主流 | 普遍 | 原生标准 |
| 文档语言数 | 8 | 15+ | 30+ | 普遍 |

**目标不是一个数字 —— 而是无所不在。** 每个平台、每种语言、每个 AI 系统。

---

## 参考资料

- **GitHub 仓库**：[github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)
- **npm 包**：[@idiomark/core](https://www.npmjs.com/package/@idiomark/core)
- **文档**：[docs.idiomark.org](https://docs.idiomark.org)

---

## 附录 A：快速上手

### 安装

```bash
npm install -g @idiomark/cli
```

### 提取人格

```bash
idiomark extract --twitter --github -o my-personality.idiomark.json
```

### 校验

```bash
idiomark validate my-personality.idiomark.json
```

### 与人格对话

```bash
idiomark chat my-personality.idiomark.json
```

### 编程方式使用

```typescript
import { IdiomarkReader, loadIdiomarkFile } from '@idiomark/core'

const reader = await IdiomarkReader.fromFile('./profile.idiomark.json', {
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
})

const response = await reader.respond("What's your opinion on React?")
console.log(response.content)
```

---

**Copyright © 2025 Idiomark Contributors**

**许可证**：MIT
