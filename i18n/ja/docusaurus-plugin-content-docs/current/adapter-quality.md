# アダプター品質基準

このドキュメントは、Idiomark アダプターが公式リポジトリに受け入れられるために満たすべき品質基準を定義します。

## 概要 {#overview}

Idiomark アダプターは、信頼性、セキュリティ、保守性を確保するために厳格な品質基準を満たす必要があります。これらの基準は自動化された CI/CD チェックと手動コードレビューによって強制されます。

## 品質チェックリスト

### 1. インターフェースの実装

- [ ] **BaseAdapter インターフェースを実装している**
  - `name` プロパティは一意の文字列識別子
  - `authenticate()` メソッドは `Promise<boolean>` を返す
  - `fetchData()` メソッドは `Promise<RawContent[]>` を返す
  - `normalize()` メソッドは `NormalizedContent` を返す

```typescript
// Required interface implementation
export class MyAdapter implements PlatformAdapter {
  readonly name: string = 'myplatform'
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

### 2. TypeScript の型

- [ ] **包括的な型定義**
  - すべての API レスポンス型が `types.ts` に定義されている
  - `any` 型を使っていない（`raw` データフィールドを除く）
  - `tsconfig.json` で strict モードが有効
  - すべてのエクスポート関数に型アノテーションがある
  - ジェネリック型が適切に制約されている

```typescript
// Good: Properly typed
interface APIResponse<T> {
  data: T[]
  pagination: PaginationInfo
}

