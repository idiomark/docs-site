# Idiomark 身份验证服务
## 实现规范 - 用于隐私保护身份验证的 ZK 证明系统

**状态：** 已准备好实现
**优先级：** P0（关键基础）
**预计工作量：** 3-4 周
**依赖：** 无（新包）

---

## 1. 概览

### 目的

构建一个隐私保护的身份验证服务，用于：
- 为身份声明生成零知识证明（ZK-SNARKs）
- 执行平台认证（Steam、Xbox、Epic 等）
- 存储带置信度评分的验证元数据
- 为其他服务提供声明验证 API

### 为什么重要

- **信任层**：用户必须在不泄露敏感数据的前提下证明"这是我的 Steam 账号"
- **防冒充**：ZK 证明可阻止虚假账号与机器人
- **隐私优先**：在不透露底层信息的情况下证明命题
- **平台合作**：游戏平台需要验证才能集成 Idiomark 声明

---

## 2. 系统架构

### 组件图

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         IDENTITY VERIFICATION SERVICE                 │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  VERIFICATION ENGINE                          │       │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ ZK PROOFS   │  │ OPTIMISTIC    │  │ PROVING      │  │      │
│  │  │ (Privacy)   │  │ (Research)  │  │              │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PROOF STORAGE                          │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Encrypted at Rest  │  │ In-Memory     │  │      │
│  │  │              │  │              │  │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  CLAIM VALIDATION                    │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Input      │  │ Storage     │  │              │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
│  ┌──────────────────────────────────────────────────────────────────────┐      │
│  │                  PLATFORM ATTESTATION                │       │
│  │  ┌──────────────────────────────────────────────────────────────┐      │
│  │  │ Steam API  │  │ Xbox API    │  │ Epic API     │  │ Future   │  │      │
│  │  └──────────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                           │       │
└─────────────────────────────────────────────────────────────────────────────────┘
```

---

## 3. 核心组件

### 3.1 ZK 证明引擎

**目的：** 在不泄露底层数据的前提下生成零知识证明

```typescript
interface ZKProofEngine {
  // Generate ZK-SNARK for identity claim
  generateProof(claim: IdentityClaim): Promise<IdentityProof>

  // Verify proof structure
  verifyProof(proof: IdentityProof): Promise<boolean>

  // Get proving circuit parameters
  getProvingCircuit(claimType: string): CircuitConfig
}

interface CircuitConfig {
  circuitType: 'groth16' | 'plonk' | 'babyjub'
  proverAddress: string
}
```

**关键决策：**
| 决策 | 选项 | 理由 |
|------|------|------|
| **ZK 电路类型** | Groth16 | 成熟、经过实战检验、证明高效 |
| **证明后端** | 初期保持独立 | 后续可改用证明服务 |
| **可信设置** | 初期使用仪式服务 | 随时间迁移到自证明 |

### 3.2 声明存储

**目的：** 存储与检索带元数据的身份声明

```typescript
interface ClaimStorage {
  // Store claim with generated ZK proof
  storeClaim(claim: IdentityClaim): Promise<string>

  // Retrieve claims for user/profile
  getClaims(userId: string, filter?: ClaimFilter): Promise<IdentityClaim[]>

  // Revoke claim (emergency)
  revokeClaim(claimId: string): Promise<void>

  // Search claims across users/platforms
  searchClaims(query: string): Promise<IdentityClaim[]>
}
```

**存储选项：**
- PostgreSQL（生产环境） - 关系查询、ACID 事务
- Redis（缓存层） - 热数据、会话状态
- S3（对象存储） - 大型证明文件

### 3.3 平台认证

**目的：** 通过官方平台 API 验证身份声明

```typescript
interface PlatformAttestation {
  // Verify Steam ID
  verifySteamClaim(steamId: string): Promise<VerificationMetadata>

  // Verify Xbox gamertag
  verifyXboxClaim(xboxId: string): Promise<VerificationMetadata>

  // Verify PlayStation trophies (unofficial)
  verifyPlayStationClaim(psnId: string): Promise<VerificationMetadata>

  // Verify Epic Games account
  verifyEpicClaim(epicId: string): Promise<VerificationMetadata>
}
```

**实现优先级：**
1. **Steam** - OAuth + Web API（文档最全）
2. **Xbox** - OAuth + Xbox Live API
3. **Epic Games** - OAuth（4 亿用户的切入点！）
4. **PlayStation** - 社区 API + 成就追踪

---

## 4. API 规范

### 4.1 REST 端点

```
POST   /verify
Body: {
  "claim": {
    "type": "gaming",
    "platform": "steam",
    "identifier": "765611980123456"
  }
}
Response: {
  "proof_id": "proof_abc123",
  "verification_metadata": {
    "verified": true,
    "method": "oauth",
    "verified_at": "2026-02-11T12:00:00Z",
    "confidence": 0.95,
    "verifier": "steam-api"
  },
  "proof": {
    "type": "zk_snark",
    "value": "base64encodedproof...",
    "created_at": "2026-02-11T12:00:00Z"
  }
}

