# IdiomarkD - 開発者向け Idiomark

IdiomarkD（Idiomark for Developers）は、コードサンプルから開発者の行動パターンを分析するための PEP（Idiomark Enhancement Proposal）です。

## IdiomarkD とは？

IdiomarkD は、開発者が「何を」書くかだけでなく「どう」コードを書くかを捉えます。分析対象は:

| 次元 | 分析内容 | 検出例 |
|-----------|----------|-------------------|
| **認知スタイル** | ループパターン、コメント、反復 | `for` ループ vs `.map()`、TODO/FIXME の頻度 |
| **コード構造** | 関数の長さ、ネストの深さ、構成 | 3 層のネスト = 高い複雑さへの耐性 |
| **命名** | 変数の命名規則、省略形 | `camelCase` vs `UPPER_SNAKE` |
| **エラーハンドリング** | try/catch パターン、ロギング | グレースフルデグレデーション vs fail-fast |
| **テスト** | テストコード比率、モック戦略 | TDD 熱狂者 vs 探索型 |
| **コードレビュー** | コメント、ドキュメントスタイル | 協調型 vs 直接型 |

## アーキテクチャ {#architecture}

IdiomarkD は分離のためにスタンドアロンの API サーバーとして動作します:

```
Main API (3000)    → Social media personality extraction
Idiomark-Fun API (3002) → Social media personality roasts
IdiomarkD API (4000)    → Developer code analysis ← YOU ARE HERE
```

## クイックスタート

### 方法 1: Web プレイグラウンド

[http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd) にアクセスしてください。

### 方法 2: API を直接呼ぶ

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a: number, b: number) {\n  return a + b\n}",
        "language": "typescript"
      }
    ]
  }'
```

### 方法 3: プログラムから

```typescript
import { analyzeDeveloperBehavior, type CodeSample } from '@idiomark/core/analyzer-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
]

const result = await analyzeDeveloperBehavior(samples)
console.log(result.behavioral.cognitive_style.problem_solving)
```

## API リファレンス

### POST /api/v1/analyze

コードサンプルの行動パターンを分析します。

**リクエスト:**

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() { ... }",
      "language": "typescript"
    }
  ]
}
```

**レスポンス:**

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "function_length_preference": "short",
      "nesting_tolerance": "moderate",
      "organization_style": "co-located"
    },
    "naming": {
      "variable_style": "camelCase",
      "function_style": "camelCase",
      "constant_style": "UPPER_SNAKE"
    },
    "error_handling": {
      "approach": "graceful_degradation",
      "logging_style": "warn",
      "recovery_pattern": "try_catch"
    },
    "testing": {
      "strategy": "pragmatic",
      "coverage_preference": "moderate",
      "mock_usage": "external_only"
    },
    "code_review": {
      "comment_frequency": "selective",
      "documentation_style": "brief",
      "collaboration_style": "collaborative"
    }
  },
  "confidence": {
    "overall": 0.85,
    "cognitive_style": 0.9,
    "code_structure": 0.8,
    "naming": 0.95,
    "error_handling": 0.7,
    "testing": 0.75,
    "code_review": 0.6
  },
  "sampleCount": 42,
  "meta": {
    "processedAt": "2026-02-15T12:00:00Z",
    "processingTimeMs": 150,
    "apiVersion": "1.0.0"
  }
}
```

## 行動ディメンション

### 認知スタイル

開発者の問題への取り組み方:

| 値 | 説明 |
|-------|-------------|
| `iterative_refinement` | ループと改善によって段階的に構築する |
| `divide_conquer` | 問題を小さく分離されたモジュールに分割する |
| `mvp_first` | まず基本的な機能を動かす |
| `spike_first` | 実装の前に実験的なプロトタイプを作る |

### コード構造

開発者のコードの整理方法:

| フィールド | 値 |
|-------|--------|
| `function_length_preference` | `short`（10 行未満）、`medium`（10〜30）、`long`（30 超） |
| `nesting_tolerance` | `minimal`（1〜2）、`moderate`（3〜4）、`high`（5 以上） |
| `organization_style` | `co-located`、`domain_driven`、`layered` |

### 命名規則

変数と関数の命名パターン:

| 規則 | 例 |
|------------|---------|
| `camelCase` | `userName`、`getUserById` |
| `PascalCase` | `UserName`、`GetUserById` |
| `UPPER_SNAKE` | `USER_NAME`、`MAX_RETRIES` |
| `kebab-case` | `user-name`（ファイル） |

### エラーハンドリング

エラーと障害へのアプローチ:

| アプローチ | 説明 |
|----------|-------------|
| `graceful_degradation` | フォールバック付きの try-catch、実行を継続 |
| `fail_fast` | 不正な入力で即座に throw する |
| `defensive` | 徹底的なバリデーションと null チェック |

### テスト戦略

| 戦略 | 説明 |
|----------|-------------|
| `tdd_zealot` | テストファースト、カバレッジ 100% を目標 |
| `pragmatic` | クリティカルパスのみテスト、カバレッジ 70% |
| `exploratory` | 手動テスト、自動テストは最小限 |

### コードレビュースタイル

| スタイル | 説明 |
|-------|-------------|
| `collaborative` | 提案、説明、ティーチング |
| `direct` | 簡潔なフィードバック、問題に集中 |
| `mentoring` | 詳細な説明、コード例 |

## 信頼度スコア

すべての分析には信頼度スコア（0.0〜1.0）が含まれます:

| スコア | 解釈 |
|-------|----------------|
| 0.9-1.0 | 非常に高い確信 — 明確なパターン、豊富な証拠 |
| 0.7-0.8 | 高い確信 — 強いパターン、十分な証拠 |
| 0.5-0.6 | 中程度 — いくつかのパターン、限られた証拠 |
| 0.3-0.4 | 低い — 弱いパターン、最小限の証拠 |
| 0.0-0.2 | 非常に低い — 明確なパターンなし、データ不足 |

## 制限

| 制限 | 値 |
|-------|-------|
| リクエストあたりの最大サンプル数 | 100 |
| 最大サンプルサイズ | 100KB |
| レートリミット | 100 リクエスト/分/IP |

## サーバーの実行

```bash
# リポジトリのルートから
cd packages/idiomarkd-api
pnpm install
pnpm dev

# サーバーは http://localhost:4000 で動作します
```

## v1 と v2

| バージョン | 内容 | ステータス |
|---------|------|--------|
| **v1** | 静的コード解析（現行） | ✅ 実装済み |
| **v2** | Git 履歴/進化パターン | 📋 計画中 |

IdiomarkD v2 では以下を分析予定です:
- コミットパターン（反復型 vs ビッグバン型）
- チャーン分析（コミットごとの変更ファイル数）
- PR/issue のコラボレーションスタイル
- 修正のリードタイム

## 関連ドキュメント

- [IdiomarkD ドキュメント](/idiomarkd) - IdiomarkD の完全なリファレンス
- [コアパッケージ](https://github.com/idiomark/idiomarkengine/tree/main/packages/core)
- [Web プレイグラウンド](http://localhost:3000/playground/idiomarkd)
