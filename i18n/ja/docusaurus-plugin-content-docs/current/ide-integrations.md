---
title: IDE 統合 | Idiomark
description: Idiomark の開発者プロファイルを GitHub Copilot と Cursor AI に統合し、あなたのスタイルに合ったパーソナライズされたコード生成を実現します。
keywords: [idiomark, ide, copilot, cursor, github copilot, cursor ai, developer profile, code generation, idiomarkd]
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# IDE 統合

Idiomark は人気の AI 対応 IDE との統合を提供し、あなた固有の開発スタイルに合ったコード生成を支援します。IdiomarkD（Idiomark for Developers）のプロファイルを使えば、AI コーディングアシスタントをあなたの規約、好み、パターンに合わせてカスタマイズできます。

## 概要 {#overview}

IdiomarkD プロファイルは、あなたの行動的なコーディングパターンを捉えます:

| ディメンション | 捉える内容 | AI への影響 |
|-----------|------------------|--------------|
| **認知スタイル** | 問題解決のアプローチ、学習スタイル | AI がソリューションを説明する方法 |
| **コード構造** | 関数の長さ、複雑さへの耐性、構成 | コード構造の提案 |
| **命名規則** | 変数、型、定数の命名 | 提案内の変数名 |
| **エラーハンドリング** | Fail-fast vs グレースフル、ロギングレベル | コード内のエラーパターン |
| **テスト** | カバレッジのしきい値、モック戦略 | テスト生成のスタイル |
| **コードレビュー** | 重点領域、細かい指摘 | レビューコメントのスタイル |

:::info IdiomarkD とは？
IdiomarkD（Idiomark for Developers）は、開発者の行動プロファイル向けに特化した Idiomark プロトコルの拡張です。一般的なパーソナリティプロファイルと区別するために `profile_type: "developer"` を使用します。詳細は [IdiomarkD ドキュメント](/idiomarkd) を参照してください。
:::

---

## IDE を選ぶ

<Tabs>
  <TabItem value="copilot" label="GitHub Copilot" default>

## GitHub Copilot 統合

`@idiomark/copilot-integration` パッケージは、VS Code での GitHub Copilot との統合を提供します。

### インストール

```bash
# モノレポから
cd packages/copilot-integration
npm install
npm run build
```

### 設定

#### 1. IdiomarkD プロファイルを作成する

まず、Idiomark CLI で開発者プロファイルを作成します:

```bash
# コードベースを分析して IdiomarkD プロファイルを生成
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. 環境をセットアップする

```bash
# プロファイルのパスを設定
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json
```

#### 3. VS Code の設定

`.vscode/settings.json` に追加します:

```json
{
  "github.copilot.inlineSuggest.count": 5,
  "github.copilot.enable": {
    "*": true
  }
}
```

### プログラムからの利用

```typescript
import { createCopilotIntegration, COPILOT_LIMITATIONS } from '@idiomark/copilot-integration'

// 統合を初期化
const integration = createCopilotIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()

if (!result.success) {
  console.error('Failed to initialize:', result.error)
}

// アクティブなプロファイルを取得
const profile = integration.getActiveProfile()
console.log('Profile loaded:', profile?.metadata?.identity?.name)

// 制限事項を確認
console.log('Known limitations:', COPILOT_LIMITATIONS)
```

### Copilot 向けプロファイル構造

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Developer Name"
    }
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.7,
      "max_function_length": 25,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealot",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    }
  }
}
```

### 制限事項

:::warning 重要な制限
GitHub Copilot の公開 API には、カスタム統合に対する大きな制限があります:

1. **システムプロンプト不可**: Copilot Chat API はカスタムシステムプロンプトに対応していません
2. **設定のみ**: VS Code のワークスペース設定経由での注入のみ可能
3. **ランタイムコンテキスト不可**: 初期化後の Copilot コンテキストは変更できません
4. **トークン制限**: プロファイルの注入はサジェスト用トークンを消費します
:::

### ワークアラウンド

Copilot の API には制限があるため、次の代替アプローチを使用してください:

#### 設定コメント

Copilot に認識させるための特別なコメントをコードに追加します:

```typescript
// @idiomarkd-config
// Developer: Senior Full Stack Developer
// Problem Solving: iterative_refinement
// Learning: experimental
// Functional: 0.7
// Naming: camelCase
```

#### カスタムスニペット

あなたのスタイルに合った VS Code スニペットを生成します:

```json
// .vscode/snippets.code-snippets
{
  "Error Handler": {
    "prefix": "eh",
    "body": [
      "try {",
      "  $1",
      "} catch (error) {",
      "  console.warn('[${2:module}]', error)",
      "  $3",
      "}"
    ],
    "description": "Error handler with graceful degradation"
  }
}
```

  </TabItem>
  <TabItem value="cursor" label="Cursor AI">

## Cursor AI 統合

`@idiomark/cursor-integration` パッケージは、Cursor AI エディタとの統合を提供します。

### インストール

```bash
# モノレポから
cd packages/cursor-integration
npm install
npm run build
```

### 設定

