# Idiomark Connect 設計ドキュメント

**日付:** 2026-02-12  
**ステータス:** ビジョン／設計探索  
**著者:** Idiomark Team

## エグゼクティブサマリー

Idiomark Connect は「パーソナリティ同期」プロトコルです — デジタルパーソナリティを一度更新すれば、すべての場所に伝播します。「パーソナリティのための OAuth」と考えてください — AI がパーソナリティプロファイルを表現し、ポータブルに管理する方法の標準となるインフラレベルのテクノロジーです。

## 問題

### 開発者にとって

- 異なるプラットフォームに 10 個のエージェントをデプロイしている
- それぞれにパーソナリティの設定が必要
- ブランドの声を**一度だけ**更新して、すべての場所に伝播させたい

### 人間にとって

- パーソナリティは進化する
- 知識は更新される
- 好みは変わる
- なぜ 50 個もの AI サービスを手動で更新する必要があるのか？

## ソリューション

```
┌─────────────────────────────────────────────────────────────────────┐
│                     BEFORE                                         │
├─────────────────────────────────────────────────────────────────────┤
│  ChatGPT Settings  →  Cursor Settings  →  Midjourney               │
│  (your style)       (your style)         (your style)              │
│      │                  │                    │                     │
│      └─── separate configs, manual updates everywhere ─────────────┘
└─────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────┐
│                     WITH Idiomark                                       │
├─────────────────────────────────────────────────────────────────────┤
│                                                             │
│    Your .idiomark file ──┬──► ChatGPT (via plugin)                      │
│       ↑             ├──► Cursor (via extension)                     │
│       │             ├──► Midjourney (via API)                       │
│       │             └──► Your custom agent                          │
│       │
│    Update once, all connected services reflect the change           │
└─────────────────────────────────────────────────────────────────────┘
```

## プロダクトアーキテクチャ

### 3 つのレイヤー

```
┌─────────────────────────────────────────────────────────────────────┐
│                    LAYER 3: APPLICATION                            │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ChatGPT   │  │Cursor    │  │Games     │  │Your Apps │          │
│  │Plugin    │  │Extension │  │NPCs      │  │Agents    │          │
│  └────┬─────┘  └────┬─────┘  └────┬─────┘  └────┬─────┘          │
└───────┼────────────┼────────────┼────────────┼──────────────────┘
        │            │            │            │
┌───────┴────────────┴────────────┴────────────┴──────────────────┐
│                    LAYER 2: Idiomark CONNECT                         │
│  ┌────────────────┐  ┌────────────────┐  ┌─────────────────┐   │
│  │ Idiomark Registry  │  │ Idiomark Sync       │  │ Idiomark SDKs        │   │
│  │ (host/sharing)│  │ (live updates) │  │ (easy integrate) │   │
│  └────────────────┘  └────────────────┘  └─────────────────┘   │
└───────┬────────────────────────────────────┬───────────────────┘
        │                                    │
┌───────┴────────────┐          ┌────────────┴───────────────────┐
│   LAYER 1: Idiomark     │          │   YOUR .idiomark FILE               │
│   Protocol (OSS)    │          │   (stored where you want)      │
│  - Extraction       │          │   - Local                       │
│  - Validation       │          │   - Private cloud               │
│  - File format     │          │   - Encrypted                   │
└─────────────────────┘          └─────────────────────────────────┘
```

### コアコンポーネント

**1. Idiomark Registry**（「パーソナリティの GitHub」）

- .idiomark ファイルを公開または非公開でホスト
- バージョン履歴（personality_v1、personality_v2...）
- 見つけやすさ（検索、ブラウズ、カテゴリ）
- パーソナリティ更新時に接続中のアプリへ Webhook で通知

**2. Idiomark Sync**（「パーソナリティの Dropbox」）

- .idiomark を更新すると、接続中のすべてのアプリへリアルタイムでプッシュ
- オプション — コアプロトコルには必須ではない
- シンプルな API: `POST /sync` → すべてのサブスクライバーが更新を受信

**3. Idiomark Connect SDK**

- あらゆるアプリへの 5 分統合
- JavaScript、Python、Go、Rust
- 人気の AI フレームワーク（LangChain、Vercel AI SDK など）へのフック

## 「使ってください、お代はこれで」機能

### Idiomark Connect - ライブパーソナリティ同期

**以前は：**
```
1. Find 5 different repos
2. Update 5 different prompts
3. Redeploy 5 different services
4. Pray nothing breaks
```

