# IdiomarkD スタートガイド

IdiomarkD（Idiomark for Developers）を使って開発者の行動プロファイルを取得・適用するためのクイックスタートガイドです。

## IdiomarkD とは？

IdiomarkD は Idiomark を開発者向けに拡張したものです。以下を取得します。

- **行動レイヤー（Behavioral Layer）**: 問題への取り組み方、コードの構造化、命名、エラーハンドリング、テスト、コードレビューの方法
- **AI パーソナリティレイヤー（AI Personality Layer）**: AI ツールがあなたをどう表現し、どうコードを生成すべきか
- **環境レイヤー（Environmental Layer）**（任意）: テーマやフォントサイズなどのエディタ設定

## なぜ IdiomarkD なのか？

AI が生成したコードが「自分のものに感じられない」理由は次のとおりです。

1. **一貫しないスタイル**: 命名の混在、異なるコメントパターン
2. **間違ったアプローチ**: 関数型が好きなのに命令型、再帰が好きなのに反復型で書かれる
3. **文脈の欠落**: AI はあなたのエラーハンドリング哲学を知らない
4. **画一的なコメント**: 簡潔を好むのに長々しい説明、詳細を好むのに短すぎる説明

IdiomarkD は、AI ツールが利用できる **機械可読な行動プロファイル** を提供することで、これらを解決します。

## クイックスタート

### 方法 1: Web プレイグラウンド（最も簡単）

1. IdiomarkD API サーバーを起動します。
   ```bash
   cd packages/idiomarkd-api
   pnpm dev
   ```

2. [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd) にアクセスします。

3. コードサンプルを貼り付けて「Analyze」をクリックします。

### 方法 2: HTTP API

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

### 方法 3: IdiomarkD プロファイルの作成

**方法 A: 手動作成**

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "id": "my-developer-profile",
  "metadata": {
    "identity": {
      "name": "Your Name"
    },
    "created": "2026-02-13T00:00:00Z",
    "updated": "2026-02-13T00:00:00Z",
    "sources": ["manual"]
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.8,
      "max_function_length": 30,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["architecture", "maintainability", "security"],
      "nit_picks": ["inconsistency", "no_tests", "silent_failures"]
    }
  },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_but_casual",
        "certainty": "confident_with_edges"
      },
      "formality": 0.6,
      "humor": 0.3,
      "enthusiasm": 0.7,
      "directness": 0.5
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "selective",
      "comment_style": "why_not_what",
      "docstring_preference": "jsdoc"
    },
    "interaction": {
      "question_response_style": "direct_with_options",
      "error_communication": "explain_then_fix",
      "suggestion_openness": "high_but_skeptical"
    }
  }
}
```

**方法 B: 自分のコードから抽出**

```bash
# Using the CLI
idiomark extract:developer --github -u <your-username> -t <your-token> --output my-profile.idiomarkd.json
```

### 2. プロファイルの検証

```bash
idiomark validate my-profile.idiomarkd.json
```

### 3. プロファイルの利用

**VS Code 拡張**（[VS Code 拡張](/vscode-extension) を参照）

1. コマンドパレットを開く（`Ctrl+Shift+P` または `Cmd+Shift+P`）
2. 「IdiomarkD: Load Profile」を選択
3. `my-profile.idiomarkd.json` ファイルを選択
4. プロファイルが読み込まれ、ステータスバーが更新されます

**Cursor 統合**（[Cursor 統合](/ide-integrations) を参照）

```bash
export IdiomarkD_PROFILE=/path/to/my-profile.idiomarkd.json
cursor .
```

## プロファイルの理解

### 認知スタイル

| 値 | 説明 | 例 |
|-------|-------------|---------|
| `iterative_refinement` | ループで解決策を少しずつ積み上げる | テストしながらコードを徐々に改善する |
| `divide_conquer` | 問題を小さなモジュールに分割する | 関心の明確な分離 |
| `mvp_first` | まず基本機能を動かすことを優先 | 洗練の前に高速プロトタイピング |
| `spike_first` | 実装の前に実験的なプロトタイプを作る | 概念実証の探索 |

### コード構造

| フィールド | 範囲 | 説明 |
|-------|-------|-------------|
| `functional_preference` | 0.0-1.0 | 高いほど関数型寄り（map/filter/reduce） |
| `max_function_length` | 任意 | 関数の平均行数 |
| `complexity_tolerance` | `minimal`, `moderate`, `high` | ネストの深さへの許容度 |
| `file_organization` | `co-located`, `domain_driven`, `layered` | コードファイルの整理方法 |

### エラーハンドリング

| 哲学 | 説明 |
|----------|-------------|
| `graceful_degradation` | try-catch でエラーを返す | 穏やかに劣化し、実行を継続する |
| `fail_fast` | エラーを即座にスローする | 入力を検証し、早期に失敗する |
| `defensive` | 広範な検証 | null チェック、防御的なコピー |

## 行動ディメンション

### 1. 認知スタイル
- **問題解決**: 複雑な問題にどう取り組みますか？
- **学習スタイル**: 新しい技術をどう学びますか？
- **ドキュメント**: コード優先かコメント優先か？

### 2. コード構造
- **関数型志向**: 命令型 vs 関数型
- **関数の長さ**: 関数あたりの平均行数
- **複雑度**: ネストへの許容度（最小・中程度・高）
- **整理方法**: co-located、ドメイン駆動、レイヤード

### 3. 命名
- **哲学**: 説明的か効率的か？
- **変数**: camelCase、PascalCase、UPPER_SNAKE のどれ？
- **型**: 型の命名規則
- **定数**: 定数の命名規則

### 4. エラーハンドリング
- **哲学**: エラーへのアプローチ
- **フェイルファスト**: 即座にスローするか、先に検証するか？
- **エラー文脈**: スタックトレースを含めるか、エラー時のみか？
- **ロギング**: silent、fatal、error、warn、info、debug のどれ？

### 5. テスト
- **気質**: 実用的、TDD 信者、探索的のどれ？
- **カバレッジ**: 目標カバレッジ閾値（0.0-1.0）
- **外部依存**: 実際の API に対してテストするか、すべてモックするか？
- **モック**: 外部のみ、混合、最小限のどれ？

### 6. コードレビュー
- **スタイル**: 協調的、直接的、メンタリングのどれ？
- **注力領域**: レビューで何を最も重視しますか？
- **細かい指摘**: コメントを引き起こしやすい典型的な問題

## AI パーソナリティレイヤー

### ボイス
- **トーン**: プロフェッショナル、カジュアル、技術的、フレンドリー
- **確実性**: ヘッジ付きの自信、非常に確実、不確実
- **フォーマリティ**: 0.0（カジュアル）〜 1.0（フォーマル）
- **ユーモア**: 0.0 〜 1.0
- **熱意**: 0.0 〜 1.0
- **直接性**: 0.0 〜 1.0

### コード生成
- **パターン優先**: ライブラリを使うか、生のコードを書くか？
- **説明の含有**: 常に、選択的に、しないのどれ？
- **コメントスタイル**: why 重視、what のみ、how と why のどれ？
- **ドキュメント文字列**: JSDoc、TSDoc、なしのどれ？

### インタラクション
- **質問**: 選択肢付きで直接的、ソクラティック式、説明的のどれ？
- **エラー**: 説明してから修正、修正のみ、認識のみのどれ？
- **提案**: 高いが懐疑的、バランス型、保守的のどれ？

## 検証

有効な IdiomarkD ファイルには以下が必要です。

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer"
}
```