POST   /claims/{claimId}/revoke
Response: { success: true }

GET   /claims?userId={userId}&platform={platform}&verified={boolean}
Response: {
  "claims": [...],
  "page": 1,
  "total_pages": 10
}
```

### 4.2 数据模型

```typescript
// Extended Idiomark File with identity layer
interface ExtendedIdiomarkFile {
  // ...existing fields...

  // Identity Layer
  identity_claims: IdentityClaim[]

  // Verification metadata
  verification?: {
    self_verified: boolean
    platform_verified: Record<string, VerificationMetadata>
    proof_cache: Map<string, IdentityProof>
  }
}

// New claim structure
interface IdentityClaim {
  id: string                    // Unique claim ID
  type: ClaimType            // gaming | social | professional | creative
  platform: string              // steam | xbox | playstation | etc.
  identifier: string            // Platform-specific ID
  verified?: boolean           // Has this been verified?
  proof?: IdentityProof         // Cryptographic proof
  created_at: string           // ISO timestamp
  confidence: number            // 0.0 - 1.0
  metadata?: VerificationMetadata  // Verification details
}
```

---

## 5. 实现路线图

### 第 1-2 周：基础

| 任务 | 状态 | 交付物 |
|------|------|--------|
| **ZK 证明引擎** | ⏳ TODO | 证明生成电路、Groth16 集成 |
| **声明存储 API** | ⏳ TODO | CRUD 操作、缓存层 |
| **平台认证** | ⏳ TODO | Steam OAuth 客户端、Xbox 客户端 |
| **核心类型包** | ⏳ TODO | 定义全部接口 |

**第 3-4 周：MVP 服务**

| 任务 | 状态 | 交付物 |
|------|------|--------|
| **ZK 证明服务** | 🔨 进行中 | 基础证明生成、存储后端 |
| **声明存储 API** | 🚧 TODO | 基于 PostgreSQL 的 REST 端点 |
| **Steam 认证** | 🚧 TODO | OAuth 流程、档案导入 |
| **API 服务器框架** | 🚧 TODO | Express 搭建、中间件 |

**第 5-6 周：集成**

| 任务 | 状态 | 交付物 |
|------|------|--------|
| **Xbox 认证** | 🚧 TODO | OAuth 客户端 |
| **Epic Games 认证** | 🚧 TODO | OAuth 客户端 |
| **PlayStation 支持** | 🚧 TODO | 社区 API 集成 |

**第 7-8 周：测试与上线**

| 任务 | 状态 | 交付物 |
|------|------|--------|
| **安全审计** | ⏳ TODO | 第三方评审 |
| **私密测试** | 🚧 TODO | 100 名用户，基础设施就绪 |
| **文档** | ⏳ TODO | API 文档、集成指南 |

---

## 6. 技术要求

### 6.1 ZK 证明要求

| 要求 | 规范 |
|------|------|
| **隐私** | 零知识证明 - 不透露底层数据的任何信息 |
| **可靠性** | 证明必须在密码学上安全且不可伪造 |
| **效率** | 每条声明的证明生成 < 2 秒 |
| **递归** | 支持证明验证与更新 |

### 6.2 API 性能

| 指标 | 目标 |
|------|------|
| **延迟** | < 100ms（p95） |
| **吞吐量** | 1000+ 次验证/秒 |
| **可用性** | 99.9% |
| **错误率** | < 0.1% |

---

## 7. 安全考量

### 7.1 威胁模型

| 威胁 | 缓解措施 |
|------|----------|
| **证明伪造** | ZK 参数防止篡改 |
| **声明填充攻击** | 按用户/平台的速率限制 |
| **重放攻击** | 证明上附加 nonce + 时间戳 |
| **社会工程** | 渐进式置信度评分，要求佐证 |

### 7.2 合规

| 要求 | 实现 |
|------|------|
| **GDPR** | 用户同意、删除权、数据导出 |
| **KYC** | 平台认证前的年龄验证 |
| **SOC 2** | 年度安全审计、渗透测试 |

---

## 8. 成功标准

### 8.1 功能性

- [ ] 为测试声明生成有效的 ZK-SNARK 证明
- [ ] 存储带验证元数据的声明
- [ ] 通过 API 验证 Steam 身份
- [ ] 通过 API 验证 Xbox 身份
- [ ] 在 2 秒内完成证明验证

### 8.2 质量

- [ ] 所有证明通过密码学验证
- [ ] 验证置信度分数准确（±5%）
- [ ] 平台认证结果与预期一致
- [ ] 零误报率 < 0.01%

---

**后续步骤：**
1. 实现 ZK 证明引擎（使用 snarkjs 或类似工具）
2. 基于 PostgreSQL 构建声明存储 API
3. 创建 Steam 认证客户端
4. 搭建带中间件的 Express 服务器

**预计完成：** 第 6-7 周

---

*撰写：Claude (Anthropic)*
*用途：Idiomark 通用身份实现*
*状态：已准备好开发*
