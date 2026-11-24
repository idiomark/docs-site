# Idiomark v1.0

## AI-人类语境的开放标准

**状态**：Stable | **版本**：1.1.0 | **日期**：2026 年 2 月

*这是 Idiomark 的**稳定规范** —— 即今天已实现并正常工作的内容。*

---

## 摘要

Idiomark 是用于捕获、存储并向 AI 系统传递人类个性的开放标准。

Idiomark 支持持久、可移植的个性画像 —— 可以从任何数字足迹中提取，并注入任何 AI 系统。凭借 60+ 个平台 adapter、多语言文档和不断成长的生态系统，Idiomark 是让 AI 互动真正具有"人味"的基础。

---

## 目录

1. [引言](#1-introduction)
2. [Idiomark 标准](#2-the-idiomark-standard)
3. [技术规范](#3-technical-specification)
4. [个性模型](#4-personality-model)
5. [系统架构](#5-system-architecture)
6. [实现模式](#6-implementation-patterns)
7. [安全与隐私](#7-security-and-privacy)
8. [用例](#8-use-cases)
9. [快速上手](#9-quick-start)

---

## 1. 引言 {#1-introduction}

### 1.1 Idiomark 是什么

Idiomark 是 AI 系统中个性表示的开放标准。

正如 OAuth 标准化了身份验证、JSON 标准化了数据交换，Idiomark 标准化了人类的个性与沟通风格如何被捕获、存储并传递给 AI。

### 1.2 个性为何重要

AI 系统无处不在：
- **客户服务** — 自动化支持中的品牌一致性
- **内容创作** — 生成内容中的真实声音
- **个人助理** — 熟悉、可信的互动
- **社交平台** — 有吸引力、个性化的体验
- **游戏与虚拟世界** — 拥有独特个性的 NPC
- **智能体团队** — 沟通风格一致的协同 AI 工作者

在所有这些场景中，表示并注入个性的能力是一项**基本要求**，而非一个功能点。

### 1.3 Idiomark 愿景

> **"个性的 OAuth"** —— 一个通用标准，让任何 AI 系统都能以真实、个性化的声音进行沟通。

Idiomark 是个性注入领域的事实标准，覆盖：
- AI 模型提供方（OpenAI、Anthropic、Google、Meta）
- 应用平台（客户服务、内容工具、社交应用）
- 开发者框架（SDK、API、中间件）

---

## 2. Idiomark 标准 {#2-the-idiomark-standard}

### 2.1 设计原则

| 原则 | 描述 |
|-----------|-------------|
| **模型无关** | 与任何 AI 提供方协作 |
| **平台通用** | 从任何含公开内容的平台提取 |
| **隐私优先** | 文件由用户控制；原始数据永不存储 |
| **可扩展** | 新增维度不破坏兼容性 |
| **人类可读** | JSON 格式；可调试、可检查 |
| **开源** | MIT 许可；可用于任何用途 |

### 2.2 高层架构

```
┌─────────────────────────────────────────────────────────┐
│                   SOURCES                              │
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Blogs │ ...      │
└─────────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark EXTRACTOR                      │
│  • OAuth authentication                               │
│  • Content fetching                                  │
│  • Normalization to intermediate format         │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  Idiomark ANALYZER                         │
│  • NLP processing (sentiment, tone)             │
│  • Statistical analysis (frequencies, patterns)    │
│  • Domain extraction (topics, expertise)           │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                  .Idiomark FILE                      │
│ {                                                  │
│    "idiomark": "1.0.0",                               │
│    "personality": { ... }                           │
│ }                                                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                INFERENCE INJECTION                     │
│  Idiomark + User Query → Enhanced System Prompt → AI    │
└─────────────────────────────────────────────────────┘
```

### 2.3 个性可移植性

一次提取，处处使用：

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

## 3. 技术规范 {#3-technical-specification}

### 3.1 文件格式

一个 `.idiomark` 文件是一份 JSON 文档：

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123def456",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### 3.2 个性维度

#### Voice

一个实体如何沟通：

```json
{
  "voice": {
    "tone": {
      "primary": "casual",
      "secondary": "humorous",
      "confidence": 0.87
    },
    "formality": 0.3,
    "humor": 0.8,
    "sarcasm": 0.6,
    "enthusiasm": 0.7,
    "directness": 0.5
  }
}
```

#### Patterns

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
      "question_frequency": 0.08
    }
  }
}
```

#### Domains

专业领域：

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks"]
    }
  ]
}
```

#### Values

推断出的信念与立场：

```json
{
  "values": [
    {
      "name": "open_source",
      "sentiment": "positive",
      "confidence": 0.89
    }
  ]
}
```

#### Knowledge

具体的实体与概念：

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
    "mentions": {
      "people": ["@dan_abramov"],
      "projects": ["react", "nextjs"],
      "organizations": ["vercel"]
    },
    "topics": {
      "primary": ["frontend", "web_development"],
      "secondary": ["ai", "crypto"]
    }
  }
}
```

### 3.3 版本管理

| 版本 | 状态 | 功能 |
|---------|--------|-----------|
| `1.x.x` | **Stable** | 核心个性维度 |
| `2.x.x-beta` | **Beta** | 扩展维度（大五人格、语言学标记） |

**原则**：永不破坏兼容性。新功能一律作为可选扩展。

---

## 4. 个性模型 {#4-personality-model}

### 4.1 理论基础

Idiomark 的个性模型借鉴了成熟的心理学框架：

| 框架 | 集成方式 |
|-----------|-------------|
| **大五人格（OCEAN）** | 可选的 v2 维度 |
| **LIWC 分类** | 语言学标记分析 |
| **传播学理论** | 语气、正式度、直接程度 |
| **领域专长** | TF-IDF + 主题建模 |

### 4.2 维度取值范围

所有数值维度均使用 **0.0 到 1.0**：

| 维度 | 0.0 | 0.5 | 1.0 |
|-----------|------|------|------|
| **Formality** | 非常随意 | 混合 | 非常正式 |
| **Humor** | 严肃 | 偶尔开玩笑 | 无时无刻不在幽默 |
| **Sarcasm** | 字面表达 | 偶有讽刺 | 大量讽刺 |
| **Enthusiasm** | 平淡 | 正常能量 | 高能量 |
| **Directness** | 委婉 | 平衡 | 直白 |

---

## 5. 系统架构 {#5-system-architecture}

### 5.1 组件概览

```
Idiomark (Monorepo)
├── @idiomark/core           # Extraction, validation, generation
├── @idiomark/adapters       # Platform integrations
├── @idiomark/cli            # Command-line interface
├── @idiomark/web            # Web application
├── @idiomark/mobile-sdk-*   # Native mobile SDKs
```

### 5.2 支持的平台

跨 10 个类别的 **60+ 个 adapter**：

| 类别 | 数量 | 示例 |
|----------|-------|----------|
| 社交媒体 | 12+ | Twitter、Reddit、Mastodon、Bluesky |
| 开发 | 7+ | GitHub、GitLab、DEV.to、LeetCode |
| 论坛 | 6+ | Stack Exchange、Hacker News、Quora |
| 聊天 | 5+ | Discord、Slack、Telegram |
| 内容 | 12+ | YouTube、Medium、Twitch、Spotify |
| 职业 | 3+ | LinkedIn、Behance |
| 游戏 | 7+ | Steam、Xbox、PlayStation |
| 健康 | 4+ | Strava、Oura、Fitbit |
| 邮件 | 2+ | Gmail、Outlook |
| 生产力 | 1+ | Notion |

---

## 6. 实现模式 {#6-implementation-patterns}

### 6.1 个性注入

把 Idiomark 数据转换为增强的 system prompt：

```typescript
function generateIdiomarkPrompt(userQuery: string, idiomarkData: IdiomarkFile): string {
  const { voice, patterns, domains, values } = idiomarkData.personality

  return `You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: ${voice.tone.primary} (confidence: ${voice.tone.confidence})
- Formality: ${voice.formality}
- Humor: ${voice.humor}
- Sarcasm: ${voice.sarcasm}
- Enthusiasm: ${voice.enthusiasm}
- Directness: ${voice.directness}

DOMAINS: ${domains.map(d => d.name).join(', ')}

VALUES: ${values.map(v => v.name).join(', ')}

Respond following these personality characteristics. Stay in character.`
}
```

### 6.2 模型兼容性

| 模型 | 集成方式 | 状态 |
|-------|-------------|--------|
| GPT-4/GPT-4o | System prompt | ✅ |
| Claude 3/3.5/3.6 | System prompt | ✅ |
| Llama 2/3 | Prompt 前缀 | ✅ |
| Mistral | Prompt 前缀 | ✅ |
| Gemini | System instructions | ✅ |

---

## 7. 安全与隐私 {#7-security-and-privacy}

### 7.1 隐私即设计

| 要求 | 实现 |
|-------------|----------------|
| **用户同意** | 提取必须取得明确同意 |
| **数据最小化** | 只收集必要的数据 |
| **删除权** | 用户可随时删除 Idiomark 文件 |
| **不存原始数据** | 原始平台数据不永久存储 |
| **用户控制** | 文件可移植且归用户所有 |

### 7.2 OAuth Scopes

| 平台 | 所需 scopes |
|----------|-----------------|
| Twitter | `tweet.read`、`users.read` |
| GitHub | `read:org`、`read:user`、`repo` |
| Reddit | `history`、`read` |

---

## 8. 用例 {#8-use-cases}

### 8.1 客户服务
从现有内容中提取品牌个性；注入 AI 客服智能体。结果：所有自动化互动中保持一致的品牌声音。

### 8.2 内容创作
作者提取自己的个性；用它以自己的声音生成初稿。结果：减少编辑时间；一致的个人品牌。

### 8.3 社交媒体管理
单一 Idiomark 文件注入到所有平台的内容生成中。结果：处处一致的形象。

### 8.4 数字遗产
Idiomark 文件为后代保存沟通风格。结果：为后人保留真实的声音呈现。

### 8.5 游戏与虚拟世界
Idiomark 文件为每个角色定义独特的个性。结果：丰富、多样的 NPC 互动。

### 8.6 智能体团队
多个 AI 工作者以协同且一致的沟通方式运作。结果：无缝的团队体验。

---

## 9. 快速上手 {#9-quick-start}

### 安装

```bash
npm install -g @idiomark/cli
```

### 提取个性

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Validate
idiomark validate my-personality.idiomark.json
```

### 带个性聊天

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

## 结语

Idiomark 是 AI-人类语境的开放标准：

- **开放规范** — MIT 许可，可用于任何用途
- **模型无关** — 与任何 AI 系统协作
- **隐私优先** — 文件由用户控制
- **可扩展** — 新增维度不破坏兼容性
- **生产可用** — 60+ adapter、稳定 API、成长中的生态

**加入生态：**

| 角色 | 贡献 |
|-------|-------------|
| **开发者** | 构建 adapter、SDK、集成 |
| **研究者** | 验证个性模型、发表研究成果 |
| **组织** | 在面向客户的 AI 中采用 Idiomark |
| **个人** | 创建并分享你的 Idiomark 文件 |

---

**Copyright © 2026 Idiomark Contributors**

**许可证**：MIT
