# Idiomark 安全文档

**版本**：1.0.0 | **最后更新**：2026-02-10

本文档概述 Idiomark 的安全考量、最佳实践与实施指南。

---

## 目录

1. [概述](#overview)
2. [数据隐私](#data-privacy)
3. [OAuth 安全](#oauth-security)
4. [文件安全](#file-security)
5. [API 安全](#api-security)
6. [隐私最佳实践](#privacy-best-practices)
7. [安全审计清单](#security-audit-checklist)
8. [漏洞报告](#vulnerability-reporting)

---

## 概述 {#overview}

Idiomark 采用**隐私优先**的架构设计。该协议在提取、分析与推理的整个生命周期中，优先考虑用户控制、数据最小化与透明的数据处理。

### 安全原则

1. **用户控制**：用户拥有自己的数据和个性档案
2. **数据最小化**：仅收集和处理必要的数据
3. **透明性**：所有数据收集与处理均予以披露
4. **无永久原始存储**：平台数据仅被处理，不被归档
5. **默认安全**：所有实现均遵循安全最佳实践

---

## 数据隐私 {#data-privacy}

### 收集哪些数据

Idiomark 从公开或用户自有的平台内容中收集**派生的个性数据**。该协议不会永久存储原始平台内容。

| 数据类型 | 来源 | 存储时长 | 保留策略 |
|-----------|--------|------------------|------------------|
| **公开内容** | Twitter、GitHub、Reddit | 瞬态（立即处理） | 不保留 |
| **用户元数据** | 平台 API | 仅会话期 | 完成后清除 |
| **OAuth Token** | 平台授权 | 仅安全存储 | 可撤销 |
| **Idiomark 文件** | 生成的分析结果 | 用户控制 | 用户管理 |

### 数据分类

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA CLASSIFICATION                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  PUBLIC DATA         ← Tweets, issues, comments (public)    │
│       ↓                                                    │
│  DERIVED DATA        ← Personality metrics (aggregated)     │
│       ↓                                                    │
│  SENSITIVE DATA      ← OAuth tokens, credentials (protected)│
│       ↓                                                    │
│  PERSONAL DATA       ← User identity, preferences (private) │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### 数据存储准则

#### 原始平台数据

**不得**永久存储。来自平台的原始内容（推文、issue、评论）应当：

1. 在内存中获取并处理
2. 立即转换为规范化格式
3. 个性提取完成后即丢弃

```typescript
// BAD: Storing raw platform data
const rawTweets = await fetchTweets()
await db.save('raw_tweets', rawTweets) // ❌ Violates privacy

// GOOD: Process and discard
const rawTweets = await fetchTweets()
const normalized = rawTweets.map(t => normalize(t))
const personality = await analyze(normalized)
// rawTweets is garbage collected ✅
```

#### Idiomark 文件存储

Idiomark 文件包含**派生的个性指标**，而非原始内容。存储 Idiomark 文件时：

1. 使用用户控制的存储（本地文件系统、用户提供的云存储）
2. 为敏感部署实现可选加密
3. 包含元数据时间戳以便追溯

```typescript
// Recommended Idiomark file storage
interface IdiomarkStorage {
  save(file: IdiomarkFile, options: {
    encrypt?: boolean,
    key?: string,
    location: 'local' | 'user-cloud'
  }): Promise<void>
}
```

### 保留策略

| 数据类型 | 保留期限 | 删除机制 |
|-----------|------------------|--------------------|
| 原始平台内容 | 0 秒 | 处理后立即删除 |
| 会话数据 | 24 小时 | 自动会话清理 |
| OAuth Token | 直至撤销 | 用户发起撤销 |
| Idiomark 文件 | 无限期 | 用户控制删除 |
| 任务结果 | 7 天 | 自动清理 |

---

## OAuth 安全 {#oauth-security}

### PKCE 流程（推荐）

在平台支持的所有 OAuth 2.0 流程中，Idiomark 实现**必须**使用 **PKCE（Proof Key for Code Exchange）**。

#### 实现示例

```typescript
// Generate code verifier and challenge
async function generatePKCE() {
  // 1. Create code verifier (cryptographically random)
  const codeVerifier = generateRandomString(43)

  // 2. Create code challenge (SHA-256 hash)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64URLEncode(digest)

  return { codeVerifier, codeChallenge }
}

// Authorization request
const authUrl = `https://platform.com/oauth/authorize?` + new URLSearchParams({
  response_type: 'code',
  client_id: CLIENT_ID,
  redirect_uri: REDIRECT_URI,
  scope: 'tweet.read users.read',
  state: generateState(),
  code_challenge: codeChallenge,
  code_challenge_method: 'S256'
})
```

### Token 处理

#### 安全存储

OAuth token **必须**安全存储：

```typescript
// Environment-based configuration
const oauthConfig = {
  clientId: process.env.PLATFORM_CLIENT_ID,
  clientSecret: process.env.PLATFORM_CLIENT_SECRET, // Server-side only
  redirectUri: process.env.PLATFORM_REDIRECT_URI
}

// Token storage (never expose to client)
interface TokenStorage {
  getToken(userId: string): Promise<string | null>
  setToken(userId: string, token: string): Promise<void>
  deleteToken(userId: string): Promise<void>
}
```

#### Token 生命周期

```typescript
// Token refresh with error handling
async function refreshAccessToken(refreshToken: string) {
  try {
    const response = await fetch(tokenEndpoint, {
      method: 'POST',
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
        client_id: clientId,
        client_secret: clientSecret
      })
    })

    if (!response.ok) {
      // Revoke token on refresh failure
      await revokeToken(refreshToken)
      throw new Error('Token refresh failed')
    }

    return await response.json()
  } catch (error) {
    // Clear local token storage
    await tokenStorage.delete(userId)
    throw error
  }
}
```

### Scope 限制

Idiomark 实现**必须**请求**最小必要 scopes**：

| 平台 | 所需 Scopes | 用途 |
|----------|-----------------|---------|
| Twitter | `tweet.read`、`users.read` | 读取推文和用户资料 |
| GitHub | `read:user`、`repo`（仅状态） | 读取用户资料和仓库元数据 |
| Reddit | `history`、`read` | 读取用户的发帖历史 |

```typescript
// Scope configuration by platform
const SCOPE_LIMITS = {
  twitter: ['tweet.read', 'users.read', 'like.read'],
  github: ['read:user', 'read:org', 'public_repo'],
  reddit: ['history', 'read', 'subscribe']
}

function validateScopes(platform: string, scopes: string[]) {
  const allowed = SCOPE_LIMITS[platform]
  const invalid = scopes.filter(s => !allowed.includes(s))

  if (invalid.length > 0) {
    throw new Error(`Invalid scopes for ${platform}: ${invalid.join(', ')}`)
  }
}
```

### State 参数安全

始终使用安全的、不可预测的 state 参数：

```typescript
// Cryptographically secure state generation
function generateState(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// Store state server-side for verification
interface StateStore {
  set(state: string, timestamp: number): void
  get(state: string): { timestamp: number } | null
  delete(state: string): void
}

// Verify state in callback
async function handleCallback(code: string, state: string, redirectUri: string) {
  const stored = stateStore.get(state)

  if (!stored) {
    throw new Error('Invalid state parameter')
  }

  // Check state age (reject after 10 minutes)
  if (Date.now() - stored.timestamp > 10 * 60 * 1000) {
    stateStore.delete(state)
    throw new Error('State expired')
  }

  stateStore.delete(state)

  // Proceed with token exchange...
}
```

---

## 文件安全 {#file-security}

### Idiomark 文件结构

`.idiomark` 文件格式设计为**自包含**且**安全**的：

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_<uuid>",
  "created": "2026-02-10T00:00:00Z",
  "updated": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Entity Name",
      "type": "human|brand|bot|fictional",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2026-02-10T00:00:00Z",
      "sample_size": 1250,
      "timeframe": {
        "from": "2023-01-01T00:00:00Z",
        "to": "2026-02-10T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": {},
    "patterns": {},
    "domains": [],
    "values": [],
    "knowledge": {}
  },
  "signature": "<hash>"
}
```

### 文件完整性

Idiomark 文件**应当**包含用于完整性校验的签名：

```typescript
// Signature generation
import { createHash } from 'crypto'

function signIdiomarkFile(idiomarkData: IdiomarkFile): string {
  // Exclude signature field from hash
  const { signature, ...dataToSign } = idiomarkData

  // Sort keys for consistent hashing
  const normalized = JSON.stringify(dataToSign, Object.keys(dataToSign).sort())

  // Create SHA-256 hash
  return createHash('sha256').update(normalized).digest('hex')
}

// Signature verification
function verifyIdiomarkFile(idiomarkData: IdiomarkFile): boolean {
  const { signature } = idiomarkData

  if (!signature) {
    return false // Unsigned files are not trusted
  }

  const computed = signIdiomarkFile(idiomarkData)
  return computed === signature
}
```

### 敏感数据处理

Idiomark 文件**不应**包含：

- **原始平台内容**（原样推文、帖子、评论）
- **私密凭据**（API key、token）
- 必要元数据之外的**个人可识别信息**（PII）
- **第三方内容**（实体之外其他用户的内容）

```typescript
// Content sanitization before Idiomark generation
function sanitizeContent(content: NormalizedContent[]): SanitizedContent[] {
  return content.map(item => ({
    id: item.id,
    text: item.text,
    // Remove raw platform data
    timestamp: item.timestamp,
    metrics: item.metrics,
    metadata: {
      language: item.metadata?.language,
      // Remove sensitive metadata
      hashtags: item.metadata?.hashtags,
      mentions: item.metadata?.mentions
    }
  }))
}
```

### 文件加密（可选）

对于敏感部署，Idiomark 文件可以加密：

```typescript
// Optional AES-256-GCM encryption
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto'

async function encryptIdiomarkFile(
  idiomarkData: IdiomarkFile,
  password: string
): Promise<{ data: Buffer; iv: Buffer; salt: Buffer }> {
  const salt = randomBytes(16)
  const iv = randomBytes(16)

  // Derive key from password
  const key = await scrypt(password, salt, 32) as Buffer

  // Encrypt data
  const cipher = createCipheriv('aes-256-gcm', key, iv)
  const plaintext = JSON.stringify(idiomarkData)
  const encrypted = Buffer.concat([
    cipher.update(plaintext, 'utf8'),
    cipher.final()
  ])
  const authTag = cipher.getAuthTag()

  return {
    data: Buffer.concat([encrypted, authTag]),
    iv,
    salt
  }
}
```

---

## API 安全 {#api-security}

### 速率限制

所有平台适配器**必须**遵守平台速率限制：

```typescript
// Twitter rate limiting (300 requests per 3 hours)
interface RateLimiter {
  requests: number
  maxRequests: number
  windowStart: number
  windowDuration: number
}

async function checkRateLimit(limiter: RateLimiter): Promise<void> {
  const now = Date.now()
  const windowElapsed = now - limiter.windowStart

  // Reset window if expired
  if (windowElapsed > limiter.windowDuration) {
    limiter.requests = 0
    limiter.windowStart = now
  }

  // Wait if limit reached
  if (limiter.requests >= limiter.maxRequests) {
    const waitTime = limiter.windowDuration - windowElapsed
    await sleep(waitTime)
    limiter.requests = 0
    limiter.windowStart = Date.now()
  }

  limiter.requests++
}
```

#### 各平台限制

| 平台 | 速率限制 | 实现方式 |
|----------|-----------|----------------|
| Twitter | 300 次 / 3 小时 | 滑动窗口 |
| GitHub | 5000 次 / 小时 | 基于响应头 |
| Reddit | 60 次 / 分钟 | 固定窗口 |

### 输入校验

所有 API 输入**必须**校验：

```typescript
// Platform validation
const SUPPORTED_PLATFORMS = ['twitter', 'github', 'reddit'] as const

function validatePlatforms(platforms: string[]): ValidationResult {
  if (!platforms || platforms.length === 0) {
    return { valid: false, error: 'At least one platform required' }
  }

  const invalid = platforms.filter(p => !SUPPORTED_PLATFORMS.includes(p as any))
  if (invalid.length > 0) {
    return { valid: false, error: `Invalid platforms: ${invalid.join(', ')}` }
  }

  return { valid: true }
}

// Sample size validation
function validateSampleSize(size: number): ValidationResult {
  if (size < 10) return { valid: false, error: 'Minimum 10 items required' }
  if (size > 10000) return { valid: false, error: 'Maximum 10000 items allowed' }
  return { valid: true }
}

// Filename validation
function validateFilename(filename: string): ValidationResult {
  if (!filename || filename.length === 0 || filename.length > 255) {
    return { valid: false, error: 'Filename must be 1-255 characters' }
  }

  // Prevent path traversal
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return { valid: false, error: 'Invalid filename characters' }
  }

  // Prevent executable extensions
  if (/\.(exe|sh|bat|cmd|ps1)$/i.test(filename)) {
    return { valid: false, error: 'Executable files not allowed' }
  }

  return { valid: true }
}
```

### 认证

生产部署应实现 API 认证：

```typescript
// API key authentication middleware
interface APIKey {
  key: string
  userId: string
  rateLimit: number
  scopes: string[]
}

async function authenticateAPI(request: Request): Promise<APIKey | null> {
  const apiKey = request.headers.get('X-API-Key')

  if (!apiKey) {
    return null
  }

  // Lookup key in database
  const key = await db.apiKeys.findUnique({ where: { key: apiKey } })

  if (!key || key.revoked) {
    return null
  }

  // Check rate limit
  const usage = await db.apiUsage.count({
    where: { apiKeyId: key.id, timestamp: { gte: Date.now() - 3600000 } }
  })

  if (usage >= key.rateLimit) {
    throw new Error('Rate limit exceeded')
  }

  return key
}
```

### 错误处理

绝不在错误消息中暴露敏感信息：

```typescript
// BAD: Exposing internal details
return NextResponse.json({
  error: 'Database connection failed: Connection refused at localhost:5432'
}, { status: 500 })

// GOOD: Generic error message
return NextResponse.json({
  error: 'Internal server error',
  code: 'INTERNAL_ERROR'
}, { status: 500 })

// For development, use verbose logging server-side
console.error('Database error:', {
  message: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString()
})
```

---

## 隐私最佳实践 {#privacy-best-practices}

### 用户同意

在数据提取之前**必须**获得明确同意：

```typescript
interface ConsentRecord {
  userId: string
  platforms: string[]
  timestamp: number
  ipAddress: string
  userAgent: string
}

// Consent tracking
async function recordConsent(
  userId: string,
  platforms: string[],
  request: Request
): Promise<void> {
  const consent: ConsentRecord = {
    userId,
    platforms,
    timestamp: Date.now(),
    ipAddress: request.headers.get('x-forwarded-for') || 'unknown',
    userAgent: request.headers.get('user-agent') || 'unknown'
  }

  await db.consents.create({ data: consent })
}

// Consent verification
async function checkConsent(userId: string, platform: string): Promise<boolean> {
  const consent = await db.consents.findFirst({
    where: {
      userId,
      platforms: { has: platform }
    }
  })

  return !!consent
}
```

### 删除权

用户**必须**能够删除自己的数据：

```typescript
// GDPR/CCPA compliance
async function deleteUserData(userId: string): Promise<void> {
  // Delete Idiomark files
  await db.idiomarkFiles.deleteMany({ where: { userId } })

  // Delete consent records
  await db.consents.deleteMany({ where: { userId } })

  // Delete OAuth tokens
  await db.oauthTokens.deleteMany({ where: { userId } })

  // Delete job history
  await db.extractionJobs.deleteMany({ where: { userId } })

  // Log deletion for audit
  await db.auditLog.create({
    data: {
      action: 'DELETE_USER_DATA',
      userId,
      timestamp: Date.now(),
      reason: 'User request'
    }
  })
}
```

### 数据可携带性

用户**必须**能够导出自己的数据：

```typescript
// Data export functionality
async function exportUserData(userId: string): Promise<DataExport> {
  const [idiomarkFiles, consents, jobs] = await Promise.all([
    db.idiomarkFiles.findMany({ where: { userId } }),
    db.consents.findMany({ where: { userId } }),
    db.extractionJobs.findMany({ where: { userId } })
  ])

  return {
    format: 'idiomark-export',
    version: '1.0',
    exportedAt: new Date().toISOString(),
    data: {
      idiomarkFiles,
      consents,
      jobs
    }
  }
}
```

### 隐私保护分析

使用聚合与匿名化：

```typescript
// Anonymized metrics
interface AnonymizedMetrics {
  sampleSize: number
  timeframe: { from: string; to: string }
  platform: string
  // No user identifiers
}

// Differential privacy for metrics
function addNoise(value: number, epsilon: number = 0.1): number {
  // Add Laplace noise for differential privacy
  const scale = 1 / epsilon
  const u = Math.random() - 0.5
  return value + -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u))
}
```

---

## 安全审计清单 {#security-audit-checklist}

### 实现审查

- [ ] 已实现带 PKCE 的 OAuth 2.0
- [ ] state 参数校验
- [ ] Token 存储安全（绝暴露于客户端）
- [ ] 按平台实现速率限制
- [ ] 所有 API 端点的输入校验
- [ ] 输出编码以防止 XSS
- [ ] SQL 注入防护（参数化查询）
- [ ] 状态变更操作的 CSRF 防护

### 数据保护

- [ ] 原始平台数据未被永久存储
- [ ] Idiomark 文件不含原始内容
- [ ] 提取前已获用户同意
- [ ] 已实现删除权
- [ ] 提供数据导出功能
- [ ] 敏感部署可选用加密
- [ ] 安全事件审计日志

### API 安全

- [ ] 生产环境 API key 认证
- [ ] 按 API key 限速
- [ ] 请求大小限制
- [ ] 超时配置
- [ ] 错误消息不暴露内部细节
- [ ] 安全响应头（CORS、CSP 等）
- [ ] 生产环境仅 HTTPS

### 平台适配器

- [ ] 请求最小 scopes
- [ ] 遵守平台速率限制
- [ ] 实现 token 刷新
- [ ] API 失败的错误处理
- [ ] 大数据集的分页支持
- [ ] 网络请求超时处理

### 合规

- [ ] GDPR 合规（欧盟用户）
- [ ] CCPA 合规（加州用户）
- [ ] 已发布隐私政策
- [ ] 已发布服务条款
- [ ] Cookie 政策（如适用）
- [ ] 可提供数据处理协议

---

## 漏洞报告 {#vulnerability-reporting}

### 负责任披露

如果您发现安全漏洞，请负责任地报告。

### 报告流程

1. **邮件**：将详情发送至 `security@idiomark.org`
2. **包含**：描述、复现步骤、影响评估
3. **时限**：我们的目标是 48 小时内回应
4. **披露**：修复部署后进行协调披露

### 安全政策

- 我们会调查所有报告的漏洞
- 我们会在安全公告中致谢研究人员
- 我们与研究人员合作理解并修复问题
- 修复过程中我们保持保密

### 漏洞赏金

目前我们暂无正式的漏洞赏金计划。但我们认可负责任披露，并可能自行决定为关键漏洞提供奖励。

### 安全公告

过往安全公告将发布于：
```
https://github.com/idiomark/security-advisories
```

---

## 其他资源

### 相关文档

- [Idiomark 规范](./spec.md) - 完整协议规范
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)

### 安全标准

- **OWASP Top 10**：Web 应用安全风险
- **OWASP ASVS**：应用安全验证标准
- **GDPR**：通用数据保护条例
- **CCPA**：加州消费者隐私法案

### 联系方式

安全相关问题或疑虑：
- 邮箱：`security@idiomark.org`
- PGP 公钥：可在 keyserver 获取

---

**Copyright (C) 2026 Idiomark contributors. Licensed under BUSL 1.1.**
