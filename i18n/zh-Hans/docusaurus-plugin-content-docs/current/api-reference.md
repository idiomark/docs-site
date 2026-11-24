# Idiomark - API 参考

所有 Idiomark 服务的完整 API 文档。

## 目录

1. [存储 API](#storage-api)
2. [同步 WebSocket API](#sync-websocket-api)
3. [身份 API](#identity-api)
4. [团队 API](#teams-api)
5. [推理 API](#inference-api)

---

## 存储 API {#storage-api}

用于 Idiomark 文件的云端存储端点。

### 基础 URL

```
https://api.idiomark.org/storage
```

### 认证

所有请求都需要在 Authorization 请求头中携带 API key：

```
Authorization: Bearer YOUR_API_KEY
```

### 端点

#### 列出文件

```http
GET /api/storage/files
```

**查询参数：**

| 参数 | 类型 | 默认值 | 描述 |
|-----------|------|---------|-------------|
| limit | integer | 100 | 返回文件的最大数量 |
| offset | integer | 0 | 跳过的文件数量 |
| sortBy | string | created | 排序字段（created、updated、name） |
| order | string | desc | 排序顺序（asc、desc） |

**响应：**

```json
{
  "files": [
    {
      "idiomark": "1.0.0",
      "id": "uuid-v4",
      "created": "2024-01-01T00:00:00Z",
      "updated": "2024-01-01T00:00:00Z",
      "metadata": { ... },
      "personality": { ... }
    }
  ],
  "total": 100,
  "limit": 100,
  "offset": 0
}
```

#### 获取文件

```http
GET /api/storage/files/:id
```

**响应：**

```json
{
  "idiomark": "1.0.0",
  "id": "uuid-v4",
  "created": "2024-01-01T00:00:00Z",
  "updated": "2024-01-01T00:00:00Z",
  "metadata": { ... },
  "personality": { ... },
  "signature": "..."
}
```

#### 创建文件

```http
POST /api/storage/files
```

**请求体：**

```json
{
  "idiomark": "1.0.0",
  "id": "uuid-v4",
  "created": "2024-01-01T00:00:00Z",
  "updated": "2024-01-01T00:00:00Z",
  "metadata": { ... },
  "personality": { ... }
}
```

**响应：**

```json
{
  "id": "uuid-v4",
  "version": "1",
  "etag": "abc123...",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### 更新文件

```http
PUT /api/storage/files/:id
```

**请求体：** 与创建文件相同

**响应：** 与创建文件相同

#### 删除文件

```http
DELETE /api/storage/files/:id
```

**响应：**

```json
{
  "success": true
}
```

#### 检查存在性

```http
HEAD /api/storage/files/:id
```

**响应：**
- `200 OK` - 文件存在
- `404 Not Found` - 文件不存在

#### 触发同步

```http
POST /api/storage/sync
```

**请求体：**

```json
{
  "fileId": "uuid-v4"
}
```

**响应：**

```json
{
  "success": true,
  "syncedAt": "2024-01-01T00:00:00Z"
}
```

#### 健康检查

```http
GET /api/storage/health
```

**响应：**

```json
{
  "status": "healthy",
  "timestamp": "2024-01-01T00:00:00Z",
  "storage": {
    "type": "s3",
    "bucket": "idiomark-files",
    "region": "us-east-1"
  }
}
```

---

## 同步 WebSocket API {#sync-websocket-api}

基于 WebSocket 的实时同步。

### 服务器 URL

```
wss://api.idiomark.org/sync
```

### 认证

连接时将 token 放在 URL 中，或作为第一条消息发送：

```
wss://api.idiomark.org/sync?token=YOUR_TOKEN
```

### 客户端 → 服务器消息

#### 订阅

```json
{
  "type": "subscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### 取消订阅

```json
{
  "type": "unsubscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### 请求同步（拉取）

```json
{
  "type": "sync:pull",
  "since": 1234567890,
  "timestamp": 1234567890
}
```

#### 更新在线状态

```json
{
  "type": "presence:update",
  "status": "online",
  "data": {
    "typing": true
  },
  "timestamp": 1234567890
}
```

#### Ping

```json
{
  "type": "ping",
  "timestamp": 1234567890
}
```

### 服务器 → 客户端消息

#### 文件已创建

```json
{
  "type": "file:created",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### 文件已更新

```json
{
  "type": "file:updated",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### 文件已删除

```json
{
  "type": "file:deleted",
  "fileId": "uuid-v4",
  "timestamp": 1234567890
}
```

#### 同步已开始

```json
{
  "type": "sync:started",
  "files": 5,
  "timestamp": 1234567890
}
```

#### 同步已完成

```json
{
  "type": "sync:completed",
  "files": 5,
  "errors": 0,
  "timestamp": 1234567890
}
```

#### 同步冲突

```json
{
  "type": "sync:conflict",
  "fileId": "uuid-v4",
  "localVersion": "2",
  "remoteVersion": "3",
  "timestamp": 1234567890
}
```

#### 在线状态：上线

```json
{
  "type": "presence:online",
  "userId": "user-id",
  "device": "browser",
  "timestamp": 1234567890
}
```

#### 在线状态：离线

```json
{
  "type": "presence:offline",
  "userId": "user-id",
  "timestamp": 1234567890
}
```

#### 在线状态：输入中

```json
{
  "type": "presence:typing",
  "userId": "user-id",
  "isTyping": true,
  "timestamp": 1234567890
}
```

#### Pong

```json
{
  "type": "pong",
  "timestamp": 1234567890
}
```

#### 错误

```json
{
  "type": "error",
  "message": "Error description",
  "code": 4000,
  "timestamp": 1234567890
}
```

### 频道

| 模式 | 描述 | 示例 |
|---------|-------------|---------|
| `idiomark:{fileId}` | 特定文件的更新 | `idiomark:abc-123-def` |
| `user:{userId}` | 用户的所有文件 | `user:user-123` |
| `presence:{userId}` | 用户在线状态 | `presence:user-123` |

---

## 身份 API {#identity-api}

基于零知识证明的身份验证。

### 基础 URL

```
https://api.idiomark.org/identity
```

### 端点

#### 生成密钥对

```http
POST /api/identity/generate
```

**请求体：**

```json
{
  "type": "ed25519"
}
```

**响应：**

```json
{
  "did": "did:idiomark:abc123...",
  "publicKey": "base64-public-key",
  "keyId": "abc123",
  "keyType": "ed25519",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### 签发声明

```http
POST /api/identity/issue
```

**请求体：**

```json
{
  "subject": "did:idiomark:user-id",
  "type": "platform:ownership",
  "data": {
    "platform": "twitter",
    "username": "@user",
    "userId": "123456",
    "profileUrl": "https://twitter.com/user"
  },
  "expiresAt": "2024-12-31T23:59:59Z"
}
```

**响应：**

```json
{
  "claim": { /* IdentityClaim */ },
  "id": "claim-id",
  "type": "platform:ownership",
  "subject": "did:idiomark:user-id",
  "issuer": "did:idiomark:issuer-id",
  "issuedAt": "2024-01-01T00:00:00Z",
  "expiresAt": "2024-12-31T23:59:59Z"
}
```

#### 撤销声明

```http
DELETE /api/identity/claims/:id
```

**请求体：**

```json
{
  "reason": "No longer valid"
}
```

**响应：**

```json
{
  "success": true,
  "claim": { /* revoked claim */ }
}
```

#### 获取声明

```http
GET /api/identity/claims?subject=:subject
```

**响应：**

```json
{
  "subject": "did:idiomark:user-id",
  "claims": [ /* IdentityClaim[] */ ],
  "count": 5
}
```

#### 验证声明

```http
POST /api/identity/verify
```

**请求体：**

```json
{
  "claimId": "claim-id"
}
```

**响应：**

```json
{
  "claimId": "claim-id",
  "valid": true,
  "trustLevel": "high",
  "verifiedAt": "2024-01-01T00:00:00Z",
  "verifier": "idiomark-identity-verifier",
  "metadata": {
    "checks": ["revocation_check", "proof_verification", ...],
    "proofValid": true,
    "signatureValid": true,
    "notExpired": true,
    "notRevoked": true
  }
}
```

#### 获取信任分

```http
GET /api/identity/trust/:subject
```

**响应：**

```json
{
  "subject": "did:idiomark:user-id",
  "score": 85,
  "level": "high",
  "breakdown": {
    "platformScore": 80,
    "ageScore": 60,
    "claimScore": 40,
    "proofScore": 90,
    "peerScore": 50
  },
  "calculatedAt": "2024-01-01T00:00:00Z"
}
```

#### 生成 ZK 证明

```http
POST /api/identity/prove
```

**请求体：**

```json
{
  "type": "ownership",
  "publicInputs": {
    "username": "@user"
  },
  "privateInputs": {
    "privateKey": "..."
  },
  "verifier": "did:idiomark:verifier-id"
}
```

**响应：**

```json
{
  "proof": { /* ZeroKnowledgeProof */ },
  "type": "ownership",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## 团队 API {#teams-api}

团队协作与访问控制。

### 基础 URL

```
https://api.idiomark.org/teams
```

### 端点

#### 列出团队

```http
GET /api/teams
```

**响应：**

```json
{
  "teams": [ /* Team[] */ ],
  "count": 5
}
```

#### 创建团队

```http
POST /api/teams
```

**请求体：**

```json
{
  "name": "My Team",
  "description": "Team for AI personalities",
  "slug": "my-team",
  "tier": "pro"
}
```

**响应：** Team 对象

#### 获取团队

```http
GET /api/teams/:slug
```

**响应：** Team 对象

#### 更新团队

```http
PUT /api/teams/:slug
```

**请求体：**

```json
{
  "name": "Updated Team Name",
  "description": "New description"
}
```

**响应：** 更新后的 Team 对象

#### 删除团队

```http
DELETE /api/teams/:slug
```

**响应：**

```json
{
  "success": true
}
```

#### 列出成员

```http
GET /api/teams/:slug/members
```

**查询参数：**

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| status | string | 按状态过滤（active、pending 等） |
| roleId | string | 按角色过滤 |
| limit | integer | 最大结果数 |
| offset | integer | 分页偏移量 |

**响应：**

```json
{
  "members": [ /* TeamMember[] */ ],
  "count": 10
}
```

#### 添加成员

```http
POST /api/teams/:slug/members
```

**请求体：**

```json
{
  "userId": "user-id",
  "roles": ["member"],
  "email": "user@example.com",
  "displayName": "User Name"
}
```

**响应：** TeamMember 对象

#### 移除成员

```http
DELETE /api/teams/:slug/members/:memberId
```

**响应：**

```json
{
  "success": true
}
```

#### 更新成员角色

```http
PUT /api/teams/:slug/members/:memberId/roles
```

**请求体：**

```json
{
  "roles": ["admin", "member"]
}
```

**响应：** 更新后的 TeamMember 对象

#### 列出资源

```http
GET /api/teams/:slug/resources
```

**查询参数：**

| 参数 | 类型 | 描述 |
|-----------|------|-------------|
| type | string | 按资源类型过滤 |
| scope | string | 按作用域过滤 |
| limit | integer | 最大结果数 |
| offset | integer | 分页偏移量 |

**响应：**

```json
{
  "resources": [ /* SharedResource[] */ ],
  "count": 25
}
```

#### 共享资源

```http
POST /api/teams/:slug/resources
```

**请求体：**

```json
{
  "type": "idiomark:files",
  "resourceId": "file-id",
  "name": "My Personality",
  "scope": "roles",
  "allowedRoles": ["admin", "member"],
  "description": "Shared personality"
}
```

**响应：** SharedResource 对象

#### 取消共享资源

```http
DELETE /api/teams/:slug/resources/:resourceId
```

**响应：**

```json
{
  "success": true
}
```

#### 列出邀请

```http
GET /api/teams/:slug/invitations
```

**响应：**

```json
{
  "invitations": [ /* Invitation[] */ ],
  "count": 3
}
```

#### 创建邀请

```http
POST /api/teams/:slug/invitations
```

**请求体：**

```json
{
  "email": "user@example.com",
  "roles": ["member"],
  "message": "Join our team!",
  "expiresInSeconds": 604800
}
```

**响应：** 带 token 的 Invitation 对象

#### 接受邀请

```http
POST /api/invitations/:token/accept
```

**响应：**

```json
{
  "team": {
    "id": "team-id",
    "name": "Team Name",
    "slug": "team-slug"
  },
  "member": { /* TeamMember */ }
}
```

#### 拒绝邀请

```http
POST /api/invitations/:token/decline
```

**响应：**

```json
{
  "success": true
}
```

#### 撤销邀请

```http
DELETE /api/teams/:slug/invitations/:invitationId
```

**响应：**

```json
{
  "success": true
}
```

#### 检查权限

```http
POST /api/teams/:slug/permissions/check
```

**请求体：**

```json
{
  "userId": "user-id",
  "resource": "idiomark:files",
  "action": "read",
  "resourceId": "file-id"
}
```

**响应：**

```json
{
  "result": "allowed",
  "matchedPermissions": [ /* Permission[] */ ],
  "userRoles": ["member"],
  "error": null
}
```

---

## 推理 API {#inference-api}

生成由个性驱动的回复。

### 基础 URL

```
https://api.idiomark.org/inference
```

### 端点

#### 生成回复

```http
POST /api/inference/generate
```

**请求体：**

```json
{
  "message": "Hello! How are you today?",
  "personalityId": "file-id",
  "context": [
    {
      "role": "user",
      "content": "Hi there!",
      "timestamp": 1234567890
    }
  ],
  "options": {
    "temperature": 0.7,
    "maxTokens": 500
  }
}
```

**响应：**

```json
{
  "response": "Hello! I'm doing well, thanks for asking!",
  "personalityId": "file-id",
  "model": "claude-3-opus",
  "tokensUsed": 45,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### 流式生成回复

```http
POST /api/inference/stream
```

**请求体：** 与生成回复相同

**响应：** Server-Sent Events（SSE）流

```
data: {"delta": "Hello", "done": false, "personalityId": "file-id"}
data: {"delta": "!", "done": false, "personalityId": "file-id"}
data: {"delta": "", "done": true, "personalityId": "file-id"}
```

---

## 错误码

| 代码 | 描述 |
|------|-------------|
| 4000 | 无效请求 |
| 4001 | 认证失败 |
| 4002 | 未授权 |
| 4003 | 触发速率限制 |
| 4004 | 未找到 |
| 4005 | 校验错误 |
| 5000 | 服务器内部错误 |
| 5001 | 服务不可用 |

---

## 速率限制

| 层级 | 每分钟请求数 | 突发上限 |
|------|-----------------|-------|
| Free | 60 | 10 |
| Pro | 600 | 100 |
| Enterprise | 6000 | 1000 |

响应中会包含速率限制相关的响应头：

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1234567890
```
