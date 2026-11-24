# Idiomark Cloud 実装サマリー

**日付：** 2026-02-19
**ステータス：** V1 完了

---

## 概要

Idiomark Cloud は、Idiomark のための自己主権アイデンティティインフラストラクチャを提供します。ユーザーは暗号鍵を所有し、単一のアイデンティティを使って任意の AI プラットフォームで認証できます。

---

## アーキテクチャ

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│   Web Frontend  │────▶│    API Server   │────▶│   PostgreSQL    │
│  (Next.js)      │     │   (Fastify)     │     │   Database      │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │
        │                       │
        ▼                       ▼
┌─────────────────┐     ┌─────────────────┐
│   Extension     │────▶│   Cabinet API   │
│   (Chrome/FF)   │     │   (Profile Sync)│
└─────────────────┘     └─────────────────┘
```

---

## 構築されたコンポーネント

### 1. バックエンド API（`packages/api`）

| コンポーネント | ファイル | 説明 |
|-----------|------|-------------|
| アイデンティティ生成 | `lib/identity.ts` | Ed25519 キー生成、署名、検証 |
| アダプターサインアップ | `routes/api/auth/adapter-signup.ts` | OAuth ベースのアカウント作成 |
| チャレンジ認証 | `routes/api/auth/challenge.ts` | チャレンジ・レスポンス認証 |
| GitHub OAuth | `routes/api/auth/oauth-github.ts` | 実際の GitHub OAuth フロー |
| プロフィールサービス | `services/profile.service.ts` | プロフィールの CRUD 操作 |

### 2. Web フロントエンド（`web/app/cloud`）

| ページ | ルート | 説明 |
|------|-------|-------------|
| ダッシュボード | `/cloud` | 拡張機能の状態表示付きアダプターサインアップ |
| ダッシュボード | `/cloud/dashboard` | OAuth コールバックハンドラー |
| プロフィール | `/cloud/profile` | パーソナリティプロフィールの表示/編集 |
| アカウント | `/cloud/account` | アイデンティティとアダプターの管理 |
| レイアウト | `layout.tsx` | ログアウト付きの共有ナビゲーション |

### 3. ブラウザ拡張（`packages/browser-extension`）

| コンポーネント | 説明 |
|-----------|-------------|
| `cloud-api.ts` | チャレンジ・レスポンス認証付き API クライアント |
| `background.ts` | 拡張機能のバックグラウンドワーカー |
| `idiomark-web.ts` | Web アプリ通信のためのコンテンツスクリプト |

### 4. ドキュメント（`docs/cloud`）

| ドキュメント | 説明 |
|----------|-------------|
| `README.md` | ユーザーガイド |
| `API.md` | 開発者向け統合 |
| `DEVELOPER.md` | 技術的な実装 |
| `SECURITY.md` | セキュリティ対策 |

---

## セキュリティ機能

### 認証

| 機能 | 実装 |
|---------|---------------|
| 自己主権アイデンティティ | クライアント側で生成された Ed25519 キー |
| プライベートキーの保存 | ブラウザ拡張の chrome.storage |
| チャレンジ・レスポンス | パスワードレス認証 |
| JWT セッション | 7 日で失効 |
| ログアウト | セッションを消去してホームへリダイレクト |

### 保護対策

| 機能 | 実装 |
|---------|---------------|
| 削除確認 | "DELETE MY IDENTITY" の入力が必要 |
| Raw JSON トグル | デフォルトで非表示 |
| オリジン検証 | postMessage は許可されたオリジンのみ |
| セッションクッキー | httpOnly、本番環境では secure |

---

## ユーザーフロー

### 新規ユーザーのサインアップ

```
1. User visits /cloud
2. Clicks GitHub adapter
3. Redirects to GitHub OAuth
4. Authorizes on GitHub
5. Redirects to /cloud/dashboard
6. Identity created, session stored
7. Extension receives identity via postMessage
```

### 帰ってきたユーザー

```
1. User visits /cloud
2. Extension detected, shows "connected" status
3. Extension auto-authenticates via challenge-response
4. Profile synced from Cabinet API
```

### プロフィールの作成

```
1. User visits /cloud/profile (no profile)
2. Clicks "Create Profile"
3. Redirects to /extract
4. Selects platforms, authenticates
5. Personality extracted
6. Profile saved to cloud
```

---

## 環境変数

### バックエンド（`packages/api/.env`）

```bash
# GitHub OAuth
GITHUB_CLIENT_ID=your-client-id
GITHUB_CLIENT_SECRET=your-client-secret

# URLs
FRONTEND_URL=http://localhost:3001

# Auth
JWT_SECRET=your-jwt-secret
COOKIE_SECRET=your-cookie-secret

