# Idiomark へのコントリビュート

コントリビュートに興味を持っていただきありがとうございます！Idiomark はオープンプロトコルであり、コミュニティからの貢献を歓迎します。

## コントリビュートの方法

さまざまな形での貢献を歓迎します:

- **アダプター** - 新しいプラットフォーム向けの統合を作る（bounty も獲得できます！）
- **ドキュメント** - ガイドや例を改善する
- **バグ報告** - 問題の発見と修正を手伝う
- **機能リクエスト** - 改善案を提案する
- **コードレビュー** - プルリクエストをレビューする
- **コミュニティ** - 他のユーザーを支援する

### アダプターのコントリビューター

アダプターを作りたいですか？次を参照してください:

- **[アダプターコントリビューションガイド](./contributing-adapters.md)** - アダプター構築のステップバイステップガイド
- **[アダプター品質基準](./adapter-quality.md)** - 品質基準とチェックリスト
- **[Bounties](https://idiomark.org/bounties)** - アダプター構築で報酬を獲得
- **[Hall of Fame](https://idiomark.org/hall-of-fame)** - 貢献している人たちを見る

## クイックスタート

1. リポジトリをフォーク
2. フォークをクローン: `git clone https://github.com/YOUR_USERNAME/idiomark.git`
3. 依存関係をインストール: `pnpm install`
4. 変更を加える
5. プルリクエストを提出

## 開発

### 前提条件

- Node.js 18+
- pnpm 9+

### セットアップ

```bash
# 依存関係をインストール
pnpm install

# 開発モードで実行
pnpm dev

# テストを実行
pnpm test

# すべてのパッケージをビルド
pnpm build
```

### プロジェクト構造

```
idiomark/
├── packages/
│   ├── cli/          # Command-line interface
│   ├── core/         # Core extraction/validation logic
│   ├── sdk/          # Developer SDK
│   └── adapters/     # Platform adapters (Twitter, GitHub, etc.)
├── docs/             # Protocol specification
├── examples/         # Example .idiomark files
└── turbo.json        # Monorepo config
```

## コントリビューションガイドライン

### コードスタイル

- すべての新規コードは TypeScript を使用
- 既存のコードスタイルに従う
- エクスポートには JSDoc コメントを追加
- 関数は小さく、焦点を絞って保つ

### コミットメッセージ

Conventional Commits を使用します:

```
feat: add Twitter platform adapter
fix: resolve validation error for missing fields
docs: update spec with new personality dimensions
test: add tests for IdiomarkExtractor
```

### 変更の提出

1. 新しいブランチを作成: `git checkout -b feature/my-feature`
2. 変更を加える
3. 新機能にはテストを書く
4. すべてのテストが通ることを確認: `pnpm test`
5. プルリクエストを提出

## Issue の報告

Issue を報告する際は、以下を含めてください:

- Idiomark のバージョン
- Node.js のバージョン
- オペレーティングシステム
- 再現手順
- 期待される動作
- 実際の動作

## ドキュメント

- **[クイックスタートガイド](./quickstart.md)** - 5 分でスタート
- **[プロトコル仕様](./spec.md)** - 完全なプロトコル仕様
- **[アダプター実装](./adapters-guide.md)** - アダプターの仕組み
- **[SDK ドキュメント](./sdk.md)** - 開発者 SDK ガイド
- **[例](./examples.md)** - 使用例
- **[FAQ](./faq.md)** - よくある質問

## アダプターコントリビューションの流れ

```mermaid
graph LR
    A[Choose Adapter] --> B[Claim Bounty]
    B --> C[Implement]
    C --> D[Test]
    D --> E[Submit PR]
    E --> F[Review]
    F --> G[Merge]
    G --> H[Get Paid!]
```

1. **閲覧** — 利用可能なアダプターを [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml) で確認
2. **声明** — issue にコメントするか CLI で宣言
3. **実装** — [contributing-adapters.md](./contributing-adapters.md) に従って進める
4. **テスト** — カバレッジ 80% 超を確保
5. **提出** — [アダプターテンプレート](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md) で PR を作成
6. **レビュー** — メンテナーと一緒に（承認 2 件以上が必要）
7. **マージ** — bounty の支払いを受け取る

## Hall of Fame

トップコントリビューターは [Hall of Fame](https://idiomark.org/hall-of-fame) で称えられます。アダプターを作って掲載されましょう！

## ライセンス

コントリビュートすることで、あなたの貢献が Business Source License 1.1 の下でライセンスされることに同意したものとみなされます。
