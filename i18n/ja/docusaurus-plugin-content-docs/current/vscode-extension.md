---
title: VS Code 拡張 | IdiomarkD 開発者プロファイル
description: IdiomarkD(Idiomark for Developers)プロファイルを Visual Studio Code で直接読み込み・適用しましょう。コードスタイルの変換、コメントの生成、開発者のパーソナリティをワークフローに反映できます。
keywords: [vscode, visual studio code, extension, idiomarkd, developer profile, code style, personality, copilot]
sidebar_position: 12
---

# IdiomarkD VS Code 拡張

IdiomarkD(Idiomark for Developers)プロファイルを Visual Studio Code で読み込み・適用することで、コードスタイルを変換し、パーソナライズされたコメントを生成し、開発者のパーソナリティ特性をコーディングワークフローに反映できます。

## 概要 {#overview}

IdiomarkD VS Code 拡張を使うと、開発者は自分のパーソナリティプロファイルを開発環境に直接読み込めます。読み込み後は、プロファイルに従ってコードを好みのスタイルに変換したり、自分の声に合ったコメントを生成したり、一貫したコーディング体験を提供できます。

```mermaid
flowchart LR
    A[Load .idiomarkd.json] --> B[Profile Active]
    B --> C{Apply Profile}
    C --> D[Code Transformation]
    C --> E[Comment Generation]
    C --> F[Style Enforcement]
```

## 機能

| 機能 | 説明 |
|---------|-------------|
| **プロファイル読み込み** | ファイルピッカーまたは設定から IdiomarkD プロファイルを読み込む |
| **ステータスバー表示** | ステータスバーにアクティブな開発者プロファイルと状態を表示 |
| **コード変換** | コードスタイルの好み(命名、コメント、エラーハンドリング)を適用 |
| **コメント生成** | 開発者スタイルに合わせたコメントを生成 |
| **設定** | VS Code 設定でアクティブなプロファイルと設定を管理 |
| **コマンドパレット** | Ctrl+Shift+P ですべての IdiomarkD コマンドに素早くアクセス |

## インストール

### ソースから(開発ビルド)

拡張機能は現在開発中です。手動でインストールしてください:

1. **拡張機能をビルド:**
   ```bash
   cd packages/vscode-extension
   pnpm install
   pnpm run build
   ```

2. **VS Code にインストール:**
   - VS Code を開く
   - `F5` を押して Extension Development Host を起動
   - または手動でインストール:
     - コマンドパレットで `Extensions: Install from VSIX...` に移動
     - ビルド済みの拡張パッケージを選択

### 手動インストール

```bash
# リポジトリをクローン
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark/packages/vscode-extension

# 依存関係をインストール
pnpm install

# 拡張機能をビルド
pnpm run build

# VSIX としてパッケージ(任意)
pnpm run package
```

