# IdiomarkD - Idiomark for Developers

IdiomarkD（Idiomark for Developers）は、コードサンプルから開発者の行動パターンを分析するための **PEP（Idiomark Enhancement Proposal）** です。

## v1: 静的な行動分析

静的なコードサンプルから開発者の行動パターンを分析します - git 履歴は不要です。

### 分析対象

| ディメンション | 分析内容 | 例 |
|-----------|----------|--------|
| **認知スタイル** | ループパターン、コメント、反復 | `for` ループ vs `.map()`、TODO/FIXME の頻度 |
| **コード構造** | 関数の長さ、ネストの深さ、整理方法 | 3 層のネスト = 高い複雑度許容度 |
| **命名** | 変数の命名規則、略語 | `camelCase` vs `UPPER_SNAKE` |
| **エラーハンドリング** | try/catch パターン、ロギング | グレースフルデグラデーション vs フェイルファスト |
| **テスト** | テスト対コードの比率、モック戦略 | TDD 信者 vs 探索型 |
| **コードレビュー** | コメント、ドキュメントのスタイル | 協調的 vs 直接的 |

---

## API エンドポイント

### POST /api/v1/analyze

コードサンプルから開発者の行動パターンを分析します。

**ベース URL:** `http://localhost:4000`

#### リクエスト

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() {\n  return <button>Click</button>\n}",
      "language": "typescript"
    },
    {
      "filePath": "src/utils/helpers.ts",
      "content": "export const formatDate = (date: Date) => {...}",
      "language": "typescript"
    }
  ]
}
```

**制限:**
- 1 リクエストあたり最大 100 サンプル
- 1 サンプルあたり最大 100KB
- レート制限は毎分 100 リクエスト

#### レスポンス

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimentation",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.65,
      "max_function_length": 18,
      "complexity_tolerance": "moderate",
      "file_organization": "co_located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      },
      "abbreviations": ["ctx", "fmt", "cfg"],
      "anti_patterns": ["data", "temp", "obj"]
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "always_include_trace",
      "logging_level": "info"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.72,
      "test_external_dependencies": true,
      "mock_strategy": "mixed"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["asynchronous_patterns", "error_handling", "logging"],
      "nit_picks": ["console_logs", "magic_numbers"]
    }
  },
  "confidence": {
    "overall": 0.82,
    "cognitive_style": 0.85,
    "code_structure": 0.78,
    "naming": 0.88,
    "error_handling": 0.75,
    "testing": 0.80,
    "code_review": 0.76
  },
  "sampleCount": 42,
  "analyzedAt": "2026-02-14T12:00:00.000Z",
  "meta": {
    "processedAt": "2026-02-14T12:00:05.123Z",
    "processingTimeMs": 123,
    "apiVersion": "1.0.0"
  }
}
```

---

## CLI の利用

```bash
# Analyze local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd

# Analyze specific file
npx @idiomark/core analyze-code ./src/components/Button.tsx --format=idiomarkd

# Save to file
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd
```

---

## v2: 進化パターン（計画中）

今後の取り組み - git 履歴とコミットパターンの分析です。

**計画中の機能:**
- コミットパターンの検出（反復型 vs ビッグバン型）
- チャーン分析（コミットごとの変更ファイル数）
- PR/issue でのコラボレーションスタイル
- 修正の所要時間
- コードレビューの対応速度

参照: [v2 の将来作業](/idiomarkd/v2-future)

---

## ヘルスチェック

### GET /health

```bash
curl http://localhost:4000/health
```

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-14T12:00:00.000Z"
}
```

---

## 環境変数

| 変数 | 説明 | デフォルト |
|----------|-------------|---------|
| `PORT` | サーバーポート | 4000 |
| `HOST` | サーバーホスト | 0.0.0.0 |
| `GITHUB_TOKEN` | GitHub API トークン（将来の利用用） | - |
| `RATE_LIMIT_PER_MIN` | 1 分あたりのリクエスト数 | 100 |
| `LOG_LEVEL` | ログの詳細度 | info |

---

## TypeScript 型

```typescript
import type { CodeSample, BehavioralAnalysisResult } from '@idiomark/core/types-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/index.ts',
    content: 'export function main() {}',
    language: 'typescript',
    metadata: {
      commitHash: 'abc123',
      timestamp: '2026-02-14T12:00:00Z',
      author: 'developer'
    }
  }
]

const result: BehavioralAnalysisResult = await analyzeDeveloperBehavior(samples)
```

---

## アーキテクチャ

IdiomarkD v1 は別サービスとして **ポート 4000** で動作します。

| サービス | ポート | 目的 |
|---------|------|---------|
| **メイン API** | 3000 | SNS プロファイル向けの Idiomark |
| **IdiomarkD API** | 4000 | 開発者向けの静的行動分析 |

**なぜ分離しているのか？**
- IdiomarkD は CPU 集約的（コードのパース）
- GitHub API のレート制限がメイン API に影響しない
- 独立したデプロイ/ロールバック
- 個別にスケールできる

---

## 関連情報

- [SDK ガイド](../sdk.md) - プログラムからの Idiomark 利用
- [CLI リファレンス](../cli.md) - コマンドラインツール
