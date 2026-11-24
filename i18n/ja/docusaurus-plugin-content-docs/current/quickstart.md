---
title: クイックスタート | Idiomark
description: 5 分で Idiomark を使い始めましょう。CLI と SDK で AI パーソナリティプロファイルを抽出、作成、活用できます。
keywords: [idiomark, quickstart, quick start, tutorial, cli, sdk, personality extraction, ai]
sidebar_position: 3
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# Idiomark クイックスタート

5 分で Idiomark を使い始められます。

## 前提条件

:::note 始める前に
以下がインストールされていることを確認してください:
- **Node.js 18+**(LTS 推奨)
- **pnpm 9+**(または同等の npm)

次のコマンドで確認できます: `node --version && pnpm --version`
:::

## インストール

```bash
# CLI をグローバルにインストール
npm install -g @idiomark/cli

# または pnpm でインストール
pnpm add -g @idiomark/cli
```

## 最初の Idiomark ファイル

<Tabs>
  <TabItem value="demo" label="デモファイルを使う" default>

```bash
# リポジトリをクローン(または demo.idiomark をダウンロード)
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# デモファイルを検証
idiomark validate examples/demo.idiomark

# パーソナリティ情報を表示
idiomark info examples/demo.idiomark

# 推論サーバーを起動
idiomark serve examples/demo.idiomark
```

  </TabItem>
  <TabItem value="extract" label="自分のデータから抽出">

```bash
# 自分のプラットフォームから抽出
idiomark extract --twitter --github --output me.idiomark

# パーソナリティを表示
idiomark info me.idiomark
```

  </TabItem>
  <TabItem value="extension" label="ブラウザ拡張 ⭐">

:::tip コード不要!
ブラウザ拡張は Idiomark を最速で試せる方法です。コードを一切書かずに、ChatGPT や Claude にパーソナリティを直接注入できます — 短時間の実験に最適です!
:::

```bash
# 拡張機能をビルド
cd packages/browser-extension
pnpm install
pnpm run build

# Chrome で読み込む: chrome://extensions/ → デベロッパーモード → 拡張機能を unpacked で読み込む → "dist" を選択
# Firefox で読み込む: about:debugging → 一時的なアドオンを読み込む → "dist/manifest.json" を選択
```

その後:
1. [chat.openai.com](https://chat.openai.com) または [claude.ai](https://claude.ai) にアクセス
2. Idiomark 拡張のアイコンをクリック
3. パーソナリティを選択(または .idiomark ファイルをインポート)
4. チャットを開始 — AI の応答にパーソナリティが反映されます!

詳細なドキュメントは[ブラウザ拡張ガイド](browser-extension.md)を参照してください。

  </TabItem>
</Tabs>

## 推論サーバーを試す

```bash
# サーバーを起動
idiomark serve examples/demo.idiomark

# 別のターミナルでテスト
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'

# ヘルスチェック
curl http://localhost:3000/health

# 読み込まれたパーソナリティを表示
curl http://localhost:3000/personality
```

## SDK の使い方

```bash
# 新しいプロジェクトを作成
mkdir my-idiomark-app && cd my-idiomark-app
pnpm init

# SDK をインストール
pnpm add @idiomark/sdk

# index.js を作成
cat > index.js << 'EOF'
import { IdiomarkClient } from '@idiomark/sdk'

const client = new IdiomarkClient()

const result = await client.generate({
  message: "Hello, world!",
  personality: require('./demo.idiomark')
})

console.log(result.response)
EOF

# 実行
node index.js
```

## 次のステップ

- [CLI リファレンス](cli.md)を読む
- [SDK ガイド](sdk.md)を確認する
- [Idiomark ファイル形式](format.md)を理解する
- [アダプターの構築](./adapters-guide.md)方法を学ぶ

## トラブルシューティング {#troubleshooting}

:::warning よくあるエラーのクイックフィックス
問題が発生した場合は、以下の解決策が最も可能性が高いです:
- **コマンドが見つからない**: `npm install -g @idiomark/cli` でグローバルにインストールするか、`npx @idiomark/cli` を使用
- **モジュールエラー**: モノレポのルートから `pnpm install` を実行してワークスペースをリンク
- **検証エラー**: `idiomark validate --strict` で詳細なエラーメッセージを確認
- **ポートの競合**: ポート 3000 が使用中の場合は別のポートを指定: `idiomark serve demo.idiomark -p 3001`
:::

### "idiomark: command not found"
- グローバルにインストールしたか確認: `npm install -g @idiomark/cli`
- PATH が正しく設定されているか確認
- 代わりに `npx idiomark` を試す

### "Cannot find module '@idiomark/core'"
- モノレポのルートにいることを確認
- `pnpm install` を実行してワークスペースをリンク

### 検証エラー
- `idiomark validate --strict` で詳細なエラーメッセージを確認
- .idiomark ファイルが[仕様](spec.md)に準拠しているか確認