// Bad: Using any
interface APIResponse {
  data: any[]
}
```

- [ ] **型カバレッジ**: 100%（すべてのコードに型がある）

### 3. レートリミット

- [ ] **レートリミットが実装されている**
  - プラットフォームが文書化したレートリミットを尊重する
  - 設定可能なレートリミッターを使用する
  - `Retry-After` ヘッダーがあれば処理する
  - リトライに指数バックオフを実装する

```typescript
// Required rate limiting
class MyAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 15 * 60 * 1000 // 15 minutes
  })

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    await this.rateLimiter.wait() // Always rate limit
    // ... fetch data
  }
}
```

### 4. エラーハンドリング

- [ ] **包括的なエラーハンドリング**
  - すべての API 呼び出しが try/catch でラップされている
  - 失敗モードごとに具体的なエラー型がある
  - 認証エラーがレートリミットエラーと区別されている
  - ネットワークエラーがログに記録され、適切ならリトライされる
  - ユーザーに明確なエラーメッセージが伝わる

```typescript
// Required error types
export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends Error {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

export class NetworkError extends Error {
  constructor(message: string, public retryable: boolean = true) {
    super(message)
    this.name = 'NetworkError'
  }
}
```

- [ ] **エラーハンドリングチェックリスト**:
  - [ ] 401 Unauthorized -> 明確なメッセージ付きの `AuthError`
  - [ ] 403 Forbidden -> 権限の詳細付きの `AuthError`
  - [ ] 429 Too Many Requests -> リトライ遅延付きの `RateLimitError`
  - [ ] 5xx サーバーエラー -> `NetworkError`（リトライ可能）
  - [ ] ネットワーク障害 -> `NetworkError`（リトライ可能）
  - [ ] 不正なレスポンス -> 詳細付きのバリデーションエラー

### 5. テストカバレッジ

- [ ] **テストカバレッジ > 80%**
  - すべての public メソッドのユニットテスト
  - API 呼び出しの統合テスト（可能な場合）
  - エラーパスのテスト
  - エッジケースのカバレッジ

```bash
# Required test commands
pnpm test                      # Run all tests
pnpm test:coverage            # Generate coverage report
pnpm test:adapter myplatform  # Test specific adapter
```

- [ ] **テスト要件**:
  - [ ] すべてのメソッドにユニットテストがある
  - [ ] 認証フローがテストされている
  - [ ] データ正規化がさまざまな入力でテストされている
  - [ ] エラーケースがテストされている（401、429、500、ネットワークエラー）
  - [ ] レートリミットがテストされている
  - [ ] エッジケースがテストされている（空のレスポンス、不正なデータなど）

### 6. ドキュメント

- [ ] **完全な README.md**
  - アダプター名と簡単な説明
  - 対応データタイプ（投稿、コメントなど）
  - 認証のセットアップ手順
  - API ドキュメントへのリンク
  - レートリミット情報
  - 使用例のコード
  - 環境変数のリファレンス
  - トラブルシューティングセクション

```markdown
# README.md Template

## @idiomark/adapter-myplatform

MyPlatform adapter for Idiomark personality extraction.

### Supported Data

- Posts
- Comments
- Reactions

### Authentication

This adapter uses OAuth 2.0. See [MyPlatform OAuth Guide](https://docs.myplatform.com/oauth) for setup.

### Rate Limits

- 300 requests per 15 minutes
- 10,000 requests per day

### Example Usage

\`\`\`typescript
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const adapter = new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
})

const data = await adapter.fetchData({ limit: 100 })
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYPLATFORM_TOKEN` | Yes | OAuth access token |
| `MYPLATFORM_USER_ID` | Yes | Your user ID |

### Troubleshooting

**Issue**: "Invalid access token"
**Solution**: Ensure your token is not expired and has the correct scopes.
```

- [ ] **コードコメント**
  - すべての public メソッドに JSDoc コメントがある
  - 複雑なロジックはコメントで説明されている
  - 外部 API 呼び出しにはソース URL を添えて文書化されている

### 7. セキュリティ

- [ ] **ハードコードされた認証情報がない**
  - ソースコードに API キー、トークン、パスワードがない
  - すべての認証情報は環境変数を使う
  - `.env.example` ファイルに必要な変数を示す

```typescript
// Good: Use environment variables
const token = process.env.MYPLATFORM_TOKEN

// Bad: Hardcoded credentials
const token = 'sk_live_abc123...'
```

- [ ] **シークレットスキャン**
  - すべての PR が漏洩シークレットについてスキャンされる
  - `gitleaks` や類似ツールを使用する
  - `.env` ファイルを決してコミットしない

- [ ] **認証情報の扱い**
  - [ ] 認証情報はコンストラクタ/設定経由で渡される
  - [ ] 認証情報は決してログに記録されない
  - [ ] トークンは使用前に検証される
  - [ ] 機密データはエラーメッセージ内でマスクされる

### 8. ビルド品質

- [ ] **警告なしでビルドできる**
  - TypeScript のコンパイルが `strict: true` で成功する
  - ESLint の警告がない
  - 未使用の依存関係がない
  - package.json に正しいフィールドがある

```bash
# Required build commands - all must succeed
pnpm build          # TypeScript compilation
pnpm lint           # ESLint checks
pnpm typecheck      # Type checking
```

### 9. コードスタイル

- [ ] **プロジェクトの規約に従っている**
  - 一貫した命名（変数は camelCase、型は PascalCase）
  - 2 スペースのインデント
  - セミコロン必須
  - 文字列はダブルクォート
  - 最大行長: 100 文字

```typescript
// Good style
async function fetchData(options: FetchOptions): Promise<RawContent[]> {
  const { limit = 100 } = options
  return await this.api.get('/posts', { limit })
}

// Bad style
async function fetch_data(options:any){
  return await this.get('/posts')
}
```

### 10. パフォーマンス

- [ ] **効率的なデータ取得**
  - API 呼び出しを最小化する
  - 大きなデータセットにはページネーションを使う
  - 適切な箇所でキャッシュを実装する
  - 冗長なデータ取得を避ける

```typescript
// Good: Batch requests when possible
const posts = await this.fetchPosts(limit)
const comments = await Promise.all(
  posts.map(post => this.fetchComments(post.id))
)

// Bad: Sequential requests
for (const post of posts) {
  await this.fetchComments(post.id) // Slow!
}
```

- [ ] **メモリ効率**
  - 可能な場合は大きなレスポンスをストリーミングする
  - 使用後にリソースをクリーンアップする
  - メモリリークを避ける（イベントリスナー、タイマー）

### 11. データ品質

- [ ] **適切なデータ正規化**
  - 必須フィールドがすべて埋まっている
  - 日付は ISO 8601 の文字列
  - テキストコンテンツがクリーンアップされている（HTML の除去など）
  - メトリクスは文字列ではなく数値
  - 作者情報が完全である

```typescript
// Required normalization format
{
  id: string
  platform: 'myplatform'
  type: 'post' | 'comment' | 'reply'
  text: string                    // Cleaned text content
  timestamp: string               // ISO 8601 format
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  raw: any                        // Preserve original data
}
```

### 12. メタデータ

- [ ] **パッケージのメタデータ**
  - `package.json` にすべての必須フィールドがある
  - バージョンは semver に従う
  - 説明が明確で正確
  - キーワードに「idiomark」「adapter」、プラットフォーム名を含む
  - repository フィールドが Idiomark リポジトリを指す

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark personality extraction",
  "keywords": ["idiomark", "adapter", "myplatform", "personality"],
  "repository": {
    "type": "git",
    "url": "https://github.com/idiomark/idiomarkengine.git",
    "directory": "packages/adapters/myplatform"
  }
}
```

## 自動チェック

### CI/CD パイプライン

すべてのアダプターは CI で自動的にチェックされます:

```yaml
# .github/workflows/adapter-test.yml
steps:
  - name: Build adapter
    run: pnpm build --filter @idiomark/adapter-${{ adapter }}

  - name: Type check
    run: pnpm typecheck --filter @idiomark/adapter-${{ adapter }}

  - name: Lint
    run: pnpm lint --filter @idiomark/adapter-${{ adapter }}

  - name: Run tests
    run: pnpm test --filter @idiomark/adapter-${{ adapter }}

  - name: Check coverage
    run: pnpm test:coverage --filter @idiomark/adapter-${{ adapter }}
```

### 検証スクリプト

提出前に実行します:

```bash
# Validate adapter against all quality standards
pnpm adapter validate myplatform

# Output:
# ✅ Implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is comprehensive
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials
# ✅ Build succeeds
# ✅ All checks passed!
```

## 手動レビューの基準

### コードレビューチェックリスト

メンテナーは以下を手動で確認します:

1. **アーキテクチャ**
   - 関心事の明確な分離
   - 依存性注入の適切な活用
   - コードの重複なし
   - アダプターテンプレートへの準拠

2. **セキュリティ**
   - 入力のバリデーション
   - 出力のエンコーディング
   - 安全な認証情報の取り扱い
   - ログに機密データがない

3. **ドキュメント**
   - 例を含む明確な README
   - 複雑なロジックへのインラインコメント
   - 正確な API ドキュメント
   - 役立つトラブルシューティングガイド

4. **テスト**
   - テストがハッピーパスをカバーしている
   - テストがエラーパスをカバーしている
   - テストが保守可能である
   - モックデータが現実的である

## よくあるリジェクト理由

| 問題 | なぜ重要か | 修正方法 |
|-------|----------------|------------|
| ハードコードされた認証情報 | セキュリティリスク | 環境変数を使う |
| エラーハンドリングの欠落 | アダプターがクラッシュする | 具体的なエラー型付きの try/catch を追加 |
| レートリミットなし | API の制限を超過する | レートリミッターを実装する |
| 低いテストカバレッジ | バグがユーザーに届く | テストを追加する |
| 型の欠落 | ランタイムエラー | TypeScript の型を追加する |
| ドキュメントなし | 他の人が使えない | 完全な README を書く |
| 警告付きのビルド | 品質への懸念 | すべての警告を修正する |

## 新しいアダプターのテンプレート

公式のアダプターテンプレートを使います:

```bash
# Generate a new adapter with all required scaffolding
pnpm cli generate adapter

# Or manually copy the template
cp -r templates/adapter-template packages/adapters/myplatform
```

テンプレートには以下が含まれます:

- 事前設定済みの TypeScript 設定
- 実装例
- テストのスキャフォールド
- README テンプレート
- CI/CD 設定

## リソース {#resources}

- [アダプター実装ガイド](./contributing-adapters.md)
- [PlatformAdapter インターフェース](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts)
- [アダプターの例](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters)
- [検証スクリプト](https://github.com/idiomark/idiomarkengine/blob/main/scripts/validate-adapter.ts)

---

**覚えておいてください**: 品質基準は、Idiomark アダプターが信頼性が高く、安全で、保守可能であることを保証するために存在します。迷ったら GitHub Discussion や PR で質問してください！
