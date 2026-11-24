# Idiomark アダプタージェネレーター CLI - ユーザーガイド

## 概要 {#overview}

Idiomark アダプタージェネレーター CLI は、手作業を最小限に抑えて新しいアダプターを生成できるフル機能のコマンドラインツールです。コマンドを 1 つ実行するだけで、動作するアダプターのスケルトンが手に入ります。

## インストール

CLI は `@idiomark/cli` パッケージの一部です:

```bash
cd /e/dev/projects/idiomark
pnpm install
pnpm build
```

## 利用可能なコマンド

### 1. 新しいアダプターの作成

```bash
idiomark adapter create <name> [options]
```

**オプション:**
- `-t, --template <type>` - アダプターテンプレート（rest、graphql、scrape、rss、email、forum）
- `-a, --auth <type>` - 認証タイプ（oauth2、bearer、apikey、none）
- `-b, --base-url <url>` - API のベース URL
- `-d, --docs <url>` - API ドキュメントの URL
- `-o, --output <path>` - 出力ディレクトリ
- `-D, --description <text>` - アダプターの説明
- `-i, --interactive` - プロンプト付きのインタラクティブモード

**例:**
```bash
idiomark adapter create discord --template rest --auth oauth2 --base-url https://discord.com/api/v10
```

**生成されるもの:**
```
packages/adapters/discord/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md (with API docs link)
└── src/
    ├── index.ts (adapter implementation)
    ├── types.ts (TypeScript types)
    ├── api.ts (API client)
    └── config.ts (configuration)
```

### 2. アダプターの検証

```bash
idiomark adapter validate <name>
```

**オプション:**
- `-s, --strict` - 厳格な検証モード

**チェック項目:**
- BaseAdapter インターフェースを正しく実装していること
- 適切な TypeScript の型があること
- 必須関数をエクスポートしていること
- README が完結していること
- ビルドが成功すること

### 3. アダプターのテスト

```bash
idiomark adapter test <name> [options]
```

**オプション:**
- `-m, --mock` - モックデータを使用（デフォルト）
- `-l, --live` - 実際の API 呼び出しを行う
- `-u, --username <user>` - 特定のユーザーでテスト

### 4. アダプターの一覧

```bash
idiomark adapter list
```

**表示内容:**
- インストール済みのすべてのアダプター
- それぞれのステータス（working、deprecated、experimental）
- API の利用可否
- レートリミット情報

### 5. アダプター情報

```bash
idiomark adapter info <name>
```

**詳細情報の表示:**
- 説明
- API ドキュメントへのリンク
- 認証のセットアップ
- レートリミット
- 使用例

## アダプターテンプレート {#adapter-templates}

### REST API
エンドポイントを持つ従来型の REST API に最適です。

### GraphQL
クエリ/ミューテーションを備えた GraphQL API に最適です。

### Web スクレイパー
公開 API を持たないプラットフォームに最適です。アンチ検知対策が含まれます。

### RSS/Atom フィード
ブログ、ニュースサイト、フィードに最適です。

### メール/ニュースレター
メールサーバーやニュースレター（IMAP/POP3）に最適です。

### フォーラム/コミュニティ
ディスカッションフォーラムやコミュニティプラットフォームに最適です。

## ワークフロー例

1. **新しいアダプターを作成:**
```bash
idiomark adapter create reddit --template rest --auth bearer --base-url https://oauth.reddit.com
```

2. **アダプターのディレクトリへ移動:**
```bash
cd packages/adapters/reddit
```

3. **依存関係をインストール:**
```bash
npm install
```

4. **`src/index.ts` にアダプターのメソッドを実装**

5. **アダプターをビルド:**
```bash
npm run build
```

6. **アダプターを検証:**
```bash
idiomark adapter validate reddit
```

7. **アダプターをテスト:**
```bash
idiomark adapter test reddit --live
```

## 生成コードの特徴

生成されるすべてのアダプターには次が含まれます:
- 型定義を備えた完全な TypeScript サポート
- 適切なエラーハンドリング
- レートリミット（該当する場合）
- キャッシュ対応
- 認証処理（OAuth2、Bearer、API Key、または none）
- README の使用例
- tsup によるビルド設定
- テストファイルのテンプレート

## インタラクティブモード

ガイド付きの体験には、インタラクティブフラグを使います:

```bash
idiomark adapter create myadapter --interactive
```

以下についてプロンプトが表示されます:
- アダプターテンプレートの種類
- 認証タイプ
- API のベース URL
- ドキュメントの URL
- 説明
- 出力ディレクトリ

## プロジェクト構造

```
packages/cli/
├── src/
│   ├── commands/
│   │   └── adapter.ts          # Main adapter commands
│   ├── generators/
│   │   ├── rest-generator.ts   # REST API generator
│   │   ├── graphql-generator.ts # GraphQL generator
│   │   ├── scrape-generator.ts  # Web scraper generator
│   │   ├── rss-generator.ts     # RSS feed generator
│   │   ├── email-generator.ts   # Email generator
│   │   └── forum-generator.ts   # Forum generator
│   ├── validators/
│   │   └── adapter-validator.ts # Adapter validation
│   ├── utils/
│   │   └── test-runner.ts       # Test execution
│   └── index.ts                # CLI entry point
└── package.json
```

## コントリビュート

新しいアダプターテンプレートを追加するには:

1. `src/generators/` に新しいジェネレーターファイルを作成
2. `generate[Template]Adapter` 関数を実装
3. `commands/adapter.ts` の generators オブジェクトに追加
4. CLI のヘルプテキストを更新

## ライセンス

BUSL 1.1
