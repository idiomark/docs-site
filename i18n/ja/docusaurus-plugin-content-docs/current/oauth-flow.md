# Idiomark OAuth フローアーキテクチャ

## 目的

Idiomark は**デジタル自己主権**のために設計されています —— ユーザーは公式の OAuth 認証を通じて**自分自身の**パーソナリティデータを抽出します。これはスクレイピングツールではありません。

## 認証パターン

### 1. OAuth 2.0（自己主権の推奨方式）

**フロー：**
```
┌─────────────┐         ┌─────────────┐         ┌─────────────┐
│    Idiomark      │         │   Platform   │         │     User    │
│   (Web UI)  │         │   (GitHub,   │         │  (Browser)   │
│             │         │   Twitter,    │         │             │
└──────┬──────┘         │   Reddit...)  │         └──────┬──────┘
       │               └──────┬──────┘               │
       │                      │                       │
   1. Click                     │                  2. Redirect
      "Connect"                      │                  to platform
              │                            │                 login
              ▼                            │
    Generate                       ◄────────────────────────┘
   state+nonce
      & redirect
       to
    platform
       │
       │
    3. Store
     state
   (session)
       │
       │
    4. Redirect
    user with:
    - client_id
    - redirect_uri
    - scope
    - state
       │
       ▼
┌─────────────────────────────────┐
│     User logs in           │
│     & grants permission     │
│     to YOUR OWN account     │
└────────────┬────────────────┘
             │
   5. Platform
    redirects
   back with:
   - code
   - state
             │
             ▼
┌─────────────────────────────────┐
│   Idiomark receives callback      │
│   - Verify state           │
│   - Exchange code for token │
│   - Store token securely    │
└────────────┬────────────────┘
             │
   6. Use token
   to fetch
   AUTHENTICATED
   USER'S OWN
   DATA
```

**重要なポイント：**
- ユーザーは**自分自身のアカウント**へのアクセスを許可する
- トークンが許可するのは**認証済みユーザー本人のデータ**へのアクセスのみ
- Idiomark は他のユーザーのデータを取得できない
- スコープは明示的に指定する（例： `read:org`、`read:user`）

---

### 2. Bot トークン（Discord、Slack、Telegram）

**パターン：**
```
User creates bot on platform → Gets bot token → Invites bot to THEIR servers
```

**アクセス範囲：**
- Bot は**招待されたサーバー/チャンネル**にのみアクセスできる
- 招待されていないサーバーにはアクセスできない
- 表示できるのはそれらのサーバーのメッセージのみ

**セキュリティ：**
- Bot トークンは**サーバー側の秘密**として扱う（クライアントコードに露出させない）
- Bot の招待はユーザー自身が行う必要がある（Idiomark が自動招待することはない）

---

### 3. ローカルファイルインポート（Signal、WhatsApp）

**パターン：**
```
User exports data from platform → Uploads .idiomark/.db file → Parser reads local file
```

**アクセス範囲：**
- **ローカルでエクスポートされたファイルのみ**を読み取る
- API アクセスは不要
- ファイルはユーザーが明示的に提供する

**セキュリティ：**
- 処理は**クライアント側のみ**で行われる
- 外部サーバーにデータを送信しない
- 解析後、ファイルは破棄される

---

### 4. セッション Cookie / スクレイピング（TikTok、Behance）

**パターン：**
```
User provides session cookies → Scrapes public profile → Fragile, may violate ToS
```

**アクセス範囲：**
- **公開データのみ**（誰でも見られる内容）
- 脆弱（cookie は失効し、プラットフォームはスクレイパーをブロックする）
- プラットフォームの利用規約に違反する可能性がある

**免責事項：**
- 本格的な利用には非推奨
- 公式 API が存在しない場合にのみ使用
- UI で「スクレイピング」と明示すること

---

## 実装チェックリスト

### OAuth アダプタごとに

- [ ] プラットフォームの開発者ポータルで OAuth アプリを登録
- [ ] リダイレクト URI を設定： `https://your-domain.com/api/oauth/callback/{platform}`
- [ ] `client_id` と `client_secret` を環境変数に保存
- [ ] CSRF 対策として state パラメータを実装
- [ ] アクセストークンを安全に保存（httpOnly cookie または暗号化 DB）
- [ ] リフレッシュトークン対応（プラットフォームが提供している場合）
- [ ] トークン失効の適切な処理
- [ ] アクセス取り消しのための「切断」ボタンを提供

