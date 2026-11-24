# Idiomark v2.0 技术规范

**状态**：愿景 | **版本**：2.0.0 | **日期**：2026 年 2 月

---

## 扩展文件格式

v2.0 的 `.idiomark` 文件在 v1.0 之上增加了可选的 v2 维度：

```json
{
  "idiomark": "2.0.0",
  "id": "idiomark_universal_abc123",
  "created": "2026-02-13T00:00:00Z",
  "updated": "2026-02-13T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human|brand|bot",
      "sources": ["twitter", "github", "reddit", "linkedin"]
    },
    "extraction": {
      "date": "2026-02-13T00:00:00Z",
      "sample_size": 10000,
      "timeframe": {
        "from": "2025-01-01T00:00:00Z",
        "to": "2026-02-13T00:00:00Z"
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
  "personality_v2": {
    "big_five": { ... },
    "linguistic_markers": { ... },
    "cognitive_patterns": { ... },
    "cultural_dimensions": { ... },
    "temporal_evolution": { ... }
  }
}
```

---

## v2 个性维度

### 大五人格（OCEAN）

标准心理学框架：

| 字段 | 类型 | 取值范围 | 描述 |
|-------|------|-------|-------------|
| openness | number | 0.0-1.0 | 经验开放性 |
| conscientiousness | number | 0.0-1.0 | 条理性、可靠性 |
| extraversion | number | 0.0-1.0 | 社交性、果断性 |
| agreeableness | number | 0.0-1.0 | 合作性、同理心 |
| neuroticism | number | 0.0-1.0 | 情绪稳定性 |

### 语言学标记

统计性的语言模式：

| 字段 | 类型 | 取值范围 | 描述 |
|-------|------|-------|-------------|
| first_person_singular | number | 0.0-1.0 | "I"、"me"、"my" 频率 |
| first_person_plural | number | 0.0-1.0 | "we"、"us"、"our" 频率 |
| second_person | number | 0.0-1.0 | "you"、"your" 频率 |
| third_person | number | 0.0-1.0 | "he"、"she"、"they" 频率 |
| impersonal_pronouns | number | 0.0-1.0 | "one"、"people"、"it" 频率 |
| articles | number | 0.0-1.0 | "a"、"an"、"the" 频率 |
| prepositions | number | 0.0-1.0 | "in"、"on"、"at" 频率 |
| conjunctions | number | 0.0-1.0 | "and"、"but"、"or" 频率 |

### 认知模式

思考与推理模式：

| 字段 | 类型 | 取值 | 描述 |
|-------|------|--------|-------------|
| analytical_thinking | number | 0.0-1.0 | 逻辑、系统化的推理 |
| concrete_thinking | number | 0.0-1.0 | 务实、具体的关注点 |
| abstract_thinking | number | 0.0-1.0 | 概念性、理论性的关注点 |
| narrative_structure | string | linear, circular, examples | 叙事风格 |
| reasoning_style | string | evidence_based, intuitive, emotional | 决策依据 |

### 文化维度

文化专属的沟通方式：

| 字段 | 类型 | 取值 | 描述 |
|-------|------|--------|-------------|
| target_culture | string | en, jp, de, fr, etc. | 主要文化代码 |
| formality_level | string | casual, neutral, formal, high | 语域正式程度 |
| context_style | string | low, high | 直接 vs 间接 |
| individualism | number | 0.0-1.0 | 个人 vs 集体取向 |

### 时序演变

随时间变化的个性：

```json
{
  "temporal_evolution": {
    "2024-Q1": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-Q2": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-Q1": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 通用 Adapter 规范

### Adapter 接口

```typescript
interface UniversalAdapter {
  register(): Promise<void>
  fetchContent(user: string): Promise<UniversalContent[]>
  normalizeContent(raw: any): UniversalNormalizedContent
}
```

### 中间格式

所有 adapter 输出 Idiomark 中间格式：

```json
{
  "platform": "platform_name",
  "user": "username_or_id",
  "content": [
    {
      "id": "content_id",
      "text": "Content text",
      "timestamp": "2026-02-13T00:00:00Z",
      "metadata": { ... }
    }
  ]
}
```

### 质量指标

| 指标 | 阈值 | 描述 |
|--------|-----------|-------------|
| extraction_rate | > 90% | 成功抓取的内容比例 |
| parsing_accuracy | > 95% | 正确解析的比例 |
| privacy_compliance | 100% | 仅公开数据 |

---

## 向后兼容性

v2.0 文件必须（MUST）与 v1.0 兼容：

| 要求 | 规范 |
|------------|---------------|
| v1 字段 | 必须包含全部 v1.0 字段 |
| v2 字段 | 可选，仅作为扩展 |
| 校验 | 必须通过 v1.0 schema 校验 |
| 迁移 | v1.0 读取器忽略 v2.0 字段 |

---

## 版本迁移

### v1.0 → v2.0 迁移脚本

```javascript
function migrateToV2(v1File) {
  return {
    idiomark: "2.0.0",
    id: v1File.id,
    created: v1File.created,
    updated: new Date().toISOString(),
    metadata: v1File.metadata,
    personality: v1File.personality,
    personality_v2: {
      big_five: extractBigFive(v1File),
      linguistc_markers: extractLinguisticMarkers(v1File),
      cognitive_patterns: extractCognitivePatterns(v1File),
      cultural_dimensions: extractCulturalDimensions(v1File),
      temporal_evolution: initializeTemporalTracking()
    }
  };
}
```

---

## 校验规则

### 必填的 v1 字段

所有 v2.0 文件必须（MUST）包含有效的 v1.0 字段：
- `idiomark` 版本字符串
- `id` 唯一标识符
- `created` ISO 8601 时间戳
- `personality.voice` 对象，至少含 `tone.primary`

### 可选的 v2 字段

v2.0 维度是可选的（OPTIONAL）：
- `personality_v2.big_five`
- `personality_v2.linguistic_markers`
- `personality_v2.cognitive_patterns`
- `personality_v2.cultural_dimensions`
- `personality_v2.temporal_evolution`

### 实验性字段标记

置信度不足的 v2.0 维度应被标记：

```json
{
  "personality_v2": {
    "big_five": {
      "_experimental": true,
      "_confidence": 0.42
    }
  }
}
```

---

**Copyright © 2026 Idiomark Contributors**

**许可证**：MIT
