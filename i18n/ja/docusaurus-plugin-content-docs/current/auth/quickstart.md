# 認証・暗号化クイックスタート

**バージョン:** 1.0.0
**最終更新:** 2025-02-13
**読了時間:** 約 10 分

---

## 概要

Idiomark は、以下のコア機能を持つ**独自実装の認証・暗号化システム**を提供します:

| 機能 | 実装 |
|----------|----------------|
| **ゲストモード** | Redis セッション(TTL 1 時間) |
| **認証** | scrypt パスワードハッシュ + JWT トークン |
| **暗号化** | AES-256-GCM(ユーザーごとの鍵) |
| **MFA** | TOTP (RFC 6238) - Google Authenticator 互換 |
| **コンプライアンス** | GDPR、BIPA、CCPA に設計レベルで準拠 |

**重要な設計判断:** ユーザーごとの暗号化により、**開発者自身でもユーザーデータを読むことはできません**。

---

## 5 分でできるセットアップ

### 1. クローンとインストール

```bash
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark
pnpm install
```

### 2. サービスの起動(Docker)

```bash
docker-compose up -d
# PostgreSQL(ポート 5432)と Redis(ポート 6379)を起動
```

### 3. データベースの初期化

```bash
cd packages/api
pnpm db:migrate
pnpm db:seed
```

### 4. 開発サーバーの起動

```bash
# ターミナル 1: API サーバー(ポート 3000)
cd packages/api && pnpm dev

# ターミナル 2: Web アプリ(ポート 3001)
cd web && pnpm dev
```

### 5. セットアップの確認

```bash
# API のヘルスチェック
curl http://localhost:3000/api/health

# Web アプリを開く
open http://localhost:3001
```

---

## 基本概念(5 分でわかる)

### ゲストフロー

```
ユーザーが Idiomark ファイルをアップロード
    ↓
ゲストセッションを作成(Redis、TTL 1 時間)
    ↓
パーソナリティを抽出
    ↓
結果をゲストセッションに保存
    ↓
プロンプト:「アカウントを作成して保存」
    ↓
[ユーザーがサインアップをクリック → 移行]
```

**ゲストセッション**は Redis 上の一時的な保存領域です。ユーザーがサインアップすると、データは次のように処理されます:
1. PostgreSQL へ移行
2. ユーザー個人の鍵で暗号化
3. ゲストセッションを失効

---

### 認証フロー

```
ユーザーがメール/パスワードを入力
    ↓
scrypt 検証 (N=16384)
    ↓
JWT トークンを生成(有効期限 30 日)
    ↓
トークンを httpOnly クッキーに保存
    ↓
以降のリクエストを検証
```

**重要なポイント:**
- パスワードは **scrypt** でハッシュ化(メモリ困難性により総当たり攻撃に強い)
- JWT トークンは **httpOnly クッキー**に保存(XSS では盗めない)
- トークンは **30 日**で失効

---

### 暗号化フロー

```
ユーザーのサインアップ
    ↓
一意の 32 バイト暗号化鍵を生成
    ↓
鍵を user_encryption_keys テーブルに保存
    ↓
[ユーザーがプロフィールを作成]
    ↓
パーソナリティデータをユーザーの鍵で暗号化
    ↓
データベースには暗号文のみ保存
    ↓
[ユーザーが後でログイン]
    ↓
ユーザーの鍵でデータを復号
```

**重要:** 鍵はユーザーごとに持ちます。データベース管理者でもパーソナリティデータを読むことはできません。

---

## よくあるタスク(コピペで使える)

### ゲストセッションの作成

```typescript
// packages/api/src/lib/session-store.ts
import { createGuestSession } from './session-store'

const session = await createGuestSession({
  idiomarkData: { ... },
  results: { ... },
})

// レスポンス:
{
  "id": "guest_abc123...",
  "expiresAt": "2025-02-13T11:00:00.000Z"
}
```

**API エンドポイント:** `POST /api/v1/guest-sessions`

---

### ユーザーのサインアップ

```bash
curl -X POST http://localhost:3000/api/v1/auth/signup \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123",
    "consents": {
      "dataProcessing": true,
      "marketing": false
    }
  }'
```

**レスポンス:**
```json
{
  "userId": "550e8400-...",
  "sessionToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**ゲストからの引き継ぎ:** ゲストデータを移行するには `Cookie: guest_session_id=<id>` を含めてください。

---

### ユーザーのログイン

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "user@example.com",
    "password": "securePassword123"
  }'
```

**レスポンス:** `session_token` クッキー(httpOnly)を設定

---

### 暗号化プロフィールの作成