### セキュリティ要件

- localStorage にトークンを保存**しない**（XSS に対して脆弱）
- クライアント側コードで `client_secret` を露出**しない**
- OAuth コールバックには**必ず** HTTPS を使用
- コールバック時に state パラメータを**必ず**検証
- パブリッククライアントには**必ず** PKCE（Proof Key for Code Exchange）を使用

---

## プラットフォーム別 OAuth URL

### GitHub
- **認証 URL：** `https://github.com/login/oauth/authorize`
- **トークン URL：** `https://github.com/login/oauth/access_token`
- **スコープ：** `read:user`、`read:org`、`repo`（プライベートリポジトリ用）
- **ドキュメント：** https://docs.github.com/en/apps/oauth-apps

### Twitter/X
- **認証 URL：** `https://twitter.com/i/oauth2/authorize`
- **トークン URL：** `https://api.twitter.com/2/oauth2/token`
- **スコープ：** `tweet.read`、`users.read`、`like.read`
- **ドキュメント：** https://developer.twitter.com/en/docs/authentication/oauth-2-0

### Reddit
- **認証 URL：** `https://www.reddit.com/api/v1/authorize`
- **トークン URL：** `https://www.reddit.com/api/v1/access_token`
- **スコープ：** `read`、`identity`、`history`、`subscribe`
- **ドキュメント：** https://github.com/reddit-archive/reddit/wiki/OAuth2

### Discord
- **認証 URL：** `https://discord.com/oauth2/authorize`
- **トークン URL：** `https://discord.com/api/oauth2/token`
- **スコープ：** Bot 固有（`identify`、`guilds`、`messages.read`）
- **ドキュメント：** https://discord.com/developers/docs/topics/oauth2

---

## 例：コールバックハンドラ（Next.js App Router）

```typescript
// app/api/oauth/callback/[platform]/route.ts

import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  request: NextRequest,
  { params }: { params: { platform: string } }
) {
  const searchParams = request.nextUrl.searchParams
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const error = searchParams.get('error')

  // Handle errors
  if (error) {
    return NextResponse.redirect(
      `/extract?error=${encodeURIComponent(error)}`
    )
  }

  // Verify state (CSRF protection)
  const savedState = await getStoredState(state)
  if (!savedState) {
    return NextResponse.redirect('/extract?error=invalid_state')
  }

  // Exchange code for token
  const token = await exchangeCodeForToken(params.platform, code)

  // Store token securely (httpOnly cookie)
  const response = NextResponse.redirect('/extract')
  response.cookies.set(`idiomark_${params.platform}_token`, token, {
    httpOnly: true,
    secure: true,
    sameSite: 'lax',
    maxAge: 60 * 60 * 24 * 30, // 30 days
    path: '/'
  })

  return response
}
```

---

## トークン保存戦略

### 推奨：サーバー側セッション

```
┌─────────────────────────────────────┐
│  OAuth Callback                 │
│  - Exchange code for token       │
│  - Create encrypted session       │
│  - Return httpOnly cookie        │
└──────────────┬──────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│  Subsequent API Requests         │
│  - Cookie sent automatically    │
│  - Server decrypts session      │
│  - Server makes API call       │
│  - Returns data to client      │
└─────────────────────────────────────┘
```

### 非推奨：クライアント側ストレージ

```
❌ localStorage - Vulnerable to XSS
❌ sessionStorage - Vulnerable to XSS
❌ URL params - Logged in access logs
```

---

## プライバシーと倫理に関する声明

**Idiomark の設計目的：**
- ✅ ユーザーが**自分自身の**デジタルフットプリントを抽出すること
- ✅ ポータブルなパーソナリティプロファイルの作成
- ✅ 個人データに対する自己主権

**Idiomark の非目的：**
- ❌ 他人の公開データのスクレイピング
- ❌ 監視や身元調査
- ❌ 同意のないプライベートデータへのアクセス
- ❌ 競合情報収集

**ユーザーは以下を遵守すること：**
- 自分が所有するアカウントからのみデータを抽出する
- アクセスするデータについて明示的な許可を得る
- プラットフォームの利用規約を遵守する
- データ保護法（GDPR、CCPA）を遵守する

---

*最終更新：2025-02-12*
