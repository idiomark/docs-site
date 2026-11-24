# Idiomark v2：个性捕获的未来

**状态**：愿景 | **版本**：2.0.0 | **日期**：2026 年 2 月

*本文档记录了 Idiomark 的未来愿景。当前稳定规范请参见 [v1.0](/whitepaper/v1)。*

---

## 摘要

Idiomark v2 将协议推向**通用个性捕获** —— 通过社区驱动的 adapter 扩大平台支持，并借助成熟的心理学框架深化个性分析。

本文档描述了 Idiomark 的演进路线图：从 60+ 个 adapter 到无限平台支持，从核心个性维度到全面的心理建模。

---

## 目录

1. [通用愿景](#1-universal-vision)
2. [扩展个性维度](#2-extended-personality-dimensions)
3. [通用 Adapter 框架](#3-universal-adapter-framework)
4. [跨平台知识图谱](#4-cross-platform-knowledge-graphs)
5. [文化适配](#5-cultural-adaptation)
6. [时序个性演变](#6-temporal-personality-evolution)
7. [二进制格式](#7-binary-format)
8. [路线图](#8-roadmap)

---

## 1. 通用愿景 {#1-universal-vision}

### 1.1 从有限到无限

Idiomark v2 引入了**社区 adapter 框架**，任何开发者都可以为任何平台构建 adapter。

这带来：
- **任何平台** — 开发者为含公开内容的平台创建 adapter
- **面向未来** — 随着社区构建 adapter，新平台持续获得支持
- **全球规模** — 本地平台、区域性网络、小众社区

### 1.2 通用个性捕获

在现有维度（voice、patterns、domains、values、knowledge）之上，v2 引入：

| 类别 | 状态 |
|----------|--------|
| **核心维度** | ✅ Voice、patterns、domains、values、knowledge |
| **大五人格** | 🔄 开放性、尽责性、外向性、宜人性、神经质 |
| **语言学标记** | 🔄 第一/第三人称使用、代词模式、冠词比例 |
| **认知模式** | 🔄 分析型/具象型思维、叙事结构 |
| **文化维度** | ⏳ 按文化划分的沟通风格 |
| **时序演变** | ⏳ 个性随时间的变化 |

---

## 2. 扩展个性维度 {#2-extended-personality-dimensions}

### 2.1 大五人格集成

```json
{
  "personality_v2": {
    "big_five": {
      "openness": 0.92,
      "conscientiousness": 0.78,
      "extraversion": 0.65,
      "agreeableness": 0.71,
      "neuroticism": 0.34
    }
  }
}
```

### 2.2 语言学标记分析

```json
{
  "personality_v2": {
    "linguistic_markers": {
      "first_person_singular": 0.08,
      "first_person_plural": 0.03,
      "second_person": 0.12,
      "third_person": 0.04,
      "articles": 0.15,
      "prepositions": 0.11
    }
  }
}
```

### 2.3 认知模式检测

```json
{
  "personality_v2": {
    "cognitive_patterns": {
      "analytical_thinking": 0.87,
      "concrete_thinking": 0.45,
      "abstract_thinking": 0.82,
      "narrative_structure": "linear_with_examples",
      "reasoning_style": "evidence_based"
    }
  }
}
```

---

## 3. 通用 Adapter 框架 {#3-universal-adapter-framework}

### 3.1 社区 Adapter 注册表

任何开发者都可以贡献 adapter：

```typescript
import { UniversalAdapter } from '@idiomark/adapters'

export default class MyPlatformAdapter implements UniversalAdapter {
  async register(): Promise<void> {
    // Register with community registry
  }

  async fetchContent(user: string): Promise<UniversalContent[]> {
    // Fetch from your platform
  }

  normalizeContent(raw: any): UniversalNormalizedContent {
    // Normalize to Idiomark intermediate format
  }
}
```

### 3.2 Adapter 要求

- **Schema 合规** — 必须输出 Idiomark 中间格式
- **隐私** — 仅公开数据，不含私有内容
- **速率限制** — 遵守平台速率限制
- **测试** — 必须附带测试套件

### 3.3 平台类别

| 类别 | 当前 | 愿景 |
|----------|---------|--------|
| 社交媒体 | 12+ | ∞ |
| 开发 | 7+ | ∞ |
| 论坛 | 6+ | ∞ |
| 内容 | 12+ | ∞ |
| 职业 | 3+ | ∞ |
| 游戏 | 7+ | ∞ |
| 健康 | 4+ | ∞ |
| 邮件 | 2+ | ∞ |
| **合计** | 60 | ∞ |

---

## 4. 跨平台知识图谱 {#4-cross-platform-knowledge-graphs}

从跨多个平台的内容中提炼专业领域：

```json
{
  "personality_universal": {
    "domains_unlimited": [
      {
        "name": "cross_platform_development",
        "confidence": 0.94,
        "sources": ["github", "stackoverflow", "devto", "reddit"],
        "evidence_count": 847
      }
    ]
  }
}
```

---

## 5. 文化适配 {#5-cultural-adaptation}

V2 让 AI 的回答能够适配文化语境：

```typescript
const culturalResponse = await reader.respond(
  "Explain this concept",
  {
    targetCulture: "jp",
    formality: "high",
    indirectness: 0.8
  }
)
```

---

## 6. 时序个性演变 {#6-temporal-personality-evolution}

追踪个性如何随时间演变：

```json
{
  "temporal_evolution": {
    "2024-01": {
      "voice": { "formality": 0.7, "humor": 0.3 },
      "domains": ["javascript", "react"]
    },
    "2024-06": {
      "voice": { "formality": 0.5, "humor": 0.6 },
      "domains": ["javascript", "react", "rust"]
    },
    "2025-01": {
      "voice": { "formality": 0.4, "humor": 0.7 },
      "domains": ["javascript", "react", "rust", "ai"]
    }
  }
}
```

---

## 7. 二进制格式 {#7-binary-format}

V2 引入 `.idiomarkb` 二进制文件，用于：
- 高效存储与快速解析
- 支持更多数据类型
- 分节级权限控制
- 压缩与加密

---

## 8. 路线图 {#8-roadmap}

### 第一阶段：基础 ✅
- 核心 Idiomark 格式
- 60+ adapter
- CLI、SDK、Web
- 多语言文档

### 第二阶段：扩展维度 🔄
- 大五人格集成
- 语言学标记
- 认知模式
- 通用 adapter 框架

### 第三阶段：通用平台 ⏳
- 文化适配
- 时序演变
- 社区 adapter 市场
- 无限平台支持
- 二进制格式

---

## 结语

Idiomark v2 代表了个性捕获的未来：

- **无限平台支持** — 通过社区 adapter 接入任何平台
- **扩展维度** — 大五人格、语言学标记、认知模式
- **文化适配** — 个性因文化语境而异
- **时序演变** — 追踪个性随时间的变化
- **二进制格式** — 高效、加密、带权限

这一愿景建立在 Idiomark v1 的稳定基础之上，让 AI 在每个平台、每种文化、每个语境中都真正具有"人味"。

---

**Copyright © 2026 Idiomark Contributors**

**许可证**：MIT
