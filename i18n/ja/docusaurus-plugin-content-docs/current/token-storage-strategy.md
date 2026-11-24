# トークンストレージ戦略

**日付:** 2026-02-12
**ステータス:** 技術仕様
**対象:** Idiomark Connect、アダプター、Web アプリケーション

## エグゼクティブサマリー

このドキュメントは、Idiomark アプリケーションにおけるトークンストレージ戦略を定義します。推奨アプローチは **ハイブリッドモデル** です: バックエンドのセキュアストレージを使用し、フロントエンドでは短命のセッショントークンを使います。

**基本原則:** 長命のアクセストークンやリフレッシュトークンをブラウザの localStorage に保存してはいけません。バックエンドをセキュアなトークンボールトとして使用します。

---

## 脅威モデル {#threat-model}

### 防ぐ脅威

| 脅威 | 説明 | リスクレベル |
|--------|-------------|------------|
| **XSS 攻撃** | 悪意のあるスクリプトが localStorage を読み取る | 高 |
| **CSRF 攻撃** | クロスサイトリクエストフォージェリ | 中 |
| **デバイスの盗難** | 不正なデバイスアクセス | 中 |
| **MITM 攻撃** | ネットワーク傍受(HTTPS で緩和) | 低 |
| **内部脅威** | 侵害された従業員/管理者 | 低 |

### 保護する対象

- **プラットフォームの OAuth トークン**(Twitter、GitHub、Discord など)
- **Idiomark Connect の API キー**
- 長命アクセスのための **リフレッシュトークン**
- **ユーザー認証セッション**

---

## 比較: localStorage とバックエンドストレージ

### localStorage / sessionStorage

#### メリット
- 実装がシンプル
- バックエンドインフラが不要
- サーバー負荷を軽減
- 読み書きが高速

#### デメリット
- **あらゆる JavaScript からアクセス可能**(XSS 脆弱性)
- 自動失効なし(手動クリーンアップが必要)
- デフォルトでは暗号化されない
- サブドメイン間で共有される(漏洩の可能性)
- 一元的な失効ができない
- 容量は約 5〜10MB に制限

### セキュアなバックエンドストレージ

#### メリット
- **XSS から保護される**(JavaScript はアクセスできない)
- 一元的な失効が可能
- 保存時の暗号化を実装できる
- 監査ログ機能
- セキュアなトークンローテーションをサポート
- デバイス間で動作

#### デメリット
- 追加のインフラが必要
- トークン操作のレイテンシが増加
- 実装がより複雑
- セキュアなセッション管理が必要

---

## 推奨戦略: ハイブリッドアプローチ

### アーキテクチャ {#architecture}

```
┌─────────────────────────────────────────────────────────────────────┐
│                        USER BROWSER                                  │
├─────────────────────────────────────────────────────────────────────┤
│                                                                       │
│  ┌─────────────────┐      ┌─────────────────┐                       │
│  │   Frontend      │      │  httpOnly Cookie │                       │
│  │   (Next.js)     │◄────►│  (Session Token) │                       │
│  │                 │      │  - 15 min TTL    │                       │
│  │  No sensitive   │      │  - HttpOnly      │                       │
│  │  tokens stored  │      │  - Secure        │                       │
│  │  in memory only │      │  - SameSite      │                       │
│  └────────┬────────┘      └─────────────────┘                       │
│           │                                                        │
└───────────┼────────────────────────────────────────────────────────┘
            │ HTTPS
            │
┌───────────┼────────────────────────────────────────────────────────┐
│           │              BACKEND (Token Vault)                       │
├───────────┼────────────────────────────────────────────────────────┤
│           ▼                                                        │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Secure Storage                             │   │
│  │  ┌─────────────┐ ┌─────────────┐ ┌─────────────────────┐   │   │
│  │  │ Platform    │ │ Platform    │ │ Idiomark Connect         │   │   │
│  │  │ Tokens      │ │ Refresh     │ │ API Keys            │   │   │
│  │  │ (encrypted) │ │ Tokens      │ │ (encrypted)         │   │   │
│  │  └─────────────┘ └─────────────┘ └─────────────────────┘   │   │
│  │                                                             │   │
│  │  - Encryption at rest (AES-256)                             │   │
│  │  - Token rotation on refresh                               │   │
│  │  - Centralized revocation                                   │   │
│  │  - Audit logging                                            │   │
│  └─────────────────────────────────────────────────────────────┘   │
│                                                                   │
│  ┌─────────────────────────────────────────────────────────────┐   │
│  │                  Token Proxy Layer                           │   │
│  │  GET  /api/tokens/:platform   → Returns proxied request      │   │
│  │  POST /api/tokens/:platform  → Stores new token             │   │
│  │  DEL  /api/tokens/:platform  → Revokes token                │   │
│  └─────────────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────────┘
```

