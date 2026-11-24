# アーキテクチャ決定記録(ADR)

> **リポジトリ**: Idiomark
> **管理者**: コアアーキテクチャチーム
> **最終更新**: 2026-02-11

---

## ADR とは？

アーキテクチャ決定記録(ADR)は、プロジェクトにおける重要なアーキテクチャ上の決定を記録するものです。各 ADR は次の内容を記録します:

1. **コンテキスト** - 解決しようとしていた問題
2. **決定** - 何をする決定をしたか
3. **結果** - 決定の結果(良い面と悪い面)
4. **代替案** - 他に何を検討したか

**ADR が重要な理由**: 未来のメンテナー(将来の自分を含む)は、なぜそのように作られたのかを理解する必要があります。ADR は「考古学」— 意図を知るために git 履歴を掘り返すこと — を防ぎます。

---

## 目次

| ADR | タイトル | ステータス | 日付 |
|-----|-------|--------|------|
| [001](#adr-001) | pnpm ワークスペースによるモノレポ | 承認済み | 2025-01-15 |
| [002](#adr-002) | すべてのパッケージで TypeScript Strict モード | 承認済み | 2025-01-15 |
| [003](#adr-003) | インフラ組み込みのベースアダプタークラス | 承認済み | 2025-01-20 |
| [004](#adr-004) | トークンバケット方式のレート制限 | 承認済み | 2025-01-20 |
| [005](#adr-005) | マルチレベルキャッシュ戦略 | 承認済み | 2025-01-22 |
| [006](#adr-006) | ランタイム検証に Zod | 承認済み | 2025-01-25 |
| [007](#adr-007) | 大規模テキスト解析のためのチャンク分割 | 承認済み | 2025-02-01 |
| [008](#adr-008) | TTL 付きインメモリキャッシュ | 承認済み | 2025-02-01 |
| [009](#adr-009) | アダプターレジストリパターン | 承認済み | 2025-02-05 |
| [010](#adr-010) | デジタル署名付き Idiomark ファイルフォーマット | 承認済み | 2025-02-10 |
| [011](#adr-011) | 再現可能なビルド | ✅ 承認済み | 2026-02-17 |
| [012](#adr-012) | 完全前方秘匿性(ダブルラチェット) | ✅ 承認済み | 2026-02-17 |

---

## ADR-001: pnpm ワークスペースによるモノレポ {#adr-001}

**ステータス**: 承認済み
**日付**: 2025-01-15
**作成者**: @idiomark-core-team
**決定者**: コアチーム

### コンテキスト

Idiomark プロジェクトは複数の関連パッケージで構成されています:
- コア抽出ロジック
- プラットフォームアダプター(50 以上になる可能性)
- CLI ツール
- Web インターフェース
- 複数言語向け SDK

**問題**: これらのパッケージをどう整理すべきか?

### 決定

次の構造で **pnpm モノレポ** を使用します:

```
idiomark/
├── packages/
│   ├── core/           # コア抽出ライブラリ
│   ├── cli/            # コマンドラインインターフェース
│   ├── sdk/            # JavaScript/TypeScript SDK
│   ├── adapters/       # 個別のアダプターパッケージ
│   │   ├── github/
│   │   ├── twitter/
│   │   └── ...
│   ├── inference/      # 推論統合
│   └── web/            # Next.js Web アプリ
├── pnpm-workspace.yaml
└── package.json
```

**主要な設定**:

```yaml
# pnpm-workspace.yaml
packages:
  - 'packages/*'
  - 'packages/adapters/*'
```

### 結果

#### 良い面

- **単一の真実の情報源**: すべてのコードが 1 つのリポジトリに
- **共有ツール**: ESLint 設定 1 つ、TypeScript 設定 1 つ
- **アトミックなコミット**: コアとアダプターを 1 つの PR で変更
- **オンボーディングが容易**: 1 つのリポジトリをクローンするだけで全部そろう
- **ローカル開発**: ローカルのコアに対してアダプターをテストできる
- **効率的な CI**: Turbo がビルドを最適化できる

#### 悪い面

- **初回クローンが長い**: アダプターだけの作業でもリポジトリ全体が必要
- **結合したリリース**: 破壊的変更には調整済みのバージョン更新が必要
- **CI の複雑さ**: 影響を受けるパッケージのみテストを実行する必要がある

### 検討した代替案

#### マルチリポジトリ(パッケージごとに分離)

**良い面**:
- 独立したバージョニング
- 単一パッケージの作業ではクローンが速い
- 明確な所有権の境界

**悪い面**:
- ツールの重複(15 以上の package.json と設定ファイル)
- パッケージをまたぐ変更に複数の PR が必要
- ローカル開発が難しい(npm link が必要)
- CI/CD のオーバーヘッド増

**却下しなかった理由**: 完全に独立したツールライブラリを切り出す場合など、別プロジェクトとしては実際に使う。しかし緊密に結合したパッケージには重すぎる。

#### 単一パッケージ

**良い面**:
- 最もシンプルな構造
- インストールする依存関係が 1 つ

**悪い面**:
- アダプターを個別にインストールできない
- tree-shaking の恩恵がない
- 全か無かの依存関係

**却下の理由**: ユーザーは必要なアダプターだけをインストールできるべき。

#### Lerna / Nx

**良い面**:
- 成熟したモノレポツール
- 豊富な機能セット

**悪い面**:
- 追加の依存関係
- 学習曲線が急
- pnpm ワークスペースが同じ機能を提供

**却下の理由**: pnpm ワークスペースはネイティブで、よりシンプルで、必要なすべてを備えている。

### 関連する決定

- [ADR-012](#adr-012): ビルドオーケストレーションに Turbo
- ADR-013: バージョニングに Changesets(未執筆)

### 参考文献

- [pnpm Workspaces](https://pnpm.io/workspaces)
- [Monorepo Patterns](https://monorepo.tools/)

---

## ADR-002: すべてのパッケージで TypeScript Strict モード {#adr-002}

**ステータス**: 承認済み
**日付**: 2025-01-15
**作成者**: @idiomark-core-team

### コンテキスト

TypeScript には複数の厳密さレベルがあります。より厳密にするとコンパイル時に多くのバグを捕捉できる一方、コードが冗長になる可能性があります。

### 決定

すべてのパッケージで、追加の厳密オプション付きの **TypeScript strict モード** を必須とします:

```json
{
  "compilerOptions": {
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "noImplicitOverride": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "exactOptionalPropertyTypes": true,
    "noFallthroughCasesInSwitch": true,
    "noImplicitReturns": true
  }
}
```

### 結果

#### 良い面

- **null/undefined バグを捕捉**: `noUncheckedIndexedAccess` が undefined への配列アクセスを防止
- **優れた IDE サポート**: 型が多いほど autocomplete が賢くなる
- **自己文書化**: 型がインラインドキュメントとして機能する
- **安心してリファクタリング**: コンパイラが問題を捕捉するとわかっているので自信を持って変更できる
- **より良いエラーメッセージ**: より具体的な型がより役立つエラーにつながる

#### 悪い面

- **初期の学習曲線**: 新しいコントリビューターには strict モードが難しく感じられることがある
- **より冗長な型**: 明示的な型アノテーションが必要な場合がある
- **コンパイル時間の増加**: 追加の型チェックがオーバーヘッドになる
- **型レベルのテスト**: 型レベルの振る舞いのテストが必要になる場合がある

### 検討した代替案

#### 緩い TypeScript(非 strict)

**良い面**:
- 最初は書くのが速い
- コンパイラと格闘する機会が少ない

**悪い面**:
- 実行時の null/undefined エラーが多発
- リファクタリングの信頼性が低い
- 誤った安心感(型はあるが弱い)

**却下の理由**: 安全性の利得は初期の摩擦に見合う。

#### TS ビルドステップなしの JSDoc

**良い面**:
- ビルドステップが不要
- プレーンな JS で動く

**悪い面**:
- 型チェックが限定的
- ツールサポートが貧弱
- 型レベルのプログラミングができない

**却下の理由**: 型ヒントだけでなく、完全な型安全性が必要。

---

## ADR-003: インフラ組み込みのベースアダプタークラス {#adr-003}

**ステータス**: 承認済み
**日付**: 2025-01-20
**作成者**: @idiomark-core-team

### コンテキスト

50 以上のプラットフォームアダプターをサポートする予定です。すべてのアダプターに共通する関心事:
- レート制限
- キャッシュ
- リトライロジック
- 認証
- エラーハンドリング
- メトリクス収集

**問題**: このロジックを 50 回以上複製するのをどう避けるか?

### 決定

すべての共通インフラを提供する **BaseAdapter** 抽象クラスを作成します:

```typescript
export abstract class BaseAdapter {
  protected rateLimiter: RateLimiter;
  protected cacheManager: CacheManager;
  protected retryHandler: RetryHandler;
  protected authManager: AuthManager;
  protected errorHandler: ErrorHandler;
  protected metricsCollector: MetricsCollector;

  // すべてのインフラが組み込まれた高レベルの extract メソッド
  async extract(options: FetchOptions): Promise<NormalizedContent[]> {
    await this.validateAuth(options);
    await this.rateLimiter.throttle();

    const cached = await this.cacheManager.get(options);
    if (cached) return cached;

    const raw = await this.retryHandler.execute(() =>
      this.fetchContent(options)
    );

    const normalized = this.normalize(raw);
    await this.cacheManager.set(options, normalized);

    return normalized;
  }

  // 抽象メソッド - プラットフォーム固有
  protected abstract fetchContent(options: FetchOptions): Promise<RawContent[]>;
  protected abstract normalize(raw: RawContent): NormalizedContent;
}
```

**アダプター作者が実装するのは 2 つのメソッドだけ**:
- `fetchContent()` - プラットフォーム固有のデータ取得
- `normalize()` - プラットフォームデータを `NormalizedContent` に変換

### 結果

#### 良い面

- **大幅なコード削減**: 約 5000 行のインフラを 1 回だけ実装
- **一貫性**: すべてのアダプターが同一に振る舞う
- **コントリビューションのハードル低下**: 新しいアダプターは数日ではなく数時間で作れる
- **簡単なアップグレード**: ベースクラスを更新すればすべてのアダプターが改善を継承
- **テスト容易性**: インフラは 50 回ではなく 1 回テストすればよい

#### 悪い面

- **ベースクラスの複雑さ**: ベースクラスが大きい(約 2700 行)
- **学習曲線**: ベースクラスのアーキテクチャを理解する必要がある
- **硬直性**: ベースクラスがサポートしない振る舞いのカスタマイズが難しい
- **God オブジェクトのリスク**: ベースクラスが monolithic になりすぎる可能性

**軽減策**: アダプター作者向けの充実したドキュメントと例。

### 検討した代替案

#### コンポジション(アダプターは RateLimiter を持ち、ベースを継承しない)

**良い面**:
- より柔軟(コンポーネントを差し替えられる)
- クラスが小さい
- 単体でテストしやすい

**悪い面**:
- 各アダプターのボイラープレートが増える
- 実装の一貫性が失われる(リトライの使用を忘れるアダプターが出るかも)
- アップグレードが難しい(変更ですべてのアダプターに手を入れる必要がある)

**却下の理由**: コンポジションは柔軟だが一貫性のない実装につながる。アダプターについては柔軟性より一貫性を重視する。

#### Mixins

**良い面**:
- 機能を組み合わせられる
- 機能を混ぜて選べる

**悪い面**:
- TypeScript の mixin サポートは扱いづらい
- 制御フローの理解が難しい
- 名前衝突の問題

**却下の理由**: Mixins はベースクラス方式より明確な利点なしに複雑さを増す。

#### フレームワークによるコード生成

**良い面**:
- アダプターリポジトリで全コードを見られる
- 継承階層がない

**悪い面**:
- 生成コードのカスタマイズが難しい
- アップグレードに再生成が必要
- git 履歴での重複

**却下の理由**: 生成よりも実際のコード再利用を優先する。

### 関連する決定

- [ADR-004](#adr-004): トークンバケット方式のレート制限
- [ADR-005](#adr-005): マルチレベルキャッシュ

### 参考文献

- [Adapter Framework Documentation](../adapter-framework.md)

---

## ADR-004: トークンバケット方式のレート制限 {#adr-004}

**ステータス**: 承認済み
**日付**: 2025-01-20
**作成者**: @idiomark-core-team

### コンテキスト

プラットフォームごとにレート制限が異なります:
- GitHub: 5000 リクエスト/時(認証済み)
- Twitter: ティアごとに異なる(無料 15/15 分、Pro 300/3 時間)
- Reddit: 600 リクエスト/分

**問題**: スループットを最大化しつつレート制限をどう守るか?

### 決定

レート制限に **トークンバケットアルゴリズム** を実装します:

```typescript
class RateLimiter {
  #tokens: number;
  #maxTokens: number;
  #refillRate: number; // tokens per second
  #lastRefill: number;

  constructor(maxTokens: number, refillRate: number) {
    this.#tokens = maxTokens;
    this.#maxTokens = maxTokens;
    this.#refillRate = refillRate;
    this.#lastRefill = Date.now();
  }

  async throttle(): Promise<void> {
    this.#refill();

    if (this.#tokens >= 1) {
      this.#tokens--;
      return;
    }

    // 待機時間を計算
    const waitTime = (1 - this.#tokens) / this.#refillRate * 1000;
    await sleep(waitTime);
    this.#tokens = 0;
  }

  #refill(): void {
    const now = Date.now();
    const elapsed = (now - this.#lastRefill) / 1000;
    const refillAmount = elapsed * this.#refillRate;

    this.#tokens = Math.min(this.#maxTokens, this.#tokens + refillAmount);
    this.#lastRefill = now;
  }
}
```

**主要な特徴**:
1. **エンドポイントごとの制限**: エンドポイントごとに異なる制限
2. **動的な調整**: レート制限ヘッダーを読んで制限を調整
3. **待機時間の予測**: 呼び出し側に正確な待ち時間を伝える
4. **バースト許容**: 最大トークン数までの短いバーストを許容

### 結果

#### 良い面

- **公平な割り当て**: すべてのリクエストが公平にアクセスできる
- **バースト対応**: ブロックなしで短いバーストを処理できる
- **予測可能**: 待ち時間を事前に把握できる
- **標準的なアルゴリズム**: ドキュメントが整備され、実戦で鍛えられている
- **スレッディングヘードなし**: リクエストを均等に分散

#### 悪い面

- **レート制限の知識が必要**: プラットフォームの制限を知る必要がある
- **キャパシティの無駄**: 未使用のトークンは失われる(無期限に貯蓄できない)
- **クロック依存**: システムクロックに依存

**軽減策**:
- ヘッダーからの制限の自動検出
- 不明なプラットフォームには控えめなデフォルト値

### 検討した代替案

#### 固定ウィンドウ(時刻境界でリセット)

**良い面**:
- 実装がシンプル
- 理解しやすい

**悪い面**:
- スパイク的な挙動: ウィンドウ開始時にバースト、終盤に枯渇
- 不公平: リセット直前のリクエストがウィンドウ全体を無駄にする

**却下の理由**: トークンバケットの方がスムーズな体験を提供する。

#### スライディングウィンドウログ

**良い面**:
- より正確なレート制限
- バーストがない

**悪い面**:
- メモリ使用量が多い: すべてのリクエストタイムスタンプを保存する必要がある
- CPU 負荷が高い: 古いタイムスタンプの除去が必要

**却下の理由**: トークンバケットの方がシンプルで、ユースケースには十分。

#### リーキーバケット

**良い面**:
- リクエストレートを平滑化

**悪い面**:
- 直感的でない: トークンベースではなくキューベース
- 柔軟性が低い: バースト許容の設定が難しい

**却下の理由**: API レート制限にはトークンバケットの方が直感的。

---

## ADR-005: マルチレベルキャッシュ戦略 {#adr-005}

**ステータス**: 承認済み
**日付**: 2025-01-22
**作成者**: @idiomark-core-team

### コンテキスト

アダプターのフェッチ操作は高コストです:
- API 呼び出しにはレート制限がある
- ネットワークのラウンドトリップは遅い
- リクエスト単位で課金されるプラットフォームもある

**問題**: 冗長な API 呼び出しをどう最小化するか?

### 決定

**2 レベルキャッシュ**(L1 + L2)を実装します:

```typescript
class CacheManager {
  // L1: インメモリ LRU キャッシュ(最速)
  #l1Cache: LRUCache<string, CachedData>;
  // L2: 永続キャッシュ(遅いが再起動後も存続)
  #l2Cache: RedisCache | FileCache;

  async get(key: string): Promise<NormalizedContent[] | null> {
    // まず L1 を確認
    const l1Value = this.#l1Cache.get(key);
    if (l1Value && !this.isExpired(l1Value)) {
      return l1Value.data;
    }

    // L2 にフォールバック
    if (this.#l2Cache) {
      const l2Value = await this.#l2Cache.get(key);
      if (l2Value && !this.isExpired(l2Value)) {
        // L1 に昇格
        this.#l1Cache.set(key, l2Value);
        return l2Value.data;
      }
    }

    return null;
  }

  async set(key: string, value: NormalizedContent[], ttl: number): Promise<void> {
    const cached = { data: value, expiresAt: Date.now() + ttl };
    this.#l1Cache.set(key, cached);
    if (this.#l2Cache) {
      await this.#l2Cache.set(key, cached);
    }
  }
}
```

**キャッシュキー戦略**: フェッチオプションの決定論的ハッシュ

```typescript
function getCacheKey(options: FetchOptions): string {
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(options))
    .digest('hex');
}
```

**デフォルト TTL**: 1 時間(アダプターごとに設定可能)

### 結果

#### 良い面

- **劇的な高速化**: キャッシュヒットは API 呼び出しに対して即時
- **レート制限圧力の軽減**: 実際の API 呼び出しが減る
- **コスト削減**: 有料プラットフォームでの API 呼び出しが減る
- **UX 向上**: 繰り返しのクエリに対する応答が速い
- **穏やかな劣化**: L2 が利用できなくても L1 は動作

#### 悪い面

- **古いデータのリスク**: キャッシュされたデータが古くなる可能性
- **メモリ使用量**: L1 キャッシュはメモリを使う
- **複雑さ**: キャッシュ無効化の管理が必要
- **コールドスタート**: 最初のリクエストは依然として遅い

**軽減策**:
- 設定可能な TTL
- 手動キャッシュ無効化 API
- よくあるクエリのキャッシュウォーミング

### 検討した代替案

#### 単一レベルのインメモリキャッシュ

**良い面**:
- 実装がシンプル
- 速い(L2 参照なし)

**悪い面**:
- 再起動で失われる
- プロセス間で共有できない

**却下の理由**: L2 は複雑さに見合うだけの永続性とプロセス間共有を提供する。

#### 単一レベルの永続キャッシュ

**良い面**:
- 実装がシンプル
- 再起動後もデータが存続

**悪い面**:
- インメモリより遅い
- レイテンシが高い

**却下の理由**: ホットデータに対する L1 の高速化は顕著。

#### キャッシュなし

**良い面**:
- 常に新しいデータ
- シンプル

**悪い面**:
- はるかに遅い
- レート制限を無駄にする
- 繰り返しのクエリで UX が悪い

**却下の理由**: キャッシュの利得は無視できないほど大きい。

### 関連する決定

- [ADR-008](#adr-008): TTL 付きインメモリキャッシュ
- [ADR-003](#adr-003): キャッシュ組み込みのベースアダプター

---

## ADR-006: ランタイム検証に Zod {#adr-006}

**ステータス**: 承認済み
**日付**: 2025-01-25
**作成者**: @idiomark-core-team

### コンテキスト

Idiomark ファイルは検証が必要な外部データです:
- ファイルが不正な形式かもしれない
- 外部 API が予期しないデータを返すかもしれない
- LLM の応答が期待されるスキーマと一致しないかもしれない

**問題**: 実行時にデータをどう検証するか?

### 決定

すべてのランタイム検証に **Zod** を使用します:

```typescript
import { z } from 'zod';

const VoiceSchema = z.object({
  tone: z.object({
    primary: z.string(),
    secondary: z.string().optional(),
    confidence: z.number().min(0).max(1)
  }),
  formality: z.number().min(0).max(1),
  humor: z.number().min(0).max(1),
  sarcasm: z.number().min(0).max(1),
  enthusiasm: z.number().min(0).max(1),
  directness: z.number().min(0).max(1)
});

const PersonalitySchema = z.object({
  voice: VoiceSchema,
  patterns: PatternsSchema,
  domains: DomainsSchema,
  values: ValuesSchema,
  knowledge: KnowledgeSchema
});

// 型推論
export type Voice = z.infer<typeof VoiceSchema>;

// 検証
function validateIdiomarkFile(data: unknown): IdiomarkFile {
  return IdiomarkFileSchema.parse(data);
}
```

**あらゆる場所での使用**:

```typescript
// 外部 API の応答を検証
const githubUser = GitHubUserSchema.parse(response.json());

// LLM の出力を検証
const analysis = PersonalityAnalysisSchema.parse(llmResponse);

// Idiomark ファイルを検証
const idiomarkFile = IdiomarkFileSchema.parse(rawFile);
```

### 結果

#### 良い面

- **型安全性**: ランタイム検証と TypeScript 型が同じソースから
- **詳細なエラー**: Zod は明確なエラーメッセージを提供
- **組み合わせ可能**: スキーマは合成できる
- **推論**: スキーマから TypeScript 型を導出
- **依存関係ゼロ**: Zod は軽量

#### 悪い面

- **スキーマの重複**: Zod スキーマと、場合によっては TypeScript インターフェースの両方を維持する必要がある
- **実行時オーバーヘッド**: 検証が CPU 時間を追加
- **学習曲線**: Zod API を学ぶ必要がある

**軽減策**:
- 型推論でスキーマから型を導出
- パフォーマンスが重要な箇所では検証結果をキャッシュ

### 検討した代替案

#### 手動検証

**良い面**:
- 依存関係なし
- 完全な制御

**悪い面**:
- ボイラープレートだらけ
- エラーが起きやすい
- エラーメッセージに一貫性がない

**却下の理由**: Zod の利得は依存関係の追加に見合う。

#### io-ts

**良い面**:
- 関数型プログラミングスタイル
- より成熟している

**悪い面**:
- API がより複雑
- エラーメッセージが劣る
- 人気が低い

**却下の理由**: Zod の方がエルゴノミクスとエラーメッセージが優れている。

#### class-validator

**良い面**:
- デコレーターベース
- クラスで動く

**悪い面**:
- class-transformer が必要
- デコレーターに寄りすぎ
- 型ファーストではない

**却下の理由**: Zod のスキーマファーストなアプローチの方がクリーン。

#### ランタイム検証なし

**良い面**:
- 最速
- 最もシンプル

**悪い面**:
- 不正なデータで実行時クラッシュ
- 暗黙のデータ破損の可能性

**却下の理由**: 外部データは必ず検証すべき。

---

## ADR-007: 大規模テキスト解析のためのチャンク分割 {#adr-007}

**ステータス**: 承認済み
**日付**: 2025-02-01
**作成者**: @idiomark-core-team

### コンテキスト

LLM にはコンテキストウィンドウの制限があります:
- Claude 3: 約 20 万トークン(約 75 万文字)
- GPT-4: 約 12.8 万トークン(約 50 万文字)
- 大きなユーザー履歴は制限を超える可能性がある

**問題**: LLM のコンテキストウィンドウより大きなコンテンツをどう解析するか?

### 決定

文の境界で**インテリジェントなチャンク分割**を実装します:

```typescript
const CHUNK_SIZE = 15000; // characters
const CHUNK_OVERLAP = 500; // characters

function chunkText(text: string): string[] {
  const chunks: string[] = [];
  let remaining = text;

  while (remaining.length > CHUNK_SIZE) {
    // 文の境界で分割点を探す
    let breakPoint = CHUNK_SIZE;

    // 最後の 500 文字以内で文末を探す
    const searchArea = remaining.substring(CHUNK_SIZE - 500, CHUNK_SIZE + 500);
    const sentenceEnd = searchArea.match(/[.!?]+\s/g);

    if (sentenceEnd) {
      const lastEnd = sentenceEnd[sentenceEnd.length - 1].index!;
      breakPoint = CHUNK_SIZE - 500 + lastEnd + 1;
    }

    chunks.push(remaining.substring(0, breakPoint).trim());
    remaining = remaining.substring(breakPoint - CHUNK_OVERLAP);
  }

  if (remaining.length > 0) {
    chunks.push(remaining.trim());
  }

  return chunks;
}
```

**解析戦略**:
1. 文の境界でテキストをチャンク分割
2. 各チャンクを独立に解析
3. 信頼度の重み付けで結果をマージ
4. オーバーラップ領域は平均で処理

### 結果

#### 良い面

- **任意のサイズに対応**: どんなサイズのテキストでも解析できる
- **コンテキストの保持**: オーバーラップが境界のアーティファクトを防ぐ
- **並列化可能**: チャンクは並列に解析できる
- **品質**: 文の境界が意味を維持する

#### 悪い面

- **複雑なマージ**: 結果をインテリジェントに組み合わせる必要がある
- **オーバーラップの重複**: 一部のコンテンツは 2 回解析される
- **コスト**: チャンクが増える = API 呼び出しが増える
- **境界効果**: チャンクが文をまたぐコンテキストを失う可能性

**軽減策**:
- 設定可能なチャンクサイズ
- 信頼度の重み付けによるスマートな結果マージ
- チャンク解析後のサマリー解析

### 検討した代替案

#### トランケーション(切り詰め)

**良い面**:
- シンプル
- マージ不要

**悪い面**:
- データを失う
- 不完全な解析

**却下の理由**: 切り詰めるよりすべてのデータを解析すべき。

#### ストリーミング解析

**良い面**:
- チャンク分割不要
- リアルタイムの結果

**悪い面**:
- ほとんどの LLM が対応していない
- 複雑な状態管理

**却下の理由**: LLM はまだストリーミング入力に対応していない。

#### サンプリング

**良い面**:
- 全解析より速い
- API 呼び出しが少ない

**悪い面**:
- 重要なパターンを見逃す可能性
- 不完全な全体像

**却下の理由**: パーソナリティ解析では速度より完全性が重要。

---

## ADR-008: TTL 付きインメモリキャッシュ {#adr-008}

**ステータス**: 承認済み
**日付**: 2025-02-01
**作成者**: @idiomark-core-team

### コンテキスト

LLM 解析は高コストです:
- リクエストごとの API コスト
- LLM プロバイダーのレート制限
- 同じコンテンツが複数回解析される可能性

**問題**: LLM 解析結果をどうキャッシュするか?

### 決定

`PersonalityAnalyzer` に **TTL 付きインメモリ LRU キャッシュ** を実装します:

```typescript
class PersonalityAnalyzer {
  #cache = new Map<string, { result: PersonalityAnalysis; expiresAt: number }>();
  #CACHE_TTL = 3600000; // 1 hour

  async analyze(text: string, options?: AnalysisOptions): Promise<PersonalityAnalysis> {
    const cacheKey = this.getCacheKey(text, options);

    // キャッシュを確認
    const cached = this.#cache.get(cacheKey);
    if (cached && cached.expiresAt > Date.now()) {
      return cached.result;
    }

    // キャッシュにないか期限切れなら解析する
    const result = await this.performAnalysis(text, options);

    // キャッシュに保存
    this.#cache.set(cacheKey, {
      result,
      expiresAt: Date.now() + this.#CACHE_TTL
    });

    // 古いエントリを削除
    this.pruneCache();

    return result;
  }

  private pruneCache(): void {
    const now = Date.now();
    for (const [key, value] of this.#cache.entries()) {
      if (value.expiresAt < now) {
        this.#cache.delete(key);
      }
    }
  }
}
```

**キャッシュキー戦略**: テキスト + オプションのハッシュ

```typescript
private getCacheKey(text: string, options?: AnalysisOptions): string {
  return crypto.createHash('sha256')
    .update(text)
    .update(JSON.stringify(options ?? {}))
    .digest('hex');
}
```

### 結果

#### 良い面

- **劇的なコスト削減**: 繰り返しのクエリは無料
- **高速な応答**: キャッシュヒットは即時
- **レート制限圧力の軽減**: LLM API 呼び出しが減る
- **シンプルな実装**: 外部依存なし

#### 悪い面

- **メモリ使用量**: キャッシュは使用量とともに増える
- **古い結果**: 同じテキストでも時間が経つと異なる結果になる可能性
- **プロセスに閉じる**: プロセス間で共有できない
- **再起動で消失**: キャッシュは永続化されない

**軽減策**:
- TTL により最終的な鮮度を保証
- 手動無効化 API
- 設定可能なキャッシュサイズ上限

### 検討した代替案

#### Redis キャッシュ

**良い面**:
- 再起動をまたいで永続
- プロセス間で共有
- LRU 除去が組み込み

**悪い面**:
- 外部依存
- ネットワークレイテンシ
- インフラコスト

**却下の理由**: 単一プロセスの CLI には過剰。必要になったら後で追加できる。

#### キャッシュなし

**良い面**:
- 常に新しい結果
- シンプル

**悪い面**:
- 高コスト(LLM の費用)
- 遅い
- レート制限を無駄にする

**却下の理由**: コストとパフォーマンスの利得は顕著。

#### ファイルベースキャッシュ

**良い面**:
- 再起動をまたいで永続
- 外部依存なし

**悪い面**:
- インメモリより遅い
- I/O オーバーヘッド
- 並行アクセスの問題

**却下の理由**: 現在のユースケースにはインメモリで十分。

---

## ADR-009: アダプターレジストリパターン {#adr-009}

**ステータス**: 承認済み
**日付**: 2025-02-05
**作成者**: @idiomark-core-team

### コンテキスト

50 以上のアダプターが計画されているため、以下が必要です:
- ディスカバリーの仕組み
- ヘルス監視
- メトリクスの集約
- 動的ローディング

**問題**: アダプターエコシステムをどう管理するか?

### 決定

**中央集権的な AdapterRegistry** クラスを実装します:

```typescript
class AdapterRegistry {
  #adapters = new Map<string, AdapterInfo>();
  #instances = new Map<string, PlatformAdapter>();

  register(info: AdapterInfo): void {
    this.#adapters.set(info.name, info);
    this.emit('registered', info);
  }

  async get(name: string, auth?: any): Promise<PlatformAdapter> {
    // すでにインスタンス化されているか確認
    if (this.#instances.has(name)) {
      return this.#instances.get(name)!;
    }

    // アダプター情報を取得
    const info = this.#adapters.get(name);
    if (!info) {
      throw new AdapterNotFoundError(name);
    }

    // 動的インポート
    const module = await import(info.package);
    const AdapterClass = module.default || module[info.className];

    // 認証情報付きでインスタンスを作成
    const instance = new AdapterClass({ auth });
    this.#instances.set(name, instance);

    return instance;
  }

  search(query: string): AdapterInfo[] {
    const results: AdapterInfo[] = [];

    for (const adapter of this.#adapters.values()) {
      if (adapter.name.includes(query) ||
          adapter.category.includes(query) ||
          adapter.tags.includes(query)) {
        results.push(adapter);
      }
    }

    return results;
  }

  async healthCheck(name: string): Promise<AdapterHealth> {
    const adapter = await this.get(name);
    return adapter.healthCheck();
  }
}
```

**レジストリ JSON**:

```json
{
  "adapters": [
    {
      "name": "github",
      "version": "1.0.0",
      "package": "@idiomark/adapter-github",
      "className": "GitHubAdapter",
      "category": "development",
      "platform": "github.com",
      "website": "https://github.com",
      "docs": "https://docs.github.com",
      "auth": ["bearer_token"],
      "rateLimit": {
        "authenticated": 5000,
        "unauthenticated": 60,
        "window": "hour"
      },
      "status": "stable",
      "tags": ["git", "code", "development"]
    }
  ]
}
```

### 結果

#### 良い面

- **中央でのディスカバリー**: すべてのアダプターを見つける場所が 1 つ
- **ヘルス監視**: アダプターの健全性を確認できる
- **動的ローディング**: 必要に応じてアダプターを読み込める
- **メトリクスの集約**: すべてのアダプターにまたがるメトリクスを収集
- **テストの容易さ**: テストでレジストリをモックできる

#### 悪い面

- **単一障害点**: レジストリの問題がすべてのアダプターに影響
- **追加の複雑さ**: レジストリの維持が必要
- **同期**: レジストリ JSON をコードと同期させ続ける必要がある

**軽減策**:
- コードからのレジストリ生成
- レジストリ管理用の CLI コマンド
- ロード時の検証

### 検討した代替案

#### 直接インポート

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github';
const adapter = new GitHubAdapter({ token });
```

**良い面**:
- シンプル
- 直接的な依存関係

**悪い面**:
- ディスカバリーなし
- ヘルス監視なし
- テストでモックしにくい

**却下の理由**: レジストリは不可欠なインフラを提供する。

#### プラグインシステム

**良い面**:
- 動的ディスカバリー
- 自己登録

**悪い面**:
- より複雑
- セキュリティの懸念(任意のコード)

**却下の理由**: アダプターのユースケースには過剰。

---

## ADR-010: デジタル署名付き Idiomark ファイルフォーマット {#adr-010}

**ステータス**: 承認済み
**日付**: 2025-02-10
**作成者**: @idiomark-core-team

### コンテキスト

Idiomark ファイルはパーソナリティプロフィールを表します。ユーザーは次のことを行うかもしれません:
- Idiomark ファイルを公開共有
- プロフィールの信憑性を検証
- 改ざんの検出

**問題**: Idiomark ファイルの完全性と信憑性をどう保証するか?

### 決定

Idiomark ファイルフォーマットに任意の**デジタル署名**フィールドを追加します:

```typescript
interface IdiomarkFile {
  idiomark: string;              // "1.0.0"
  id: string;               // "idiomark_abc123..."
  created: string;           // ISO timestamp
  updated: string;           // ISO timestamp
  metadata: IdiomarkMetadata;
  personality: Personality;
  signature?: string;        // NEW: Digital signature
}
```

**署名プロセス**:

```typescript
import { createSign, createVerify } from 'crypto';

function signIdiomarkFile(idiomarkFile: IdiomarkFile, privateKey: string): string {
  // カノニカル表現を作成
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const sign = createSign('SHA256');
  sign.update(canonical);
  sign.end();

  return sign.sign(privateKey, 'base64');
}

function verifyIdiomarkFile(idiomarkFile: IdiomarkFile, publicKey: string): boolean {
  if (!idiomarkFile.signature) {
    return false; // No signature
  }

  // 同じカノニカル表現を作成
  const canonical = JSON.stringify({
    idiomark: idiomarkFile.idiomark,
    id: idiomarkFile.id,
    created: idiomarkFile.created,
    updated: idiomarkFile.updated,
    metadata: idiomarkFile.metadata,
    personality: idiomarkFile.personality
  }, null, 0);

  const verify = createVerify('SHA256');
  verify.update(canonical);
  verify.end();

  return verify.verify(publicKey, idiomarkFile.signature, 'base64');
}
```

**署名フィールドは任意**: Idiomark ファイルは署名なしでも動作しますが、署名付きファイルは信憑性の保証を提供します。

### 結果

#### 良い面

- **信憑性**: ユーザーはプロフィール作成者を検証できる
- **完全性**: プロフィールへの改ざんを検出できる
- **信頼**: 信頼できるプロフィール共有が可能になる
- **任意**: 既存のワークフローを壊さない
- **標準**: 確立された暗号標準を使用

#### 悪い面

- **鍵管理**: ユーザーは鍵を管理する必要がある
- **複雑さ**: 追加の暗号インフラ
- **学習曲線**: 署名の理解が必要
- **復旧**: 鍵を失うと新しいファイルに署名できない

**軽減策**:
- 任意の機能(必須ではない)
- ツールサポート(CLI の署名コマンド)
- 鍵管理に関するドキュメント

### 検討した代替案

#### ハッシュのみ

```typescript
hash: string; // SHA256 of content
```

**良い面**:
- 改ざんを検出
- シンプル
- 鍵管理不要

**悪い面**:
- 信憑性を検証できない
- 誰でもハッシュを再計算できる

**却下の理由**: 署名は信憑性の保証を提供する。

#### 完全性の仕組みなし

**良い面**:
- シンプル

**悪い面**:
- 完全性の保証なし
- プロフィールの改ざんが容易

**却下の理由**: 信頼できるプロフィールには完全性が重要。

#### ブロックチェーン検証

**良い面**:
- 不変
- 分散型

**悪い面**:
- 過剰
- 高コスト
- 複雑

**却下の理由**: 従来の暗号で十分。

---

## ADR-011: 再現可能なビルド {#adr-011}

**ステータス**: ✅ 承認済み
**日付**: 2026-02-17
**作成者**: @idiomark-core-team

### コンテキスト

Idiomark はオープンソースですが、ユーザーは公開された npm パッケージがソースコードと一致することを検証できません。これはサプライチェーンセキュリティにおける信頼のギャップを生みます。

### 決定

決定論的な設定と暗号学的検証による再現可能なビルドを実装します:

1. 決定論的な `tsup` および TypeScript 設定
2. すべての成果物の SHA-256 ハッシュを含むビルドマニフェスト
3. GitHub Actions による SLSA アテステーション
4. CLI 検証コマンド (`idiomark verify @idiomark/core`)

### 実装

- `tsup.config.base.ts` - 決定論的なビルド設定
- `scripts/verify-build.mjs` - ビルド検証とマニフェスト生成
- [ADR-011 完全仕様](#adr-011) を参照

### 結果

#### 良い面

- サプライチェーンセキュリティ: ユーザーはパッケージの完全性を検証できる
- デフォルトでの信頼: 公開パッケージはソースコードと正確に一致
- 監査証跡: すべてのリリースに暗号学的証明がある

#### 悪い面

- ミニファイなし: バンドルサイズが大きくなる
- ビルドの複雑さ: 追加のスクリプトが必要
- 厳密な順序: ビルドは一貫した環境で行う必要がある

### 完全な仕様

[ADR-011 完全仕様](#adr-011) を参照

---

## ADR-012: 完全前方秘匿性(ダブルラチェット) {#adr-012}

**ステータス**: ✅ 承認済み
**日付**: 2026-02-17
**作成者**: @idiomark-core-team

### コンテキスト

静的な鍵を使う現在の共通鍵暗号では、鍵の漏洩が過去と未来のすべてのデータを晒します。機密性の高いパーソナリティプロフィールを扱うアイデンティティプロトコルにとって、完全前方秘匿性は不可欠です。

### 決定

セッションベースの暗号化にダブルラチェットアルゴリズム(Signal Protocol)を実装します:

1. X25519 Diffie-Hellman 鍵交換
2. 自動削除付きのメッセージごとの鍵導出
3. ルート鍵、チェーン鍵、メッセージ鍵の階層
4. 順序不同メッセージ配信のサポート

### 実装

- `packages/core/src/crypto/ratchet.ts` - ダブルラチェット実装(テスト 16 件 ✅)
- `packages/sync/src/secure-sync.ts` - SecureSyncSession ラッパー(テスト 17 件 ✅)
- X25519 用の `@noble/curves` 依存関係
- [ADR-012 完全仕様](#adr-012) を参照

### 結果

#### 良い面

- 完全前方秘匿性: 漏洩した鍵は過去のメッセージを晒さない
- 侵入後セキュリティ: 侵入後もセキュリティを回復できる
- 標準アルゴリズム: 実績のある Signal Protocol に基づく

#### 悪い面

- 複雑さ: 共通鍵暗号より大幅に複雑
- 状態管理: ラチェット状態の永続化と保護が必要
- パフォーマンスオーバーヘッド: ラチェットのステップごとに DH 演算

### 完全な仕様

[ADR-012 完全仕様](#adr-012) を参照

---

## ADR テンプレート

新しい ADR を作成するときは、このテンプレートを使ってください:

```markdown
## ADR-XXX: [Title]

**Status**: Proposed | Accepted | Deprecated | Superseded
**Date**: YYYY-MM-DD
**Authors**: @username1, @username2
**Deciders**: Core Team | Community Vote

### Context

[Describe the problem we're trying to solve. What are the constraints? What has changed that makes this decision necessary now?]

### Decision

[What are we doing? Include technical details, code snippets, configuration, etc.]

### Consequences

#### Positive

- [Benefit 1]
- [Benefit 2]

#### Negative

- [Drawback 1]
- [Drawback 2]

**Mitigation**: [How we're addressing the drawbacks]

### Alternatives Considered

#### Alternative Name

**Pros**:
- Pro 1
- Pro 2

**Cons**:
- Con 1
- Con 2

**Rejected**: [Why we didn't choose this]

### Related Decisions

- [ADR-XXX](#adr-xxx): Related decision

### References

- [Link 1]
- [Link 2]
```

---

## ADR のメンテナンス

### ステータスの変更

ADR はステータスが変わることがあります:

- **Proposed** → **Accepted**: 決定が承認された
- **Accepted** → **Deprecated**: 決定は推奨されなくなったが有効
- **Accepted** → **Superseded**: 新しい ADR に置き換えられた(新しい ADR を参照)

### ADR の更新

実装が ADR と異なる場合:
1. 実態を反映するよう ADR を更新
2. 違いを説明する注記を追加
3. 差異が重大な場合は新しい ADR を作成

### ADR の引退

ADR は決して削除されません。引退するとき:
1. ステータスを **Deprecated** または **Superseded** に変更
2. 代替に関する注記を追加
3. 歴史的な参照のために保持

---

**これらの決定について質問がある場合は、issue またはディスカッションを開いてください。**
