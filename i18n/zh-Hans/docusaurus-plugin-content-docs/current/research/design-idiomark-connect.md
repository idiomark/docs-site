# Idiomark Connect 设计文档

**日期：** 2026-02-12
**状态：** 愿景 / 设计探索
**作者：** Idiomark 团队

## 摘要

Idiomark Connect 是一个"个性同步"协议 - 你的数字个性只需更新一次，即可传播到所有地方。可以把它理解为"个性的 OAuth" - 基础设施级的技术，成为 AI 如何表示并可移植地管理个性画像的标准。

## 问题

### 对开发者而言
- 你在多个平台部署了 10 个智能体
- 每个都需要个性配置
- 你希望品牌声音只更新一次，就传播到所有地方

### 对人类而言
- 你的个性在演变
- 你的知识在更新
- 你的偏好在变化
- 为什么要手动更新 50 个不同的 AI 服务？

## 解决方案

```
┌─────────────────────────────────────────────────────────────────────┐
│                     BEFORE                                         │
├─────────────────────────────────────────────────────────────────────┤
│  ChatGPT Settings  →  Cursor Settings  →  Midjourney               │
│  (your style)       (your style)         (your style)              │
│      │                  │                    │                     │
│      └─── separate configs, manual updates everywhere ─────────────┘
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     WITH Idiomark                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                             │
│    Your .idiomark file ──┬──► ChatGPT (via plugin)                      │
│       ↑             ├──► Cursor (via extension)                     │
│       │             ├──► Midjourney (via API)                       │
│       │             └──► Your custom agent                          │
│       │
│    Update once, all connected services reflect the change           │
└─────────────────────────────────────────────────────────────────────┘
```

## 产品架构

### 三层结构

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LAYER 3: APPLICATION                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ChatGPT   │  │Cursor    │  │Games     │  │Your Apps │          │
│  │Plugin    │  │Extension │  │NPCs      │  │Agents    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
└───────┼────────────┼────────────┼────────────┼──────────────────┘
        │            │            │            │
┌───────┴────────────┴────────────┴────────────┴──────────────────┐
│                    LAYER 2: Idiomark CONNECT                         │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │ Idiomark Registry  │  │ Idiomark Sync       │  │ Idiomark SDKs        │   │
│  │ (host/sharing)│  │ (live updates) │  │ (easy integrate) │   │
│  └────────────────┘  └────────────────┘  └─────────────────┘   │
└───────┬────────────────────────────────────┬───────────────────┘
        │                                    │
┌───────┴────────────┐          ┌────────────┴───────────────────┐
│   LAYER 1: Idiomark     │          │   YOUR .idiomark FILE               │
│   Protocol (OSS)    │          │   (stored where you want)      │
│  - Extraction       │          │   - Local                       │
│  - Validation       │          │   - Private cloud               │
│  - File format     │          │   - Encrypted                   │
└─────────────────────┘          └─────────────────────────────────┘
```

### 核心组件

**1. Idiomark Registry**（"个性的 GitHub"）
- 公开或私有托管 .idiomark 文件
- 版本历史（personality_v1、personality_v2……）
- 可发现性（搜索、浏览、分类）
- 个性更新时通过 webhook 通知已连接的应用

**2. Idiomark Sync**（"个性的 Dropbox"）
- 你更新 .idiomark 时实时推送到所有已连接的应用
- 可选 - 核心协议不强制要求
- 简单 API：`POST /sync` → 所有订阅者收到更新

**3. Idiomark Connect SDK**
- 任何应用 5 分钟完成集成
- JavaScript、Python、Go、Rust
- 挂钩流行的 AI 框架（LangChain、Vercel AI SDK 等）

## "用我吧，钱在这"功能

### Idiomark Connect - 实时个性同步

**之前：**
```
1. Find 5 different repos
2. Update 5 different prompts
3. Redeploy 5 different services
4. Pray nothing breaks
```

**之后：**
```
1. Update your .idiomark file
2. Push to Idiomark Registry
3. All agents auto-update via webhook
4. Done
```

### 开发者集成（5 分钟）

```javascript
// Your AI agent
import { IdiomarkConnect } from '@idiomark/sdk'

