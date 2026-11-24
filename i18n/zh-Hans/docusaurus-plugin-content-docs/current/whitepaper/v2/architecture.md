# Idiomark v2.0 架构

**状态**：愿景 | **版本**：2.0.0 | **日期**：2026 年 2 月

---

## 通用组件概览

Idiomark v2.0 愿景在现有架构之上扩展出面向无限平台支持的**通用包**：

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Universal)                 │
│  • Extended extraction, validation, generation   │
│  • V1 Core + V2 Experimental dimensions        │
│  • Universal adapter framework for community      │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/adapters (∞)              │
│  • 60+ stable adapters (current)            │
│  • Community framework for infinite expansion      │
│  • Any platform with API or public content       │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/cli (Universal)            │
│  • Cross-platform extraction                  │
│  • Universal personality capture             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Universal)           │
│  • Demo and universal results page                 │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/storage (New)               │
│  • Multi-provider cloud storage                     │
│  • Encrypted Idiomark vault                             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                @idiomark/sync (New)                  │
│  • Real-time synchronization across devices        │
└─────────────────────────────────────────────────────┘
```

---

## 扩展数据流

```
User → CLI → Universal Adapters → Raw Content → Universal Analyzer → Idiomark File v2.0
```

### 通用 Adapter 类别（愿景）

| 类别                  | 当前    | 愿景（v2.0）                               |
| --------------------- | ------- | ------------------------------------------ |
| **社交媒体**          | 12+     | ∞（所有平台，现有 + 未来）                 |
| **开发**              | 7+      | ∞（所有开发平台）                          |
| **论坛**              | 6+      | ∞（所有论坛与社区）                        |
| **聊天与消息**        | 5+      | ∞（所有沟通平台）                          |
| **内容平台**          | 12+     | ∞（所有内容创作平台）                      |
| **职业**              | 3+      | ∞（所有职业网络）                          |
| **游戏**              | 7+      | ∞（所有游戏平台）                          |
| **健康与健身**        | 4+      | ∞（所有健康平台）                          |
| **邮件**              | 2+      | ∞（所有邮件服务商）                        |
| **任意平台**          | —       | 面向无限扩展的通用框架                     |

---

## 通用核心职责

| 组件         | V1.0（当前）                                                | V2.0（愿景）                                                          |
| ----------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| **@idiomark/core**     | V1 维度（voice、patterns、domains、values、knowledge）      | V1 + V2 维度（大五人格、语言学标记、认知模式）                        |
| **@idiomark/adapters** | 60 个平台 adapter                                           | 通用框架 + 社区驱动的无限 adapter                                     |
| **@idiomark/cli**      | V1 提取与校验                                               | 通用提取 + v2 维度分析                                                |
| **@idiomark/web**      | V1 演示界面                                                 | 支持所有维度的通用界面                                                |

---

## 社区 Adapter 框架

v2.0 愿景包含**社区驱动的 adapter 注册表**：

```typescript
// Universal Adapter Interface
interface UniversalAdapter {
  register(): Promise<void>;
  fetchContent(user: string): Promise<UniversalContent[]>;
  normalizeContent(raw: any): UniversalNormalizedContent;
}

// Community contributions
interface AdapterRegistry {
  list(): Promise<AdapterMetadata[]>;
  verify(adapter: UniversalAdapter): Promise<boolean>;
  submit(adapter: UniversalAdapter): Promise<void>;
}
```

**→ 任何开发者都可以为任何平台构建并提交 adapter。**

---

## 系统局限（当前 → 愿景）

| 领域                       | 当前（V1.0）           | 愿景（V2.0）                                                        |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| **平台覆盖**               | 60 个 adapter          | 通过社区框架实现 ∞ 个 adapter                                       |
| **个性维度**               | V1 核心（5 个维度）    | V1 + V2 扩展（大五人格、语言学标记、认知模式）                      |
| **语言支持**               | 8 种语言               | 通用（所有语言）                                                    |
| **身份验证**               | 手动 API 密钥          | 通用 OAuth 流程                                                     |
| **存储**                   | 本地文件               | 加密云存储 + 同步                                                   |

---

## 社区贡献架构

```
┌───────────────────────────────────────────────────┐
│              Community Contributors                │
│  • Adapter developers                          │
│  • Platform maintainers                     │
│  • Test suite contributors                  │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│         Adapter Registry & Verification          │
│  • Automated testing                       │
│  • Schema validation                      │
│  • Quality metrics                          │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│            Universal Adapter Repository         │
│  • All verified adapters                    │
│  • Community ratings                        │
│  • Usage statistics                         │
└───────────────────────────────────────────────────┘
```

---

## 数据隐私架构

### 隐私原则（v2.0）

| 原则                       | 实现                                          |
| -------------------------- | --------------------------------------------- |
| **用户同意**               | 每个平台都需明确选择加入                      |
| **数据最小化**             | 只收集必要的个性数据                          |
| **删除权**                 | 用户可从云存储中删除 Idiomark 文件            |
| **不存原始数据**           | 原始平台数据永不永久存储                      |
| **客户端加密**             | 上传云端前使用 AES-256-GCM 加密               |

### 加密存储流程

```
Local Idiomark File
       ↓
Client-Side Encryption (AES-256-GCM)
       ↓
Encrypted Upload to @idiomark/storage
       ↓
Decryption on Device
       ↓
Universal Usage
```

---

## 下一代 AI 集成

面向任何 AI 系统的通用个性注入：

```typescript
// Works with any AI provider
const providers = ["openai", "anthropic", "google", "meta", "cohere", "xai"];

for (const provider of providers) {
  const response = await provider.generate({
    prompt: userQuery,
    personality: universalIdiomark, // Same Idiomark file works everywhere
    dimensions: ["v1", "v2"], // Include all personality dimensions
    model: "latest",
  });

  console.log(`${provider}:`, response.content);
}
```

---

## 性能目标（v2.0 愿景）

| 指标                 | V1.0         | V2.0 目标                     |
| -------------------- | ------------ | ----------------------------- |
| **提取耗时**         | `<30s`       | `<60s`（含 v2 维度）          |
| **文件大小**         | `~50KB`      | `~100KB`（含 v2 维度）        |
| **Adapter 覆盖**     | 60 个平台    | 通过社区实现 ∞ 个平台         |
| **语言支持**         | 8 种语言     | 通用（所有语言）              |

---

**Copyright © 2026 Idiomark Contributors**

**许可证**：MIT
