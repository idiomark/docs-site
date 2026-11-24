# Idiomark 文件格式

`.idiomark` 文件结构的完整指南。

## 概览 {#overview}

`.idiomark` 文件是一个表示个性蓝图的 JSON 文档。它遵循 [Idiomark 规范](spec.md)。

## 文件结构

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "sha256:..."
}
```

## 顶层字段

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `idiomark` | `string` | 是 | 协议版本（semver） |
| `id` | `string` | 是 | 唯一标识符（必须以 `idiomark_` 开头） |
| `created` | `string` | 是 | ISO 8601 创建时间戳 |
| `updated` | `string` | 是 | ISO 8601 最后更新时间戳 |
| `metadata` | `object` | 是 | 关于实体与提取过程的元数据 |
| `personality` | `object` | 是 | 个性数据 |
| `signature` | `string` | 否 | 用于验证的加密签名 |

## Metadata 对象

```json
{
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github", "reddit"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2025-11-10T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    },
    "validator": "idiomark-validator@1.0.0"
  }
}
```

### 实体元数据

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `name` | `string` | 否 | 人类可读的名称 |
| `type` | `string` | 是 | 实体类型 |
| `sources` | `array` | 是 | 数据提取自的平台 |

**实体类型：**
- `human` - 真实的人
- `brand` - 公司/组织
- `bot` - 自动化账号
- `fictional` - 虚构角色

### 提取元数据

| 字段 | 类型 | 必填 | 说明 |
|------|------|------|------|
| `date` | `string` | 是 | 提取发生的时间 |
| `sample_size` | `number` | 是 | 分析的帖子数量 |
| `timeframe.from` | `string` | 是 | 数据范围的起点 |
| `timeframe.to` | `string` | 是 | 数据范围的终点 |

## Personality 对象

```json
{
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

### Voice（语气）

定义实体的沟通方式。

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

| 字段 | 类型 | 范围 | 说明 |
|------|------|------|------|
| `tone.primary` | `string` | - | 主沟通基调 |
| `tone.secondary` | `string` | - | 次要基调（可选） |
| `tone.confidence` | `number` | 0-1 | 基调分类的置信度 |
| `formality` | `number` | 0-1 | 0=休闲，1=正式 |
| `humor` | `number` | 0-1 | 0=严肃，1=非常幽默 |
| `sarcasm` | `number` | 0-1 | 0=真诚，1=重度讽刺 |
| `enthusiasm` | `number` | 0-1 | 0=平淡，1=高能量 |
| `directness` | `number` | 0-1 | 0=委婉，1=直率 |

**基调选项：**
- `casual` - 非正式、放松
- `formal` - 专业、得体
- `professional` - 适合工作场合
- `friendly` - 温暖、亲和
- `sarcastic` - 反讽、尖刻
- `dry` - 一本正经、字面化
- `enthusiastic` - 兴奋、有活力
- `technical` - 精确、详尽
- `poetic` - 富有艺术性、表现力
- `abrupt` - 简短、直切要点

### Patterns（模式）

沟通中的统计模式。

```json
{
  "patterns": {
    "sentence_length": {
      "mean": 12.4,
      "stddev": 5.2
    },
    "paragraph_length": {
      "mean": 2.1,
      "stddev": 1.3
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
    },
    "capitalization": {
      "all_caps_frequency": 0.02,
      "random_caps": false
    }
  }
}
```

| 字段 | 类型 | 取值 | 说明 |
|------|------|------|------|
| `emoji_usage.frequency` | `string` | `none|low|medium|high` | emoji 使用频率 |
| `emoji_usage.position` | `string` | `start|end|mixed` | emoji 出现的位置 |
| `ellipsis_usage` | `string` | `none|low|medium|high` | "..." 的使用 |

### Domains（领域）

知识与专业领域。

```json
{
  "domains": [
    {
      "name": "javascript",
      "confidence": 0.92,
      "evidence": ["technical_terms", "code_blocks", "project_mentions"]
    }
  ]
}
```

| 字段 | 类型 | 说明 |
|------|------|------|
| `name` | `string` | 领域/话题名称 |
| `confidence` | `number` | 0-1 置信度分数 |
| `evidence` | `array` | 检测到该领域的依据（可选） |

### Values（价值观）

推断出的信念与立场。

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

| 字段 | 类型 | 取值 | 说明 |
|------|------|------|------|
| `name` | `string` | - | 价值观/信念名称 |
| `sentiment` | `string` | `positive|negative|neutral` | 对该价值观的立场 |
| `confidence` | `number` | 0-1 | 分类的置信度 |

### Knowledge（知识）

引用过的具体实体与概念。

```json
{
  "knowledge": {
    "frequent_terms": ["react", "typescript", "web3"],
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
}
```

## 签名（可选）

用于文件完整性验证。

```json
{
  "signature": {
    "algorithm": "sha256",
    "hash": "a1b2c3d4e5f6...",
    "signed_by": "optional-identity"
  }
}
```

## 完整文件示例

完整示例参见 [`examples/demo.idiomark`](https://github.com/idiomark/idiomarkengine/blob/main/examples/demo.idiomark)。

## 验证

使用 CLI 验证文件：

```bash
idiomark validate file.idiomark
idiomark validate file.idiomark --strict
```

或通过编程方式：

```typescript
import { IdiomarkValidator } from '@idiomark/core'

const validator = new IdiomarkValidator({ strict: true })
const result = await validator.validate(data)

if (result.valid) {
  console.log('Valid!')
} else {
  console.log('Errors:', result.errors)
}
```

## 最佳实践

1. **只保留必填字段** - 未经 schema 更新不要添加自定义字段
2. **范围校验** - 所有 0-1 分数必须在范围内
3. **时间戳格式** - 始终使用 ISO 8601
4. **ID 格式** - 必须以 `idiomark_` 开头
5. **版本号** - `idiomark` 字段与规范版本保持一致

## 扩展点

未来版本可能增加：

- 自定义个性维度
- 平台专属元数据
- 多语言支持
- 时间维度上的个性演化

版本策略参见 [spec.md](spec.md)。