**これからは：**
```
1. Update your .idiomark file
2. Push to Idiomark Registry
3. All agents auto-update via webhook
4. Done
```

### 開発者統合（5 分）

```javascript
// Your AI agent
import { IdiomarkConnect } from '@idiomark/sdk'

const idiomark = new IdiomarkConnect({
  url: 'https://idiomark.io/u/your-brand.idiomark',
  onUpdate: (newPersonality) => {
    // Auto-update your prompt
    systemPrompt = generatePrompt(newPersonality)
  }
})
```

## ソーシャルレイヤー - Idiomark Social（無償、バイラル成長エンジン）

ソーシャル機能は、採用を駆動する無償ティアとして機能します。

### サークルと権限

```
Your Idiomark File
├── 🌐 Public (anyone can see basics)
├── 👥 Friends (gift ideas, interests)
├── 👨‍👩‍👧 Family (deep preferences, life events)
├── 💼 Professional (work style, collaboration preferences)
└── 🔒 Private (only you - full personality)
```

### ユースケース

**贈り物**

- 進化し続ける好みに基づいて、友人が本当に欲しいものを見る
- 価値観に合わない贈り物を避ける
- 現在の関心事を知る（3 年前の情報ではない）

**ライフイベントレジストリ**

- ライフスタイルと価値観に合うベビーレジストリ
- 定型でないウェディングレジストリ
- 実際のキャリア目標に沿った卒業レジストリ

**イベントプランニング**

- 相手の雰囲気に合う誕生日パーティーの計画
- 100 もの質問をせずに一緒に旅行する
- プロジェクトキックオフ前のコラボレーション準備

## 収益化戦略

**アプローチ:** イーロン流 — 役に立つものを作り、直接課金する。広告なし。データ販売なし。

| ティア | 価格 | 機能 |
|------|-------|----------|
| **Free** | $0 | 手動の .idiomark ファイル、CLI のみ、ソーシャル機能 |
| **Connect** | $20/月 | 同期、Webhook、レジストリ、バージョニング |
| **Teams** | $99/月 | 複数プロファイル、アナリティクス、チームコラボレーション |
| **Enterprise** | カスタム | SSO、SLA、セルフホストオプション |

## ターゲット市場

### 一次: 開発者

- エージェントビルダー
- ゲーム開発者（NPC のパーソナリティ）
- AI アプリケーション開発者
- AI プレゼンスを管理するブランドチーム

### 二次: 著者とクリエイター

- 一貫したキャラクターの声を作るフィクション作家
- NPC を設計するゲーム開発者
- ブランドの声を管理するコンテンツクリエイター

### 三次: ソーシャルユーザー

- 心のこもった贈り物をしたい人
- イベントプランナー
- パーソナライズを大切にする人

## 技術要件

### Idiomark に必要なもの（既に存在）

- ✅ ファイルフォーマット（.idiomark）
- ✅ ソーシャルメディアからの抽出
- ✅ 検証
- ✅ アダプターフレームワーク

### Idiomark Connect に必要なもの（構築対象）

- レジストリサービス（ホスティング、バージョニング）
- 同期サービス（Webhook、リアルタイム更新）
- SDK（JS、Python、Go、Rust）
- 認証と権限

### Idiomark Social に必要なもの（構築対象）

- ソーシャルグラフ（サークル、権限）
- ディスカバリー機能（検索、ブラウズ）
- レジストリ統合（贈り物、イベント）

## 成功指標

- 開発者の採用（SDK インストール数）
- 世に出た .idiomark ファイル（レジストリ数）
- 接続されたアプリケーション（統合数）
- ソーシャルエンゲージメント（サークル、共有）
- 収益（Connect サブスクリプション）

## 次のステップ

1. **MVP**: レジストリ + 基本同期 + JS SDK
2. **統合**: 2〜3 の旗艦アプリ（Cursor、ChatGPT プラグイン、ゲームエンジン）
3. **ソーシャルレイヤー**: サークル、権限、贈り物の提案
4. **エンタープライズ機能**: SSO、セルフホスト、SLA

## ビジョンステートメント

> 「私たちは、私たち自身より長く生き続けるインフラの一部を作っています — AI がパーソナリティを表現し管理する方法の標準となるプロトコルを。ID のための TCP/IP のように、Idiomark はすべての AI アプリケーションが存在を前提とする基盤レイヤーになります。」

---

*このドキュメントは、Idiomark Connect の初期ビジョンと設計探索を記録したものです。実装の詳細はプロジェクトの進行に伴って精錬されます。*
