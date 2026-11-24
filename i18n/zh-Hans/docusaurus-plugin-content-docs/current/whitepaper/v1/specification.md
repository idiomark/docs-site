# Idiomark v1.0 技术规范

**当前**：生产环境 | **版本**：1.0.0 | **状态**：Stable

---

## 文件格式

一个 `.idiomark` 文件遵循以下结构：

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

---

## 个性维度

### Voice

定义一个实体如何沟通：

| 字段 | 类型 | 取值范围 | 描述 |
|-------|------|-------|-------------|
| tone.primary | string | - | 主语气描述符 |
| tone.secondary | string | - | 次语气描述符 |
| tone.confidence | number | 0.0-1.0 | 语气分类的置信度 |
| formality | number | 0.0-1.0 | 0.0=随意，1.0=正式 |
| humor | number | 0.0-1.0 | 0.0=严肃，1.0=非常幽默 |
| sarcasm | number | 0.0-1.0 | 0.0=真诚，1.0=重度讽刺 |
| enthusiasm | number | 0.0-1.0 | 0.0=平淡，1.0=高能量 |
| directness | number | 0.0-1.0 | 0.0=委婉，1.0=直白 |

### Patterns

统计性的沟通模式：

| 字段 | 类型 | 描述 |
|-------|------|-------------|
| sentence_length.mean | number | 平均句子长度（词数） |
| sentence_length.stddev | number | 相对均值的标准差 |
| emoji_usage.frequency | string | "low"、"medium"、"high" |
| emoji_usage.top_emojis | array[] | 最常使用的 emoji |
| emoji_usage.position | string | "start"、"end"、"mixed" |
| punctuation.exclamation_frequency | number | 感叹句与句子总数之比 |
| punctuation.question_frequency | number | 疑问句与句子总数之比 |
| punctuation.ellipsis_usage | string | "low"、"medium"、"high" |

### Domains

专业领域：

| 字段 | 类型 | 描述 |
|-------|------|-------------|
| name | string | 领域名称（例如 "javascript"） |
| confidence | number | 0.0-1.0 置信度分数 |
| evidence | array[] | 支持性证据类型 |

### Values

推断出的信念与立场：

| 字段 | 类型 | 描述 |
|-------|------|-------------|
| name | string | 价值观名称（例如 "open_source"） |
| sentiment | string | "positive"、"negative"、"neutral" |
| confidence | number | 0.0-1.0 置信度分数 |

### Knowledge

具体的实体与概念：

| 字段 | 类型 | 描述 |
|-------|------|-------------|
| frequent_terms | array[] | 最常见的技术术语 |
| mentions.people | array[] | 频繁提及的人物 |
| mentions.projects | array[] | 频繁提及的项目 |
| mentions.organizations | array[] | 频繁提及的组织 |
| topics.primary | array[] | 主要讨论话题 |
| topics.secondary | array[] | 次要讨论话题 |

---

## 校验规则

### 必填字段

所有 Idiomark 文件必须（MUST）包含：
- `idiomark` 版本字符串
- `id` 唯一标识符
- `created` ISO 8601 时间戳
- `personality.voice` 对象，至少含 `tone.primary`

### Schema 校验

```typescript
import { Validator } from '@idiomark/core'

const result = Validator.validate(idiomarkFile)

if (!result.valid) {
  console.error('Validation failed:', result.errors)
}
```

### 最低置信度阈值

置信度 < 0.5 的个性维度应当被排除或标记为实验性：

```json
{
  "domains": [
    {
      "name": "rust",
      "confidence": 0.42,
      "_experimental": true
    }
  ]
}
```

---

## 版本兼容性

| 版本 | 变更 |
|---------|---------|
| 1.0.0 | 初始稳定版本 |
| 1.1.0 | 新增 `metadata.entity.sources` 数组 |
| 1.2.0 | 新增 `personality.knowledge.mentions.organizations` |

---

**Copyright © 2026 Idiomark Contributors**

**许可证**：MIT
