# Idiomark - API リファレンス

すべての Idiomark サービスの完全な API ドキュメントです。

## 目次

1. [Storage API](#storage-api)
2. [Sync WebSocket API](#sync-websocket-api)
3. [Identity API](#identity-api)
4. [Teams API](#teams-api)
5. [Inference API](#inference-api)

---

## Storage API {#storage-api}

Idiomark ファイル向けのクラウドストレージエンドポイントです。

### ベース URL

```
https://api.idiomark.org/storage
```

### 認証

すべてのリクエストには Authorization ヘッダーに API キーが必要です:

```
Authorization: Bearer YOUR_API_KEY
```

### エンドポイント

#### ファイル一覧

```http
GET /api/storage/files
```

**クエリパラメータ:**

| パラメータ | 型 | デフォルト | 説明 |
|-----------|------|---------|-------------|
| limit | integer | 100 | 返すファイルの最大数 |
| offset | integer | 0 | スキップするファイル数 |
| sortBy | string | created | ソート対象フィールド（created、updated、name） |
| order | string | desc | ソート順（asc、desc） |

**レスポンス:**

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

#### ファイルの取得

```http
GET /api/storage/files/:id
```

**レスポンス:**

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

#### ファイルの作成

```http
POST /api/storage/files
```

**リクエストボディ:**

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

**レスポンス:**

```json
{
  "id": "uuid-v4",
  "version": "1",
  "etag": "abc123...",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
}
```

#### ファイルの更新

```http
PUT /api/storage/files/:id
```

**リクエストボディ:** ファイルの作成と同じ

**レスポンス:** ファイルの作成と同じ

#### ファイルの削除

```http
DELETE /api/storage/files/:id
```

**レスポンス:**

```json
{
  "success": true
}
```

#### 存在確認

```http
HEAD /api/storage/files/:id
```

**レスポンス:**
- `200 OK` - ファイルが存在する
- `404 Not Found` - ファイルが存在しない

#### 同期のトリガー

```http
POST /api/storage/sync
```

**リクエストボディ:**

```json
{
  "fileId": "uuid-v4"
}
```

**レスポンス:**

```json
{
  "success": true,
  "syncedAt": "2024-01-01T00:00:00Z"
}
```

#### ヘルスチェック

```http
GET /api/storage/health
```

**レスポンス:**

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

## Sync WebSocket API {#sync-websocket-api}

WebSocket によるリアルタイム同期です。

### サーバー URL

```
wss://api.idiomark.org/sync
```

### 認証

URL 内のトークン、または最初のメッセージとしてトークンを送って接続します:

```
wss://api.idiomark.org/sync?token=YOUR_TOKEN
```

### クライアント → サーバーのメッセージ

#### Subscribe

```json
{
  "type": "subscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### Unsubscribe

```json
{
  "type": "unsubscribe",
  "channel": "idiomark:file-id",
  "timestamp": 1234567890
}
```

#### 同期のリクエスト（Pull）

```json
{
  "type": "sync:pull",
  "since": 1234567890,
  "timestamp": 1234567890
}
```

#### Presence の更新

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

### サーバー → クライアントのメッセージ

#### ファイルの作成

```json
{
  "type": "file:created",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### ファイルの更新

```json
{
  "type": "file:updated",
  "fileId": "uuid-v4",
  "file": { /* IdiomarkFile */ },
  "timestamp": 1234567890
}
```

#### ファイルの削除

```json
{
  "type": "file:deleted",
  "fileId": "uuid-v4",
  "timestamp": 1234567890
}
```

#### 同期の開始

```json
{
  "type": "sync:started",
  "files": 5,
  "timestamp": 1234567890
}
```

#### 同期の完了

```json
{
  "type": "sync:completed",
  "files": 5,
  "errors": 0,
  "timestamp": 1234567890
}
```

#### 同期の競合

```json
{
  "type": "sync:conflict",
  "fileId": "uuid-v4",
  "localVersion": "2",
  "remoteVersion": "3",
  "timestamp": 1234567890
}
```

#### Presence オンライン

```json
{
  "type": "presence:online",
  "userId": "user-id",
  "device": "browser",
  "timestamp": 1234567890
}
```

#### Presence オフライン

```json
{
  "type": "presence:offline",
  "userId": "user-id",
  "timestamp": 1234567890
}
```

#### Presence タイピング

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

#### エラー

```json
{
  "type": "error",
  "message": "Error description",
  "code": 4000,
  "timestamp": 1234567890
}
```

### チャネル

| パターン | 説明 | 例 |
|---------|-------------|---------|
| `idiomark:{fileId}` | 特定ファイルの更新 | `idiomark:abc-123-def` |
| `user:{userId}` | ユーザーのすべてのファイル | `user:user-123` |
| `presence:{userId}` | ユーザーの presence | `presence:user-123` |

---

## Identity API {#identity-api}

ゼロ知識証明によるアイデンティティ検証です。

### ベース URL

```
https://api.idiomark.org/identity
```

### エンドポイント

#### 鍵ペアの生成

```http
POST /api/identity/generate
```

**リクエストボディ:**

```json
{
  "type": "ed25519"
}
```

**レスポンス:**

```json
{
  "did": "did:idiomark:abc123...",
  "publicKey": "base64-public-key",
  "keyId": "abc123",
  "keyType": "ed25519",
  "createdAt": "2024-01-01T00:00:00Z"
}
```

#### クレームの発行

```http
POST /api/identity/issue
```

**リクエストボディ:**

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

**レスポンス:**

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

#### クレームの失効

```http
DELETE /api/identity/claims/:id
```

**リクエストボディ:**

```json
{
  "reason": "No longer valid"
}
```

**レスポンス:**

```json
{
  "success": true,
  "claim": { /* revoked claim */ }
}
```

#### クレームの取得

```http
GET /api/identity/claims?subject=:subject
```

**レスポンス:**

```json
{
  "subject": "did:idiomark:user-id",
  "claims": [ /* IdentityClaim[] */ ],
  "count": 5
}
```

#### クレームの検証

```http
POST /api/identity/verify
```

**リクエストボディ:**

```json
{
  "claimId": "claim-id"
}
```

**レスポンス:**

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

#### 信頼スコアの取得

```http
GET /api/identity/trust/:subject
```

**レスポンス:**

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

#### ZK 証明の生成

```http
POST /api/identity/prove
```

**リクエストボディ:**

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

**レスポンス:**

```json
{
  "proof": { /* ZeroKnowledgeProof */ },
  "type": "ownership",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

---

## Teams API {#teams-api}

チームコラボレーションとアクセス制御です。

### ベース URL

```
https://api.idiomark.org/teams
```

### エンドポイント

#### チーム一覧

```http
GET /api/teams
```

**レスポンス:**

```json
{
  "teams": [ /* Team[] */ ],
  "count": 5
}
```

#### チームの作成

```http
POST /api/teams
```

**リクエストボディ:**

```json
{
  "name": "My Team",
  "description": "Team for AI personalities",
  "slug": "my-team",
  "tier": "pro"
}
```

**レスポンス:** Team オブジェクト

#### チームの取得

```http
GET /api/teams/:slug
```

**レスポンス:** Team オブジェクト

#### チームの更新

```http
PUT /api/teams/:slug
```

**リクエストボディ:**

```json
{
  "name": "Updated Team Name",
  "description": "New description"
}
```

**レスポンス:** 更新された Team オブジェクト

#### チームの削除

```http
DELETE /api/teams/:slug
```

**レスポンス:**

```json
{
  "success": true
}
```

#### メンバー一覧

```http
GET /api/teams/:slug/members
```

**クエリパラメータ:**

| パラメータ | 型 | 説明 |
|-----------|------|-------------|
| status | string | ステータスでフィルタ（active、pending など） |
| roleId | string | ロールでフィルタ |
| limit | integer | 最大結果数 |
| offset | integer | ページネーション用オフセット |

**レスポンス:**

```json
{
  "members": [ /* TeamMember[] */ ],
  "count": 10
}
```

#### メンバーの追加

```http
POST /api/teams/:slug/members
```

**リクエストボディ:**

```json
{
  "userId": "user-id",
  "roles": ["member"],
  "email": "user@example.com",
  "displayName": "User Name"
}
```

**レスポンス:** TeamMember オブジェクト

#### メンバーの削除

```http
DELETE /api/teams/:slug/members/:memberId
```

**レスポンス:**

```json
{
  "success": true
}
```

#### メンバーロールの更新

```http
PUT /api/teams/:slug/members/:memberId/roles
```

**リクエストボディ:**

```json
{
  "roles": ["admin", "member"]
}
```

**レスポンス:** 更新された TeamMember オブジェクト

#### リソース一覧

```http
GET /api/teams/:slug/resources
```

**クエリパラメータ:**

| パラメータ | 型 | 説明 |
|-----------|------|-------------|
| type | string | リソースタイプでフィルタ |
| scope | string | スコープでフィルタ |
| limit | integer | 最大結果数 |
| offset | integer | ページネーション用オフセット |

**レスポンス:**

```json
{
  "resources": [ /* SharedResource[] */ ],
  "count": 25
}
```

#### リソースの共有

```http
POST /api/teams/:slug/resources
```

**リクエストボディ:**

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

**レスポンス:** SharedResource オブジェクト

#### リソースの共有解除

```http
DELETE /api/teams/:slug/resources/:resourceId
```

**レスポンス:**

```json
{
  "success": true
}
```

#### 招待一覧

```http
GET /api/teams/:slug/invitations
```

**レスポンス:**

```json
{
  "invitations": [ /* Invitation[] */ ],
  "count": 3
}
```

#### 招待の作成

```http
POST /api/teams/:slug/invitations
```

**リクエストボディ:**

```json
{
  "email": "user@example.com",
  "roles": ["member"],
  "message": "Join our team!",
  "expiresInSeconds": 604800
}
```

**レスポンス:** トークン付きの Invitation オブジェクト

#### 招待の承諾

```http
POST /api/invitations/:token/accept
```

**レスポンス:**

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

#### 招待の辞退

```http
POST /api/invitations/:token/decline
```

**レスポンス:**

```json
{
  "success": true
}
```

#### 招待の取り消し

```http
DELETE /api/teams/:slug/invitations/:invitationId
```

**レスポンス:**

```json
{
  "success": true
}
```

#### 権限のチェック

```http
POST /api/teams/:slug/permissions/check
```

**リクエストボディ:**

```json
{
  "userId": "user-id",
  "resource": "idiomark:files",
  "action": "read",
  "resourceId": "file-id"
}
```

**レスポンス:**

```json
{
  "result": "allowed",
  "matchedPermissions": [ /* Permission[] */ ],
  "userRoles": ["member"],
  "error": null
}
```

---

## Inference API {#inference-api}

パーソナリティを活用した応答を生成します。

### ベース URL

```
https://api.idiomark.org/inference
```

### エンドポイント

#### 応答の生成

```http
POST /api/inference/generate
```

**リクエストボディ:**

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

**レスポンス:**

```json
{
  "response": "Hello! I'm doing well, thanks for asking!",
  "personalityId": "file-id",
  "model": "claude-3-opus",
  "tokensUsed": 45,
  "timestamp": "2024-01-01T00:00:00Z"
}
```

#### ストリーミング応答

```http
POST /api/inference/stream
```

**リクエストボディ:** 応答の生成と同じ

**レスポンス:** Server-Sent Events（SSE）ストリーム

```
data: {"delta": "Hello", "done": false, "personalityId": "file-id"}
data: {"delta": "!", "done": false, "personalityId": "file-id"}
data: {"delta": "", "done": true, "personalityId": "file-id"}
```

---

## エラーコード

| コード | 説明 |
|------|-------------|
| 4000 | 不正なリクエスト |
| 4001 | 認証失敗 |
| 4002 | 認可なし |
| 4003 | レートリミット |
| 4004 | 見つからない |
| 4005 | 検証エラー |
| 5000 | 内部サーバーエラー |
| 5001 | サービス利用不可 |

---

## レートリミット

| ティア | リクエスト/分 | バースト |
|------|-----------------|-------|
| Free | 60 | 10 |
| Pro | 600 | 100 |
| Enterprise | 6000 | 1000 |

レートリミットのヘッダーはレスポンスに含まれます:

```
X-RateLimit-Limit: 60
X-RateLimit-Remaining: 45
X-RateLimit-Reset: 1234567890
```
