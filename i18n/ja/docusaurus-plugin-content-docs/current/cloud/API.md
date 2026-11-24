# Idiomark Cloud - API 統合

フロントエンドがバックエンド API に接続する仕組みについて説明します。

## アーキテクチャ

```
┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │
│  (Next.js)      │     │   (Fastify)     │
└─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │     │   PostgreSQL    │
│   (Chrome/FF)   │────▶│   Database      │
└─────────────────┘     └─────────────────┘
```

## 認証フロー {#authentication-flow}

### 初回サインアップ

```
1. ユーザーがアダプターボタンをクリック
2. フロントエンドが /api/v1/auth/adapter-signup を呼び出す
3. バックエンドが Ed25519 キーペアを生成
4. プライベートキーはフロントエンドに一度だけ返される
5. ユーザーが OAuth プロバイダーで認証
6. バックエンドが公開キー、ユーザー ID、プロバイダーを保存
7. JWT トークンが発行される
```

### 帰ってきたユーザー

```
1. ユーザーがアダプターボタンをクリック
2. フロントエンドが /api/v1/auth/challenge にチャレンジを要求
3. バックエンドがランダムなチャレンジ文字列を返す
4. フロントエンドが保存済みのプライベートキーでチャレンジに署名
5. フロントエンドが署名を /api/v1/auth/verify-challenge に送信
6. バックエンドが公開キーに対して署名を検証
7. JWT トークンが発行される
```

## API エンドポイント {#api-endpoints}

### 認証

| エンドポイント | メソッド | 説明 |
|----------|--------|-------------|
| `/api/v1/auth/adapter-signup` | POST | OAuth 経由でアカウントを作成 |
| `/api/v1/auth/challenge` | POST | 署名用のチャレンジを取得 |
| `/api/v1/auth/verify-challenge` | POST | 署名済みチャレンジを検証 |
| `/api/v1/auth/me` | GET | 現在のユーザー情報を取得 |
| `/api/v1/auth/logout` | POST | セッションを終了 |

### プロフィール

| エンドポイント | メソッド | 説明 |
|----------|--------|-------------|
| `/api/v1/profiles` | GET | ユーザーのプロフィール一覧を取得 |
| `/api/v1/profiles` | POST | 新しいプロフィールを作成 |
| `/api/v1/profiles/:id` | GET | 特定のプロフィールを取得 |
| `/api/v1/profiles/:id` | PUT | プロフィールを更新 |
| `/api/v1/profiles/:id` | DELETE | プロフィールを削除 |
| `/api/v1/profiles/:id/share` | POST | 共有トークンを生成 |

## リクエスト/レスポンスの例

### サインアップ

**リクエスト：**
```http
POST /api/v1/auth/adapter-signup
Content-Type: application/json

{
  "provider": "github",
  "code": "abc123-oauth-code"
}
```

**レスポンス：**
```json
{
  "success": true,
  "data": {
    "token": "eyJhbGciOiJIUzI1NiIs...",
    "profile": {
      "id": "user_abc123",
      "identity": {
        "publicKey": "MCowBQYDK2VwAyEA...",
        "privateKey": "MC4CAQAwBQYDK2VwBS..."  // ONLY on signup!
      }
    },
    "isNewUser": true
  }
}
```

### チャレンジ

**リクエスト：**
```http
POST /api/v1/auth/challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA..."
}
```

**レスポンス：**
```json
{
  "challenge": "idiomark-challenge-1234567890-abc-xyz"
}
```

### チャレンジの検証

**リクエスト：**
```http
POST /api/v1/auth/verify-challenge
Content-Type: application/json

{
  "publicKey": "MCowBQYDK2VwAyEA...",
  "signature": "signature-base64-string"
}
```

**レスポンス：**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs..."
}
```

## エラー処理

すべてのエラーは以下の形式に従います：

```json
{
  "success": false,
  "error": "Error message",
  "code": "ERROR_CODE"
}
```

一般的なエラーコード：

| コード | 説明 |
|------|-------------|
| `INVALID_PROVIDER` | サポートされていない OAuth プロバイダー |
| `INVALID_CODE` | OAuth コードが無効または期限切れ |
| `CHALLENGE_EXPIRED` | チャレンジの有効期限が切れている |
| `INVALID_SIGNATURE` | 署名の検証に失敗 |
| `USER_NOT_FOUND` | 公開キーがどのユーザーにも関連付けられていない |

## トークンの使用

Authorization ヘッダーに JWT を含めてください：

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIs...
```

トークンは 7 日で失効します。チャレンジフローで再認証して更新してください。
