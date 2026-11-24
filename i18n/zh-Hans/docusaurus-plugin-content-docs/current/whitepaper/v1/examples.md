# Idiomark v1.0 示例

**当前**：生产环境 | **版本**：1.0.0 | **状态**：Stable

---

## 基础个性提取

### 从单一平台提取

```bash
# Extract from Twitter only
idiomark extract --twitter -o my-personality.idiomark.json

# Extract with specific sample size
idiomark extract --github --sample-size 5000 -o dev-personality.idiomark.json
```

### 从多个平台提取

```bash
# Extract from Twitter and GitHub
idiomark extract --twitter --github -o my-personality.idiomark.json

# Extract from all available platforms
idiomark extract --twitter --github --reddit --linkedin -o my-personality.idiomark.json

# Validate the extracted Idiomark file
idiomark validate my-personality.idiomark.json --strict
```

---

## 编程方式使用

### 基础 Reader

```typescript
import { IdiomarkReader, loadIdiomarkFile } from '@idiomark/core'

// Load a Idiomark file
const reader = await IdiomarkReader.fromFile('./profile.idiomark.json', {
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY
})

// Generate a single response
const result = await reader.respond("What's your opinion on React?")
console.log(result.content)
```

### 交互式聊天

```typescript
// Start interactive chat session
await reader.chat(async (input) => {
  console.log(`User: ${input}`)
  // Returns AI response with personality injected
  return input
})
```

### 获取个性摘要

```typescript
// Get human-readable personality summary
const summary = reader.getPersonalitySummary()
console.log(summary)
// Output:
// Voice: Casual, humorous, enthusiastic (87% confidence)
// Domains: javascript, react
// Values: open_source, innovation
```

---

## CLI 示例

### 提取并校验

```bash
# 1. Extract personality
idiomark extract --twitter --github -o my-personality.idiomark.json

# 2. View personality info
idiomark info my-personality.idiomark.json

# 3. Validate Idiomark file
idiomark validate my-personality.idiomark.json --strict

# 4. Generate single response
idiomark respond my-personality.idiomark.json "What's your opinion on TypeScript?"
```

### 交互式聊天

```bash
# Start chat session with personality
idiomark chat my-personality.idiomark.json

# Chat with specific AI provider
idiomark chat my-personality.idiomark.json --provider openai

# Chat with custom model
idiomark chat my-personality.idiomark.json --model gpt-4o
```

### 推理服务器

```bash
# Start inference server
idiomark serve my-personality.idiomark.json -p 3000

# Server provides HTTP API:
# POST /generate
# {
#   "query": "What's your opinion on React?"
# }
# Response:
# {
#   "content": "React is awesome! ..."
# }
```

---

## Idiomark 文件示例

### 最小化的 V1 Idiomark 文件

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "personality": {
    "voice": {
      "tone": {
        "primary": "casual",
        "secondary": "humorous",
        "confidence": 0.87
      },
      "formality": 0.3,
      "humor": 0.8
    },
    "patterns": {
      "sentence_length": { "mean": 12.4, "stddev": 5.2 }
    },
    "domains": [
      { "name": "javascript", "confidence": 0.92 }
    ]
  }
}
```

### 完整的 V1 Idiomark 文件

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_complete_example",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Jane Developer",
      "type": "human",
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
    },
    "patterns": {
      "sentence_length": {
        "mean": 12.4,
        "stddev": 5.2
      },
      "emoji_usage": {
        "frequency": "high",
        "top_emojis": ["🚀", "💻", "🔥"]
      },
      "punctuation": {
        "exclamation_frequency": 0.12,
        "question_frequency": 0.08,
        "ellipsis_usage": "low"
      }
    },
    "domains": [
      {
        "name": "javascript",
        "confidence": 0.92,
        "evidence": ["technical_terms", "code_blocks"]
      },
      {
        "name": "react",
        "confidence": 0.88,
        "evidence": ["framework_discussions", "code_examples"]
      }
    ],
    "values": [
      {
        "name": "open_source",
        "sentiment": "positive",
        "confidence": 0.89
      },
      {
        "name": "innovation",
        "sentiment": "positive",
        "confidence": 0.85
      }
    ],
    "knowledge": {
      "frequent_terms": ["react", "typescript", "web3"],
      "mentions": {
        "people": ["@dan_abramov", "@sebastianlorber"],
        "projects": ["react", "nextjs"],
        "organizations": ["vercel", "facebook"]
      },
      "topics": {
        "primary": ["frontend", "web_development"],
        "secondary": ["ai", "crypto"]
      }
    }
  }
}
```

---

## 平台专属示例

### GitHub Adapter

```bash
# Extract from GitHub
idiomark extract --github --user username -o github-personality.idiomark.json

# Extract with specific repositories
idiomark extract --github --repos org/repo1,org/repo2 -o github-personality.idiomark.json
```

### Twitter Adapter

```bash
# Extract from Twitter
idiomark extract --twitter --handle @username -o twitter-personality.idiomark.json

# Extract with specific tweet count
idiomark extract --twitter --count 1000 -o twitter-personality.idiomark.json
```

---

## 用例示例

### 客服机器人

```typescript
import { IdiomarkReader } from '@idiomark/core'

// Extract brand personality from existing content
const brandIdiomark = await IdiomarkReader.fromFile('./brand-personality.idiomark.json')

// Use in customer service bot
app.post('/support', async (req, res) => {
  const userQuery = req.body.query
  const response = await brandIdiomark.respond(userQuery, {
    context: 'customer_support',
    tone: 'helpful'
  })
  
  res.json({ response: response.content })
})
```

### 内容生成

```typescript
// Generate blog posts with brand voice
const blogPost = await brandIdiomark.respond(
  `Write a blog post about ${topic}`,
  {
    format: 'blog_post',
    length: 'medium',
    includeCallToAction: true
  }
)
```

---

## CLI 输出示例

### info 命令输出

```bash
$ idiomark info my-personality.idiomark.json

Idiomark File: my-personality.idiomark.json
Version: 1.0.0
ID: idiomark_abc123def456

Entity:
  Name: Jane Developer
  Type: human
  Sources: twitter, github

Personality Summary:
  Voice: Casual, humorous (87% confidence)
  Formality: 0.3 (somewhat casual)
  Humor: 0.8 (very humorous)
  Domains: javascript (0.92), react (0.88)
  Values: open_source (0.89), innovation (0.85)

Extraction:
  Sample Size: 2500 items
  Timeframe: 2024-10-15 to 2025-01-15
```

---

**Copyright © 2026 Idiomark Contributors**

**许可证**：MIT
