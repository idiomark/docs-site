# Idiomark - 開発者オンボーディングガイド

> **最終更新**: 2026-02-11
> **Idiomark チームへようこそ!**

## 目次

1. [ようこそ](#welcome)
2. [初日: セットアップ](#day-1-setup)
3. [1 週目: 基礎](#week-1-foundation)
4. [2 週目: 初めてのコントリビューション](#week-2-first-contribution)
5. [1 か月目: 熟練](#month-1-proficiency)
6. [リソース](#resources)
7. [ヘルプの入手](#getting-help)

---

## ようこそ {#welcome}

Idiomark チームに加わっていただき嬉しく思います!このガイドは、迅速かつ快適にキャッチアップできるよう助けます。

### Idiomark とは?

Idiomark は、AI アプリケーション向けに人間のパーソナリティとコミュニケーションスタイルを表現するオープンスタンダードです。次のようなものだと考えてください:

- **「パーソナリティの OAuth」** - パーソナリティを表現する標準的な方法
- **「パーソナリティフィードの RSS」** - 携帯可能なパーソナリティプロフィール
- **「パーソナリティの ActivityPub」** - 連合するパーソナリティデータ

### 私たちのミッション

> 「AI アプリケーションのためのパーソナリティモデリングを民主化する」

パーソナリティは次であるべきだと私たちは考えています:

- **携帯可能** - パーソナリティを AI サービス間で持ち運べる
- **透明** - AI が自分をどう認識しているかを理解できる
- **制御可能** - 何を誰と共有するかを自分で決められる

### 私たちのカルチャー

| 価値観                    | 意味                               |
| ------------------------ | ------------------------------------------- |
| **デフォルトでオープン**      | 内部ツールではなく、公開用に作る    |
| **自信を持ってリリース** | マージ前にテスト、ドキュメント、磨き込み      |
| **公の場で学ぶ**      | 進捗、失敗、学びを共有する     |
| **ユーザーの主体性を尊重**  | プライバシーとユーザーコントロールは譲れない |

---

## 初日: セットアップ {#day-1-setup}

### 1. 環境のセットアップ(30 分)

#### 前提条件

以下を用意してください:

| ツール        | 最低バージョン | 確認方法       |
| ----------- | --------------- | ---------------- |
| **Node.js** | 18.x LTS        | `node --version` |
| **pnpm**    | 9.x             | `pnpm --version` |
| **Git**     | 2.x             | `git --version`  |
| **VS Code** | 最新          | `code --version` |

#### pnpm のインストール(まだの場合)

```bash
npm install -g pnpm
```

### 2. リポジトリのクローン(5 分)

```bash
# リポジトリをクローン
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# 依存関係をインストール
pnpm install

# インストールを確認
pnpm -r build
pnpm test
```

### 3. 開発環境(15 分)

#### VS Code 拡張のインストール

最高の開発体験のために、これらの拡張をインストールしてください:

```bash
# VS Code コマンドパレットから (Cmd+Shift+P)
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension orta.vscode-jest
code --install-extension ms-vscode.vscode-typescript-next
```

#### Git フックの設定

```bash
# プリコミットフック用に husky をインストール
pnpm install

# フックを確認
cat .husky/pre-commit
```

### 4. 初めてのビルド(10 分)

```bash
# すべてのパッケージをビルド
pnpm -r build

# ビルドを確認
ls packages/core/dist
ls packages/cli/dist
ls packages/adapters/github/dist
```

### 5. テストの実行(5 分)

```bash
# すべてのテストを実行
pnpm test

# 特定のパッケージのテストを実行
pnpm --filter @idiomark/core test

# カバレッジ付きでテストを実行
pnpm test --coverage
```

### 6. API キーの設定(5 分)

```bash
# ローカル開発用(任意)
# packages/core に .env ファイルを作成
cat > packages/core/.env << EOF
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
EOF
```

### ✅ 初日のチェックリスト

- [ ] 開発環境のセットアップ完了
- [ ] リポジトリのクローンと依存関係のインストール完了
- [ ] すべてのパッケージが正常にビルド
- [ ] すべてのテストが合格
- [ ] VS Code 拡張のインストール完了
- [ ] Slack への参加完了
- [ ] GitHub アクセスの確認完了

---

## 1 週目: 基礎 {#week-1-foundation}

### 目標: コードベースのアーキテクチャを理解する

### 1 日目: アーキテクチャの概要

**読書**(1 時間):

1. [README.md](https://github.com/idiomark/idiomarkengine/blob/main/README.md) - プロジェクト概要
2. [PRD.md](../prd.md) - プロダクト要件
3. [adapter-framework.md](../adapter-framework.md) - アダプターの仕組み

**アクティビティ**(1 時間):

```bash
# コードベースの構造を探索
find packages -type f -name "*.ts" | head -20

# メインのエントリポイントを読む
cat packages/core/src/index.ts
cat packages/cli/src/index.ts
cat packages/web/app/page.tsx
```

**成果物**: パッケージ間の関係を示すダイアグラムを作成する。

### 2 日目: コアパッケージの深掘り

**読書**(1 時間):

1. [Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - データ構造
2. [Extractor](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) - メインの抽出ロジック
3. [Analyzer](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) - LLM 統合

**アクティビティ**(2 時間):

```bash
# ウォッチモードでコアのテストを実行
pnpm --filter @idiomark/core test --watch

# 小さな変更を加えてテストが更新されるのを確認
# 試しに: extractor.ts に console.log を追加してみる
```

**演習**: テキストからシンプルな抽出を作成する:

```typescript
// test-file.ts を作成
import { extractFromTextString } from "@idiomark/core";

const result = await extractFromTextString(
  "I love building open source software!",
);

console.log(result.personality);
```

実行: `node --loader ts-node/esm test-file.ts`

### 3 日目: アダプターフレームワーク

**読書**(1 時間):

1. [Base Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) - ベースクラス
2. [GitHub Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/adapters/github/src/index.ts) - 実装例
3. [Adapter Registry](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) - ディスカバリー

**アクティビティ**(2 時間):

```bash
# 利用可能なアダプターを一覧表示
cat packages/adapters/registry.json

# GitHub アダプターをテスト(トークンがあれば)
GITHUB_TOKEN=your_token pnpm extract --github --sample-size 10

# アダプターの出力を確認
ls -la idiomark-output/
cat idiomark-output/*.idiomark.json | jq .
```

**演習**: GitHub アダプターにデバッグログを追加する:

```typescript
// packages/adapters/github/src/index.ts 内
console.log("Fetching repos for user:", username);
console.log("Found repos:", repos.length);
```

### 4 日目: CLI の使用

**読書**(30 分):

1. [CLI README](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/README.md) - CLI ドキュメント
2. [CLI Source](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/src/index.ts) - コマンド実装

**アクティビティ**(2.5 時間):

```bash
# すべての CLI コマンドを探索
idiomark --help

# 抽出をテスト
idiomark extract --help

# 検証をテスト
idiomark validate --help

# サンプルファイルで info コマンドをテスト
idiomark info examples/sample.idiomark.json
```

**演習**: カスタムプロフィールを作成する:

```bash
# 自分の GitHub プロフィールを抽出
idiomark extract --github --sample-size 100 --output ./my-profile
```

### 5 日目: Web インターフェース

**読書**(30 分):

1. [Web README](https://github.com/idiomark/idiomarkengine/blob/main/web/README.md) - Web アプリ概要
2. [Web Components](https://github.com/idiomark/idiomarkengine/tree/main/web/components) - UI コンポーネント

**アクティビティ**(1 時間):

```bash
# Web 開発サーバーを起動
cd packages/web
pnpm dev

# http://localhost:3000 を開く
# インターフェースを探索
```

**演習**: UI を変更してみる:

```typescript
// web/app/page.tsx 内
// ヒーローテキストを変更
<h1 className="text-4xl font-bold">
  Hello, [Your Name]! 👋
</h1>
```

### ✅ 1 週目のチェックリスト

- [ ] アーキテクチャを理解(ダイアグラム作成済み)
- [ ] コアパッケージのコードレビュー完了
- [ ] アダプターフレームワークを理解
- [ ] CLI コマンドのテスト完了
- [ ] Web インターフェースの探索完了
- [ ] 初めてのコード変更の実施とテスト完了

---

## 2 週目: 初めてのコントリビューション {#week-2-first-contribution}

### 目標: 初めての意味あるコントリビューションを行う

### 1 日目: Issue を選ぶ

**良い最初の Issue**:

```bash
# good first issue タグのついた Issue を探す
# 次を参照: https://github.com/idiomark/idiomarkengine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22

# または有償の仕事のバウンティを確認
cat bounties.yaml | grep -A 5 'status: open' | head -20
```

**最初の Issue の基準**:

- 小さいスコープ(4 時間以内で完了できる)
- 要件が明確に定義されている
- 受け入れ基準がある
- クリティカルパスにない

### 2〜3 日目: 実装

**ワークフロー**:

1. **ブランチを作成**

```bash
git checkout -b feature/your-issue-number
```

2. **変更を加える**

```bash
# ファイルを編集
code packages/core/src/file.ts

# テストをウォッチ
pnpm test --watch
```

3. **テストを実行**

```bash
# 影響を受けるテストだけを実行
pnpm test --filter @idiomark/core

# カバレッジ付きで実行
pnpm test --coverage
```

4. **型チェック**

```bash
pnpm -r type-check
```

5. **Lint**

```bash
pnpm -r lint
```

### 4 日目: コードレビュー

**提出前に**:

- [ ] すべてのテストが合格
- [ ] カバレッジが減少していない
- [ ] Lint エラーなし
- [ ] ドキュメント更新(必要な場合)
- [ ] 変更履歴の更新

**PR を作成**:

```bash
# GitHub にプッシュ
git push origin feature/your-issue-number

# GitHub の Web インターフェースから PR を作成
# または gh CLI を使用:
gh pr create --title "Fix #123: Add feature X" --body "Fixes #123"
```

### 5 日目: フィードバックへの対応

**プロセス**:

1. PR コメントのフィードバックを確認
2. 要求された変更を行う
3. 同じブランチにプッシュ
4. 再レビューを依頼
5. 残りのフィードバックに対応

**マージ!** 🎉

### ✅ 2 週目のチェックリスト

- [ ] Issue の選択と理解完了
- [ ] 実装完了
- [ ] テストの追加/更新完了
- [ ] PR の作成と承認完了
- [ ] 変更のマージ完了

---

## 1 か月目: 熟練 {#month-1-proficiency}

### 目標: 生産的なコントリビューターになる

### 3〜4 週目: 知識を深める

#### フォーカスエリアを選ぶ

**コアチームのフォーカス**:

- LLM 統合とプロンプトエンジニアリング
- 解析精度の改善
- パフォーマンス最適化

**アダプターチームのフォーカス**:

- 新しいアダプターの実装
- アダプターの信頼性
- レート制限への対応

**Web チームのフォーカス**:

- UI/UX の改善
- リアルタイム更新
- 可視化

**プラットフォームチームのフォーカス**:

- インフラのスケーラビリティ
- デプロイ自動化
- モニタリングとアラート

#### スプリント計画

```bash
# スプリントを計画
# 1. スプリント用に 2〜3 個の Issue を選ぶ
# 2. 工数を見積もる(時間)
# 3. GitHub プロジェクトボードを作成
# 4. 進捗を追跡
```

### 1 か月目の目標

#### 技術スキル

- [ ] モノレポを快適にナビゲートできる
- [ ] アダプターアーキテクチャを理解している
- [ ] 新機能を実装できる
- [ ] Issue を独力でデバッグできる

#### プロセススキル

- [ ] 高品質な PR を作成できる
- [ ] 他人の PR をレビューする
- [ ] 設計ディスカッションに参加する
- [ ] 決定を文書化する

#### 成果物

- [ ] 3〜5 個の Issue を完了
- [ ] 1〜2 個の Issue をレビュー
- [ ] 1 件の ADR を作成(該当する場合)
- [ ] 1 本のブログ記事または開発ログ(任意)

---

## リソース {#resources}

### ドキュメント

| ドキュメント                  | 目的                | 場所                                                     |
| ------------------------- | ---------------------- | ------------------------------------------------------------ |
| **PRD**                   | プロダクト要件   | [docs/prd.md](../prd.md)                             |
| **アダプターフレームワーク**     | アダプター開発    | [docs/adapter-framework.md](../adapter-framework.md) |
| **API ドキュメント**              | API リファレンス          | [docs/engineering/API.md](./api.md)                          |
| **エンジニアリング標準** | コード品質           | [docs/engineering/STANDARDS.md](./standards.md)              |
| **ADR**                  | アーキテクチャ決定 | [docs/engineering/ADRS.md](./adr.md)                         |

### ツール

| ツール                   | 目的             | リンク                                                 |
| ---------------------- | ------------------- | ---------------------------------------------------- |
| **GitHub**             | コードホスティング        | https://github.com/idiomark/idiomarkengine             |
| **GitHub Issues**      | Issue 追跡      | https://github.com/idiomark/idiomarkengine/issues      |
| **GitHub Discussions** | Q&A、ディスカッション    | https://github.com/idiomark/idiomarkengine/discussions |
| **Slack**              | 日常のコミュニケーション | [your-org].slack.com                                 |
| **Notion**             | ドキュメント       | https://notion.so/idiomark                       |
| **Figma**              | デザインモックアップ      | https://figma.com/file/idiomark                  |

### 学習リソース

**外部リソース**:

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

## ヘルプの入手 {#getting-help}

### いつ聞くか

| 質問の種類             | 聞く場所      | 期待される応答    |
| ------------------------- | ----------------- | -------------------- |
| **簡単な構文の質問** | Slack #dev        | 1 時間以内             |
| **アーキテクチャの質問** | GitHub Discussion | 24 時間以内           |
| **バグ報告**            | GitHub Issue      | 48 時間以内にトリアージ   |
| **機能リクエスト**       | GitHub Discussion | コミュニティディスカッション |
| **オンボーディングの障害**    | Slack #onboarding | 2 時間以内            |
| **本番環境の問題**      | オンコールエンジニア  | 15 分以内         |

### 良い質問の仕方

**テンプレート**:

```markdown
## Question: [Short title]

### Context

What I'm trying to accomplish...

### What I've tried

Steps I've taken...

### Expected vs Actual

I expected X but got Y...

### Environment

- OS: [e.g., macOS 14]
- Node version: [e.g., 20.x]
- Package version: [e.g., 1.2.3]

### Code/Logs

\`\`\`typescript
// Relevant code snippet
\`\`\`

Error message or logs here...
```

### オフィスアワー

| セッション                          | 時間                 | トピック              |
| -------------------------------- | -------------------- | ------------------ |
| **新規コントリビューター オフィスアワー** | 水曜 2-3pm PT  | オンボーディング支援    |
| **アーキテクチャ オフィスアワー**    | 木曜 10-11am PT | 設計ディスカッション |
| **バグトリアージ**                   | 金曜 9-10am PT    | Issue トリアージ       |

### メンターシッププログラム

**新規コントリビューター向け**:

1. `#onboarding` でメンターをリクエスト
2. 1:1 セッションを予定
3. コードレビューのサポートを受ける
4. 2 週間、1 か月、3 か月時点で進捗チェックポイント

**メンター向け**:

- メンティーと週次でミーティング
- 最初の数本の PR を一緒にレビュー
- コードベースのナビゲーションを支援
- 成長につながるフィードバックを提供

---

## 開発ワークフロー

### 日々のワークフロー

1. **朝**
   - Slack の通知を確認
   - 割り当てられた GitHub Issue を確認
   - その日の作業を計画

2. **開発**
   - フィーチャーブランチを作成/チェックアウト
   - コード + テストを書く
   - 頻繁にテストを実行

3. **終業前**
   - 作業を GitHub にプッシュ
   - 準備できていれば PR を作成/更新
   - Issue ステータスを更新

### Git ワークフロー

```bash
# 1. main ブランチを更新
git checkout main
git pull origin main

# 2. フィーチャーブランチを作成
git checkout -b feature/issue-number

# 3. 変更してコミット
git add .
git commit -m "feat: add feature X"

# 4. プッシュして PR を作成
git push origin feature/issue-number
gh pr create --title "feat: Add feature X" --body "Closes #123"
```

### コミットメッセージのフォーマット

```
<type>: <subject>

<body>

<footer>
```

**タイプ**: feat, fix, docs, refactor, test, chore

**例**:

```
feat: add Reddit adapter support

Implements Reddit adapter using OAuth2 authentication.

Closes #45
```

```
fix: handle rate limit expiry correctly

Previously, we used the wrong timestamp format
for rate limit reset calculation.

Fixes #67
```

---

## よくあるタスク

### プロジェクトの実行

```bash
# 開発モード(すべてのパッケージ)
pnpm dev

# 開発モード(特定のパッケージ)
pnpm --filter @idiomark/web dev

# 本番ビルド
pnpm -r build

# テストを実行
pnpm test
```

### デバッグ

```bash
# Node.js コードをデバッグ
node --inspect-brk $(which idiomark) extract --github
# その後 Chrome で chrome://inspect を開く

# テストをデバッグ
pnpm test --debug

# Web アプリをデバッグ
cd packages/web && pnpm dev
# その後 VS Code デバッガーを使用
```

### アダプターの操作

```bash
# アダプターを一覧表示
idiomark adapter list

# 新しいアダプターを作成
idiomark adapter create myplatform --template rest

# アダプターをテスト
idiomark adapter test ./my-adapter

# アダプターを検証
idiomark adapter validate ./my-adapter
```

---

## 次のステップ

オンボーディングの後は、次のことを行ってください:

1. **チームに参加** - コア、アダプター、Web、プラットフォームのいずれか
2. **フォーカスエリアを選ぶ** - 1 つの分野で専門性を深める
3. **定期的にコントリビュート** - 週に 1〜2 本の PR を目標に
4. **ディスカッションに参加** - アーキテクチャ、設計、計画
5. **他者のメンタリング** - 新規コントリビューターを支援(3 か月後から)

---

## キャリアの成長

### キャリアパス

| レベル            | 基準                                   | タイムライン   |
| ---------------- | ------------------------------------------ | ---------- |
| **Contributor**  | マージされた PR が 1 本以上                              | -          |
| **Collaborator** | マージされた PR が 5 本以上、アクティブなレビュアー             | 3 か月   |
| **Maintainer**   | マージされた PR が 20 本以上、ADR 作成者、レビュアー       | 6 か月   |
| **Lead**         | ドメインエキスパート、主要機能のテックリード | 12 か月以上 |

### スキルの開発

**技術スキル**:

- TypeScript の熟練
- Node.js のベストプラクティス
- LLM 統合
- API 設計
- システム設計

**ソフトスキル**:

- 技術ライティング
- コードレビュー
- メンタリング
- コミュニケーション
- リーダーシップ

---

**改めまして、ようこそ!ここにいてくれて嬉しいです。** 🚀

**質問がある場合**は `#onboarding` で連絡するか、eng@idiomark.org までメールしてください。
