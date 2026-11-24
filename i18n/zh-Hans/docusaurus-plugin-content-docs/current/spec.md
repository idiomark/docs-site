# Idiomark 规范 v1.0

**状态**：草案 | **版本**：1.0.0-draft | **日期**：2026-02-10

---

## 摘要

**Idiomark** 定义了一种标准化格式，用于在 AI 应用中表示人类人格与沟通风格。本规范涵盖：

1. 从社交平台提取数据
2. 人格分析与量化
3. 文件格式规范（.idiomark）
4. 推理集成模式
5. 安全与隐私考量

---

## 目录

1. [概述](#overview)
2. [术语](#terminology)
3. [Idiomark 文件格式](#the-idiomark-file-format)
4. [提取流程](#extraction-process)
5. [人格模型](#personality-model)
6. [推理集成](#inference-integration)
7. [安全考量](#security-considerations)
8. [实现指南](#implementation-guide)

---

## 概述 {#overview}

### 设计原则

1. **模型无关** - Idiomark 可与任何 AI 模型（GPT、Claude、Llama 等）配合使用
2. **平台通用** - 可从任何有公开内容的平台提取
3. **隐私优先** - 原始数据始终在用户掌控之下
4. **可扩展** - 新的人格维度可以加入而不破坏兼容性
5. **人类可读** - Idiomark 文件是 JSON，可读、可调试

### 系统架构

```
┌─────────────────────────────────────────────────────────────┐
│                        USER LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Twitter │ GitHub │ Reddit │ LinkedIn │ Mastodon │ ...     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                     Idiomark EXTRACTOR                           │
├─────────────────────────────────────────────────────────────┤
│  • OAuth authentication                                      │
│  • Data fetching (posts, comments, reactions)                │
│  • Normalization to intermediate format                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   Idiomark ANALYZER                               │
├─────────────────────────────────────────────────────────────┤
│  • NLP processing (sentiment, tone patterns)                │
│  • Statistical analysis (frequencies, distributions)        │
│  • Domain extraction (topics, expertise)                    │
│  • Value inference (beliefs, positions)                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    .Idiomark FILE OUTPUT                          │
├─────────────────────────────────────────────────────────────┤
│  Structured JSON personality blueprint                      │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                   INFERENCE LAYER                            │
├─────────────────────────────────────────────────────────────┤
│  Idiomark + User Query → Enhanced System Prompt → AI Response   │
└─────────────────────────────────────────────────────────────┘
```

---

## 术语 {#terminology}

| 术语 | 定义 |
|------|------------|
| **实体（Entity）** | 被表达的个人、品牌或角色 |
| **来源（Source）** | 实体发布过内容的平台或服务（Twitter、GitHub 等） |
| **提取（Extraction）** | 从来源抓取数据的过程 |
| **分析（Analysis）** | 将原始数据转换为人格指标的过程 |
| **蓝图（Blueprint）** | Idiomark 格式的结构化人格输出 |
| **注入（Injection）** | 将 Idiomark 蓝图应用到 AI 推理调用上 |

---

## Idiomark 文件格式 {#the-idiomark-file-format}

### 文件结构

`.idiomark` 文件是具有以下结构的 JSON 文档：

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### 人格对象（Personality Object）

#### Voice（语气）

定义实体的沟通方式：

```json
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
```

**取值范围**：0.0 到 1.0

**语气选项**：`casual`、`formal`、`professional`、`friendly`、`sarcastic`、`dry`、`enthusiastic`、`technical`、`poetic`、`abrupt`

#### Patterns（模式）

沟通中的统计模式：

```json
"patterns": {
  "sentence_length": {
    "mean": 12.4,
    "stddev": 5.2,
    "distribution": "normal"
  },
  "paragraph_length": {
    "mean": 2.1,
    "stddev": 1.3
  },
  "emoji_usage": {
    "frequency": "high",
    "top_emojis": ["🚀", "💻", "🔥", "👀"],
    "position": "end"
  },
  "punctuation": {
    "exclamation_frequency": 0.12,
    "question_frequency": 0.08,
    "ellipsis_usage": "low"
  },
  "capitalization": {
    "all_caps_frequency": 0.02,
    "random_caps": false
  }
}
```

#### Domains（领域）

知识与专长领域：

```json
"domains": [
  {
    "name": "javascript",
    "confidence": 0.92,
    "evidence": ["technical_terms", "code_blocks", "project_mentions"]
  },
  {
    "name": "crypto",
    "confidence": 0.78,
    "evidence": ["terminology", "community_engagement"]
  }
]
```

#### Values（价值观）

推断出的信念与立场：

```json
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
  },
  {
    "name": "centralization",
    "sentiment": "negative",
    "confidence": 0.72
  }
]
```

#### Knowledge（知识）

经常被提及的具体实体与概念：

```json
"knowledge": {
  "frequent_terms": ["react", "typescript", "web3", "github"],
  "mentions": {
    "people": ["@dan_abramov", "@sebastienlorber"],
    "projects": ["react", "nextjs", "tailwindcss"],
    "organizations": ["vercel", "facebook", "openai"]
  },
  "topics": {
    "primary": ["frontend", "web_development"],
    "secondary": ["ai", "crypto", "gaming"]
  }
}
```

---

## 提取流程 {#extraction-process}

### 支持的来源

| 平台 | 数据类型 | 认证方式 | 状态 |
|----------|------------|----------------|--------|
| Twitter | 推文、回复、点赞 | OAuth 2.0 | ✅ 已规划 |
| GitHub | Issue、PR、评论、仓库 | OAuth/Token | ✅ 已规划 |
| Reddit | 帖子、评论、点赞 | OAuth | ✅ 已规划 |
| LinkedIn | 帖子、评论 | OAuth 2.0 | 🔄 路线图 |
| Mastodon | 帖子、转发 | OAuth 2.0 | 🔄 路线图 |
| YouTube | 评论、字幕 | OAuth 2.0 | 🔄 路线图 |
| Discord | 消息 | Bot Token | 🔄 路线图 |
| 通用 | RSS、Atom、JSON feed | N/A | ✅ 已规划 |

### 提取流程

```mermaid
sequenceDiagram
    participant User
    participant Idiomark_CLI
    participant Source
    participant Analyzer
    participant Output

    User->>Idiomark_CLI: idiomark extract --twitter --github
    Idiomark_CLI->>Source: OAuth authorization
    Source-->>Idiomark_CLI: Access token
    Idiomark_CLI->>Source: Fetch recent content
    Source-->>Idiomark_CLI: Raw data (posts, comments)
    Idiomark_CLI->>Analyzer: Normalize and analyze
    Analyzer->>Analyzer: NLP processing
    Analyzer-->>Output: Personality metrics
    Output-->>User: entity.idiomark file
```

### 样本量要求

| 最低内容 | 推荐 | 最佳 |
|-----------------|-------------|---------|
| 500 词 | 2,500 词 | 10,000+ 词 |
| 约 50 条帖子 | 约 250 条帖子 | 约 1,000+ 条帖子 |
| 1 个月 | 6 个月 | 12 个月以上 |

---

## 人格模型 {#personality-model}

### 维度定义

#### 正式度（Formality，0.0 - 1.0）
- **0.0**：非常随意（俚语、缩写、无标点）
- **0.5**：混合（专业但平易近人）
- **1.0**：非常正式（完整句子、规范语法、礼貌）

#### 幽默感（Humor，0.0 - 1.0）
- **0.0**：严肃/无幽默
- **0.5**：偶尔开玩笑
- **1.0**：时刻幽默、爱讲笑话、爱玩文字游戏

#### 讽刺度（Sarcasm，0.0 - 1.0）
- **0.0**：字面、真诚
- **0.5**：有些讽刺
- **1.0**：重度讽刺与反语

#### 热情度（Enthusiasm，0.0 - 1.0）
- **0.0**：平淡、面无表情、低调
- **0.5**：正常能量
- **1.0**：高能量、感叹号、热血

#### 直接度（Directness，0.0 - 1.0）
- **0.0**：委婉、含蓄、礼貌
- **0.5**：直接程度均衡
- **1.0**：直率、开门见山、毫无过滤

### 分析算法

#### 语气分类
- **方法**：基于 Transformer 的情感分析 + 模式匹配
- **训练**：带语气标注的社交媒体语料
- **置信度**：模型确定性评分

#### 模式提取
- **方法**：对 n-gram、标点、表情符号使用情况进行统计分析
- **平滑**：按时间移动平均，以反映演变

#### 领域提取
- **方法**：TF-IDF + 主题建模（LDA/BERTopic）
- **校验**：与已知领域词表交叉比对

---

## 推理集成 {#inference-integration}

### 提示词模板

```python
def generate_idiomark_prompt(user_query: str, idiomark_data: dict) -> str:
    """Generate a system prompt with Idiomark personality injection."""

    voice = idiomark_data['personality']['voice']
    patterns = idiomark_data['personality']['patterns']

    prompt = f"""You are an AI assistant with the following personality characteristics:

VOICE:
- Tone: {voice['tone']['primary']} (confidence: {voice['tone']['confidence']})
- Formality: {voice['formality']} (0.0=casual, 1.0=formal)
- Humor: {voice['humor']} (0.0=serious, 1.0=very humorous)
- Sarcasm: {voice['sarcasm']} (0.0=sincere, 1.0=heavily sarcastic)
- Enthusiasm: {voice['enthusiasm']} (0.0=flat, 1.0=high energy)
- Directness: {voice['directness']} (0.0=euphemistic, 1.0=blunt)

COMMUNICATION PATTERNS:
- Emoji usage: {patterns['emoji_usage']['frequency']}
- Typical sentence length: {patterns['sentence_length']['mean']} words
- Exclamation frequency: {patterns['punctuation']['exclamation_frequency']}

DOMAINS: {', '.join([d['name'] for d in idiomark_data['personality']['domains']])}

VALUES: {', '.join([v['name'] for v in idiomark_data['personality']['values']])}

Respond to the user's query following these personality characteristics.
Stay in character. Be authentic to this personality.

User query: {user_query}
"""

    return prompt
```

### 模型兼容性

| 模型 | 集成方式 | 已测试 |
|-------|-------------------|--------|
| GPT-4 | 系统提示词 | ✅ |
| GPT-3.5 | 系统提示词 | ✅ |
| Claude 3 | 系统提示词 | ✅ |
| Llama 2 | 提示词前缀 | 🔄 |
| Mistral | 提示词前缀 | 🔄 |

### 质量指标

```python
def evaluate_response_quality(response: str, idiomark_data: dict) -> dict:
    """Evaluate how well a response matches the Idiomark personality."""

    return {
        "tone_match": compare_tone(response, idiomark_data),
        "pattern_match": compare_patterns(response, idiomark_data),
        "vocabulary_match": compare_vocabulary(response, idiomark_data),
        "overall_score": 0.0  # 0.0 to 1.0
    }
```

---

## 安全考量 {#security-considerations}

### 隐私要求

1. **用户同意**：提取必须获得明确同意
2. **数据最小化**：只收集必要数据
3. **删除权**：用户可以删除自己的 Idiomark 文件
4. **不存原始数据**：平台原始数据不应永久存储

### 文件完整性

```json
"signature": {
  "algorithm": "sha256",
  "hash": "<hash-of-content>",
  "signed_by": "optional-identity"
}
```

### OAuth Scopes

| 平台 | 所需 Scopes |
|----------|-----------------|
| Twitter | `tweet.read`, `users.read` |
| GitHub | `read:org`, `read:user`, `repo` |
| Reddit | `history`, `read`, `subscribe` |

### 速率限制

所有提取必须遵守平台速率限制：

```javascript
const RATE_LIMITS = {
  twitter: { requests: 300, window: '3h' },
  github: { requests: 5000, window: '1h' },
  reddit: { requests: 60, window: '1m' }
}
```

---

## 实现指南 {#implementation-guide}

### 参考实现

官方 Idiomark 实现维护于：

```
github.com/idiomark
```

### 创建 Idiomark 提取器

```typescript
import { IdiomarkExtractor, PlatformAdapter } from '@idiomark/sdk'

class TwitterAdapter implements PlatformAdapter {
  async authenticate(credentials: OAuthCredentials): Promise<string> {
    // OAuth flow
  }

  async fetchData(token: string, options: FetchOptions): Promise<RawContent[]> {
    // Fetch tweets, replies
  }

  normalize(raw: RawContent): NormalizedContent {
    // Convert to Idiomark intermediate format
  }
}

const extractor = new IdiomarkExtractor()
extractor.registerAdapter('twitter', new TwitterAdapter())

const idiomarkFile = await extractor.extract({
  sources: ['twitter', 'github'],
  options: { sampleSize: 1000 }
})

await idiomarkFile.save('me.idiomark')
```

### 校验 Idiomark 文件

```bash
idiomark validate me.idiomark
# ✓ Valid Idiomark file v1.0.0
# ✓ All required fields present
# ✓ Signature valid
```

---

## 版本管理

Idiomark 使用语义化版本号。主版本号变更表示文件格式存在破坏性变更。

### 迁移策略

```json
{
  "idiomark": "2.0.0",
  "compatibility": {
    "can_read": ["1.0.0"],
    "migration": "automatic"
  }
}
```

---

## 参与贡献

规范变更需要：
1. 通过 RFC 提出提案
2. 社区讨论
3. 参考实现
4. 测试套件

详情见 [contributing.md](./contributing.md)。

---

## 许可证

Idiomark 规范基于 MIT 许可证发布。具体实现可能采用不同的许可证。

---

**Copyright © 2026 Idiomark contributors**
