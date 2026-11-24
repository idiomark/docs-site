# Idiomark - エンジニアリング標準

> **最終更新**: 2026-02-11
> **管理者**: コアエンジニアリングチーム
> **ステータス**: アクティブ

## 目次

1. [エンジニアリング哲学](#engineering-philosophy)
2. [コード品質標準](#code-quality-standards)
3. [テスト要件](#testing-requirements)
4. [コードレビュープロセス](#code-review-process)
5. [ドキュメント要件](#documentation-requirements)
6. [パフォーマンス標準](#performance-standards)
7. [セキュリティ標準](#security-standards)
8. [リリースプロセス](#release-process)

---

## エンジニアリング哲学 {#engineering-philosophy}

### 基本原則

私たちのエンジニアリング文化は、次の基本的な信念の上に築かれています:

1. **デフォルトでオープン** - すべての内部ツールは公開利用を想定して作る
2. **安定したインフラの上で高速に動く** - 信頼できる基盤の上で素早くイテレーション
3. **強い意見、柔らかい持ち方** - 強いデフォルトを持つが、より良いアイデアは歓迎
4. **リリースも機能のうち** - 磨かれていないコードを本番に出しても誰の得にもならない
5. **測定された進捗** - 測定できないものは改善できない

### 標準が存在する「理由」

これらの標準は、コードベースを横断して作業するエンジニアの認知負荷を最小化するために存在します。このモノレポのどのファイルを開いても、次のことができるべきです:

- 5 分以内にアーキテクチャパターンを理解できる
- テストがどこにあり、どう実行するかを知っている
- 公開 API のドキュメントを見つけられる
- エラーハンドリング戦略を理解している

---

## コード品質標準 {#code-quality-standards}

### 言語とランタイムのベースライン

| コンポーネント | バージョンの根拠 |
|-----------|-------------------|
| **Node.js** | 18+ LTS - 非同期キャッシュ、ネイティブ fetch、安定した ESM |
| **TypeScript** | 5.7+ - 最新の型の絞り込み、デコレーターサポート |
| **pnpm** | 9+ - 効率的なモノレポ、厳密な peer 依存 |
| **Vitest** | 2+ - ネイティブ ESM、Jest 互換、高速な実行 |

### TypeScript 標準

#### Strict モードの設定

すべてのパッケージで厳密な TypeScript 設定を必須とします:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true
  }
}
```

**根拠**: `noUncheckedIndexedAccess` は、TypeScript コードベースの実行時エラーの約 15% を占める undefined アクセスのバグを防止します。

#### 型のインポート

型には**型のみのインポート**を使用してください:

```typescript
// ✅ 良い例
import type { IdiomarkFile, Personality } from '@idiomark/core';
import { IdiomarkExtractor } from '@idiomark/core';

// ❌ 悪い例
import { IdiomarkFile, Personality, IdiomarkExtractor } from '@idiomark/core';
```

**理由**: tree-shaking が改善され、型のみのインポートが誤って実行時に使われるのを防げます。

#### Interface 対 Type

| Interface を使う | Type を使う |
|---------------|----------|
| 拡張可能な公開 API | ユニオン型、マップド型 |
| クラスの契約 | 関数シグネチャ、タプル |
| 拡張可能なオブジェクト形状 | 複雑な型変換 |

```typescript
// ✅ 良い例: 公開 API には Interface
export interface PlatformAdapter {
  fetchContent(options: FetchOptions): Promise<NormalizedContent[]>;
  normalize(raw: RawContent): NormalizedContent;
}

// ✅ 良い例: ユニオンには Type
export type AuthType = 'bearer_token' | 'oauth2' | 'api_key' | 'basic';

// ✅ 良い例: マップド型には Type
export type FetchOptionsByPlatform<T extends string> = {
  [K in T]: FetchOptions;
};
```

#### 命名規則

| カテゴリ | 規則 | 例 |
|----------|------------|---------|
| **インターフェース** | PascalCase、接頭辞なし | `PlatformAdapter`、`IdiomarkFile` |
| **型** | PascalCase、接頭辞なし | `FetchOptions`、`AuthConfig` |
| **クラス** | PascalCase | `IdiomarkExtractor`、`RateLimiter` |
| **関数/メソッド** | camelCase | `fetchContent()`、`normalize()` |
| **定数** | UPPER_SNAKE_CASE | `MAX_RETRY_ATTEMPTS`、`DEFAULT_TIMEOUT` |
| **プライベートメンバー** | # 付き camelCase | `#cache`、`#authManager` |
| **ファイル名** | kebab-case | `platform-adapter.ts`、`rate-limiter.ts` |

**例外**: ジェネリック型パラメータは単一の大文字 `T`、`K`、`V`、または説明的な `TConfig`、`TOptions` を使います。

### コードの整理

#### パッケージごとのファイル構造

```
packages/{package-name}/
├── src/
│   ├── index.ts           # Public API barrel export
│   ├── types.ts           # Public type definitions
│   ├── {feature}.ts       # Feature implementations
│   ├── {feature}.test.ts  # Co-located tests
│   ├── utils/             # Internal utilities
│   │   └── {util}.ts
│   └── errors.ts          # Package-specific errors
├── package.json
├── tsconfig.json
└── README.md
```

#### Barrel エクスポート

公開 API は barrel ファイル(`src/index.ts`)を通じてエクスポートしなければなりません:

```typescript
// src/index.ts
export { PlatformAdapter } from './platform-adapter.js';
export { RateLimiter } from './rate-limiter.js';
export type { FetchOptions, NormalizedContent } from './types.js';
export * from './errors.js';
```

**理由**: コンシューマーにとっての単一のインポートポイントを提供し、明示的な公開 API サーフェスを可能にします。

### エラーハンドリング

#### エラーの階層

すべてのパッケージで型付きエラーを定義してスローしなければなりません:

```typescript
// ✅ 良い例: コード付きの型付きエラー
export class AdapterError extends Error {
  constructor(
    message: string,
    public code: string,
    public retryable: boolean = false,
    public cause?: Error
  ) {
    super(message);
    this.name = 'AdapterError';
  }
}

// 使用例
throw new AdapterError(
  'Rate limit exceeded',
  'RATE_LIMIT_EXCEEDED',
  true,
  originalError
);
```

#### エラーハンドリングパターン

```typescript
// ✅ 良い例: 明示的なエラーハンドリング
async function fetchWithRetry(url: string): Promise<Response> {
  try {
    return await fetch(url);
  } catch (error) {
    if (error instanceof NetworkError) {
      // ネットワーク固有のエラーを処理
      return handleNetworkError(error);
    }
    // コンテキスト付きで再スロー
    throw new AdapterError(
      `Failed to fetch ${url}`,
      'FETCH_FAILED',
      true,
      error as Error
    );
  }
}
```

### 非同期パターン

#### 常に async/await を使う

```typescript
// ✅ 良い例
async function fetchContent(): Promise<Content[]> {
  const response = await fetch(url);
  const data = await response.json();
  return data.items;
}

// ❌ 避ける: Promise チェーン
function fetchContent(): Promise<Content[]> {
  return fetch(url)
    .then(r => r.json())
    .then(data => data.items);
}
```

#### 並列操作には Promise.all

```typescript
// ✅ 良い例: 並列フェッチ
async function fetchAllPlatforms(): Promise<Content[]> {
  const [github, twitter, reddit] = await Promise.all([
    fetchGitHub(),
    fetchTwitter(),
    fetchReddit()
  ]);
  return [...github, ...twitter, ...reddit];
}
```

#### ベストエフォートには Promise.allSettled

```typescript
// ✅ 良い例: ベストエフォートのフェッチ
async function fetchWithFallback(): Promise<Content[]> {
  const results = await Promise.allSettled([
    fetchPrimary(),
    fetchFallback()
  ]);

  return results
    .filter((r): r is PromiseFulfilledResult<Content[]> => r.status === 'fulfilled')
    .map(r => r.value);
}
```

### コメントとドキュメント

#### いつコメントするか

| コメントの種類 | 使う場面 |
|--------------|-------------|
| **JSDoc** | すべての公開 API |
| **インライン** | 複雑なアルゴリズム、自明でないロジック |
| **TODO** | 問題のある一時的な回避策 |
| **FIXME** | Issue がある既知のバグ |
| **NOTE** | コンテキストが必要なアーキテクチャ上の決定 |

#### JSDoc のフォーマット

```typescript
/**
 * Fetches content from a platform with rate limiting and retry.
 *
 * @example
 * ```ts
 * const adapter = new GitHubAdapter({ token: 'ghp_xxx' });
 * const content = await adapter.fetchContent({
 *   username: 'torvalds',
 *   limit: 100
 * });
 * ```
 *
 * @throws {AdapterError} When authentication fails
 * @throws {RateLimitError} When rate limit is exceeded (retryable)
 *
 * @param options - Fetch options including username/ID and limits
 * @returns Normalized content items ready for personality extraction
 */
async fetchContent(options: FetchOptions): Promise<NormalizedContent[]>
```

---

## テスト要件 {#testing-requirements}

### カバレッジ目標

| パッケージの種類 | カバレッジ目標 | クリティカルパス |
|--------------|-----------------|----------------|
| **Core** | 90% 以上 | 抽出、検証で 100% |
| **Adapters** | 80% 以上 | normalize()、fetch() モッキングで 100% |
| **CLI** | 70% 以上 | コマンドパーシングで 100% |
| **Web** | 60% 以上 | API ルートで 100% |

**注意**: カバレッジは上限ではなく下限です。粗いテストでの高いカバレッジは、優れたテストでの低いカバレッジより劣ります。

### テストの整理

#### ファイル構造

```
packages/{package}/
├── src/
│   ├── {feature}.ts
│   └── {feature}.test.ts     # Unit tests (co-located)
└── test/
    ├── fixtures/              # Test data
    │   ├── github-responses.json
    │   └── sample-idiomark.idiomark
    ├── mocks/                 # Mock servers
    │   └── github-mock.ts
    └── integration/           # Integration tests
        └── adapter-flow.test.ts
```

### テストカテゴリ

#### ユニットテスト

**目的**: 個々の関数/クラスを分離してテストする

```typescript
import { describe, it, expect, vi } from 'vitest';
import { RateLimiter } from './rate-limiter.js';

describe('RateLimiter', () => {
  it('should throttle requests when tokens are depleted', async () => {
    const limiter = new RateLimiter({ tokens: 1, refillRate: 1 });

    // 最初のリクエストは即座に成功
    await limiter.throttle();

    // 2 番目のリクエストは待機
    const start = Date.now();
    await limiter.throttle();
    const elapsed = Date.now() - start;

    expect(elapsed).toBeGreaterThanOrEqual(1000);
  });
});
```

#### 統合テスト

**目的**: コンポーネント間のやり取りをテストする

```typescript
import { describe, it, expect, beforeAll } from 'vitest';
import { GitHubAdapter } from './github-adapter.js';
import { createMockServer } from '../test/mocks/github-mock.js';

describe('GitHubAdapter Integration', () => {
  const mockServer = createMockServer();

  beforeAll(async () => {
    await mockServer.start();
  });

  afterAll(async () => {
    await mockServer.stop();
  });

  it('should fetch and normalize user content', async () => {
    const adapter = new GitHubAdapter({
      token: 'test-token',
      baseUrl: mockServer.url
    });

    const content = await adapter.fetchContent({ username: 'test-user' });

    expect(content).toHaveLength(5);
    expect(content[0]).toMatchObject({
      platform: 'github',
      type: 'commit'
    });
  });
});
```

### テストフィクスチャ

#### フィクスチャの管理

```typescript
// test/fixtures/github.ts
export const githubUserResponse = {
  login: 'octocat',
  id: 583231,
  // ... full response shape
};

export const githubCommitsResponse = [
  {
    sha: 'abc123',
    commit: { message: 'Initial commit' },
    author: { login: 'octocat' }
  }
];

// テストでの使用
import { githubUserResponse } from '../../test/fixtures/github.js';

vi.mocked(global.fetch).mockResolvedValueOnce({
  ok: true,
  json: async () => githubUserResponse
} as Response);
```

### モッキング戦略

#### HTTP モッキング

```typescript
import { vi } from 'vitest';
import { createMockFetch } from './test/mock-fetch.js';

const mockFetch = createMockFetch({
  'https://api.github.com/users/octocat': {
    status: 200,
    body: { login: 'octocat', id: 583231 }
  },
  'https://api.github.com/users/octocat/repos': {
    status: 200,
    body: [{ name: 'Hello-World', full_name: 'octocat/Hello-World' }]
  }
});

global.fetch = mockFetch;
```

#### アダプターのモッキング

```typescript
import { MockAdapter } from './test/mocks/mock-adapter.js';

const mockAdapter = new MockAdapter({
  platform: 'test-platform',
  normalize: (raw) => ({
    platform: 'test-platform',
    type: 'post',
    content: raw.body,
    timestamp: new Date(raw.created_at).toISOString(),
    metadata: {}
  })
});
```

### テストの命名

振る舞いを説明する説明的なテスト名を使ってください:

```typescript
// ✅ 良い例: 説明的
it('should retry on 5xx errors up to max attempts', () => {});

// ❌ 悪い例: 曖昧
it('retries', () => {});

// ✅ 良い例: コンテキスト + 振る舞い
describe('when rate limit is exceeded', () => {
  it('should wait for reset before retrying', () => {});
  it('should emit rate limit event', () => {});
});
```

---

## コードレビュープロセス {#code-review-process}

### レビューワークフロー

```
[Open PR] → [Auto-checks] → [Reviewer Assigned] → [Review] → [Address] → [Approve] → [Merge]
```

### 自動チェック(レビュー前の必須項目)

すべての PR は次を通過しなければなりません:

1. **CI パイプライン** - すべての OS ターゲットで全テストが合格
2. **型チェック** - `pnpm -r type-check` でエラーゼロ
3. **Lint** - `pnpm -r lint` で警告ゼロ(または例外を文書化)
4. **ビルド** - `pnpm -r build` が有効な成果物を生成
5. **カバレッジ** - カバレッジが減少していない(例外には正当化が必要)

### レビュー基準

#### 必須(ブロッキング)

- **正しさ**: コードが主張どおりに動く
- **型安全性**: 文書化された根拠のない `any` 型がない
- **エラーハンドリング**: すべての失敗パスに適切なエラーハンドリングがある
- **テスト**: テストが新機能をカバーしている
- **ドキュメント**: 公開 API に JSDoc コメントがある

#### あれば望ましい(非ブロッキング)

- **パフォーマンス**: 明らかなパフォーマンス退行がない
- **一貫性**: コードベースの既存パターンに従っている
- **可読性**: コードが理解しやすい
- **保守性**: 将来の変更が容易

### レビュー対応の SLA

| 要求者 | レビュアー SLA | フォローアップ SLA |
|-----------|--------------|---------------|
| コアチーム | 24 時間 | 対応後 8 時間 |
| コミュニティ | 48 時間 | 対応後 24 時間 |
| 緊急(ホットフィックス) | 2 時間 | 対応後 1 時間 |

### レビューのフォーマット

```markdown
## Review Summary

**Overall**: ✅ Approve | 🔄 Changes Requested | ❌ Not Ready

### Must Fix
- [ ] Item 1 blocking approval

### Suggestions
- [ ] Optional improvement 1

### Nitpicks
- [ ] Minor style point (feel free to ignore)

### Questions
- Question about implementation approach
```

---

## ドキュメント要件 {#documentation-requirements}

### ドキュメントの種類

| 種類 | 場所 | 更新頻度 | 担当 |
|------|----------|------------------|-------|
| **公開 API ドキュメント** | `packages/*/README.md` | API 変更のたび | パッケージオーナー |
| **アーキテクチャドキュメント** | `docs/engineering/` | 決定ごと | コアチーム |
| **ランブック** | `docs/operations/` | インシデントごと | オペレーションチーム |
| **コントリビューションガイド** | `contributing.md` | 四半期ごと | コアチーム |
| **変更履歴** | `CHANGELOG.md` | リリースごと | リリースマネージャー |

### ドキュメント標準

#### README の構造

すべてのパッケージには、次を含む README が必須です:

```markdown
# @idiomark/package-name

[One sentence description]

## Installation

\`\`\`bash
pnpm add @idiomark/package-name
\`\`\`

## Quick Start

\`\`\`typescript
import { Feature } from '@idiomark/package-name';

const instance = new Feature();
await instance.doSomething();
\`\`\`

## API Reference

### `Feature.doSomething()`

Description...

**Parameters**:
- `options: FeatureOptions` - Configuration options

**Returns**: `Promise<Result>`

**Throws**:
- `FeatureError` - When...

## Examples

See [examples/](./examples/) for more usage examples.

## Contributing

See [contributing.md](../../contributing.md) for contribution guidelines.
```

#### API ドキュメント標準

すべての公開 API は次を文書化しなければなりません:

1. **目的** - API が何をするか
2. **パラメータ** - 型と説明付き
3. **戻り値** - 型と説明付き
4. **スロー** - エラーの型と条件
5. **例** - 使用コードスニペット
6. **パフォーマンス** - 関連する場合の時間/空間計算量

#### アーキテクチャ決定記録

ADR は次のテンプレートに従わなければなりません:

```markdown
# ADR-{number}: {Title}

**Status**: Accepted | Proposed | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2

## Context

What is the problem we're trying to solve? What are the constraints?

## Decision

What are we doing? Include technical details.

## Consequences

What are the pros/cons? What does this enable? What constraints does this introduce?

## Alternatives Considered

What other options did we consider and why did we not choose them?
```

---

## パフォーマンス標準 {#performance-standards}

### パフォーマンス目標

| コンポーネント | 目標 | 測定方法 | アラートしきい値 |
|-----------|--------|-------------|----------------|
| **CLI 抽出** | 1000 項目で < 30 秒 | エンドツーエンド時間 | > 60 秒 |
| **アダプター取得** | 100 項目あたり < 5 秒 | リクエスト時間 | > 10 秒 |
| **正規化** | 項目あたり < 100ms | CPU 時間 | > 200ms |
| **解析** | 1 万文字あたり < 60 秒 | LLM + 処理 | > 120 秒 |
| **Web レスポンス** | < 200ms p95 | API レスポンスタイム | > 500ms |
| **コールドスタート** | < 3 秒 | サーバー初期化 | > 5 秒 |

### パフォーマンスプロファイリング

#### 最適化の前に

1. **まず測る**: 組み込みプロファイリングでボトルネックを確認
2. **影響を確認**: 最適化はユーザーの 5% 以上に影響するか?
3. **複雑さを考慮**: 最適化は保守コストに見合うか?

#### プロファイリングツール

```bash
# Node.js 組み込みプロファイラー
node --prof script.js
node --prof-process isolate-0xnnnnnnnnnnnn.log > processed.txt

# CPU プロファイリング
clinic doctor -- node-on-'your-command'

# ヒーププロファイリング
clinic heapprofiler -- on-the-fly -- node-on-'your-command'

# フレームグラフ
0x -p $(pgrep node) --output flamegraph.svg
```

### パフォーマンスのベストプラクティス

#### 大きなデータにはストリーミング

```typescript
// ✅ 良い例: 大きなレスポンスをストリーミング
async function fetchLargeFile(url: string): Promise<NodeJS.ReadableStream> {
  const response = await fetch(url);
  return response.body;
}

// ❌ 悪い例: ファイル全体をメモリに読み込む
async function fetchLargeFile(url: string): Promise<Buffer> {
  const response = await fetch(url);
  return Buffer.from(await response.arrayBuffer());
}
```

#### 小さなリクエストにはバッチ化

```typescript
// ✅ 良い例: 小さなリクエストをバッチ化
async function fetchManyUsers(ids: string[]): Promise<User[]> {
  const batchSize = 100;
  const results = [];

  for (let i = 0; i < ids.length; i += batchSize) {
    const batch = ids.slice(i, i + batchSize);
    const response = await fetch(`/users?ids=${batch.join(',')}`);
    results.push(...await response.json());
  }

  return results;
}
```

#### キャッシュ戦略

```typescript
// ✅ 良い例: マルチレベルキャッシュ
class CacheManager {
  #l1Cache = new Map<string, any>();
  #l2Cache?: Redis;

  async get(key: string): Promise<any | null> {
    // L1: インメモリキャッシュ(最速)
    if (this.#l1Cache.has(key)) {
      return this.#l1Cache.get(key);
    }

    // L2: Redis(高速)
    if (this.#l2Cache) {
      const value = await this.#l2Cache.get(key);
      if (value) {
        this.#l1Cache.set(key, value);
        return value;
      }
    }

    return null;
  }
}
```

---

## セキュリティ標準 {#security-standards}

### セキュリティ原則

1. **ゼロトラスト** - すべての入力を検証する。内部サービスからの入力も例外ではない
2. **多層防御** - 複数層のセキュリティコントロール
3. **デフォルトで安全** - 初期状態から安全な設定
4. **最小権限** - 機能に必要な最小限のアクセス

### トークンの取り扱い

#### トークンをログに出力しない

```typescript
// ✅ 良い例: ログからトークンをマスク
function sanitizeForLogging(config: Config): string {
  return JSON.stringify(config, (key, value) => {
    if (key.toLowerCase().includes('token') ||
        key.toLowerCase().includes('secret') ||
        key.toLowerCase().includes('password')) {
      return '[REDACTED]';
    }
    return value;
  });
}
```

#### トークンの保存

```typescript
// ✅ 良い例: シークレットには環境変数を使う
const token = process.env.GITHUB_TOKEN;

// ❌ 悪い例: トークンをハードコードしない
const token = 'ghp_1234567890abcdef';

// ❌ 悪い例: トークンを git にコミットしない
// コメントや例の中でも同様
```

### 入力検証

#### すべての外部入力を検証する

```typescript
import { z } from 'zod';

const FetchOptionsSchema = z.object({
  username: z.string().min(1).max(39).regex(/^[a-zA-Z0-9-]+$/),
  limit: z.number().int().min(1).max(1000).default(100),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional()
});

// 必ず検証する
const options = FetchOptionsSchema.parse(input);
```

### 依存関係の管理

#### 依存関係の監査

```bash
# すべてのリリース前に実行
pnpm audit

# 脆弱性を修正
pnpm audit --fix

# 古い依存関係を確認
pnpm outdated

# ライセンスを確認
pnpm licenses list
```

#### 依存関係の受け入れ基準

| 依存関係の種類 | 基準 |
|-----------------|----------|
| **本番** | アクティブなメンテナンス、互換ライセンス、セキュリティポリシー |
| **開発** | 確立されている、依存関係が最小限 |
| **Peer** | 必要なバージョン範囲が文書化されている |

### セキュリティチェックリスト

リリース前に次を確認:

- [ ] コードにハードコードされたシークレットがない
- [ ] すべてのユーザー入力が検証されている
- [ ] 依存関係が監査され最新である
- [ ] 認証が適切に実装されている
- [ ] レート制限が設定されている
- [ ] エラーメッセージが機密情報を漏らしていない
- [ ] Web アプリの CORS が適切に設定されている
- [ ] 依存関係が Snyk/Dependabot の PR を許可している

---

## リリースプロセス {#release-process}

### バージョニング

**セマンティックバージョニング 2.0.0** に従います:

- **MAJOR** - 破壊的変更
- **MINOR** - 新機能、後方互換あり
- **PATCH** - バグ修正、後方互換あり

### リリースチェックリスト

#### リリース前

- [ ] すべてのテストが合格
- [ ] カバレッジ目標の達成
- [ ] ドキュメントの更新
- [ ] CHANGELOG.md の更新
- [ ] すべてのパッケージでバージョン更新
- [ ] セキュリティ監査の合格

#### リリース

- [ ] Git タグの作成: `v{version}`
- [ ] GitHub リリースの公開
- [ ] パッケージの npm への公開
- [ ] レジストリの更新
- [ ] アナウンスの投稿

#### リリース後

- [ ] 退行の監視(24 時間)
- [ ] エラー率の追跡
- [ ] ユーザーフィードバックの収集
- [ ] 問題の文書化

### ホットフィックスプロセス

```mermaid
graph LR
    A[Issue Found] --> B[Create Hotfix Branch]
    B --> C[Fix + Tests]
    C --> D[PR to Main]
    D --> E[Quick Review]
    E --> F[Merge]
    F --> G[Tag + Publish]
    G --> H[Backport to Release Branch]
```

ホットフィックスは通常のレビュー SLA を回避しますが、次は依然として必要です:

- [ ] テストの追加/更新
- [ ] 最低 1 件の承認
- [ ] CHANGELOG の更新

### ロールバック計画

すべてのリリースには、文書化されたロールバック手順が必要です:

1. **npm deprecate** - 壊れたバージョンをマーク
2. **コミットのリバート** - 可能であれば破壊的変更をリバート
3. **ホットフィックス** - リバートできない場合は前向きにパッチ
4. **コミュニケーション** - 回避策をユーザーに通知

---

## 付録: クイックリファレンス

### よく使うコマンド

```bash
# Development
pnpm dev                    # Start all packages in watch mode
pnpm -r dev                 # Start all packages in watch mode
pnpm --filter @idiomark/core dev # Start specific package

# Building
pnpm -r build               # Build all packages
pnpm -r --filter ./packages/* build  # Build specific packages

# Testing
pnpm test                   # Run all tests
pnpm -r test                # Run tests in all packages
pnpm test --coverage        # Run tests with coverage

# Type Checking
pnpm -r type-check          # Type check all packages

# Linting
pnpm -r lint                # Lint all packages
pnpm -r lint --fix          # Auto-fix lint issues

# Release
pnpm release                # Interactive release workflow
pnpm release patch          # Bump patch version
```

### エディタ設定

#### VS Code 設定 (.vscode/settings.json)

```json
{
  "typescript.tsdk": "node_modules/typescript/lib",
  "typescript.enablePromptUseWorkspaceTsdk": true,
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit",
    "source.organizeImports": "explicit"
  },
  "files.associations": {
    "*.idiomark": "json"
  }
}
```

#### 推奨拡張

- **TypeScript** - Microsoft
- **ESLint** - Microsoft
- **Prettier** - Prettier
- **Vitest** - Vitest
- **Error Lens** - Alexander
- **GitLens** - GitKraken

---

**これらの標準について質問がある場合は、ディスカッションを開くかコアチームに連絡してください。**