```typescript
// packages/api/src/utils/aes-gcm.ts
import { encrypt, generateKey } from './aes-gcm'

// ユーザーの暗号化鍵を取得
const userKey = await getUserEncryptionKey(userId)

// パーソナリティデータを暗号化
const encrypted = encrypt(personalityData, userKey)

// データベースに保存
await pg.query(
  'INSERT INTO profiles (user_id, personality_encrypted, iv, tag) VALUES ($1, $2, $3, $4)',
  [userId, encrypted.ciphertext, encrypted.iv, encrypted.tag]
)
```

**API エンドポイント:** `POST /api/v1/profiles`(認証が必要)

---

### MFA(TOTP)の有効化

```bash
# ステップ 1: セットアップを開始
curl -X POST http://localhost:3000/api/v1/mfa/setup \
  -H "Cookie: session_token=<token>"

# レスポンス: { "token": "verification_token_from_email" }

# ステップ 2: セットアップを完了(TOTP コードを入力)
curl -X POST http://localhost:3000/api/v1/mfa/enable \
  -H "Content-Type: application/json" \
  -H "Cookie: session_token=<token>" \
  -d '{
    "token": "verification_token_from_email",
    "code": "123456"
  }'
```

**レスポンス:**
```json
{
  "secret": "encrypted_secret...",
  "uri": "otpauth://totp/...",
  "backupCodes": ["12345678", ...]
}
```

---

## フロントエンドの統合

### Auth コンテキストの利用

```typescript
// web/app/page.tsx
'use client'

import { useAuth } from '@/app/providers/auth-provider'

export default function MyPage() {
  const { user, isAuthenticated, isLoading } = useAuth()

  if (isLoading) return <div>...</div>
  if (!isAuthenticated) return <div>Please sign in</div>

  return <div>Welcome, {user.email}</div>
}
```

### 認証対応の保存ボタン

```typescript
// web/components/playground/save-button.tsx
import { SaveButton } from '@/components/playground/save-button'

<SaveButton
  idiomarkData={myPersonalityData}
  filename="my-profile.idiomark.json"
/>
```

**動作:**
- **ゲスト:** ダウンロードプロンプト + アカウント作成の CTA
- **ログイン済み:** 暗号化されたクラウドストレージに保存

---

## 環境変数

**開発に必要な最小構成:**

```bash
# Database
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=idiomark_protocol
POSTGRES_USER=idiomark_user
POSTGRES_PASSWORD=dev_password_123

# Redis
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=dev_password_123
REDIS_DB=0

# API
API_PORT=3000
NODE_ENV=development
JWT_SECRET=dev_jwt_secret_minimum_32_characters

# Frontend
NEXT_PUBLIC_API_URL=http://localhost:3000
```

**シークレットの生成:**

```bash
# JWT シークレット(32 バイト以上)
openssl rand -base64 32

# データベースパスワード(24 バイト以上)
openssl rand -base64 24

# Redis パスワード(24 バイト以上)
openssl rand -base64 24
```

---

## データベーススキーマ

### users

```sql
CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  gdpr_consent_at TIMESTAMPTZ,
  marketing_consent_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_encryption_keys

```sql
CREATE TABLE user_encryption_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  key TEXT NOT NULL,          -- Base64 エンコードされた 32 バイト鍵
  algorithm VARCHAR(50) NOT NULL DEFAULT 'aes-256-gcm',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### profiles