必須フィールド:
- ✅ `identity` を含む `metadata`
- ✅ 6 つのサブディメンションすべてを含む `behavioral`

任意フィールド:
- ⭕ `ai_personality` レイヤー
- ⭕ `environmental` レイヤー

## 信頼度スコア

すべての分析には信頼度スコア（0.0-1.0）が含まれます。

- **全体（Overall）**: すべてのディメンションの平均
- **ディメンション別**: 各行動ディメンションの個別の信頼度

**スコアの解釈:**
- **0.9-1.0**: 非常に高い信頼 - 明確なパターン、豊富な証拠
- **0.7-0.8**: 高い信頼 - 強いパターン、十分な証拠
- **0.5-0.6**: 中程度 - 一部のパターン、限られた証拠
- **0.3-0.4**: 低い信頼 - 弱いパターン、わずかな証拠
- **0.0-0.2**: 非常に低い信頼 - 明確なパターンなし、データ不足

## ファイル構造

```
your-project/
├── docs/
│   └── idiomarkd/
│       ├── GETTING_STARTED.md (this file)
│       ├── API_REFERENCE.md
│       ├── FIELD_DEFINITIONS.md
│       └── ...
├── packages/
│   ├── core/
│   │   └── src/
│   │       ├── types-dev.ts (type definitions)
│   │       ├── schemas-dev.ts (Zod schemas)
│   │       ├── validator-dev.ts (validation logic)
│   │       ├── analyzer-dev.ts (behavioral analysis)
│   │       └── integration-dev.ts (platform-agnostic API)
│   ├── cli/
│   │   └── src/
│   │       └── commands/
│   │           └── extract-developer.ts (CLI extraction)
│   ├── adapters/
│   │   └── github/
│   │       └── src/
│   │           ├── index.ts (GitHub adapter)
│   │           └── developer-extractor.ts (code sample fetcher)
│   └── vscode-extension/
│       └── src/
│           └── extension.ts (VS Code extension)
```

## 次のステップ

1. **プロファイルを作成** - 抽出または手動作成を利用
2. **検証** - CLI で構造を確認
3. **統合** - エディタ（VS Code、Cursor など）で利用
4. **反復** - 使いながら改良する

## トラブルシューティング

### 抽出の失敗

**問題**: 「No code samples found」
- **原因**: 非公開リポジトリ、または TypeScript/JavaScript ファイルがない
- **修正**: トークンに `repo` スコープを追加し、リポジトリにコードファイルがあることを確認する

**問題**: 「GitHub authentication failed」
- **原因**: 無効または期限切れのトークン
- **修正**: 新しいトークンを生成し、権限を確認する

### 検証エラー

**問題**: 「Invalid IdiomarkD file」
- **原因**: 必須フィールドの欠落、不正な enum 値
- **修正**: プロファイルをスキーマと照合し、エラーを修正する

### 統合の問題

**問題**: 「Profile not applying in Cursor」
- **原因**: 環境変数が正しく設定されていない
- **修正**: `IdiomarkD_PROFILE` にフルパスを設定し、Cursor を再起動する

**問題**: 「Copilot not recognizing profile」
- **原因**: 設定のみの API であり、Copilot の機能に制限がある
- **修正**: ヒントを含むコードコメントやカスタムスニペットを利用する

## リソース

- [インストールガイド](/installation) - Idiomark プロトコルの完全なインストール手順
- [テストガイド](TESTING.md) - IdiomarkD のテスト方法
- [API リファレンス](API_REFERENCE.md) - 完全な API ドキュメント
- 統合ガイド - ツールとの統合方法
- フィールド定義 - フィールドの詳細な説明

## サポート

- **GitHub Issues**: https://github.com/idiomark/idiomarkengine/issues
- **Discussions**: https://github.com/orgs/idiomark-community/discussions