その後、拡張機能を読み込みます:
1. VS Code を開く
2. 拡張機能ビューに移動(`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. 右上の「...」メニューをクリック
4. 「VSIX からのインストール...」を選択
5. 生成された `.vsix` ファイルを選択

:::note
拡張機能は将来のリリースで Visual Studio Code Marketplace に公開される予定です。
:::

## 使い方

### プロファイルの読み込み

IdiomarkD プロファイルを読み込んで、ワークスペースで有効化します:

1. コマンドパレットを開く(`Ctrl+Shift+P` または `Cmd+Shift+P`)
2. `IdiomarkD: Load Profile` と入力して選択
3. ファイルピッカーから `.idiomarkd.json` ファイルを選択
4. プロファイルが読み込まれ、ステータスバーにアクティブなプロファイルが表示されます

```
┌─────────────────────────────────────────────────┐
│ VS Code Status Bar                              │
│ ... | $(account) Your Name | ...                │
│      └── IdiomarkD Profile Indicator                 │
└─────────────────────────────────────────────────┘
```

### プロファイルの適用

読み込んだプロファイルを適用して、アクティブなエディターのコードを変換します:

1. エディターでファイルを開く
2. (任意)コードの一部を選択するか、何も選択せずファイル全体を変換対象にする
3. コマンドパレットを開く(`Ctrl+Shift+P` または `Cmd+Shift+P`)
4. `IdiomarkD: Apply Active Profile` と入力して選択
5. コードがプロファイルのスタイル設定に合わせて変換されます

:::tip
選択がない場合、ドキュメント全体が変換されます。特定のコードブロックを選択すると、その部分だけが変換されます。
:::

### プロファイル情報の表示

現在読み込まれているプロファイルの詳細を表示します:

1. コマンドパレットを開く(`Ctrl+Shift+P` または `Cmd+Shift+P`)
2. `IdiomarkD: Show Active Profile` と入力して選択
3. プロファイルの詳細を含む新しい Markdown ドキュメントが開きます:

```markdown
## IdiomarkD Profile

**Developer:** Your Name
**Version:** 1.1.0

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE
```

### プロファイルの解除

アクティブなプロファイルを解除します:

1. コマンドパレットを開く(`Ctrl+Shift+P` または `Cmd+Shift+P`)
2. `IdiomarkD: Clear Profile` と入力して選択
3. プロファイルがアンロードされ、ステータスバーが更新されます

## コマンドリファレンス

| コマンド | 説明 | キーボードショートカット |
|---------|-------------|-------------------|
| `IdiomarkD: Load Profile` | ファイルから IdiomarkD プロファイルを読み込む | - |
| `IdiomarkD: Apply Active Profile` | 読み込んだプロファイルをアクティブなエディターに適用 | - |
| `IdiomarkD: Show Active Profile` | 新しいドキュメントにプロファイルの詳細を表示 | - |
| `IdiomarkD: Clear Profile` | アクティブなプロファイルを解除 | - |

## 設定

VS Code の設定(`Ctrl+,` または `Cmd+,`)で拡張機能を設定できます。「IdiomarkD」で検索すると、利用可能なすべての設定が見つかります:

### 設定リファレンス

| 設定 | 型 | デフォルト | 説明 |
|---------|------|---------|-------------|
| `idiomarkd.activeProfile` | `string` | `""` | アクティブな IdiomarkD プロファイルファイルのパス。設定すると起動時に自動的にプロファイルが読み込まれます。 |
| `idiomarkd.showStatusBar` | `boolean` | `true` | ステータスバーに IdiomarkD のステータス表示を表示する |
| `idiomarkd.autoApply` | `boolean` | `false` | 新しいコードにプロファイルを自動適用(実験的) |

### JSON での設定

`settings.json` に以下を追加します:

```json
{
  "idiomarkd.activeProfile": "/path/to/your/profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true,
  "idiomarkd.autoApply": false
}
```

### ワークスペース設定

チームで一貫性を保つため、IdiomarkD の設定を `.vscode/settings.json` に追加します:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/team-profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true
}
```

## プロファイルの構造

IdiomarkD プロファイルは `profile_type: "developer"` を持つ JSON ファイルです。コーディングスタイル、好み、行動パターンを記録します。

### 必須フィールド

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Your Name"
    }
  },
  "behavioral": {
    // ... 行動特性
  }
}
```

### 完全なプロファイル例

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Jane Developer",
      "handle": "@janedev"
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
      "temperament": "pragmatic_not_zealot",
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
    "code_generation": {
      "include_explanations": "always",
      "comment_style": "why_not_what"
    }
  }
}
```

### 行動特性リファレンス

| 特性カテゴリ | プロパティ | 値 |
|----------------|------------|--------|
| **Cognitive Style** | `problem_solving` | `iterative_refinement`, `planned_architecture`, `exploratory` |
| | `learning_style` | `experimental`, `documentation_first`, `tutorial_based` |
| | `documentation_preference` | `code_first_comments_selective`, `document_everything`, `minimalist` |
| **Code Structure** | `functional_preference` | `0.0` - `1.0`(命令型から関数型) |
| | `max_function_length` | 数値(行数) |
| | `complexity_tolerance` | `low`, `moderate`, `high` |
| | `file_organization` | `co-located`, `by-feature`, `by-layer` |
| **Naming** | `philosophy` | `descriptive_over_brief`, `brief_over_descriptive`, `balanced` |
| | `conventions.variables` | `camelCase`, `snake_case`, `PascalCase` |
| | `conventions.types` | `PascalCase`, `camelCase`, `UPPER_SNAKE` |
| | `conventions.constants` | `UPPER_SNAKE`, `camelCase` |
| **Error Handling** | `philosophy` | `graceful_degradation`, `fail_fast`, `defensive` |
| | `fail_fast` | `true`, `false` |
| | `error_context` | `always`, `on_error_only`, `minimal` |
| | `logging_level` | `debug`, `info`, `warn`, `error` |

## キーボードショートカット

拡張機能はデフォルトのキーボードショートカットを定義していません。カスタムキーバインドを追加できます:

1. キーボードショートカットを開く(`Ctrl+K Ctrl+S` または `Cmd+K Cmd+S`)
2. 「IdiomarkD」で検索
3. + ボタンをクリックして好みのショートカットを追加

### 推奨ショートカット

```json
// keybindings.json
[
  {
    "key": "ctrl+alt+l",
    "command": "idiomarkd.loadProfile"
  },
  {
    "key": "ctrl+alt+a",
    "command": "idiomarkd.applyProfile"
  },
  {
    "key": "ctrl+alt+s",
    "command": "idiomarkd.showActiveProfile"
  }
]
```

## トラブルシューティング {#troubleshooting}

### プロファイルが読み込めない

**症状:** プロファイルを読み込もうとするとエラーメッセージが表示される。

**解決策:**
1. ファイルが有効な JSON か確認(JSON バリデーターを使用)
2. `profile_type` が `"developer"` に設定されているか確認
3. すべての必須フィールドが存在するか確認
4. VS Code の出力パネルで詳細なエラーメッセージを確認

```
Error: Not a IdiomarkD (developer) profile
```

このエラーは、プロファイルファイルは存在するが `profile_type: "developer"` がないことを意味します。

### コード変換が動作しない

**症状:** Apply Profile コマンドでコードが変換されない。

