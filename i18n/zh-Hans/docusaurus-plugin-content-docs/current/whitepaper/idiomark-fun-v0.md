# Idiomark-Fun V0：白皮书

**日期：** 2026-02-14
**版本：** 0.1.0
**状态：** 已发布

---

## 摘要

Idiomark-Fun V0 是一个轻量级、无状态的 Web 应用，可从公开的 GitHub 和 Twitter 数据生成个性画像。它被设计为 Idiomark 生态系统的病毒式传播入口，通过 Silly Tavern 兼容的角色卡导出提供即时价值，同时展示底层 Idiomark 基础设施的能力。

**核心特征：**

- **铸造工具，而非平台** - 用户创建画像后即离开（无账号、无持久化）
- **仅使用公开数据** - 从公开可得来源进行合规提取
- **多格式导出** - Silly Tavern 角色卡、Idiomark 文件、system prompt、Markdown 摘要
- **趣味层** - 玩味的"roast me"洞见与个性趣闻驱动传播
- **无状态架构** - 无数据库、临时性限流、Serverless 部署

---

## 问题陈述

### 挑战

Idiomark 是一种强大且可扩展的个性画像捕获与共享格式。然而，主流普及仍存在几道门槛：

1. **复杂度观感** - 技术性协议让普通用户望而生畏
2. **缺乏即时价值** - "安装这个 CLI 工具"的病毒传播力很弱
3. **没有社交证明** - 用户无法轻松向朋友展示结果
4. **缺少趣味性** - 严肃的文档无法驱动自发的分享

### 机遇

AI 爱好者和技术玩家喜欢个性分析类工具（例如"roast me"热潮、病毒式 Twitter 帖）。一个轻量、有趣的体验，若能：

- **快速提取** - 30 秒内完成
- **人类可写** - 支持手动编辑
- 立即产出可分享的结果
- 与现有 AI 工具集成（Silly Tavern、Cursor、VS Code）
- 无需任何配置或账号注册

……就能成为通往更广阔 Idiomark 生态的理想**入门载体**。

---

## 设计理念

### 核心原则

**1. 铸造，而非囤积**

我们不是在打造一个平台。我们是在打造一台 Idiomark 文件的**铸造机**。用户到来、生成画像、下载文件、离开。没有持久化、没有社交功能，除了再铸造一个画像之外没有回访的理由。

**2. 仅使用公开数据**

所有个性提取均来自公开可得的数据：

- **GitHub：** 公开仓库、提交、issue、pull request、讨论
- **Twitter：** 公开推文与回复

不访问任何私有数据。不需要用户提供 API 密钥。全程保持清晰的披露。

**3. 默认无状态**

应用没有用户账号的概念：

- 没有画像数据库
- 除限流外没有任何身份验证
- 没有会话管理
- 分享 URL 24 小时后过期（仅临时存储）

**4. 趣味优先，技术其次**

"趣味"层不是事后补丁 - 它就是主要产品：

- Roast 基于模式匹配，但让人感觉是为个人定制
- 趣闻源自真实的统计异常
- "辣度计"提供即时的个性评估
- 视觉呈现玩味十足（动画、emoji、渐变）

这驱动了病毒式传播，而技术实现则展示了 Idiomark 的能力。

**5. 导出可移植性**

用户不应被锁定在我们的格式里。每种导出格式都设计为可在其他地方使用：

- **Silly Tavern 角色卡** - 完全符合 V2/V3 规范，带 `extensions.idiomark` 命名空间
- **System prompt** - 粘贴进 Cursor、VS Code 或任何 LLM 界面
- **Idiomark 文件** - 面向未来工具的标准协议格式
- **Markdown** - 兼容 GitHub README，随处可分享

---

## 技术架构

### 系统概览

```
┌─────────────────────────────────────────────────────────────────┐
│                     User Browser                          │
├─────────────────────────────────────────────────────────────────┤
│                                                            │
│  ┌──────────────┐  POST /api/mint              │
│  │                   │                              │
│  │         ┌────────┴──────────────────┐       │
│  └────┬─────┤ Serverless Edge Function      │
│                 │                                    │
│                 │  ┌──────────────────────────┐      │
│                 │         │                   │      │
│                 │    ┌────────────────┐   │      │
│                 │    │ Idiomark Core &        │      │
│                 │    │ Adapters           │      │
│                 │    └──────────────────┘      │
│                 │                             │      │
│                 └─────────────┬──────────────┘   │
│                                            │      │
└───────────────────────┬────────────────┴──────┘
                    │
                    ▼
           ┌─────────────────────────────────┐
           │  Idiomark File + Exports │
           └─────────────────────────────────┘
                    │
    ┌──────────────┬───────────┐
    │ Silly Tavern │ AI Tools │ Social |
    └──────────────┬───────────┘
```