```sql
CREATE TABLE profiles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  cloud_id VARCHAR(255) UNIQUE NOT NULL,
  name VARCHAR(255) NOT NULL,
  idiomark_version VARCHAR(50) NOT NULL,
  personality_encrypted TEXT NOT NULL,  -- AES-256-GCM 暗号文
  iv VARCHAR(255) NOT NULL,               -- 初期化ベクトル
  tag VARCHAR(255) NOT NULL,              -- 認証タグ
  encrypted_at TIMESTAMPTZ NOT NULL,
  is_public BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

### user_mfa

```sql
CREATE TABLE user_mfa (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  secret_encrypted TEXT NOT NULL,     -- TOTP シークレット(暗号化済み)
  uri_encrypted TEXT NOT NULL,        -- otpauth:// URI(暗号化済み)
  backup_codes_encrypted TEXT,       -- バックアップコード(暗号化済み)
  iv VARCHAR(255) NOT NULL,
  tag VARCHAR(255) NOT NULL,
  verified_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
```

---

## API エンドポイント早見表

### ゲストセッション

| メソッド | エンドポイント | 認証 | 説明 |
|--------|----------|------|-------------|
| POST | /api/v1/guest-sessions | ❌ | ゲストセッションの作成 |
| GET | /api/v1/guest-sessions/:id | ❌ | ゲストセッションの取得 |
| PATCH | /api/v1/guest-sessions/:id | ❌ | ゲストセッションの更新 |
| DELETE | /api/v1/guest-sessions/:id | ❌ | ゲストセッションの失効 |

### 認証

| メソッド | エンドポイント | 認証 | 説明 |
|--------|----------|------|-------------|
| POST | /api/v1/auth/signup | ❌ | アカウントの作成 |
| POST | /api/v1/auth/login | ❌ | ログイン |
| POST | /api/v1/auth/logout | ❌ | ログアウト |

### プロフィール

| メソッド | エンドポイント | 認証 | 説明 |
|--------|----------|------|-------------|
| GET | /api/v1/profiles | ✅ | プロフィール一覧 |
| GET | /api/v1/profiles/:id | ✅ | プロフィール取得(復号) |
| POST | /api/v1/profiles | ✅ | プロフィール作成(暗号化) |
| PUT | /api/v1/profiles/:id | ✅ | プロフィール更新 |
| DELETE | /api/v1/profiles/:id | ✅ | プロフィール削除 |
| POST | /api/v1/profiles/:id/share | ✅ | 共有トークンの生成 |
| GET | /api/v1/profiles/import/:token | ✅ | 共有プロフィールのインポート |

### MFA

| メソッド | エンドポイント | 認証 | 説明 |
|--------|----------|------|-------------|
| GET | /api/v1/mfa/status | ✅ | MFA 有効状態の確認 |
| POST | /api/v1/mfa/setup | ✅ | MFA セットアップの開始 |
| POST | /api/v1/mfa/enable | ✅ | MFA セットアップの完了 |
| POST | /api/v1/mfa/disable | ✅ | MFA の無効化 |
| POST | /api/v1/mfa/verify | ✅ | TOTP コードの検証 |

---

## レート制限

| エンドポイント | 上限 | ウィンドウ | スコープ |
|----------|-------|--------|-------|
| POST /auth/signup | 5 回/時間 | 1 時間 | IP アドレス |
| POST /auth/login | 20 回/時間 | 1 時間 | IP アドレス |
| POST /guest-sessions | 5 回/時間 | 1 時間 | IP アドレス |
| PATCH /guest-sessions/:id | 20 回/時間 | 1 時間 | IP アドレス |

**レスポンスヘッダー(制限時):**
```http
X-RateLimit-Limit: 5
X-RateLimit-Remaining: 3
X-RateLimit-Reset: 1739462400
```

---

## セキュリティチェックリスト

### 開発環境

- [ ] 環境変数の設定(ローカルでは `.env` を使用)
- [ ] PostgreSQL パスワードを `dev_password_123` 以外にする(新規生成)
- [ ] Redis パスワードを `dev_password_123` 以外にする(新規生成)
- [ ] JWT_SECRET を `dev_jwt_secret_...` 以外にする(新規生成)
- [ ] `NODE_ENV=development`(本番フラグを防止)

### 本番環境

- [ ] `NODE_ENV=production`
- [ ] データベースパスワード: ランダム 24 バイト以上
- [ ] Redis パスワード: ランダム 24 バイト以上
- [ ] JWT_SECRET: ランダム 32 バイト以上
- [ ] HTTPS の有効化(SSL/TLS 証明書)
- [ ] ファイアウォールの設定(UFW またはクラウドプロバイダー)
- [ ] バックアップの自動化(日次)
- [ ] モニタリングの設定(Datadog/NewRelic)
- [ ] fail2ban のインストール(総当たり攻撃対策)
- [ ] CSP ヘッダーの設定
- [ ] データベースアクセスの制限(IP ホワイトリスト)

---

## トラブルシューティング

### "Module not found" エラー

**原因:** 循環依存

**解決策:** 動的インポートを使う
```typescript
// 変更前
import { encrypt } from './utils/aes-gcm'

// 変更後
const { encrypt } = await import('./utils/aes-gcm')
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

### "Guest session not found" エラー

**原因:** セッションの失効(TTL 1 時間)または無効な ID

**デバッグ:**
```bash
redis-cli
> GET guest:abc123...
(nil)  # セッションが存在しない
```

---

### "Authentication tag mismatch" エラー

**原因:** データの改ざん、または暗号化鍵の不一致

**デバッグ:**
```typescript
// 鍵の取得を検証
const userKey = await getUserEncryptionKey(userId)
console.log('Key found:', !!userKey)

// IV 形式を検証
const ivBuffer = Buffer.from(encrypted.iv, 'base64')
console.log('IV length:', ivBuffer.length) // 12 であるべき
```

---

## 次のステップ

1. **アーキテクチャを読む** - [アーキテクチャの完全なドキュメント](./architecture)
2. **API を確認する** - API リファレンス(未公開)
3. **セキュリティを理解する** - [セキュリティドキュメント](/SECURITY)
4. **デプロイする** - [デプロイガイド](./deployment)
5. **コントリビュートする** - [開発者ガイドライン](./developer)

---

## サポート

- 📧 **Issue:** [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues)
- 💬 **Discord:** `#idiomark` チャンネル
- 📧 **メール:** dev@pcol.org

---

## 変更履歴

| バージョン | 日付 | 変更内容 |
|---------|------|---------|
| 1.0.0 | 2025-02-13 | クイックスタートガイド初版 |