#### 1. IdiomarkD プロファイルを作成する

```bash
# コードベースを分析して IdiomarkD プロファイルを生成
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. 環境変数を設定する

```bash
# プロファイルのパスを設定
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json

# Cursor を起動
cursor .
```

### プログラムからの利用

```typescript
import {
  initCursorIntegration,
  createCursorIntegration
} from '@idiomark/cursor-integration'

// 環境変数ベースのプロファイルで初期化
const result = await initCursorIntegration()

if (result.success) {
  console.log('IdiomarkD loaded successfully')

  // 統合インスタンスを取得
  const integration = createCursorIntegration()

  // アクティブなプロファイルを取得
  const profile = integration.getActiveProfile()
  console.log('Profile loaded:', profile?.metadata?.identity?.name)

  // Cursor 向けのプロンプト注入を生成
  const prompt = integration.getPromptInjection()
  console.log('Prompt injection:', prompt)
}
```

### プロンプト注入のフォーマット

統合は以下を含むシステムプロンプトを生成します:

```markdown
## Developer Profile
**Name:** Senior Full Stack Developer
**Version:** 1.1.0

## Behavioral Preferences

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming Conventions
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE

### Error Handling
- **Philosophy:** graceful_degradation
- **Fail Fast:** No
- **Error Context:** on_error_only
- **Logging:** warn

### Testing
- **Temperament:** pragmatic_not_zealot
- **Coverage Target:** 0.7
- **Test External:** Yes
- **Mock Strategy:** external_only
```

### AI パーソナリティレイヤーを追加する

より細かい制御のために、AI パーソナリティレイヤーを任意で追加できます:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "behavioral": { ... },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_friendly",
        "certainty": 0.8
      },
      "formality": "semi_formal",
      "humor": "subtle"
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "on_request",
      "comment_style": "minimal_but_meaningful"
    },
    "interaction": {
      "question_response_style": "direct_with_context",
      "error_communication": "suggestive_not_prescriptive",
      "suggestion_openness": "offers_alternatives"
    }
  }
}
```

### Cursor Rules ファイル

プロファイルを参照する `.cursorrules` ファイルをプロジェクトのルートに作成します:

```
# IdiomarkD Integration

This project uses Idiomark for Developers for code generation consistency.

## Developer Profile

- **Problem Solving**: Iterative refinement - prefer incremental improvements
- **Code Structure**: Functional preference (0.7), max 25 lines per function
- **Naming**: Descriptive over brief, camelCase variables, PascalCase types
- **Error Handling**: Graceful degradation, warn-level logging
- **Testing**: Pragmatic (70% coverage), mock external dependencies only

## Code Review Focus Areas

- Architecture and maintainability
- Error handling patterns
- Asynchronous code patterns
```

  </TabItem>
</Tabs>

---

## 一般的な統合パターン

### プロファイル読み込みパターン

どちらの統合も、プロファイルの読み込みには似たパターンを使います:

```typescript
interface IntegrationOptions {
  /** Path to IdiomarkD profile file */
  profilePath?: string
  /** Enable debug logging */
  debug?: boolean
}

interface IntegrationResult {
  success: boolean
  profile?: DevBehavior
  error?: string
}
```

### 環境の検出

どちらの統合も、それぞれの環境を検出します:

```typescript
// Copilot environment detection
const isCopilot = typeof window !== 'undefined' && (
  'vscode' in (window as any).constructor.name ||
  'github.github' in (window as any).document.URL
)

// Cursor environment detection
const isCursor = !!process.env.CURSOR_VERSION ||
  (typeof window !== 'undefined' &&
   'cursor' in (window as any).navigator.userAgent.toLowerCase())
```

### プロファイルの検証

すべてのプロファイルは使用前に検証されます:

```typescript
// Required fields for IdiomarkD profiles
const requiredFields = {
  idiomark: 'string',           // Version string
  profile_type: 'developer', // Must be "developer"
  behavioral: {
    cognitive_style: 'object',
    code_structure: 'object',
    naming: 'object',
    error_handling: 'object',
    testing: 'object'
  }
}
```

---

## IdiomarkD プロファイルの作成

### 既存のコードから

```bash
# ローカルのコードベースを分析
npx @idiomark/core analyze-code ./src --format=idiomarkd > profile.idiomarkd.json

# 特定のファイルを分析
npx @idiomark/core analyze-code ./src/components/*.tsx --format=idiomarkd

# サンプルサイズの制限付きで分析
npx @idiomark/core analyze-code ./src --samples=50 --format=idiomarkd
```

### 手動で作成

自分の好みに基づいてプロファイルを手動で作成します:

