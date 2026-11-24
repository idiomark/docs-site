# アダプターコントリビューションガイド

Idiomark にプラットフォームアダプターをコントリビュートすることに興味を持っていただき、ありがとうございます！このガイドでは、新しいアダプターの作成、テスト、提出のプロセスを説明します。

## 目次

1. [概要](#overview)
2. [作るアダプターを選ぶ](#choosing-an-adapter-to-build)
3. [ジェネレーター CLI の利用](#using-the-generator-cli)
4. [アダプターの構造](#adapter-structure)
5. [実装ガイドライン](#implementation-guidelines)
6. [アダプターのテスト](#testing-your-adapter)
7. [アダプターの提出](#submitting-your-adapter)
8. [コードレビュープロセス](#code-review-process)
9. [「良い」アダプターとは](#what-makes-a-good-adapter)

## 概要 {#overview}

Idiomark アダプターはプロトコルをさまざまなプラットフォームに接続し、多様なソースからのパーソナリティ抽出を可能にします。アダプターをコントリビュートすることで、Idiomark を皆さんにとってより有用なものにする手助けになります！

### なぜコントリビュートするのか？

- **承認**: Hall of Fame とアダプターの README にあなたの名前が載る
- **Bounty 報酬**: 高優先度のアダプターで bounty を獲得（[bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) 参照）
- **インパクト**: 何千人ものユーザーがあなたのお気に入りプラットフォームからパーソナリティを抽出できるようになる
- **学び**: TypeScript、API 統合、オープンソース貢献の経験を積める

### コントリビューションの流れ

```
                    Start
                      |
                      v
           Check [bounties.yaml] or open issues
                      |
                      v
              Claim adapter (comment on issue)
                      |
                      v
        Use generator CLI: pnpm cli generate adapter
                      |
                      v
            Implement adapter logic
                      |
                      v
              Write tests (>80% coverage)
                      |
                      v
           Test locally: pnpm test --adapter <name>
                      |
                      v
            Validate: pnpm adapter validate <name>
                      |
                      v
                Submit PR
                      |
                      v
             Code review (2+ approvals)
                      |
                      v
                   Merge!
                      |
                      v
            Update Hall of Fame + Bounty
```

## 作るアダプターを選ぶ {#choosing-an-adapter-to-build}

### 既存のアダプターを確認する

始める前に、アダプターが既に存在するか確認してください:

```bash
# List all adapters
pnpm ls --filter @idiomark/adapter-*

# Or check the adapters directory
ls packages/adapters/
```

### 公開中のアダプターリクエストを眺める

`adapter-request` ラベルの付いた [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues?q=label%3Aadapter-request) を参照してください。

### Bounty を確認する

bounty の付いた高優先度アダプターは [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) に一覧があります:

```bash
# View available bounties
cat bounties.yaml
```

### アダプターを宣言する

重複作業を避けるために:

1. 作りたいアダプターの **オープンな issue を探す**
2. **「/claim」とコメント** して自分に割り当てる
3. **issue が存在しない場合** は [アダプターリクエストテンプレート](https://github.com/idiomark/idiomarkengine/blob/main/.github/ISSUE_TEMPLATE/adapter_request.md) で作成する

## ジェネレーター CLI の利用 {#using-the-generator-cli}

新しいアダプターを作る最速の方法は、ジェネレーター CLI を使うことです:

```bash
# From project root
pnpm cli generate adapter

# Interactive prompts:
# ? Adapter name (e.g., reddit): _
# ? Platform display name (e.g., Reddit): _
# ? API documentation URL: _
# ? Authentication method: _
#   - OAuth 2.0
#   - API Key
#   - Bearer Token
#   - None (public scraping)
# ? Rate limit (requests per window): _
# ? Rate limit window (seconds): _
# ? Include example README in generated adapter? Yes
```

ジェネレーターは次を行います:

- アダプターパッケージの構造を作成
- API 向けの TypeScript 型を生成
- `PlatformAdapter` インターフェースを実装
- 基本的なレートリミットを追加
- テストのスキャフォールドを作成
- README テンプレートを生成

## アダプターの構造 {#adapter-structure}

典型的なアダプターは次の構造を持ちます:

```
packages/adapters/myplatform/
├── src/
│   ├── index.ts           # Main adapter implementation
│   ├── types.ts           # Platform-specific TypeScript types
│   ├── api.ts             # API client wrapper
│   ├── auth.ts            # Authentication logic
│   ├── normalizer.ts      # Data normalization
│   └── __tests__/
│       ├── adapter.test.ts
│       ├── auth.test.ts
│       └── normalizer.test.ts
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md
└── .env.example           # Example credentials (NEAR commit real keys!)
```

### package.json の例

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark extraction",
  "main": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.mjs",
      "require": "./dist/index.js"
    }
  },
  "scripts": {
    "build": "tsup",
    "dev": "tsup --watch",
    "test": "vitest",
    "test:coverage": "vitest --coverage",
    "lint": "eslint src",
    "typecheck": "tsc --noEmit"
  },
  "dependencies": {
    "@idiomark/core": "workspace:*"
  },
  "devDependencies": {
    "@idiomark/tsconfig": "workspace:*",
    "typescript": "^5.7.3",
    "tsup": "^8.4.0",
    "vitest": "^2.0.0",
    "@vitest/coverage-v8": "^2.0.0"
  }
}
```

## 実装ガイドライン {#implementation-guidelines}

### 1. PlatformAdapter インターフェースを実装する

```typescript
// src/index.ts
import type {
  PlatformAdapter,
  NormalizedContent,
  RawContent,
  FetchOptions
} from '@idiomark/core'

export interface MyPlatformAuth {
  accessToken: string
  userId?: string
}

export class MyPlatformAdapter implements PlatformAdapter {
  readonly name = 'myplatform'
  private auth: MyPlatformAuth
  private baseUrl = 'https://api.myplatform.com'

  constructor(auth: MyPlatformAuth) {
    this.auth = auth
  }

  async authenticate(): Promise<boolean> {
    try {
      const response = await fetch(`${this.baseUrl}/verify`, {
        headers: {
          'Authorization': `Bearer ${this.auth.accessToken}`
        }
      })
      return response.ok
    } catch {
      return false
    }
  }

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    const { limit = 100, startDate, endDate } = options

    // Fetch data from the platform
    const posts = await this.fetchPosts(limit, startDate, endDate)
    const comments = await this.fetchComments(limit, startDate, endDate)

    return [...posts, ...comments]
  }

  normalize(raw: RawContent): NormalizedContent {
    return {
      id: raw.id,
      platform: this.name,
      type: raw.type,
      text: raw.text,
      timestamp: raw.created_at,
      author: {
        id: raw.author.id,
        username: raw.author.username,
        name: raw.author.name
      },
      metrics: {
        likes: raw.likes_count,
        shares: raw.shares_count,
        replies: raw.replies_count
      },
      raw: raw
    }
  }

  private async fetchPosts(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }

  private async fetchComments(
    limit: number,
    start?: Date,
    end?: Date
  ): Promise<RawContent[]> {
    // Platform-specific implementation
  }
}
```

### 2. 適切な TypeScript の型を追加する

```typescript
// src/types.ts
export interface MyPlatformUser {
  id: string
  username: string
  display_name: string
  avatar_url: string
  created_at: string
}

export interface MyPlatformPost {
  id: string
  text: string
  created_at: string
  author: MyPlatformUser
  likes_count: number
  shares_count: number
  replies_count: number
  type: 'post' | 'comment' | 'reply'
}

export interface MyPlatformResponse<T> {
  data: T[]
  pagination?: {
    next_cursor?: string
    has_more: boolean
  }
}
```

### 3. レートリミットを処理する

```typescript
// src/rate-limiter.ts
export class RateLimiter {
  private requests: number[] = []
  private readonly maxRequests: number
  private readonly windowMs: number

  constructor(maxRequests: number, windowSeconds: number) {
    this.maxRequests = maxRequests
    this.windowMs = windowSeconds * 1000
  }

  async wait(): Promise<void> {
    const now = Date.now()
    this.requests = this.requests.filter(t => now - t < this.windowMs)

    if (this.requests.length >= this.maxRequests) {
      const oldestRequest = this.requests[0]
      const waitTime = this.windowMs - (now - oldestRequest)
      await new Promise(resolve => setTimeout(resolve, waitTime))
    }

    this.requests.push(Date.now())
  }
}

// Usage in adapter
private rateLimiter = new RateLimiter(300, 900) // 300 requests per 15 minutes

async fetchData(options: FetchOptions): Promise<RawContent[]> {
  await this.rateLimiter.wait()
  // ... make request
}
```

### 4. エラーハンドリングを追加する

```typescript
// src/errors.ts
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false
  ) {
    super(message)
    this.name = 'AdapterError'
  }
}

export class AuthError extends AdapterError {
  constructor(message: string) {
    super(message, 'AUTH_ERROR', false)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends AdapterError {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded', 'RATE_LIMIT', true)
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

// Usage
if (response.status === 401) {
  throw new AuthError('Invalid access token')
}

if (response.status === 429) {
  const retryAfter = response.headers.get('Retry-After')
  throw new RateLimitError(retryAfter ? parseInt(retryAfter) : undefined)
}
```

### 5. メタデータのエンリッチメントを追加する

```typescript
// src/normalizer.ts
export function enrichMetadata(
  normalized: NormalizedContent,
  raw: any
): NormalizedContent {
  return {
    ...normalized,
    metadata: {
      language: raw.lang || 'en',
      has_media: !!raw.media?.length,
      hashtags: raw.entities?.hashtags?.map((h: any) => h.text) || [],
      mentions: raw.entities?.mentions?.map((m: any) => m.username) || [],
      urls: raw.entities?.urls?.map((u: any) => u.expanded_url) || [],
      is_reply: !!raw.in_reply_to_id,
      is_quote: !!raw.quoted_post_id,
      platform_specific: {
        // Add any platform-specific fields here
      }
    }
  }
}
```

## アダプターのテスト {#testing-your-adapter}

### ユニットテスト

包括的なユニットテストを作成します:

```typescript
// src/__tests__/adapter.test.ts
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { MyPlatformAdapter } from '../index'

describe('MyPlatformAdapter', () => {
  let adapter: MyPlatformAdapter
  let mockAuth = {
    accessToken: 'test-token',
    userId: 'test-user'
  }

  beforeEach(() => {
    adapter = new MyPlatformAdapter(mockAuth)
    vi.clearAllMocks()
  })

  describe('authenticate()', () => {
    it('should return true for valid credentials', async () => {
      const result = await adapter.authenticate()
      expect(result).toBe(true)
    })

    it('should return false for invalid credentials', async () => {
      const badAdapter = new MyPlatformAdapter({ accessToken: 'bad' })
      const result = await badAdapter.authenticate()
      expect(result).toBe(false)
    })
  })

  describe('normalize()', () => {
    it('should normalize a post correctly', () => {
      const raw = {
        id: '123',
        type: 'post',
        text: 'Hello world',
        created_at: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        likes_count: 10,
        shares_count: 5,
        replies_count: 2
      }

      const normalized = adapter.normalize(raw)

      expect(normalized).toEqual({
        id: '123',
        platform: 'myplatform',
        type: 'post',
        text: 'Hello world',
        timestamp: '2026-02-10T00:00:00Z',
        author: {
          id: '1',
          username: 'testuser',
          name: 'Test User'
        },
        metrics: {
          likes: 10,
          shares: 5,
          replies: 2
        },
        raw: raw
      })
    })
  })

  describe('fetchData()', () => {
    it('should fetch data within date range', async () => {
      const start = new Date('2026-01-01')
      const end = new Date('2026-01-31')

      const data = await adapter.fetchData({
        limit: 50,
        startDate: start,
        endDate: end
      })

      expect(data.length).toBeGreaterThan(0)
      data.forEach(item => {
        const date = new Date(item.created_at)
        expect(date.getTime()).toBeGreaterThanOrEqual(start.getTime())
        expect(date.getTime()).toBeLessThanOrEqual(end.getTime())
      })
    })

    it('should handle rate limiting', async () => {
      // Mock many requests to test rate limiting
      const promises = Array.from({ length: 350 }, (_, i) =>
        adapter.fetchData({ limit: 1 })
      )

      await expect(Promise.all(promises)).resolves.toBeDefined()
    })
  })
})
```

### テストカバレッジ

すべてのアダプターに **80% 超** のテストカバレッジを求めます:

```bash
# Run tests with coverage
pnpm test:coverage

# View coverage report
open coverage/index.html
```

### 統合テスト

実際の API 認証情報でテストします（ローカルのみ）:

```typescript
// src/__tests__/integration.test.ts
import { describe, it, expect } from 'vitest'

describe.runIf(process.env.TEST_ADAPTER === 'myplatform')(
  'MyPlatformAdapter Integration',
  () => {
    it('should fetch real data from the platform', async () => {
      const adapter = new MyPlatformAdapter({
        accessToken: process.env.MYPLATFORM_TOKEN!,
        userId: process.env.MYPLATFORM_USER_ID!
      })

      const isValid = await adapter.authenticate()
      expect(isValid).toBe(true)

      const data = await adapter.fetchData({ limit: 10 })
      expect(data.length).toBeGreaterThan(0)
    })
  }
)
```

## アダプターの提出 {#submitting-your-adapter}

### 出発前チェックリスト

提出前に以下を確認してください:

- [ ] アダプターが `PlatformAdapter` インターフェースを実装している
- [ ] すべての TypeScript の型が定義されている
- [ ] レートリミットが実装されている
- [ ] エラーハンドリングがすべてのエッジケースをカバーしている
- [ ] テストカバレッジが 80% 超
- [ ] API ドキュメントと例を含む README
- [ ] ハードコードされた認証情報がない
- [ ] 警告なしでビルドできる
- [ ] リントが通る
- [ ] すべてのテストが通る

### 検証コマンド

アダプター検証スクリプトを実行します:

```bash
# Validate your adapter
pnpm adapter validate myplatform

# Expected output:
# ✅ Adapter implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is implemented
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials found
# ✅ Build succeeds
#
# Adapter is ready for submission! 🎉
```

### プルリクエストの作成

1. **フィーチャーブランチを作成**:
   ```bash
   git checkout -b adapter/myplatform
   ```

2. **変更をコミット**:
   ```bash
   git add packages/adapters/myplatform
   git commit -m "feat: add MyPlatform adapter

   - Implements OAuth 2.0 authentication
   - Fetches posts and comments
   - Handles rate limiting (300 req/15min)
   - Test coverage: 87%

   Closes #123"
   ```

3. **フォークにプッシュ**:
   ```bash
   git push origin adapter/myplatform
   ```

4. [アダプター PR テンプレート](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md) を使って **PR を作成**

## コードレビュープロセス {#code-review-process}

### レビューのタイムライン

- **初回レビュー**: 2〜3 営業日
- **フィードバックへの対応**: 1 週間
- **最終レビュー**: 2〜3 営業日
- **マージ**: メンテナーの承認 2 件以上で

### レビューの基準

メンテナーは以下をチェックします:

1. **インターフェース準拠**: `PlatformAdapter` を正しく実装しているか？
2. **型安全性**: すべての型が適切に定義されているか？
3. **エラーハンドリング**: エッジケースがカバーされているか？
4. **レートリミット**: API の制限を尊重しているか？
5. **テストカバレッジ**: カバレッジが 80% 超か？
6. **ドキュメント**: README は完全か？
7. **セキュリティ**: 認証情報が安全に扱われているか？

### よくあるフィードバック

| 問題 | 解決策 |
|-------|----------|
| エラーハンドリングの欠落 | 具体的なエラー型付きの try/catch を追加 |
| 低いテストカバレッジ | エッジケースとエラーパスのテストを追加 |
| ハードコードされた認証情報 | 環境変数または設定ファイルを使う |
| 不完全な型 | すべての API レスポンスフィールドを定義 |
| レートリミットの問題 | 適切なレートリミッタークラスを実装 |

## 「良い」アダプターとは {#what-makes-a-good-adapter}

### 本質的な資質

- **信頼性**: さまざまな入力で一貫して動作する
- **パフォーマンス**: API 呼び出しを最小化し、キャッシュを使う
- **耐障害性**: エラーを適切に処理し、回復する
- **文書化**: 例を含む明確な README
- **テスト**: 包括的なテストカバレッジ
- **型安全**: 完全な TypeScript 定義

### 避けるべきアンチパターン

- 認証情報のハードコード
- レートリミットの無視
- エラーを黙って握りつぶす
- 不要な API 呼び出し
- コードの重複（共有ユーティリティを使う）
- 一貫しない命名規則

### ベストプラクティス

1. `@idiomark/core` の **共有レートリミッターを使う**
2. **アダプターテンプレート** の構造に従う
3. すべての public メソッドに **JSDoc コメントを追加**
4. README に **出力例を提供**
5. よくある問題の **トラブルシューティングを含める**
6. 認証ガイド付きで **公式 API ドキュメントへリンク**
7. **データ保持ポリシーを明記**（何がキャッシュされるか）

### 良いアダプターの例

- [`@idiomark/adapter-github`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/github) - OAuth 2.0、ページネーション、包括的な型
- [`@idiomark/adapter-twitter`](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters/twitter) - レートリミット、エラーハンドリング、キャッシュ

## ヘルプの入手 {#getting-help}

### リソース {#resources}

- [adapters-guide.md](./adapters-guide.md) - 詳細なアダプター実装ガイド
- [adapter-quality.md](adapter-quality.md) - 品質基準チェックリスト
- [Idiomark Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - 型定義
- [アダプターの例](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters) - リファレンス実装

### コミュニティ

- **GitHub Issues**: バグ報告と機能リクエスト
- **GitHub Discussions**: 一般的な質問とアイデア
- **Discord**:（Discord サーバーへのリンク）

### 連絡先

緊急の問題やセキュリティの懸念については、メール: security@idiomark.org

---

**コントリビュートする準備はできましたか？ [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) をチェックして、今日からアダプターを引き受けましょう！**