### トークンの種類と保存場所

| トークンの種類 | 保存場所 | TTL | ローテーション戦略 |
|------------|------------------|-----|-------------------|
| **アクセストークン**(プラットフォーム) | バックエンドで暗号化 | 1〜2 時間 | リフレッシュトークンで自動更新 |
| **リフレッシュトークン**(プラットフォーム) | バックエンドで暗号化 | 30〜90 日 | 使用時にローテーション |
| **API キー**(Idiomark) | バックエンドで暗号化 | 無期限 | 手動ローテーション |
| **セッショントークン**(ユーザー認証) | httpOnly クッキー | 15 分 | アクティビティで更新 |
| **CSRF トークン** | サーバーバックのバリデーター | セッションごと | 機密操作時に再生成 |

---

## 実装ガイドライン {#implementation-guidelines}

### 1. フロントエンド(ブラウザ)

```typescript
// ✅ GOOD: 機密トークンは保存しない
// セッションは httpOnly クッキーで処理される
const response = await fetch('/api/extract', {
  method: 'POST',
  credentials: 'include', // セッションクッキーを送信
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ platform: 'twitter', username })
})

// ❌ BAD: 絶対にやってはいけない
localStorage.setItem('twitter_token', token)
localStorage.setItem('api_key', apiKey)
```

### 2. バックエンド(トークンボールト)

```typescript
// セキュアなトークンストレージインターフェース
interface TokenVault {
  // トークンを暗号化して保存
  store(userId: string, platform: string, token: OAuthToken): Promise<void>

  // API プロキシ用にトークンを取得
  retrieve(userId: string, platform: string): Promise<OAuthToken | null>

  // ユーザーの全トークンを失効させる
  revokeAll(userId: string): Promise<void>

  // リフレッシュトークンをローテーション
  rotateRefreshToken(userId: string, platform: string): Promise<string>
}

// 保存時の暗号化
class EncryptedTokenVault implements TokenVault {
  private encryptionKey: Buffer

  async store(userId: string, platform: string, token: OAuthToken) {
    const encrypted = await this.encrypt(token)
    await db.tokens.create({
      userId,
      platform,
      accessToken: encrypted.accessToken,
      refreshToken: encrypted.refreshToken,
      expiresAt: token.expiresAt
    })
  }
}
```

### 3. トークンプロキシパターン

```typescript
// フロントエンドはバックエンド経由でデータを要求する
// バックエンドは送信リクエストに保存済みトークンを付与する
app.get('/api/proxy/twitter/user', async (req, res) => {
  const userId = req.session.userId

  // 保存済みトークンを取得
  const token = await tokenVault.retrieve(userId, 'twitter')
  if (!token) {
    return res.status(401).json({ error: 'Not connected' })
  }

  // トークン付きで Twitter にリクエスト
  const twitterResponse = await fetch('https://api.twitter.com/2/users/me', {
    headers: { Authorization: `Bearer ${token.accessToken}` }
  })

  return res.json(await twitterResponse.json())
})
```

### 4. セッション管理

```typescript
// httpOnly クッキーの設定
app.use(session({
  store: RedisStore({ client: redisClient }),
  secret: process.env.SESSION_SECRET,
  cookie: {
    httpOnly: true,      // JavaScript からアクセス不可
    secure: true,        // HTTPS のみ
    sameSite: 'strict',  // CSRF 対策
    maxAge: 15 * 60 * 1000, // 15 分
    path: '/'
  },
  rolling: true,         // アクティビティで有効期限をリセット
  resave: false,
  saveUninitialized: false
}))
```

