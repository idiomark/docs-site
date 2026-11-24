---
title: Idiomark | 面向 AI 的个性特征化
description: 一种用于捕获、存储和使用人类个性特征以驱动 AI 生成的标准化格式。创建一致、可移植的 AI 个性。
keywords: [idiomark, personality, ai, protocol, characterization, ai personality, digital twin, portable personality]
sidebar_position: 1
slug: /intro
---

# Idiomark — 面向 AI 的个性特征化

<div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem'}}>
  <span style={{
    background: 'rgba(201, 168, 108, 0.15)',
    color: '#C9A86C',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }}>v1.0 Stable</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>MIT License</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>TypeScript</span>
</div>

**AI 个性缺失的标准。** 从任意平台提取你的语言风格，生成单个 `.idiomark` 文件，即可在任何 AI 系统中使用。

---

## 什么是 Idiomark？

**Idiomark** 是一种基于 JSON 的文件格式，用于描述一个人的：

- 🗣️ **语气与风格** - 他们如何交流
- 📝 **写作模式** - 句式结构、emoji 使用、标点习惯
- 🧠 **领域知识** - 专业领域与技术深度
- 💭 **价值观与信念** - 他们关心什么
- 🧠 **认知风格** - 他们如何思考与解决问题
- 🎭 **沟通风格** - 社交动态与互动模式
- 🌊 **大五人格特质** - 开放性、尽责性、外向性、宜人性、神经质

### 为什么选择 Idiomark？

AI 模型默认生成千篇一律的响应。Idiomark 文件为 AI 提供**持久、可移植的个性档案**，可以：

- ✅ 生成一致、可辨识的响应
- ✅ 捕捉细微的个性差异（委婉措辞、绝对化表达、社交动态）
- ✅ 实现个性在不同 AI 系统间的可移植性
- ✅ 支持版本迭代与实验而不破坏兼容性

---

## 快速上手

:::tip 第一次接触？
从[快速上手指南](quickstart.md)开始，5 分钟内创建你的第一份个性档案 - 无需任何经验！
:::

### 安装

```bash
# Install CLI
npm install -g @idiomark/cli

# Or use with a project
npm install @idiomark/core
```

### 基本用法

```bash
# 1. Extract a personality from text
idiomark extract --twitter --github -o my-personality.idiomark.json

# 2. View the personality profile
idiomark info my-personality.idiomark.json

# 3. Chat with the personality
idiomark chat my-personality.idiomark.json

# 4. Start an inference server
idiomark serve my-personality.idiomark.json -p 3000
```

---

## 文档

| 文档                          | 说明                              |
| ----------------------------- | --------------------------------- |
| [快速上手](quickstart.md)     | 5 分钟跑起来                      |
| [规范](spec.md)              | 完整的 Idiomark 文件格式规范      |
| [CLI 参考](cli.md)           | 命令行界面文档                    |
| [SDK 指南](sdk.md)           | 编程方式使用                      |
| [适配器](adapters/index.md)  | 构建自定义平台适配器              |

---

## Idiomark 文件结构

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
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
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## 版本策略：V1 核心 + V2 测试版

:::info 并行开发模式
Idiomark 遵循 **Meta 式并行开发** - 稳定核心与实验性特性同时演进。这意味着你可以放心依赖稳定的 V1 特性，同时可选地探索前沿的 V2 能力。
:::

| 版本         | 状态          | 特性                                                                 |
| ------------ | ------------- | -------------------------------------------------------------------- |
| `1.x.x`      | **Stable**    | V1 核心个性维度（语气、模式、领域、价值观、知识）                     |
| `2.x.x-beta` | **Beta**      | V1 核心 + 实验性维度（大五人格、语言学标记、认知模式）               |
| `1.1.x`      | **Graduated** | 经过验证的 V2 特性晋升为核心                                         |

**核心原则：** 绝不破坏兼容性。V2 特性是**可选的**且**向后兼容**的。

完整的实验性特性文档请参阅 [V2 使用指南](v2-usage.md)。

---

## 链接

- **npm**: [@idiomark/cli](https://www.npmjs.com/package/@idiomark/cli)
- **GitHub**: [idiomark](https://github.com/idiomark/idiomarkengine)
- **Discord**: [加入社区](https://discord.gg/idiomark)

---

<div align="center">

**由相信 AI 应该像你一样说话的人用心打造 🤍**

</div>