### 组件架构

#### 前端（`@idiomark/fun-web`）

**框架：** Next.js 14（App Router）
**样式：** Tailwind CSS + shadcn/ui 组件
**动画：** Framer Motion
**部署：** Vercel Edge（iad1 区域）

**组件：**

- `MintForm` - 来源选择（GitHub/Twitter）+ 查询输入
- `LoadingState` - 带轮换文案的加载动画
- `ResultDisplay` - 分页签的导出界面，含 roast、趣闻、下载
- `PersonalityRadar` - 基于 Canvas 的雷达图可视化

**数据流：**

1. 用户提交表单 → POST 到 `/api/mint`
2. API 返回个性数据 → 存入 `localStorage`
3. 跳转到 `/result/[id]` → 从 localStorage 取回
4. 展示结果与导出选项

没有服务端会话存储。结果只存在于浏览器内存中。

#### 后端（`@idiomark/fun-api`）

**框架：** Next.js Route Handlers
**运行时：** Vercel Edge Functions
**限流：** 内存 Map（开发环境），Upstash Redis（生产环境）
**LLM 提供方：** Mock（开发环境），Anthropic/OpenAI（生产环境）

**API 端点：** `POST /api/mint`

**请求 Schema：**

```typescript
{
  source: "github" | "twitter",
  query: string,
  options?: {
    limit?: number,        // Default: 100
    includeReplies?: boolean
  }
}
```

**响应 Schema：**

```typescript
{
  success: boolean,
  data?: {
    personality: IdiomarkFile,           // Full Idiomark personality object
    metadata: {
      samples_analyzed: number,
      sources: string[],
      generated_at: ISO8601,
      confidence: number
    },
    fun: {
      roast: string,                // Playful insult
      facts: string[],             // Fun insights
      spiciness: number            // 0-100 scale
    },
    exports: {
      tavern_card: TavernCardV2,    // Primary format
      idiomark_file: IdiomarkFile,           // Protocol format
      system_prompt: string,          // For Cursor/etc.
      markdown: string                // README format
    }
  },
  error?: {
    code: "RATE_LIMITED" | "INVALID_REQUEST" | "EXTRACTION_FAILED",
    message: string,
    retry_after?: number            // Seconds until retry
  }
}
```

#### 趣味层生成器

**Roast 生成**（`lib/roasts.ts`）

基于个性特征的模式匹配：

- **低正式度（&lt;0.3）** → 随意/马虎类笑话
- **高正式度（&gt;0.7）** → 正式/古板类笑话
- **高频 emoji 使用** → "这是提交还是蹦迪？"
- **高讽刺度（&gt;0.7）** → "你的提交毫无诚意"
- **过度大写** → "你的代码也太吵了吧！！！"

辣度计算：

```typescript
score = 50  // Base
+20 if casual          -10 if formal
+15 if humorous        +25 if sarcastic
+20 if emoji-heavy    +10 if exclamations
+15 if all-caps
→ Clamped to 0-100
```

**趣闻生成**（`lib/fun-facts.ts`）

统计异常检测：

```typescript
// Friday obsession
if (fridayCommits > avgCommits * 1.3)
  → "Commits 40% more on Fridays (TGIF?)"

// Efficiency legend?
if (shortestCommit < 15 chars)
  → "Shortest commit: 8 chars. Legend or lazy?"

// Emoji addiction
if (topEmojiCount > totalCommits * 0.5)
  → "Uses 🔥 52 times. It's fine. Everything's fine."

// Polyglot cred
if (languages.length > 5)
  → "Fluent in 9 languages. Jack of all trades, master of none?"
```

#### 导出格式化器

**Silly Tavern 角色卡**（`lib/exporters/tavern-card.ts`）