```typescript
const profile = {
  idiomark: "1.1.0",
  profile_type: "developer",
  metadata: {
    identity: {
      name: "Your Name"
    }
  },
  behavioral: {
    cognitive_style: {
      problem_solving: "iterative_refinement", // or: decomposition, pattern_matching
      learning_style: "experimental", // or: documentation_first, tutorial_based
      documentation_preference: "code_first_comments_selective" // or: comments_first, minimal
    },
    code_structure: {
      functional_preference: 0.7, // 0-1 scale
      max_function_length: 25,
      complexity_tolerance: "moderate", // low, moderate, high
      file_organization: "co-located" // or: feature_based, layer_based
    },
    naming: {
      philosophy: "descriptive_over_brief", // or: concise_practical
      conventions: {
        variables: "camelCase",
        types: "PascalCase",
        constants: "UPPER_SNAKE",
        files: "kebab-case"
      }
    },
    error_handling: {
      philosophy: "graceful_degradation", // or: fail_fast, defensive
      fail_fast: false,
      error_context: "on_error_only", // or: always_include_trace
      logging_level: "warn" // debug, info, warn, error
    },
    testing: {
      temperament: "pragmatic_not_zealot", // or: tdd_advocate, coverage_maximalist
      coverage_threshold: 0.7,
      test_external_dependencies: true,
      mock_strategy: "external_only" // or: none, all, mixed
    }
  }
}
```

---

## トラブルシューティング {#troubleshooting}

### よくある問題

<Tabs>
  <TabItem value="copilot-issues" label="Copilot">

#### 「Copilot environment not detected」

Copilot 拡張機能がインストール・有効化された VS Code 内で実行していることを確認してください。

**解決策:**
```bash
# VS Code が動いているか確認
code --version

# Copilot 拡張機能がインストールされているか確認
code --list-extensions | grep copilot
```

#### 「Failed to load profile」

プロファイルファイルが不正か、必須フィールドが欠けている可能性があります。

**解決策:**
```bash
# プロファイルを検証
idiomark validate profile.idiomarkd.json --strict

# ファイルの存在を確認
ls -la $IdiomarkD_PROFILE
```

#### 「No runtime context modification」

これは Copilot の API の既知の制限です。

**解決策:** 設定コメントやカスタムスニペットをワークアラウンドとして使用してください。

  </TabItem>
  <TabItem value="cursor-issues" label="Cursor">

#### 「Not running in Cursor environment」

Cursor が正しくインストールされており、Cursor から起動していることを確認してください。

**解決策:**
```bash
# Cursor がインストールされているか確認
which cursor

# Cursor から起動
cursor /path/to/project
```

#### 「Profile not loading from environment」

環境変数が設定されていない可能性があります。

**解決策:**
```bash
# 環境変数を確認
echo $IdiomarkD_PROFILE

# 正しく設定
export IdiomarkD_PROFILE=/absolute/path/to/profile.idiomarkd.json
```

#### 「Prompt injection not working」

統合が正しく初期化されているか確認してください。

**解決策:**
```typescript
const integration = createCursorIntegration({
  profilePath: '/absolute/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()
console.log('Init result:', result)
```

  </TabItem>
</Tabs>

### デバッグモード

詳細なロギングのためにデバッグモードを有効にします:

```typescript
const integration = createIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true // デバッグログを有効化
})
```

### プロファイル検証エラー

| エラー | 原因 | 解決策 |
|-------|-------|----------|
| `Invalid IdiomarkD file: must have profile_type "developer"` | プロファイルタイプが誤り | `"profile_type": "developer"` を追加 |
| `Invalid IdiomarkD file: missing behavioral layer` | 必須フィールドが欠落 | `behavioral` オブジェクトを追加 |
| `Failed to load profile: ENOENT` | ファイルが見つからない | ファイルパスを確認 |
| `Failed to load profile: Unexpected token` | 不正な JSON | JSON の構文を検証 |

---

## API リファレンス

### Copilot 統合

```typescript
import {
  createCopilotIntegration,
  COPILOT_LIMITATIONS,
  COPILOT_WORKAROUNDS
} from '@idiomark/copilot-integration'

// Types
interface CopilotIntegrationOptions {
  profilePath?: string
  debug?: boolean
}

interface CopilotIntegrationResult {
  success: boolean
  profile?: DevBehavior
  method: 'config' | 'comment' | 'environment'
  error?: string
}

// Methods
const integration = createCopilotIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.isActive()
integration.dispose()
```

### Cursor 統合

```typescript
import {
  createCursorIntegration,
  initCursorIntegration
} from '@idiomark/cursor-integration'

// Types
interface CursorIntegrationOptions {
  profilePath?: string
  debug?: boolean
  maxTokens?: number
}

interface CursorIntegrationResult {
  success: boolean
  profile?: DevBehavior
  promptInjection?: string
  error?: string
}

// Methods
const integration = createCursorIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.getPromptInjection()
integration.isActive()
integration.dispose()

// Helper function
const result = await initCursorIntegration()
```

---

## 関連ドキュメント

- [IdiomarkD ドキュメント](/idiomarkd) - Idiomark for Developers の完全なリファレンス
- [SDK ガイド](sdk.md) - プログラムからの Idiomark 利用
- [CLI リファレンス](cli.md) - コマンドラインツール
- [フォーマット仕様](format.md) - Idiomark ファイルフォーマットの詳細
- [ブラウザ拡張](browser-extension.md) - ChatGPT と Claude の統合
