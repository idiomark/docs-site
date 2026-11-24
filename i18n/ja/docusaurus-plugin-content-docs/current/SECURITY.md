# Idiomark セキュリティドキュメント

**バージョン**: 1.0.0 | **最終更新**: 2026-02-10

このドキュメントは、Idiomark のセキュリティに関する考慮事項、ベストプラクティス、実装ガイドラインをまとめたものです。

---

## 目次

1. [概要](#overview)
2. [データプライバシー](#data-privacy)
3. [OAuth セキュリティ](#oauth-security)
4. [ファイルセキュリティ](#file-security)
5. [API セキュリティ](#api-security)
6. [プライバシーのベストプラクティス](#privacy-best-practices)
7. [セキュリティ監査チェックリスト](#security-audit-checklist)
8. [脆弱性の報告](#vulnerability-reporting)

---

## 概要 {#overview}

Idiomark は **プライバシーファースト** のアーキテクチャで設計されています。プロトコルは、抽出・分析・推論のライフサイクル全体を通じて、ユーザーによる制御、データ最小化、透過的なデータ取り扱いを優先します。

### セキュリティの原則

1. **ユーザーによる制御**: ユーザーは自分のデータとパーソナリティプロファイルを所有する
2. **データ最小化**: 必要なデータのみを収集・処理する
3. **透明性**: すべてのデータ収集と処理を開示する
4. **生データの恒久保存なし**: プラットフォームデータは処理されるだけで、アーカイブされない
5. **デフォルトでセキュア**: すべての実装がセキュリティのベストプラクティスに従う

---

## データプライバシー {#data-privacy}

### 収集されるデータ

Idiomark は、公開コンテンツまたはユーザー自身のプラットフォームコンテンツから **派生したパーソナリティデータ** を収集します。プロトコルは生のプラットフォームコンテンツを恒久的に保存しません。

| データの種類 | ソース | 保存期間 | 保持ポリシー |
|-----------|--------|------------------|------------------|
| **公開コンテンツ** | Twitter, GitHub, Reddit | 一時的(即時に処理) | 保持しない |
| **ユーザーメタデータ** | プラットフォーム API | セッションのみ | 完了時に消去 |
| **OAuth トークン** | プラットフォーム認可 | セキュアストレージのみ | 取り消し可能 |
| **Idiomark ファイル** | 生成された分析結果 | ユーザー管理 | ユーザーが管理 |

### データの分類

```
┌─────────────────────────────────────────────────────────────┐
│                    DATA CLASSIFICATION                      │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  PUBLIC DATA         ← ツイート、Issue、コメント(公開)      │
│       ↓                                                    │
│  DERIVED DATA        ← パーソナリティ指標(集計済み)         │
│       ↓                                                    │
│  SENSITIVE DATA      ← OAuth トークン、資格情報(保護対象)   │
│       ↓                                                    │
│  PERSONAL DATA       ← ユーザーID、設定(非公開)             │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

### データ保存のガイドライン

#### 生のプラットフォームデータ

**恒久的に保存してはいけません(MUST NOT)**。プラットフォームの生コンテンツ(ツイート、Issue、コメント)は次のように扱うべきです:

1. メモリ内で取得して処理する
2. すぐに正規化された形式に変換する
3. パーソナリティ抽出後に破棄する

```typescript
// BAD: 生のプラットフォームデータを保存している
const rawTweets = await fetchTweets()
await db.save('raw_tweets', rawTweets) // ❌ プライバシー違反

// GOOD: 処理して破棄する
const rawTweets = await fetchTweets()
const normalized = rawTweets.map(t => normalize(t))
const personality = await analyze(normalized)
// rawTweets はガベージコレクトされる ✅
```

#### Idiomark ファイルの保存

Idiomark ファイルには生のコンテンツではなく **派生したパーソナリティ指標** が含まれます。Idiomark ファイルを保存するときは:

1. ユーザー管理のストレージを使う(ローカルファイルシステム、ユーザー提供のクラウド)
2. 機密性の高いデプロイにはオプションで暗号化を実装する
3. 説明責任のためにメタデータのタイムスタンプを含める

```typescript
// 推奨される Idiomark ファイルの保存
interface IdiomarkStorage {
  save(file: IdiomarkFile, options: {
    encrypt?: boolean,
    key?: string,
    location: 'local' | 'user-cloud'
  }): Promise<void>
}
```

### 保持ポリシー

| データの種類 | 保持期間 | 削除メカニズム |
|-----------|------------------|--------------------|
| 生のプラットフォームコンテンツ | 0 秒 | 処理直後に削除 |
| セッションデータ | 24 時間 | 自動セッションクリーンアップ |
| OAuth トークン | 取り消しまで | ユーザーによる取り消し |
| Idiomark ファイル | 無期限 | ユーザーによる削除 |
| ジョブ結果 | 7 日 | 自動クリーンアップ |

---

## OAuth セキュリティ {#oauth-security}

### PKCE フロー(推奨)

Idiomark の実装は、対応しているすべての OAuth 2.0 フローで **PKCE(Proof Key for Code Exchange)** を使用しなければなりません(MUST)。

#### 実装例

```typescript
// コードベリファイアとチャレンジを生成
async function generatePKCE() {
  // 1. コードベリファイアを作成(暗号学的にランダム)
  const codeVerifier = generateRandomString(43)

  // 2. コードチャレンジを作成(SHA-256 ハッシュ)
  const encoder = new TextEncoder()
  const data = encoder.encode(codeVerifier)
  const digest = await crypto.subtle.digest('SHA-256', data)
  const codeChallenge = base64URLEncode(digest)

  return { codeVerifier, codeChallenge }
}

// 認可リクエスト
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

### トークンの取り扱い

#### セキュアな保存

OAuth トークンはセキュアに保存しなければなりません(MUST):

```typescript
// 環境変数ベースの設定
const oauthConfig = {
  clientId: process.env.PLATFORM_CLIENT_ID,
  clientSecret: process.env.PLATFORM_CLIENT_SECRET, // サーバーサイドのみ
  redirectUri: process.env.PLATFORM_REDIRECT_URI
}

// トークン保存(クライアントに決して露出しない)
interface TokenStorage {
  getToken(userId: string): Promise<string | null>
  setToken(userId: string, token: string): Promise<void>
  deleteToken(userId: string): Promise<void>
}
```

#### トークンのライフサイクル

```typescript
// エラーハンドリング付きのトークンリフレッシュ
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
      // リフレッシュ失敗時にトークンを取り消す
      await revokeToken(refreshToken)
      throw new Error('Token refresh failed')
    }

    return await response.json()
  } catch (error) {
    // ローカルのトークン保存を消去
    await tokenStorage.delete(userId)
    throw error
  }
}
```

### スコープの制限

Idiomark の実装は **必要最小限のスコープ** のみを要求しなければなりません(MUST):

| プラットフォーム | 必要なスコープ | 目的 |
|----------|-----------------|---------|
| Twitter | `tweet.read`, `users.read` | ツイートとユーザープロフィールの読み取り |
| GitHub | `read:user`, `repo`(ステータスのみ) | ユーザープロフィールとリポジトリメタデータの読み取り |
| Reddit | `history`, `read` | ユーザーの投稿履歴の読み取り |

```typescript
// プラットフォームごとのスコープ設定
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

### State パラメータのセキュリティ

必ずセキュアで予測不可能な state パラメータを使用してください:

```typescript
// 暗号学的にセキュアな state の生成
function generateState(): string {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return Array.from(array, b => b.toString(16).padStart(2, '0')).join('')
}

// 検証のために state をサーバーサイドに保存
interface StateStore {
  set(state: string, timestamp: number): void
  get(state: string): { timestamp: number } | null
  delete(state: string): void
}

// コールバックで state を検証
async function handleCallback(code: string, state: string, redirectUri: string) {
  const stored = stateStore.get(state)

  if (!stored) {
    throw new Error('Invalid state parameter')
  }

  // state の経過時間をチェック(10 分で拒否)
  if (Date.now() - stored.timestamp > 10 * 60 * 1000) {
    stateStore.delete(state)
    throw new Error('State expired')
  }

  stateStore.delete(state)

  // トークン交換に進む...
}
```

---

## ファイルセキュリティ {#file-security}

### Idiomark ファイルの構造

`.idiomark` ファイル形式は **自己完結的** かつ **安全** になるよう設計されています:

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

### ファイルの完全性

Idiomark ファイルには完全性検証のための署名を含めるべきです(SHOULD):

```typescript
// 署名の生成
import { createHash } from 'crypto'

function signIdiomarkFile(idiomarkData: IdiomarkFile): string {
  // ハッシュ計算から signature フィールドを除外
  const { signature, ...dataToSign } = idiomarkData

  // 一貫したハッシュのためキーをソート
  const normalized = JSON.stringify(dataToSign, Object.keys(dataToSign).sort())

  // SHA-256 ハッシュを作成
  return createHash('sha256').update(normalized).digest('hex')
}

// 署名の検証
function verifyIdiomarkFile(idiomarkData: IdiomarkFile): boolean {
  const { signature } = idiomarkData

  if (!signature) {
    return false // 署名のないファイルは信頼しない
  }

  const computed = signIdiomarkFile(idiomarkData)
  return computed === signature
}
```

### 機密データの取り扱い

Idiomark ファイルには以下を含めるべきではありません(SHOULD NOT):

- **生のプラットフォームコンテンツ**(ツイート、投稿、コメントの逐語的な内容)
- **非公開の資格情報**(API キー、トークン)
- 必要なメタデータを超える **個人を特定できる情報**(PII)
- **サードパーティのコンテンツ**(エンティティ以外のユーザーのコンテンツ)

```typescript
// Idiomark 生成前のコンテンツサニタイズ
function sanitizeContent(content: NormalizedContent[]): SanitizedContent[] {
  return content.map(item => ({
    id: item.id,
    text: item.text,
    // 生のプラットフォームデータを除去
    timestamp: item.timestamp,
    metrics: item.metrics,
    metadata: {
      language: item.metadata?.language,
      // 機密性の高いメタデータを除去
      hashtags: item.metadata?.hashtags,
      mentions: item.metadata?.mentions
    }
  }))
}
```

### ファイル暗号化(オプション)

機密性の高いデプロイでは、Idiomark ファイルを暗号化できます:

```typescript
// オプションの AES-256-GCM 暗号化
import { createCipheriv, createDecipheriv, randomBytes, scrypt } from 'crypto'

async function encryptIdiomarkFile(
  idiomarkData: IdiomarkFile,
  password: string
): Promise<{ data: Buffer; iv: Buffer; salt: Buffer }> {
  const salt = randomBytes(16)
  const iv = randomBytes(16)

  // パスワードから鍵を導出
  const key = await scrypt(password, salt, 32) as Buffer

  // データを暗号化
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

## API セキュリティ {#api-security}

### レート制限

すべてのプラットフォームアダプターはプラットフォームのレート制限を尊重しなければなりません(MUST):

```typescript
// Twitter のレート制限(3 時間あたり 300 リクエスト)
interface RateLimiter {
  requests: number
  maxRequests: number
  windowStart: number
  windowDuration: number
}

async function checkRateLimit(limiter: RateLimiter): Promise<void> {
  const now = Date.now()
  const windowElapsed = now - limiter.windowStart

  // ウィンドウが切れていたらリセット
  if (windowElapsed > limiter.windowDuration) {
    limiter.requests = 0
    limiter.windowStart = now
  }

  // 上限に達していたら待機
  if (limiter.requests >= limiter.maxRequests) {
    const waitTime = limiter.windowDuration - windowElapsed
    await sleep(waitTime)
    limiter.requests = 0
    limiter.windowStart = Date.now()
  }

  limiter.requests++
}
```

#### プラットフォームごとの制限

| プラットフォーム | レート制限 | 実装方式 |
|----------|-----------|----------------|
| Twitter | 300 リクエスト / 3 時間 | スライディングウィンドウ |
| GitHub | 5000 リクエスト / 時間 | ヘッダーベース |
| Reddit | 60 リクエスト / 分 | 固定ウィンドウ |

### 入力バリデーション

すべての API 入力は検証されなければなりません(MUST):

```typescript
// プラットフォームのバリデーション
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

// サンプルサイズのバリデーション
function validateSampleSize(size: number): ValidationResult {
  if (size < 10) return { valid: false, error: 'Minimum 10 items required' }
  if (size > 10000) return { valid: false, error: 'Maximum 10000 items allowed' }
  return { valid: true }
}

// ファイル名のバリデーション
function validateFilename(filename: string): ValidationResult {
  if (!filename || filename.length === 0 || filename.length > 255) {
    return { valid: false, error: 'Filename must be 1-255 characters' }
  }

  // パストラバーサルを防止
  if (filename.includes('..') || filename.includes('/') || filename.includes('\\')) {
    return { valid: false, error: 'Invalid filename characters' }
  }

  // 実行可能な拡張子を防止
  if (/\.(exe|sh|bat|cmd|ps1)$/i.test(filename)) {
    return { valid: false, error: 'Executable files not allowed' }
  }

  return { valid: true }
}
```

### 認証

本番デプロイでは、API 認証を実装してください:

```typescript
// API キー認証ミドルウェア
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

  // データベースでキーを検索
  const key = await db.apiKeys.findUnique({ where: { key: apiKey } })

  if (!key || key.revoked) {
    return null
  }

  // レート制限をチェック
  const usage = await db.apiUsage.count({
    where: { apiKeyId: key.id, timestamp: { gte: Date.now() - 3600000 } }
  })

  if (usage >= key.rateLimit) {
    throw new Error('Rate limit exceeded')
  }

  return key
}
```

### エラーハンドリング

エラーメッセージに機密情報を露出してはいけません:

```typescript
// BAD: 内部の詳細を露出している
return NextResponse.json({
  error: 'Database connection failed: Connection refused at localhost:5432'
}, { status: 500 })

// GOOD: 汎用的なエラーメッセージ
return NextResponse.json({
  error: 'Internal server error',
  code: 'INTERNAL_ERROR'
}, { status: 500 })

// 開発時は詳細なロギングをサーバーサイドで行う
console.error('Database error:', {
  message: error.message,
  stack: error.stack,
  timestamp: new Date().toISOString()
})
```

---

## プライバシーのベストプラクティス {#privacy-best-practices}

### ユーザーの同意

データ抽出の前に明示的な同意を得なければなりません(MUST):

```typescript
interface ConsentRecord {
  userId: string
  platforms: string[]
  timestamp: number
  ipAddress: string
  userAgent: string
}

// 同意の記録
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

// 同意の確認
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

### 削除の権利

ユーザーは自分のデータを削除できなければなりません(MUST):

```typescript
// GDPR/CCPA 対応
async function deleteUserData(userId: string): Promise<void> {
  // Idiomark ファイルを削除
  await db.idiomarkFiles.deleteMany({ where: { userId } })

  // 同意記録を削除
  await db.consents.deleteMany({ where: { userId } })

  // OAuth トークンを削除
  await db.oauthTokens.deleteMany({ where: { userId } })

  // ジョブ履歴を削除
  await db.extractionJobs.deleteMany({ where: { userId } })

  // 監査のために削除を記録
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

### データポータビリティ

ユーザーは自分のデータをエクスポートできなければなりません(MUST):

```typescript
// データエクスポート機能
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

### プライバシーを守る分析

集約と匿名化を使用します:

```typescript
// 匿名化された指標
interface AnonymizedMetrics {
  sampleSize: number
  timeframe: { from: string; to: string }
  platform: string
  // ユーザー識別子は含まない
}

// 指標のための差分プライバシー
function addNoise(value: number, epsilon: number = 0.1): number {
  // 差分プライバシーのためラプラスノイズを加える
  const scale = 1 / epsilon
  const u = Math.random() - 0.5
  return value + -scale * Math.sign(u) * Math.log(1 - 2 * Math.abs(u))
}
```

---

## セキュリティ監査チェックリスト {#security-audit-checklist}

### 実装レビュー

- [ ] PKCE 対応の OAuth 2.0 が実装されている
- [ ] State パラメータの検証
- [ ] トークン保存がセキュア(クライアントに決して露出しない)
- [ ] プラットフォームごとのレート制限が実装されている
- [ ] すべての API エンドポイントで入力バリデーション
- [ ] XSS を防ぐための出力エンコーディング
- [ ] SQL インジェクション対策(パラメータ化クエリ)
- [ ] 状態を変更する操作に対する CSRF 対策

### データ保護

- [ ] 生のプラットフォームデータを恒久的に保存していない
- [ ] Idiomark ファイルに生のコンテンツが含まれていない
- [ ] 抽出前にユーザーの同意を取得している
- [ ] 削除の権利が実装されている
- [ ] データエクスポート機能が利用可能
- [ ] 機密デプロイ用の暗号化オプションが利用可能
- [ ] セキュリティイベントの監査ログ

### API セキュリティ

- [ ] 本番用の API キー認証
- [ ] API キーごとのレート制限
- [ ] リクエストサイズの制限
- [ ] タイムアウト設定
- [ ] エラーメッセージが内部情報を露出していない
- [ ] セキュリティヘッダー(CORS、CSP など)
- [ ] 本番では HTTPS のみ

### プラットフォームアダプター

- [ ] 最小限のスコープを要求している
- [ ] プラットフォームのレート制限を尊重している
- [ ] トークンリフレッシュが実装されている
- [ ] API 失敗のエラーハンドリング
- [ ] 大量データのためのページネーション対応
- [ ] ネットワークリクエストのタイムアウト処理

### コンプライアンス

- [ ] GDPR 対応(EU ユーザー)
- [ ] CCPA 対応(カリフォルニア州ユーザー)
- [ ] プライバシーポリシーの公開
- [ ] 利用規約の公開
- [ ] クッキーポリシー(該当する場合)
- [ ] データ処理契約の提供

---

## 脆弱性の報告 {#vulnerability-reporting}

### 責任ある開示

セキュリティ脆弱性を発見した場合は、責任を持って報告してください。

### 報告プロセス

1. **メール**: 詳細を `security@idiomark.org` に送付
2. **含めるもの**: 説明、再現手順、影響評価
3. **タイムライン**: 48 時間以内の回答を目標としています
4. **開示**: 修正がデプロイされた後に協調開示

### セキュリティポリシー

- 報告されたすべての脆弱性を調査します
- セキュリティアドバイザリーで研究者をクレジット表記します
- 研究者と協力して問題を理解し修正します
- 修正プロセスの間は機密性を維持します

### バグバウンティ

現在、正式なバグバウンティプログラムはありません。ただし、責任ある開示を尊重し、深刻な脆弱性については裁量で報奨金を提示することがあります。

### セキュリティアドバイザリー

過去のセキュリティアドバイザリーは以下で公開されます:
```
https://github.com/idiomark/security-advisories
```

---

## 追加リソース

### 関連ドキュメント

- [Idiomark 仕様](./spec.md) - 完全なプロトコル仕様
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [PKCE RFC 7636](https://datatracker.ietf.org/doc/html/rfc7636)

### セキュリティ標準 {#security-standards}

- **OWASP Top 10**: Web アプリケーションのセキュリティリスク
- **OWASP ASVS**: アプリケーションセキュリティ検証標準
- **GDPR**: 一般データ保護規則
- **CCPA**: カリフォルニア州消費者プライバシー法

### 連絡先

セキュリティに関する質問や懸念は:
- メール: `security@idiomark.org`
- PGP 鍵: キーサーバーで入手可能

---

**Copyright (C) 2026 Idiomark contributors. Licensed under BUSL 1.1.**