**解決策:**
1. プロファイルが読み込まれているか確認(ステータスバーを確認)
2. エディターでアクティブなファイルが開いているか確認
3. コンソールでエラーを確認(`Help > Toggle Developer Tools`)
4. VS Code ウィンドウの再読み込みを試す(`Developer: Reload Window`)

### ステータスバーが表示されない

**症状:** ステータスバーに IdiomarkD の表示がない。

**解決策:**
1. `idiomarkd.showStatusBar` が `true` に設定されているか確認
2. VS Code ウィンドウを再読み込み
3. 拡張機能が有効化されているか確認(拡張機能パネルを確認)

### 再起動後にプロファイルが解除される

**症状:** VS Code の再起動後にプロファイルを再読み込みする必要がある。

**解決策:**
`idiomarkd.activeProfile` 設定にプロファイルのパスを設定します:

```json
{
  "idiomarkd.activeProfile": "/absolute/path/to/your/profile.idiomarkd.json"
}
```

または、ワークスペース相対パスを使用します:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/profile.idiomarkd.json"
}
```

## アーキテクチャ {#architecture}

拡張機能は、`@idiomark/core` のプラットフォーム非依存の統合インターフェースを使用します:

```mermaid
graph TB
    A[VS Code Extension] --> B[IdiomarkDStateManager]
    B --> C[EditorIntegration Interface]
    C --> D[DevBehavior Type]
    C --> E[CodeTransformation Type]
    D --> F[Profile JSON]
    E --> G[Transformed Code]
```

### 主要コンポーネント

| コンポーネント | 説明 |
|-----------|-------------|
| `IdiomarkDStateManager` | 拡張機能の状態、プロファイルの読み込み、ステータスバーを管理 |
| `EditorIntegration` | プロファイルの読み込みと適用のための標準インターフェース |
| `DevBehavior` | 読み込まれた開発者プロファイルを表す TypeScript 型 |
| `CodeTransformation` | コードスタイル変換の結果 |

### 拡張機能のアクティベーション

拡張機能は VS Code の起動時(`onStartup`)にアクティブ化されます。アクティブ化時に以下を行います:

1. `IdiomarkDStateManager` インスタンスを作成
2. すべてのコマンドを登録
3. ステータスバーアイテムを作成
4. 設定で指定されたプロファイルがあれば読み込む

## 制限事項

:::warning 現在の制限事項

- **コード変換**: 命名規則とコメントに焦点を当てた基本実装
- **リアルタイム変換なし**: プロファイルは手動で適用する必要がある
- **AI 統合なし**: プロファイルの読み込みのみ。直接のコード生成は非対応
- **単一プロファイル**: 同時にアクティブにできるプロファイルは 1 つだけ
- **言語サーバーなし**: リアルタイムのコード補完や検証は非対応

:::

## 将来の拡張

以下の機能が将来のリリースで計画されています:

- [ ] リアルタイムコード補完のための言語サーバー統合
- [ ] 入力に合わせたリアルタイムコード変換
- [ ] クイック切り替え可能なマルチプロファイル対応
- [ ] プロファイルの検証とエラーフィードバック
- [ ] GitHub Copilot、Cursor などの AI ツールとの統合
- [ ] チームでのプロファイル共有と同期
- [ ] Visual Studio Code Marketplace への公開

## 開発

### ソースからビルド

```bash
# 拡張機能のディレクトリに移動
cd packages/vscode-extension

# 依存関係をインストール
pnpm install

# 拡張機能をビルド
pnpm run build

# 開発用のウォッチモード
pnpm run watch

# テストを実行
pnpm test

# リリース用にパッケージ
pnpm run package
```

### デバッグ

1. 拡張機能フォルダを VS Code で開く
2. `F5` を押して Extension Development Host を起動
3. 拡張機能はデバッグ有効の状態で新しい VS Code ウィンドウで実行されます
4. 必要に応じてソースコードにブレークポイントを設定

### プロジェクト構造

```
packages/vscode-extension/
├── src/
│   └── extension.ts       # メインの拡張コード
├── out/                   # コンパイル済み出力
├── package.json           # 拡張マニフェスト
├── tsconfig.json          # TypeScript 設定
└── tsup.config.ts         # ビルド設定
```

## 関連ドキュメント

- [Idiomark 形式仕様](/format) - Idiomark ファイル形式について
- [はじめに](/getting-started) - 最初のプロファイルを作成する
- [CLI リファレンス](/cli) - プロファイル管理に Idiomark CLI を使う
- [SDK リファレンス](/sdk) - カスタム統合を構築する

## コントリビュート

VS Code 拡張へのコントリビューションを歓迎します!以下を参照してください:

- [コントリビューションガイド](/contributing) - 一般的なコントリビューションガイドライン
- [GitHub リポジトリ](https://github.com/idiomark/idiomarkengine/tree/main/packages/vscode-extension) - ソースコード

## ライセンス

BUSL 1.1 - 詳細は [LICENSE](https://github.com/idiomark/idiomarkengine/blob/main/LICENSE) を参照してください。
