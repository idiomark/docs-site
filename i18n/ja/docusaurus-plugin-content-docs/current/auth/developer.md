# 認証・暗号化開発者ガイド

**バージョン:** 1.0.0
**最終更新:** 2025-02-13
**対象読者:** コントリビューター、メンテナー

---

## コントリビューションガイドライン

### コードレビュープロセス

認証・暗号化コードへのすべての変更には以下が必要です:

1. **セキュリティレビュー**(自動: セキュリティレビュアー)
2. **仕様準拠の確認**(自動: 仕様レビュアー)
3. **実装承認**(メンテナーの承認)

### PR チェックリスト

- [ ] テストの追加/更新(カバレッジ 100% が必須)
- [ ] ドキュメントの更新
- [ ] セキュリティへの影響評価
- [ ] マイグレーションの同梱(スキーマ変更の場合)
- [ ] 後方互換性の検証(メジャーバージョンを除く)

---

## プロジェクト構成

```
packages/api/src/
├── lib/                      # コアライブラリ
│   ├── crypto.ts              # パスワードハッシュ (scrypt)
│   ├── session-store.ts        # ゲストセッション CRUD (Redis)
│   ├── totp.ts                # TOTP 生成/検証
│   └── user-store.ts          # ユーザー CRUD (PostgreSQL)
│
├── middleware/                 # リクエストミドルウェア
│   ├── auth.middleware.ts     # JWT 検証
│   └── guest-rate-limit.ts    # レート制限 (Redis INCR)
│
├── routes/                     # API エンドポイント
│   └── api/
│       ├── auth/
│       │   ├── signup.ts      # ユーザー登録
│       │   ├── login.ts       # ユーザーログイン
│       │   └── logout.ts      # ユーザーログアウト
│       └── guest-session.ts  # ゲストセッション
│
├── services/                   # ビジネスロジック
│   └── profile-encrypted.service.ts  # 暗号化プロフィール CRUD
│
├── utils/                      # ユーティリティ
│   ├── aes-gcm.ts            # AES-256-GCM 暗号化
│   └── encryption.ts         # レガシー libsodium (非推奨)
│
└── __tests__/                  # テストスイート
    ├── utils/aes-gcm.test.ts
    ├── middleware/guest-rate-limit.test.ts
    └── api/...

web/
├── app/
│   ├── account/page.tsx       # 設定と請求
│   ├── signup/page.tsx        # ユーザー登録
│   └── providers/
│       └── auth-provider.tsx  # 認証コンテキストとフック
│
└── components/
    └── playground/
        └── save-button.tsx    # 認証対応の保存コンポーネント
```

---

## 基本概念

### ゲストセッションのライフサイクル

```typescript
// 1. ゲストセッションを作成
const session = await createGuestSession({
  idiomarkData: myPersonalityData,
  results: extractionResults,
})

// 2. 利用中に更新
await updateGuestSession(session.id, {
  results: newResults,
})

// 3. ユーザーアカウントへ移行(サインアップ時)
const user = await createUser(email, passwordHash, consents)
const migrated = await saveMigratedData(user.id, {
  idiomarkData: session.idiomarkData,
  results: session.results,
})
await expireGuestSession(session.id)

// 4. セッションは 1 時間後に自動失効 (Redis TTL)
```

**重要なポイント:**
- セッションは Redis に保存(データベースではない)
- 1 時間の TTL で自動失効
- ユーザーのサインアップ時に PostgreSQL へ移行
- 移行時にユーザーの鍵でデータを暗号化

---

### ユーザー認証フロー

```typescript
// 1. ユーザーがサインアップ
const { userId, sessionToken } = await signup(email, password, consents)

// 2. JWT を httpOnly クッキーに保存
reply.cookie('session_token', sessionToken, {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  maxAge: 7 * 24 * 60 * 60, // 7 days
})

// 3. 以降のリクエストはミドルウェアで検証
fastify.addHook('onRequest', authenticateToken)

// 4. 保護されたルートからユーザーにアクセス
const { userId } = request.user
```

