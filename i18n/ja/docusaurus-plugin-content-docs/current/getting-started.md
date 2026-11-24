---
title: はじめに | Idiomark
description: Idiomark のインストールと使い方を学び、プラットフォームやデバイスを横断して AI パーソナリティプロファイルを作成・保存・同期しましょう。
keywords: [idiomark, getting started, installation, personality profile, ai personality, tutorial, setup]
sidebar_position: 2
---

# Idiomark - はじめにガイド

Idiomark へようこそ！このガイドでは、AI アプリケーションのためのパーソナリティを持つプロファイルの使い始め方を説明します。

---

## Idiomark とは？

Idiomark（Personality-Carrying Protocol）は、AI パーソナリティプロファイルを保存・同期・利用するためのユニバーサルスタンダードです。Idiomark ファイルには次が含まれます:

- **Voice（声）** - その人の話し方（トーン、スタイル）
- **Patterns（パターン）** - コミュニケーションの癖（絵文字の使用、文の長さ、句読点）
- **Domains（ドメイン）** - 専門分野（プログラミング、デザインなど）
- **Values（価値観）** - 信念と結びつき
- **Knowledge（知識）** - よく使うトピックと言及

### なぜ Idiomark を使うのか？

| ユースケース | メリット |
|----------|---------|
| **AI チャットボット** | すべてのチャネルで一貫したブランドボイス |
| **ゲームの NPC** | 独自の台詞スタイルを持つ記憶に残るキャラクター |
| **バーチャルアシスタント** | あなたの好みを知るパーソナライズされた AI |
| **コンテンツ制作** | あなたの声で記事、投稿、メールを生成 |
| **デジタルツイン** | パーソナリティプロファイルの保存とインタラクション |

---

## インストール

:::note 前提条件
Idiomark をインストールする前に、以下を確認してください:
- **Node.js 18+** がインストールされていること（`node --version` で確認）
- **pnpm 9+** または npm があること（`pnpm --version` で確認）
- 生成機能のために **OpenAI API キー** または互換性のある LLM プロバイダーがあること
:::

### 方法 1: CLI を使う（初めての方に推奨）

:::tip 初心者におすすめ
CLI は Idiomark を最も手軽に試せる方法です。コードを書かずに、パーソナリティプロファイルの抽出、表示、利用ができるインタラクティブなコマンドを提供します。
:::

```bash
# Idiomark CLI をグローバルにインストール
npm install -g @idiomark/cli

# または pnpm を使用
pnpm add -g @idiomark/cli

# インストールを確認
idiomark --version
```

### 方法 2: プロジェクトで使う

```bash
# コアパッケージをインストール
npm install @idiomark/core

# または pnpm を使用
pnpm add @idiomark/core
```

---

## 最初の Idiomark ファイル

最初のパーソナリティプロファイルを作成してみましょう！

### ステップ 1: パーソナリティを抽出する

```bash
# Twitter/X から抽出
idiomark extract twitter --handle @yourhandle --output your-profile.idiomark

# GitHub から抽出
idiomark extract github --username yourusername --output your-profile.idiomark

# 生テキストから抽出
idiomark extract text --input "your-text-here" --output your-profile.idiomark
```

### ステップ 2: Idiomark ファイルを表示する

```bash
idiomark view your-profile.idiomark
```

読みやすい形式でパーソナリティプロファイルが表示されます:

```
╔═══════════════════════════════════════════════════════════════╗
║                   Personality Profile                             ║
╠═══════════════════════════════════════════════════════════════╣
║ ID: abc-123-def-456                                              ║
║ Entity: human                                                     ║
║ Sources: twitter, github                                         ║
║ Sample Size: 150 posts                                            ║
║ Extracted: 2024-01-15T10:30:00Z                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Voice                                                            ║
║   Primary Tone: friendly (confidence: 0.92)                        ║
║   Secondary: enthusiastic                                         ║
╠═══════════════════════════════════════════════════════════════╣
║ Patterns                                                         ║
║   Sentence Length: 14.2 words avg                               ║
║   Emoji Usage: high (👍, 🎉, 🚀)                                  ║
║   Punctuation: Exclamation frequent                             ║
╠═══════════════════════════════════════════════════════════════╣
║ Domains (Expertise)                                             ║
║   • TypeScript (0.95)                                            ║
║   • React (0.88)                                                 ║
║   • Web Development (0.82)                                      ║
╠═══════════════════════════════════════════════════════════════╣
║ Values                                                           ║
║   • open-source (positive, 0.91)                                 ║
║   • innovation (positive, 0.85)                                  ║
║   • clean code (positive, 0.78)                                  ║
╠═══════════════════════════════════════════════════════════════╣
║ Knowledge                                                        ║
║   Frequent Terms: typescript, react, component, interface       ║
║   Primary Topics: web development, frontend, UI/UX                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## パーソナリティの利用

### 応答の生成

```bash
# インタラクティブチャットモード
idiomark chat your-profile.idiomark