---

## セキュリティチェックリスト

### 開発向け
- [ ] localStorage や sessionStorage にアクセストークンを置かない
- [ ] URL やクエリパラメータにトークンを含めない
- [ ] セッションクッキーは httpOnly かつ secure
- [ ] 状態を変更する操作には CSRF トークンを使用
- [ ] 本番環境で HTTPS を強制

### バックエンド向け
- [ ] トークンを保存時に暗号化(AES-256 以上)
- [ ] データベース資格情報をアプリ資格情報と分離
- [ ] トークンローテーションを実装
- [ ] 一元的な失効エンドポイント
- [ ] トークン操作の監査ログ

### OAuth フロー向け
- [ ] PKCE(Proof Key for Code Exchange)を使用
- [ ] CSRF 防止のための state パラメータ
- [ ] redirect_uri を検証
- [ ] セキュアでランダムなリダイレクト URL を使用
- [ ] 短命の認可コード

---

## プラットフォーム固有の考慮事項

### Twitter/X
- アクセストークン: 2 時間
- リフレッシュトークンローテーションが必要
- API v2 には追加のセキュリティ要件がある

### GitHub
- アクセストークン: 失効まで有効(自動失効なし)
- 手動の有効期限付きでバックエンドに保存(30 日推奨)
- トークンスコープをサポート

### Discord
- アクセストークン: 約 7 日
- リフレッシュトークン: 30 日
- ボットアプリケーションには webhook トークンの保存が必要

---

## 移行パス

### 現状(localStorage を使っている場合)
1. **即時**: バックエンドのトークン保存エンドポイントを追加
2. **移行**: 既存のトークンを一括でバックエンドへ移行
3. **非推奨化**: localStorage へのアクセスに警告を追加
4. **削除**: localStorage のトークン処理を廃止

### タイムライン
| フェーズ | 期間 | アクション |
|-------|----------|--------|
| 1 | 即時 | バックエンドのトークンボールトを構築 |
| 2 | 1 週間 | バックエンドストレージを使った OAuth フローを実装 |
| 3 | 2 週間 | 既存ユーザーを移行 |
| 4 | 1 か月 | localStorage パターンを非推奨化 |
| 5 | 2 か月 | localStorage のコードパスを削除 |

---

## Idiomark Connect への推奨事項

### 基本原則
> **「ブラウザは信頼できない環境です。すべての機密資格情報は、短命のセッション識別子とともにサーバーサイドに保存する必要があります。」**

### 実装の優先順位
1. **フェーズ 1**(MVP): httpOnly セッション付きのバックエンドトークンボールト
2. **フェーズ 2**: トークンローテーションと一元的な失効
3. **フェーズ 3**: 暗号化バックアップ付きのマルチデバイス同期
4. **フェーズ 4**: エンタープライズ向けハードウェアセキュリティモジュール(HSM)

### localStorage の許容ユースケース
| データの種類 | localStorage OK? | 備考 |
|-----------|------------------|-------|
| セッション ID(トークン参照) | ✅ はい | 非機密の参照のみ |
| ユーザー設定 | ✅ はい | 非機密の設定 |
| UI 状態 | ✅ はい | 一時的な UI 状態 |
| アクセストークン | ❌ 不可 | バックエンドを使う |
| リフレッシュトークン | ❌ 不可 | バックエンドを使う |
| API キー | ❌ 不可 | バックエンドを使う |
| パスワード | ❌ 不可 | 保存しない |

---

## 参考文献

- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OAuth 2.0 for Browser-Based Apps](https://datatracker.ietf.org/doc/html/draft-ietf-oauth-browser-based-apps)
- [MDN: Web Storage API security considerations](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API)
- [Stop using JWT for sessions](https://joeprevite.com/stop-using-jwt-for-sessions)

---

*ドキュメントバージョン: 1.0*
*最終更新: 2026-02-12*