```typescript
{
  spec: "chara_card_v2",
  spec_version: "2.0",
  data: {
    name: "username",
    description: "Uses 🔥 way too much • Idiomark profile",
    personality: "casual coder",
    first_mes: "Hey! I'm username, ready to pair program.",
    extensions: {
      idiomark: {                          // ← Idiomark namespace
        idiomark: "1.0.0",
        personality: { /* Full Idiomark object */ },
        metadata: {
          generated_at: "2026-02-14T...",
          source: "github",
          fun_version: "0.1.0"
        }
      }
    }
  }
}
```

**关键设计决策：** `extensions` 字段在 V2/V3 规范中是必填项，且明确就是为应用特定数据设计的。通过挂在 `idiomark` 命名空间下，我们既避免了冲突，又确保完整的 Idiomark 数据随卡片一起传输。

**System Prompt**（`lib/exporters/system-prompt.ts`）

面向 LLM 的个性注入格式：

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0 (casual)
- Humor: 0.6/1.0 (humorous)
- Sarcasm: 0.3/1.0
- Enthusiasm: 0.7/1.0
- Directness: 0.5/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high
- Punctuation: 0.4 exclamations per sentence

[... domains, values, knowledge base ...]

When generating code:
1. Match tone and personality described above
2. Use similar sentence structures and emoji usage
3. Reflect values and communication style
4. Draw from domains and knowledge areas listed
```

这让用户可以把内容粘贴到 Cursor、VS Code 扩展或任何 LLM 界面中，得到"作为 AI 结对程序员的自己"。

---

## 数据流与隐私

### 提取流水线

```
Public Data Source
     │
     ▼
┌─────────────────┐
│  Platform Adapter  │ (GitHubAdapter / TwitterAdapter)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  PersonalityAnalyzer │ (Idiomark Core)
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Raw Content       │ [{ id, text, timestamp, platform }]
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Fun Layer        │ Roast + Facts + Spiciness
└────────┬─────────┘
     │
     ▼
┌─────────────────┐
│  Export Formatters │ (4 formats)
└────────┬─────────┘
     │
     ▼
  [ Browser Download ]
```

### 限流策略

**内存存储**（开发环境）：

```typescript
class MemoryRateLimitStore {
  private store = Map<string, { count; resetTime }>;