**重要なポイント:**
- パスワードは scrypt でハッシュ化 (N=16384)
- JWT トークンは 30 日で失効
- httpOnly により XSS からのアクセスを防止
- SameSite=lax により CSRF を防止

---

### ユーザーごとの暗号化

```typescript
// 1. サインアップ時に一意の暗号化鍵を生成
const encryptionKey = generateEncryptionKey() // 32 random bytes
await pg.query(
  'INSERT INTO user_encryption_keys (user_id, key, algorithm) VALUES ($1, $2, $3)',
  [user.id, encryptionKey, 'aes-256-gcm']
)

// 2. プロフィールデータをユーザーの鍵で暗号化
const encrypted = encrypt(personalityData, userKey)
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)

// 3. アクセス時にデータを復号(そのユーザーのみ)
const userKey = await getUserEncryptionKey(userId)
const decrypted = decrypt({ iv, ciphertext, tag }, userKey)
```

**重要なポイント:**
- 各ユーザーが独自の 32 バイト鍵を持つ
- 管理者でもユーザーデータを復号できない
- AES-256-GCM により認証付き暗号を提供
- 鍵は別テーブルに保存 (user_encryption_keys)

---

## よくあるタスク

### 新しい API エンドポイントの追加

**ファイル:** `packages/api/src/routes/feature/`

```typescript
// routes/feature/routes.ts
import { FastifyInstance } from 'fastify'
import { authenticateToken } from '../../middleware/auth.middleware'

export async function featureRoutes(fastify: FastifyInstance) {
  // 認証を必須にする
  fastify.addHook('onRequest', authenticateToken)

  // GET /feature
  fastify.get('/', async (request, reply) => {
    const { userId } = request as any).user

    // ここにビジネスロジックを書く
    const data = await getFeatureData(userId)

    reply.send(data)
  })
}
```

**メインサーバーに登録:**

```typescript
// server.ts
import { featureRoutes } from './routes/feature/routes'

async function startServer() {
  await fastify.register(featureRoutes)
}
```

---

### レート制限の追加

**ファイル:** `packages/api/src/middleware/feature-rate-limit.ts`

```typescript
import type { Context } from 'fastify'

interface RateLimitConfig {
  endpoint: string
  limit: number
  window: number // seconds
}

export async function featureRateLimit(
  config: RateLimitConfig
) {
  return async (request: any, reply: any) => {
    const redis = request.server.redis
    const ip = request.ip

    const key = `rate:${config.endpoint}:${ip}`
    const result = await redis.incr(key)

    if (result === 1) {
      await redis.expire(key, config.window)
    }

    reply.header('X-RateLimit-Limit', config.limit.toString())
    reply.header('X-RateLimit-Remaining', Math.max(0, config.limit - result).toString())
    reply.header('X-RateLimit-Reset', (Date.now() + config.window * 1000).toString())

    if (result > config.limit) {
      return reply.status(429).send({
        error: 'Rate limit exceeded',
        message: 'Too many requests. Please try again later.',
        retryAfter: config.window,
      })
    }
  }
}
```

**使用方法:**

```typescript
import { featureRateLimit } from '../../middleware/feature-rate-limit'

export async function featureRoutes(fastify: FastifyInstance) {
  fastify.addHook('onRequest', featureRateLimit({
    endpoint: 'feature',
    limit: 100,
    window: 3600, // 1 時間
  }))

  // ... ルート
}
```

---

### データベースマイグレーションの追加

**ファイル:** `packages/api/src/db/migrations/002_feature.sql`