const idiomark = new IdiomarkConnect({
  url: 'https://idiomark.io/u/your-brand.idiomark',
  onUpdate: (newPersonality) => {
    // Auto-update your prompt
    systemPrompt = generatePrompt(newPersonality)
  }
})
```

## 社交层 - Idiomark Social（免费，病毒式增长引擎）

社交功能是驱动采用的免费层。

### 圈子与权限

```
Your Idiomark File
├── 🌐 Public (anyone can see basics)
├── 👥 Friends (gift ideas, interests)
├── 👨‍👩‍👧 Family (deep preferences, life events)
├── 💼 Professional (work style, collaboration preferences)
└── 🔒 Private (only you - full personality)
```

### 用例

**送礼**
- 基于朋友不断演变的偏好，了解他们真正想要什么
- 避免与其价值观不符的礼物
- 了解他们当前的兴趣（而非三年前的）

**人生事件登记**
- 与你的生活方式和价值观匹配的婴儿用品登记单
- 不落俗套的婚礼登记单
- 面向真实职业目标的毕业登记单

**活动策划**
- 策划符合对方格调的生日派对
- 一起旅行而无需问一百个问题
- 项目启动前的协作准备

## 变现策略

**路线：** Elon 式 - 做有用的东西，直接收费。不做广告。不卖数据。

| 层级 | 价格 | 功能 |
|------|-------|----------|
| **Free** | $0 | 手动 .idiomark 文件，仅 CLI，社交功能 |
| **Connect** | $20/月 | 同步、webhook、注册表、版本管理 |
| **Teams** | $99/月 | 多画像、分析、团队协作 |
| **Enterprise** | 定制 | SSO、SLA、自托管选项 |

## 目标市场

### 首要：开发者
- 智能体构建者
- 游戏开发者（NPC 个性）
- AI 应用开发者
- 管理 AI 形象的品牌团队

### 次要：作者与创作者
- 构建一致角色声音的小说作者
- 设计 NPC 的游戏开发者
- 管理品牌声音的内容创作者

### 第三层：社交用户
- 想要贴心送礼的人
- 活动策划者
- 在乎个性化的人

## 技术要求

### 针对 Idiomark（已存在）
- ✅ 文件格式（.idiomark）
- ✅ 从社交媒体提取
- ✅ 校验
- ✅ Adapter 框架

### 针对 Idiomark Connect（待构建）
- Registry 服务（托管、版本管理）
- Sync 服务（webhook、实时更新）
- SDK（JS、Python、Go、Rust）
- 身份验证与权限

### 针对 Idiomark Social（待构建）
- 社交图谱（圈子、权限）
- 发现功能（搜索、浏览）
- Registry 集成（礼物、活动）

## 成功指标

- 开发者采用（SDK 安装量）
- 野外 .idiomark 文件数量（registry 计数）
- 已连接的应用（集成数）
- 社交互动（圈子、分享）
- 营收（Connect 订阅）

## 下一步

1. **MVP**：Registry + 基础同步 + JS SDK
2. **集成**：2-3 个旗舰应用（Cursor、ChatGPT 插件、游戏引擎）
3. **社交层**：圈子、权限、礼物建议
4. **企业功能**：SSO、自托管、SLA

## 愿景声明

> "我们正在构建一件比我们存在更久的基础设施 - 一个成为 AI 如何表示与管理个性之标准的协议。如同身份领域的 TCP/IP，Idiomark 将成为所有 AI 应用默认其存在的基础层。"

---

*本文档记录了 Idiomark Connect 的初始愿景与设计探索。实现细节将随项目推进而精化。*
