---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: 面向 GitHub 和 Twitter 的病毒式人格铸造工具
---

# Idiomark-Fun

Idiomark-Fun 是一个轻量级、无状态的 Web 应用，从公开的 GitHub 和 Twitter 数据生成人格档案。它被设计为进入 Idiomark 生态的 **病毒式入口**。

:::info 设计与使用

- **设计文档：** [Idiomark-Fun 白皮书](/whitepaper/idiomark-fun-v0) 说明了架构与设计决策
- **治理：** [PEP-0](/whitepaper/peps/pep-0000) 是最初的提案
- **本指南：** 如何使用 Idiomark-Fun

:::

## 快速开始

### Web 界面

访问 [fun.idiomark.org](https://fun.idiomark.org)（或本地 `http://localhost:3000/playground/idiomark-fun`）：

1. 选择数据源：**GitHub** 或 **Twitter**
2. 输入用户名/句柄
3. 点击 **Mint Profile**
4. 以你偏好的格式下载

### API

**端点：** `POST /api/mint`

```bash
curl -X POST https://fun.idiomark.org/api/mint \
  -H "Content-Type: application/json" \
  -d '{
    "source": "github",
    "query": "torvalds",
    "options": {
      "limit": 100
    }
  }'
```

**响应：**

```json
{
  "success": true,
  "data": {
    "personality": { /* Idiomark personality object */ },
    "metadata": {
      "samples_analyzed": 150,
      "sources": ["github"],
      "generated_at": "2026-02-14T12:00:00Z",
      "confidence": 0.85
    },
    "fun": {
      "roast": "Your commits have more exclamation points than a teenager's texts!!!",
      "facts": [
        "Uses 🔥 52 times. It's fine. Everything's fine.",
        "Commits 40% more on Fridays (TGIF?)"
      ],
      "spiciness": 72
    },
    "exports": {
      "tavern_card": { /* Silly Tavern V2 card */ },
      "idiomark_file": { /* Standard Idiomark file */ },
      "system_prompt": "You are an AI coding assistant...",
      "markdown": "# Personality Profile..."
    }
  }
}
```

## 导出格式

### 1. Silly Tavern 卡片

完整符合 V2/V3 规范，Idiomark 数据位于 `extensions.idiomark`：

```json
{
  "spec": "chara_card_v2",
  "spec_version": "2.0",
  "data": {
    "name": "username",
    "description": "Uses 🔥 way too much • Idiomark profile",
    "extensions": {
      "idiomark": {
        "idiomark": "1.0.0",
        "personality": { /* Full Idiomark object */ }
      }
    }
  }
}
```

### 2. System Prompt

直接粘贴到 Cursor、VS Code 或任何 LLM 界面：

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0
- Humor: 0.6/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high

When generating code:
1. Match tone and personality
2. Use similar sentence structures
3. Reflect values and communication style
```

### 3. Idiomark 文件

面向未来工具的标准 Idiomark 1.0.0 格式：

```json
{
  "idiomark": "1.0.0",
  "personality": {
    "voice": { /* ... */ },
    "domains": [ /* ... */ ],
    "values": [ /* ... */ ]
  },
  "metadata": {
    "source": "github",
    "generated_at": "2026-02-14T12:00:00Z"
  }
}
```

### 4. Markdown

兼容 GitHub README 的摘要，带有表情符号风格的章节。

## 趣味层

趣味层通过以下方式提升参与度：

### 吐槽（Roast）

基于人格特征的趣味调侃：

| 特征 | 吐槽模式 |
|-------|---------------|
| 低正式度（`<0.3`） | 随意/短裤梗 |
| 高正式度（`>0.7`） | 正式/刻板梗 |
| 高表情符号使用 | "这是提交记录还是锐舞派对？" |
| 高讽刺度（`>0.7`） | "你的提交毫无诚意" |

### 趣味事实

统计异常检测：

- **周五执念**："周五的提交多 40%（TGIF？）"
- **表情符号成瘾**："用了 52 次 🔥。没事的。一切都好。"
- **多语言达人**："精通 9 种语言。样样通样样松？"

### 辛辣度量表

基于人格特征的 0-100 量表：

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## 隐私

**我们不存储：**
- ❌ 生成的人格档案
- ❌ 用户查询（搜索过哪些用户名）
- ❌ 速率限制窗口之外的 IP 地址

**我们确实存储：**
- ✅ 速率限制计数器（临时数据，5 分钟 TTL）
- ✅ 分享 URL 载荷（加密，24 小时过期）

## 速率限制

- 每个 IP 每分钟 10 次请求
- 速率限制错误包含 `retry_after` 秒数

## 本地开发

```bash
# Terminal 1: Web app
cd web && pnpm dev

# Terminal 2: Idiomark-Fun API (if not using main API)
cd packages/fun-api && pnpm dev
```

**端口：**
- Web：`3000`
- Idiomark-Fun API：`3002`

## 相关内容

- [Idiomark-Fun 白皮书](/whitepaper/idiomark-fun-v0) - 架构与设计
- [PEP-0](/whitepaper/peps/pep-0000) - 最初提案
- [Silly Tavern](https://docs.sillytavern.app/) - 角色卡片格式