```sql
-- マイグレーション: feature カラムの追加
-- 作成者: Your Name <you@example.com>
-- 日付: 2025-02-13

-- 新しいテーブルの追加
CREATE TABLE IF NOT EXISTS user_features (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  feature_key VARCHAR(100) NOT NULL,
  feature_value TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, feature_key)
);

-- インデックスの作成
CREATE INDEX IF NOT EXISTS idx_user_features_user_id ON user_features(user_id);
```

**マイグレーションの実行:**

```bash
cd packages/api
pnpm db:migrate
```

**ロールバック(必要な場合):**

```sql
DROP TABLE IF EXISTS user_features CASCADE;
```

---

### Auth Provider の拡張

**ファイル:** `web/app/providers/auth-provider.tsx`

```typescript
// コンテキストに新しい関数を追加
export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

// 新しい機能を追加
const loginWithMFA = async (email: string, password: string, code: string) => {
  setIsLoading(true)
  setError(null)

  try {
    const response = await fetch(`${authConfig.endpoints.login}/mfa`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify({ email, password, code }),
    })

    if (!response.ok) {
      throw new Error(await response.json().error)
    }

    // ステートを更新...
  } catch (err: any) {
    setError(err.message)
  } finally {
    setIsLoading(false)
  }
}

// コンテキスト値として公開
<AuthContext.Provider value={{ ..., loginWithMFA }}>
  {children}
</AuthContext.Provider>
```

**コンポーネントでの使用:**

```typescript
import { useAuth } from '@/app/providers/auth-provider'

function MyComponent() {
  const { loginWithMFA, isAuthenticated } = useAuth()

  const handleLogin = async () => {
    await loginWithMFA('user@example.com', 'password', '123456')
  }

  return <button onClick={handleLogin}>Login with MFA</button>
}
```

---

## テストガイドライン

### ユニットテスト

**ファイル:** `packages/api/src/__tests__/lib/crypto.test.ts`

```typescript
import { describe, it, expect } from 'vitest'
import { hashPassword, verifyPassword } from '../../lib/crypto'

describe('Password Hashing', () => {
  it('should hash password correctly', async () => {
    const password =
      'securePassword123'
    const hash = await hashPassword(password)

    expect(hash).toBeTruthy()
    expect(hash).toMatch(/^[a-f0-9]+:[a-f0-9]+$/) // salt:hash 形式
  })

  it('should verify correct password', async () => {
    const password =
      'securePassword123'
    const hash = await hashPassword(password)
    const isValid = await verifyPassword(password, hash)

    expect(isValid).toBe(true)
  })

  it('should reject wrong password', async () => {
    const password =
      'securePassword123'
    const wrongPassword =
      'wrongPassword'
    const hash = await hashPassword(password)
    const isValid = await verifyPassword(wrongPassword, hash)

    expect(isValid).toBe(false)
  })

  it('should generate unique hashes for same password', async () => {
    const password =
      'securePassword123'
    const hash1 = await hashPassword(password)
    const hash2 = await hashPassword(password)

    expect(hash1).not.toBe(hash2) // ソルトが異なる
  })
})
```

**テストの実行:**

```bash
cd packages/api
pnpm test crypto
```

---

### 統合テスト

**ファイル:** `packages/api/src/__tests__/api/auth/login.test.ts`

```typescript
import { describe, it, expect, beforeAll, afterAll } from 'vitest'
import { buildTestServer } from '../helpers'

describe('POST /api/v1/auth/login', () => {
  let server: any

  beforeAll(async () => {
    server = await buildTestServer()
  })

  afterAll(async () => {
    await server.close()
  })

  it('should login with valid credentials', async () => {
    const response = await server.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {
        email: 'test@example.com',
        password: 'password123',
      },
    })

    expect(response.statusCode).toBe(200)
    expect(response.json()).toMatchObject({
      userId: expect.any(String),
      email: 'test@example.com',
      sessionToken: expect.any(String),
    })
  })

  it('should reject invalid credentials', async () => {
    const response = await server.inject({
      method: 'POST',
      url: '/api/v1/auth/login',
      payload: {
        email: 'test@example.com',
        password: 'wrongpassword',
      },
    })

    expect(response.statusCode).toBe(401)
    expect(response.json()).toMatchObject({
      error: 'Invalid email or password',
    })
  })
})
```