# Database
DATABASE_URL=postgres://...
```

### フロントエンド（`web/.env.local`）

```bash
NEXT_PUBLIC_API_URL=http://localhost:3002
```

---

## データベーススキーマ

### users
```sql
id              UUID PRIMARY KEY
github_id       TEXT UNIQUE
username        TEXT
email           TEXT
avatar_url      TEXT
created_at      TIMESTAMP
```

### profiles
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
name            TEXT
personality     JSONB
public_key      TEXT UNIQUE
created_at      TIMESTAMP
updated_at      TIMESTAMP
```

### refresh_tokens
```sql
id              UUID PRIMARY KEY
user_id         UUID REFERENCES users
token           TEXT UNIQUE
expires_at      TIMESTAMP
created_at      TIMESTAMP
```

---

## API エンドポイント

### 認証

| メソッド | エンドポイント | 説明 |
|--------|----------|-------------|
| POST | `/api/v1/auth/adapter-signup` | OAuth 経由でアカウントを作成 |
| POST | `/api/v1/auth/challenge` | 署名用のチャレンジを取得 |
| POST | `/api/v1/auth/verify-challenge` | 署名済みチャレンジを検証 |
| GET | `/api/v1/auth/me` | 現在のユーザーを取得 |
| POST | `/api/v1/auth/logout` | セッションを終了 |
| GET | `/api/v1/auth/oauth/github` | GitHub OAuth を開始 |
| GET | `/api/v1/auth/oauth/github/callback` | OAuth コールバック |

### プロフィール

| メソッド | エンドポイント | 説明 |
|--------|----------|-------------|
| GET | `/api/v1/profiles` | ユーザーのプロフィール一覧を取得 |
| POST | `/api/v1/profiles` | プロフィールを作成 |
| GET | `/api/v1/profiles/:id` | プロフィールを取得 |
| PUT | `/api/v1/profiles/:id` | プロフィールを更新 |
| DELETE | `/api/v1/profiles/:id` | プロフィールを削除 |
| POST | `/api/v1/profiles/:id/share` | 共有トークンを生成 |

---

## 拡張機能との通信

### メッセージタイプ

| タイプ | 方向 | 説明 |
|------|-----------|-------------|
| `Idiomark_CHECK_EXTENSION` | Web → Extension | インストール済みか確認 |
| `Idiomark_EXTENSION_READY` | Extension → Web | 拡張機能の状態 |
| `Idiomark_IDENTITY_TRANSFER` | Web → Extension | OAuth 後にアイデンティティを送信 |
| `Idiomark_IDENTITY_TRANSFER_RESULT` | Extension → Web | 転送結果 |
| `Idiomark_REQUEST_SYNC` | Web → Extension | プロフィール同期をトリガー |
| `Idiomark_SYNC_RESULT` | Extension → Web | 同期結果 |

---

## 既知の制限事項

| 制限事項 | 状態 | 計画 |
|------------|--------|------|
| GitHub OAuth のみ | 現状 | Twitter、Discord などを追加 |
| レート制限なし | TODO | 本番前に追加 |
| インメモリのチャレンジストア | 現状 | Redis に置き換え |
| 2FA なし | 将来 | 2026 年 Q2 |
| セッション管理 UI なし | 将来 | セッションの表示/取り消し |

---

## テスト

### ユニットテスト

```bash
cd packages/api && pnpm test
```

### E2E テスト

```bash
cd web && pnpm e2e cloud
```

### 手動テスト

1. API を起動：`cd packages/api && pnpm dev`
2. Web を起動：`cd web && pnpm dev`
3. アクセス：http://localhost:3001/cloud
4. GitHub をクリック → OAuth を完了
5. ダッシュボードにユーザー情報が表示されることを確認

---

## デプロイチェックリスト

- [ ] GitHub OAuth アプリの設定
- [ ] 環境変数の設定
- [ ] データベースマイグレーションの実行
- [ ] HTTPS の有効化
- [ ] CORS オリジンの設定
- [ ] チャレンジ用 Redis のセットアップ
- [ ] レート制限の追加
- [ ] ロギングの設定

---

## コミット履歴

| SHA | 説明 |
|-----|-------------|
| `437d131` | チャレンジベースの認証 |
| `55e5d5a` | Cloud ナビリンク |
| `a4cb3ad` | Cloud ダッシュボードページ |
| `c0788f0` | 拡張機能のアイデンティティ保存 |
| `e726621` | ポップアップ UI の簡素化 |
| `982517f` | 統合テスト |
| `4d4eb92` | メインサイトのデザインに合わせる |
| `9097814` | Raw JSON トグル |
| `e5ab0c2` | ログアウト + 削除確認 |
| `cf5d8c0` | フロントエンドの再デザイン |

---

## 次のステップ

1. **実際の OAuth** - Twitter、Discord、Bluesky の追加
2. **レート制限** - 認証エンドポイントの保護
3. **Redis** - インメモリのチャレンジストアの置き換え
4. **2FA** - 二要素認証
5. **セッション管理** - セッションの表示/取り消し
6. **監査ロギング** - セキュリティイベントの追跡