# 単発のプロンプト
idiomark ask your-profile.idiomark "What's your opinion on React vs Vue?"
```

### コードの中で使う

```typescript
import { loadIdiomarkFile, generateResponse } from '@idiomark/core'

// パーソナリティを読み込む
const personality = await loadIdiomarkFile('./your-profile.idiomark')

// 応答を生成する
const response = await generateResponse(personality, {
  message: "Hello! How are you today?"
})

console.log(response.content)
```

---

## クラウドストレージ & 同期

### クラウドに保存

```bash
# API を設定
idiomark config set apiKey your-api-key
idiomark config set baseURL https://api.idiomark.org

# パーソナリティをアップロード
idiomark push your-profile.idiomark
```

### デバイス間で同期

```bash
# 同期を有効化
idiomark sync enable

# 最新の変更を取得
idiomark pull

# 変更をプッシュ
idiomark push
```

---

## モバイル統合

### iOS アプリ

```swift
import IdiomarkSDK

// パーソナリティを読み込む
let file = try await IdiomarkSDK.shared.load(id: "your-profile-id")

// 応答を生成する
let response = try await IdiomarkSDK.shared.respond(
    message: "Hello!",
    personalityId: "your-profile-id"
)
```

### Android アプリ

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK

// パーソナリティを読み込む
val file = IdiomarkSDK.load("your-profile-id")

// 応答を生成する
val response = IdiomarkSDK.respond(
    message = "Hello!",
    personalityId = "your-profile-id"
)
```

---

## 次のステップ

### さらに学ぶ

- 📖 [完全なドキュメント](./intro.md)
- 🔌 [API リファレンス](./api-reference.md)
- 📱 [SDK ガイド](./sdk.md)

### 探検する

- 🔗 **例**: [examples/](examples/) ディレクトリを眺める
- 🌐 **コミュニティ**: [Discord](https://discord.gg/idiomark) に参加

### 作る

- 🏗️ **プラットフォームアダプター**: お気に入りのプラットフォーム向けアダプターを作る
- 🔌 **統合**: 既存のツールに Idiomark を追加する
- 🎮 **アプリケーション**: Idiomark を活用したアプリやゲームを作る

---

## よくあるワークフロー

### ワークフロー 1: パーソナリティの作成と利用

```bash
# 1. パーソナリティを抽出
idiomark extract twitter --handle @user --output user.idiomark

# 2. クラウドにアップロード
idiomark push user.idiomark

# 3. アプリで使う
idiomark ask user.idiomark "Introduce yourself"
```

### ワークフロー 2: チームコラボレーション

```bash
# 1. チームを作成
idiomark teams create "My Team" --tier pro

# 2. メンバーを招待
idiomark teams invite user@example.com --role admin

# 3. パーソナリティを共有
idiomark teams share user.idiomark --scope team

# 4. メンバーが使えるようになる
idiomark ask user.idiomark "Hello!" --as-team "My Team"
```

### ワークフロー 3: アイデンティティの検証

```bash
# 1. アイデンティティ鍵を生成
idiomark identity generate

# 2. 所有権クレームを発行
idiomark identity claim twitter --handle @user

# 3. クレームを検証
idiomark identity verify claim-id

# 4. 信頼スコアを確認
idiomark identity trust your-did
```

---

## トラブルシューティング {#troubleshooting}

:::warning よくある問題と解決策
インストールの問題のほとんどは、PATH 設定か依存関係の欠落が原因です。エラーが出た場合は、次の手順を順に試してください:
1. Node.js と pnpm が正しくインストールされているか確認する
2. グローバルインストールの代わりに `npx @idiomark/cli` を使う
3. `idiomark config get apiKey` で API キーが正しく設定されているか確認する
:::

### 「Command not found: idiomark」

```bash
# CLI をグローバルにインストール
npm install -g @idiomark/cli

# または npx を使う
npx @idiomark/cli --help
```

### 「Invalid API key」

```bash
# API キーを設定
idiomark config set apiKey YOUR_API_KEY

# 確認
idiomark config get apiKey
```

### 「Personality not found」

```bash
# 利用可能なパーソナリティを確認
idiomark list

# 正しい ID を使っているか確認
idiomark view personality-id
```

---

## ヘルプの入手 {#getting-help}

- 📖 [ドキュメント](./intro.md)
- 💬 [Discord コミュニティ](https://discord.gg/idiomark)
- 🐛 [GitHub Issues](https://github.com/idiomark/idiomark/issues)
- 📧 [メールサポート](mailto:support@idiomark.protocol)

---

**楽しいパーソナリティ構築を！ 🎉**