**テストの実行:**

```bash
cd packages/api
pnpm test:coverage
```

---

## セキュリティパターン

### 入力のサニタイズ

```typescript
// 悪い例: サニタイズされていない入力
const query = `SELECT * FROM users WHERE email = '${email}'`

// 良い例: パラメータ化クエリ
const result = await pg.query(
  'SELECT * FROM users WHERE email = $1',
  [email]
)
```

---

### エラーハンドリング

```typescript
// 悪い例: 内部エラーを露出している
reply.send({ error: err.message })

// 良い例: 汎用的なエラーメッセージを返し、詳細はロギング
try {
  await sensitiveOperation()
} catch (error) {
  request.log.error(error) // 詳細をログに記録
  reply.status(500).send({
    error: 'Operation failed',
    message: 'Please try again later',
  })
}
```

---

### タイミングセーフな処理

```typescript
// 悪い例: タイミング攻撃に脆弱
if (user.passwordHash === storedHash) {
  // ログイン
}

// 良い例: timingSafeEqual (crypto モジュール)
import { timingSafeEqual } from 'crypto'
return timingSafeEqual(user.passwordHash, storedHash)
```

---

## コードスタイル

### TypeScript ガイドライン

**厳密な型を使う:**

```typescript
// 悪い例: `any`
function processData(data: any) {
  return data.value
}

// 良い例: 明示的な型
interface UserData {
  value: string
  timestamp: number
}

function processData(data: UserData): string {
  return data.value
}
```

**型アサーションを避ける:**

```typescript
// 悪い例: 型アサーション
const user = data as User

// 良い例: 型ガード
function isUser(data: unknown): data is User {
  return typeof data === 'object' &&
    data !== null &&
    'email' in data &&
    'id' in data
}

if (isUser(data)) {
  // TypeScript は `data` が User であることを把握している
}
```

---

### 命名規則

| 種類 | 規則 | 例 |
|------|-------------|---------|
| インターフェース | PascalCase | `UserProfile` |
| 型 | PascalCase | `SignupRequest` |
| 関数 | camelCase | `hashPassword` |
| 定数 | SCREAMING_SNAKE | `MAX_LOGIN_ATTEMPTS` |
| プライベート | 先頭にアンダースコア | `_internalHelper` |

---

## パフォーマンス最適化

### データベースクエリ

**インデックスを使う:**

```sql
-- 頻出クエリパターン用のインデックスを追加
CREATE INDEX idx_profiles_user_updated
  ON profiles(user_id, updated_at DESC);
```

**必要なカラムだけを選択する:**

```typescript
// 悪い例: SELECT *
const result = await pg.query('SELECT * FROM profiles WHERE user_id = $1', [userId])

// 良い例: 特定のカラムだけ SELECT
const result = await pg.query(
  'SELECT id, cloud_id, name, updated_at FROM profiles WHERE user_id = $1',
  [userId]
)
```

---

### Redis 操作

**パイプラインを使う:**

```typescript
// 悪い例: 複数回のラウンドトリップ
await redis.incr(key)
await redis.expire(key, 3600)

// 良い例: パイプライン(1 回のラウンドトリップ)
const multi = redis.multi()
multi.incr(key)
multi.expire(key, 3600)
await multi.exec()
```

**適切な TTL を設定する:**

```typescript
// ゲストセッション: 1 時間
await redis.setex(sessionKey, JSON.stringify(data), 3600)

// レート制限: 1 時間
await redis.setex(rateKey, count, 3600)

// キャッシュ: 5 分
await redis.setex(cacheKey, value, 300)
```

---

### 暗号化のパフォーマンス

