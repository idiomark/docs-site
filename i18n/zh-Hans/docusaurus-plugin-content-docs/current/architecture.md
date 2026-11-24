# Idiomark - 架构文档

深入了解 Idiomark 的系统架构、数据流与设计决策。

---

## 目录

1. [系统架构](#system-architecture)
2. [组件设计](#component-design)
3. [数据流](#data-flows)
4. [安全模型](#security-model)
5. [可扩展性考量](#scalability-considerations)
6. [设计决策](#design-decisions)

---

## 数据流概览

Idiomark 通过结构化的流水线处理用户数据，将来自各个平台的原始内容转换为可直接供 AI 使用的个性档案。

```mermaid
---
title: Idiomark Data Flow
---
flowchart LR
    subgraph Sources["Data Sources"]
        direction TB
        A1["Twitter/X"]
        A2["GitHub"]
        A3["Reddit"]
        A4["Discord"]
        A5["Bluesky"]
    end

    subgraph Adapters["Platform Adapters"]
        direction TB
        B1["Twitter Adapter"]
        B2["GitHub Adapter"]
        B3["Reddit Adapter"]
        B4["Discord Adapter"]
        B5["Bluesky Adapter"]
    end

    subgraph Core["Idiomark Core"]
        direction TB
        C1["Extractor"]
        C2["Analyzer"]
        C3["Generator"]
    end

    subgraph Output["Output"]
        direction TB
        D1["Idiomark File"]
        E1["Inference Engine"]
        F1["AI Response"]
    end

    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B4
    A5 --> B5

    B1 & B2 & B3 & B4 & B5 --> C1

    C1 --> C2
    C2 --> C3
    C3 --> D1

    D1 --> E1
    E1 --> F1

    style Sources fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    style Adapters fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Core fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style Output fill:#fce4ec,stroke:#880e4f,stroke-width:2px
```

### 关键阶段

| 阶段 | 描述 |
|-------|-------------|
| **数据源** | 来自社交平台、代码仓库、论坛和即时通讯应用的用户内容 |
| **适配器** | 平台专用连接器，将数据规范化为统一格式 |
| **提取器** | 处理原始内容，提取相关个性信号 |
| **分析器** | 执行 NLP 分析、模式检测与特质识别 |
| **生成器** | 生成包含经过验证的个性档案的结构化 Idiomark 文件 |
| **推理引擎** | 加载 Idiomark 文件并生成具备上下文感知能力的 AI 回复 |

---

## 系统架构 {#system-architecture}

### 高层概览

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              Applications                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Web App    │  │   iOS App    │  │ Android App  │  │    CLI       │  │
│  │   (Next.js)  │  │   (Swift)    │  │  (Kotlin)    │  │   (Node.js)  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
└─────────┼─────────────────┼─────────────────┼─────────────────┼────────────┘
          │                 │                 │                 │
          └─────────────────┴─────────────────┴─────────────────┘
                                    │
          ┌───────────────────────────────────────────────────┐
          │              Idiomark Layer (Monorepo)        │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │  Core   │  │Storage  │  │  Sync   │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │Adapters │  │Identity │  │  Teams  │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │ Mobile  │  │Version  │  │ Browser │  │ ... │  │
          │  │  SDKs   │  │ History │  │Extension│  │     │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          └──────────────────────────┬────────────────────────────┘
                                     │
          ┌──────────────────────────┴────────────────────────────┐
          │                   External Services                     │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐   │
          │  │   AWS   │  │Cloudflare│  │  OpenAI  │  │ ... │   │
          │  │   S3    │  │    R2    │  │  Anthropic│ │     │   │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘   │
          └──────────────────────────────────────────────────────┘
```

### 包依赖关系

```
@idiomark/core
  └── (no internal dependencies)

@idiomark/adapters
  └── @idiomark/core

@idiomark/storage
  ├── @idiomark/core
  ├── @aws-sdk/client-s3
  └── @cloudflare/workers-types

@idiomark/sync
  ├── @idiomark/storage
  └── ws (WebSocket)

@idiomark/identity
  └── @idiomark/core
  ├── tweetnacl (crypto)
  ├── @noble/curves (crypto)
  └── uuid

@idiomark/teams
  ├── @idiomark/core
  ├── @idiomark/storage
  └── zod (validation)

@idiomark/mobile-sdk-ios
  ├── @idiomark/storage
  ├── @idiomark/sync
  └── @idiomark/inference

@idiomark/mobile-sdk-android
  ├── @idiomark/storage
  ├── @idiomark/sync
  ├── @idiomark/inference
  └── okhttp3 (networking)
```

---

## 组件设计 {#component-design}

### 1. Core（@idiomark/core）

**用途**：Idiomark 文件的提取、验证与生成。

**核心类**：

```typescript
IdiomarkExtractor     // 从内容中提取个性
IdiomarkGenerator     // 根据个性生成 Idiomark 文件
IdiomarkValidator     // 验证 Idiomark 文件结构
IdiomarkReader        // 消费个性以进行推理
```

**设计原则**：
- 数据转换采用纯函数式编程
- 不可变数据结构
- 使用 Zod 进行运行时验证
- 采用适配器模式以支持扩展

### 2. Storage（@idiomark/storage）

**用途**：支持多提供商的云存储，带缓存与加密。

**架构**：

```
┌──────────────────────────────────────────────┐
│              IdiomarkStorage (Manager)             │
│  ┌─────────────────────────────────────────┐  │
│  │     AbstractStorageAdapter (Base)      │  │
│  │  - Event emission                       │  │
│  │  - Retry logic with exponential backoff  │  │
│  │  - In-memory caching with TTL            │  │
│  │  - Rate limiting                         │  │
│  └─────────────────────────────────────────┘  │
│                     │                        │
│  ┌──────────────┐   ┌──────────────┐        │
│  │ S3Adapter    │   │ R2Adapter    │   ...   │
│  └──────────────┘   └──────────────┘        │
└──────────────────────────────────────────────┘
```

**设计模式**：
- **适配器模式**：抽象基类 + 各提供商的具体实现
- **策略模式**：不同的存储策略（cache-first、write-through）
- **观察者模式**：通过事件发射支持生命周期钩子

### 3. Sync（@idiomark/sync）

**用途**：基于 WebSocket 的实时同步。

**架构**：

```
┌─────────────────────────────────────────────────────┐
│                    Sync Server                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Server (ws library)          │  │
│  │  - Connection manager                        │  │
│  │  - JWT authentication                        │  │
│  │  - Broadcast engine                           │  │
│  │  - Heartbeat monitor                         │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐                │
│  │ Channel:     │  │ Channel:     │                │
│  │ idiomark:{fileId}  │  │ user:{userId} │                │
│  └──────────────┘  └──────────────┘                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    Sync Client                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Client                         │  │
│  │  - Auto-reconnection                          │  │
│  │  - Offline event queue                       │  │
│  │  - Message routing                            │  │
│  │  - Subscription management                   │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │        Offline Queue                         │   │
│  │  - Stores events when disconnected          │   │
│  │  - Flushes on reconnect                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**设计模式**：
- **发布者-订阅者**：基于 channel 的消息传递
- **命令模式**：以消息类型封装操作
- **状态模式**：连接状态管理

### 4. Identity（@idiomark/identity）

**用途**：基于 ZK 证明的隐私保护身份验证。

**架构**：

```
┌─────────────────────────────────────────────────────┐
│                 Identity Verification                 │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │   Crypto     │  │    Claims   │  │Verifier │  │
│  │  - Keys      │  │  - Issue     │  │- Verify │  │
│  │  - Sign      │  │  - Revoke    │  │- Score  │  │
│  │  - DID       │  │  - Validate  │  │         │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │     Zero-Knowledge Proof System             │   │
│  │  - Ownership proofs                         │   │
│  │  - Timestamp proofs                         │   │
│  │  - Authorship proofs                         │   │
│  │  - Membership proofs                        │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**设计模式**：
- **构建器模式**：流式构建 claim
- **策略模式**：不同的证明类型
- **工厂模式**：密钥与 claim 生成

### 5. Teams（@idiomark/teams）

**用途**：基于 RBAC 的团队协作。

**架构**：

```
┌─────────────────────────────────────────────────────┐
│                   Team Collaboration                   │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │ TeamManager  │  │MemberManager │  │Resource │  │
│  │ - CRUD       │  │ - Add/Remove  │  │Manager │  │
│  │ - Stats      │  │ - Roles      │  │- Share  │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Permission Checker (RBAC)           │   │
│  │  - Role-based access control                │   │
│  │  - Resource ownership checks                │   │
│  │  - Permission conditions                    │   │
│  └─────────────────────────────────────────────┘   │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Invitation Manager                   │   │
│  │  - Token-based invites                     │   │
│  │  - Email delivery                          │   │
│  │  - Expiration handling                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**设计模式**：
- **ACL 模式**：带角色继承的访问控制列表
- **规格模式**：权限条件
- **仓储模式**：数据访问抽象

### 6. 移动端 SDK

#### iOS SDK

```
┌─────────────────────────────────────────────┐
│              IdiomarkSDK (Swift)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - @Published properties                │  │
│  │  - ObservableObject protocol           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Swift Concurrency               │  │
│  │  - async/await                         │  │
│  │  - Actor pattern                        │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

#### Android SDK

```
┌─────────────────────────────────────────────┐
│             IdiomarkSDK (Kotlin)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - StateFlow                            │  │
│  │  - Coroutines                           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Android Architecture           │  │
│  │  - Singleton object                    │  │
│  │  - Lazy initialization                  │  │
│  │  - OkHttp networking                   │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## 数据流 {#data-flows}

### 流程 1：个性提取

```
User Content (Tweets, Posts, Code)
        ↓
┌─────────────────────────────────────────────────┐
│              Platform Adapters                  │
│  - TwitterAdapter                            │
│  - GitHubAdapter                             │
│  - RedditAdapter                             │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│               IdiomarkAnalyzer                     │
│  - NLP processing                            │
│  - Pattern extraction                        │
│  - Domain detection                          │
│  - Value analysis                            │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkGenerator                     │
│  - Structure validation                      │
│  - File creation                            │
│  - Signature generation                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌─────┴─────┐
        │ Idiomark File │
        └─────────┘
```

### 流程 2：云存储

```
┌─────────────────────────────────────────────────┐
│               Application                      │
│  - Web, iOS, Android, CLI                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkStorage                        │
│  - Encryption (AES-256-GCM)                   │
│  - Compression                               │
│  - ETag calculation                          │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌───────┴────────┐
        │ Storage Adapter │
        │  (S3, R2, FS)  │
        └────────────────┘
               │
               ↓
        ┌─────────────────┐
        │  Cloud Storage   │
        │  (S3, R2, etc.) │
        └─────────────────┘
```

### 流程 3：实时同步

```
┌──────────────────────┐         ┌──────────────────────┐
│    Client A          │         │    Client B          │
│  ┌────────────────┐  │         │  ┌────────────────┐  │
│  │  Local Storage │  │         │  │  Local Storage │  │
│  └───────┬────────┘  │         │  └───────┬────────┘  │
└────────┼───────────┘         └────────┼───────────┘
         │                             │
         └──────────┬──────────────────┘
                    │ WebSocket
                    ↓
         ┌──────────────────────┐
         │   Sync Server        │
         │  - Broadcast engine  │
         │  - Presence tracker │
         └──────────────────────┘
```

### 流程 4：身份验证

```
┌──────────────────────┐
│      User            │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Generate Keys       │
│  - ed25519 keypair  │
│  - DID generation   │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Issue Claim         │
│  - Platform link     │
│  - ZK proof         │
│  - Signature        │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Verify Claim        │
│  - Proof validation │
│  - Signature check  │
│  - Trust scoring    │
└──────────────────────┘
```

---

## 安全模型 {#security-model}

### 加密策略

1. **客户端加密**
   - 文件在上传前完成加密
   - AES-256-GCM 加密
   - 密钥安全存储（Keychain/Keystore）

2. **零知识证明**
   - 在不泄露私有数据的前提下证明所有权
   - 使用 zk-SNARKs 生成紧凑证明
   - 验证合约部署在链上

3. **认证**
   - 基于 JWT 的 API 认证
   - token 轮换与刷新
   - 支持多因素认证

### 数据隐私 {#data-privacy}

| 数据类型 | 存储 | 加密 | 访问 |
|-----------|---------|------------|--------|
| Idiomark 文件 | 静态加密 | AES-256-GCM | 所有者 + 共享用户 |
| 身份密钥 | 加密 | 硬件级保护 | 仅所有者 |
| 同步 token | 临时 | 传输中 TLS | 已认证用户 |
| 审计日志 | 加密 | AES-256 | 团队管理员 |

---

## 可扩展性考量 {#scalability-considerations}

### 存储扩展

- **S3/R2**：为无限水平扩展而设计
- **CDN 缓存**：公开文件在边缘节点缓存
- **ETag 缓存**：减少不必要的传输
- **分页**：所有列表操作均支持分页

### 同步扩展

- **连接池**：WebSocket 服务器支持水平扩展
- **Channel 分片**：只向 channel 子集广播
- **消息队列**：离线队列保证可靠性
- **心跳**：通过 ping-pong 保活

### API 速率限制

| 层级 | 请求/分钟 | 并发 | 突发 |
|------|-------------|-----------|-------|
| Free | 60 | 5 | 10 |
| Pro | 600 | 50 | 100 |
| Enterprise | 6000 | 500 | 1000 |

---

## 设计决策 {#design-decisions}

### 为什么选择 Monorepo？

- **共享类型**：所有包使用一致的模型
- **统一测试**：跨包的集成测试
- **简化发布**：所有包统一版本
- **代码共享**：公共工具集中在同一处

### 为什么选择 TypeScript？

- **类型安全**：在编译期捕获错误
- **出色的 IDE 支持**：自动补全、重构
- **易于上手**：大多数开发者都很熟悉
- **跨平台**：可运行在 Node.js、浏览器和移动端

### 为什么拆分成多个包？

- **Tree Shaking**：只导入需要的部分
- **独立发布**：各包可独立版本化
- **清晰边界**：每个包只承担单一职责
- **灵活性**：按需自由组合

### 为什么要移动端 SDK？

- **原生性能**：优于 WebView 方案
- **离线支持**：本地缓存与同步
- **推送通知**：实时更新
- **平台特性**：原生 UI 组件

---

## 性能优化 {#performance-optimization}

### 提取优化

- **分块处理**：大内容拆分为多个 chunk
- **并行处理**：多个数据源并发处理
- **缓存**：复用之前的提取结果
- **增量更新**：只更新发生变化的内容

### 存储优化

- **压缩**：上传前进行 Gzip 压缩
- **批量操作**：合并多个操作
- **懒加载**：只加载需要的部分
- **索引**：按 ID、标签、metadata 快速查找

### 同步优化

- **增量同步**：只同步变化的数据
- **压缩**：WebSocket 消息压缩
- **连接池**：复用连接
- **智能重连**：指数退避

---

**架构文档完**