  async increment(key: string) {
    const entry = this.store.get(key) || { count: 0, resetTime: now + 60000 };
    entry.count++;
    this.store.set(key, entry);
    return entry.count;
  }
}
```

**生产环境建议：** 使用 Upstash Redis，每个 IP 地址 5 分钟 TTL。

**限制：**

- 每个 IP 每分钟 10 次请求
- 限流错误包含 `retry_after` 秒数
- 不允许突发流量（防止滥用）

### 隐私保证

**我们不存储：**

- ❌ 生成的个性画像
- ❌ 用户查询（搜索过哪些用户名）
- ❌ 限流窗口之外的 IP 地址（5 分钟 TTL）
- ❌ 请求之间的任何关联信息

**我们确实存储：**

- ✅ 限流计数器（临时性，仅基于 IP）
- ✅ 分享 URL 载荷（加密，24 小时过期）

**公开数据披露：**
首页有清晰的提示：

- "无账号"徽章
- "无跟踪"徽章
- "仅公开数据"徽章
- 解释数据来源的 FAQ 区块

---

## 集成点

### Silly Tavern

**格式：** 通过 `extensions.idiomark` 的 Character Card V2/V3
**兼容性：** 100% - 适用于所有现代 Tavern 客户端
**用户流程：** 下载卡片 → 导入卡片 → 完整 Idiomark 数据位于 extensions 字段
**命名空间：** `extensions.idiomark.*` 避免冲突

### Cursor / VS Code 扩展

**格式：** 纯文本 system prompt
**兼容性：** 任何接受自定义指令的 LLM 界面
**用户流程：** 复制 prompt → 粘贴到设置 → AI 模仿你的个性
**优势：** 无需文件导入即可立即使用

### 未来的 Idiomark 工具

**格式：** 标准 Idiomark 1.0.0 JSON 文件
**兼容性：** 任何实现 Idiomark 规范的未来工具
**用户流程：** 下载 Idiomark 文件 → 导入到未来工具
**可扩展性：** 带元数据的完整个性对象

### 社交分享

**格式：** 带 emoji 风格化分区的 Markdown 摘要
**兼容性：** GitHub README、社交媒体、论坛
**用户流程：** 复制 Markdown → 粘贴到任意地方 → 视觉化画像
**传播性：** 轻松分享截图/文本以引发"roast me"互动

---

## 实现状态

### 已完成（V0）

✅ **基础设施**

- Monorepo 结构（`@idiomark/fun-web`、`@idiomark/fun-api`）
- Next.js 14 与 App Router
- shadcn/ui 组件库
- Framer Motion 动画
- Vercel 部署配置

✅ **API**

- 带限流的 `/api/mint` 端点
- GitHub adapter 集成
- 使用 mock 提供方的 PersonalityAnalyzer
- 趣味层生成器（6 种 roast 模式、5 个趣闻生成器）
- 4 种导出格式化器（Tavern、Idiomark、system prompt、markdown）

✅ **前端**

- 铸造表单（GitHub/Twitter 来源选择）
- 带轮换文案的加载动画
- 分页签导出的结果展示
- 个性雷达图可视化
- Framer Motion 入场动画

✅ **测试**

- 覆盖 API、生成器与格式化器的 75+ 项测试
- 限流器测试覆盖
- 覆盖所有个性类型的 roast 模式

### 延后（V1+）

❌ **Twitter adapter** - 需要 OAuth 实现
❌ **对比功能** - 并排的个性对比
❌ **排行榜** - 各特征上最极端的个性
❌ **持久化画像** - 用户账号与历史
❌ **真实 LLM 集成** - 当前为 mock 提供方
❌ **PNG 元数据** - 角色数据嵌入下载文件
❌ **Reddit 来源** - 公开帖子/评论提取
❌ **"Roast my code"社区** - 围绕趣味层的社交功能

---

## 成功指标

### V0 目标

| 指标           | 目标           | 测量方法                                     |
| -------------- | -------------- | -------------------------------------------- |
| 完成率         | `>80%`         | （成功生成次数 / API 调用总数）             |
| 分享率         | `>30%`         | （带下载的导出 / 生成总数）                 |
| Tavern 下载    | `>50%`         | （Tavern 卡格式下载 / 全部下载）            |
| 铸造耗时       | &lt;45 秒      | （平均提取时间）                            |
| 回访率         | &gt;10%        | （"再铸造一次"点击 / 总访问）               |

### 病毒式传播指标

- 社交媒体分享（Twitter、Reddit、Discord）
- 提及 Idiomark-Fun 的"roast me"帖子
- Silly Tavern 社区的采用
- 仓库的 GitHub stars

---

## 未来路线图

### V0.X（迭代改进）

**短期**（上线后）：

- 对 roast 文案做 A/B 测试以提升质量
- 增加更多 roast 模式（当前：6 种）
- 实现真实的 LLM 调用（替换 mock）
- 修复用户反馈的视觉缺陷
- 增加内嵌元数据的 PNG 导出
- 优化移动端体验

### V1（平台功能）

**中期**（V0 证明价值后）：

- 带画像历史的用户账号
- 对比工具（"我的个性 vs 你的个性"）
- 排行榜（最讽刺、最正式等）
- Twitter 来源集成
- Reddit 来源集成
- 实时提取进度

### V2（生态扩展）

**长期**（生态成熟后）：

- 原生移动应用（iOS/Android）
- 桌面应用（Electron/Tauri）
- 浏览器扩展（从 GitHub 主页一键生成个性画像）
- VS Code 扩展（个性化代码评审）
- Cursor 集成（原生集成，而非复制粘贴）
- Idiomark 协议增强（从使用中学习）

---

## 结语

Idiomark-Fun V0 是一个**最小可行产品**，旨在通过以下方式扫清 Idiomark 的普及障碍：

1. **降低摩擦** - 30 秒体验，无需账号
2. **创造价值** - 多种导出格式带来即时可用性
3. **驱动互动** - 趣味层激发自发的分享
4. **展示技术** - Silly Tavern 集成体现 Idiomark 的威力

通过把**文件置于服务之上**作为优先事项，我们朝着一个 Idiomark 文件可以在工具间自由流动的未来前进，而 V0 则是友好、易用的入口。

**产品就是 Idiomark 文件。我们只是铸币厂。**

---

**文档版本：** 0.1.0
**最后更新：** 2026-02-14
**作者：** Idiomark 贡献者
**许可证：** BUSL 1.1