**IV 生成を再利用する:**

```typescript
// 悪い例: 文字ごとに IV を生成(遅い)
for (const char of plaintext) {
  const iv = generateIV() // IV が多すぎる
}

// 良い例: 暗号化ごとに 1 つの IV
const iv = generateIV()
const cipher = createCipheriv('aes-256-gcm', key, iv)
```

---

## デバッグ

### 詳細ロギングの有効化

```bash
# デバッグ用環境変数を設定
DEBUG=* pnpm dev
```

### データベースクエリ

```typescript
// クエリロギングを有効化
const pg = fastify.pg
pg.on('query', (query) => {
  console.log('SQL:', query.sql)
  console.log('Params:', query.params)
})
```

### Redis コマンド

```bash
# Redis 操作を監視
redis-cli monitor
```

---

## デプロイ

### 本番環境向けのビルド

```bash
cd packages/api
pnpm build
```

### 環境変数の検証

```typescript
// 必須の環境変数が欠落していたら即座に失敗させる
const required = [
  'POSTGRES_HOST',
  'POSTGRES_PASSWORD',
  'REDIS_HOST',
  'JWT_SECRET',
]

for (const env of required) {
  if (!process.env[env]) {
    throw new Error(`Missing required environment variable: ${env}`)
  }
}
```

### ヘルスチェック

```typescript
// server.ts に追加
fastify.get('/health', async (request, reply) => {
  // データベースの確認
  try {
    await fastify.pg.query('SELECT 1')
  } catch (error) {
    return reply.status(503).send({ status: 'unhealthy', database: 'disconnected' })
  }

  // Redis の確認
  try {
    await fastify.redis.ping()
  } catch (error) {
    return reply.status(503).send({ status: 'unhealthy', redis: 'disconnected' })
  }

  reply.send({ status: 'healthy', timestamp: new Date().toISOString() })
})
```

---

## よくある問題

### "Module not found" エラー

**原因:** 循環依存

**解決策:**
```typescript
// 悪い例: 循環を引き起こす直接インポート
import { encrypt } from './utils/encryption'

// 良い例: 動的インポート
const { encrypt } = await import('./utils/aes-gcm')
```

---

### "JWT verification failed" エラー

**原因:** トークンの失効または不正な形式

**デバッグ:**
```typescript
try {
  const decoded = fastify.jwt.verify(token)
} catch (error: any) {
  console.error('JWT Error:', {
    name: error.name,
    message: error.message,
    expired: error.expiredAt,
  })
}
```

---

### テスト中の "Rate limit exceeded"

**原因:** テスト間で Redis がフラッシュされていない

**解決策:**
```typescript
afterEach(async () => {
  await redis.flushall() // すべてのキーをクリア
})
```

---

## リソース

### 内部

- [アーキテクチャ](./architecture) - システム設計
- **API リファレンス** - エンドポイントのドキュメント
- **セキュリティ** - セキュリティ分析
- [デプロイ](./deployment) - セットアップガイド

### 外部

- [Fastify ドキュメント](https://fastify.io/docs/latest/)
- [PostgreSQL ドキュメント](https://www.postgresql.org/docs/)
- [Redis ドキュメント](https://redis.io/docs/)
- [JWT.io](https://jwt.io/)
- [NIST SP 800-38B](https://csrc.nist.gov/pubs/detail/SP-800-38B)

---

## ヘルプの入手

### 質問がある場合

- 📧 GitHub issue を作成(セキュリティ関連以外)
- 💬 Discord の `#idiomark` に参加
- 📧 メール: dev@idiomark.org

### セキュリティ上の問題の場合

- 🔒 メール: security@idiomark.org
- 🔑 PGP: `0xABCD1234...`(公開済み)
- ⏱️ 開示期間: 90 日間

---

## 変更履歴

| バージョン | 日付 | 変更内容 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | 開発者ガイド初版 |
