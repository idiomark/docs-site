# ゲーミングアダプターフレームワーク

ゲームプラットフォームやゲームからパーソナリティデータを抽出するための Idiomark アダプターです。

## 概要 {#overview}

ゲーミングフレームワークは、複数のプラットフォームにわたるプレイヤーの行動、コミュニケーションパターン、ゲームの嗜好を分析するためのアダプターを提供します:

| プラットフォーム | カテゴリ | データソース | ステータス |
|----------|----------|---------------|--------|
| [Minecraft](./adapters/minecraft.md) | サンドボックス | サーバーログ、チャット、統計 | ✅ Stable |
| [Roblox](./adapters/roblox.md) | MMO | ユーザープロフィール、ゲーム、フレンド | ✅ Stable |
| [VRChat](./adapters/vrchat.md) | VR/ソーシャル | プロフィール、ワールド、チャット | ✅ Stable |
| [Fortnite](./adapters/fortnite.md) | バトルロイヤル | プレイヤー統計、マッチ履歴 | ✅ Stable |

## 抽出されるパーソナリティシグナル

すべてのゲーミングアダプターは、一貫したパーソナリティシグナルを抽出します:

### ゲーミングスタイルの分析

| スタイル | 説明 | プラットフォーム |
|--------|-------------|------------|
| **Builder** | 創造的な建築、デザイン重視 | Minecraft、Roblox |
| **Fighter** | 戦闘志向、競争的 | Fortnite、Minecraft（PvP） |
| **Explorer** | 発見、冒険重視 | Minecraft、VRChat |
| **Social** | マルチプレイヤー、コミュニティ主導 | Roblox、VRChat、Minecraft |
| **Creator** | コンテンツ制作、アバター、ワールド | Roblox、VRChat、Minecraft |

### 価値観ディメンション

| 価値観 | 指標 | ユースケース |
|-------|-----------|----------|
| **協調性** | 他者を助ける、チームワーク、共有 | マルチプレイヤーゲーミングの行動 |
| **創造性** | 建築、デザイン、カスタマイズ | アバター選択、ワールド作成 |
| **リーダーシップ** | 他者を導く、組織する | スクワッドのリード、イベント主催 |
| **探究心** | 発見、多様性 | 新しいゲーム、ワールドの多様性 |
| **競争心** | 勝率、K/D レシオ | パフォーマンス重視のプレイ |
| **戦略的思考** | 計画、戦術 | 安定した上位成績 |

### コミュニケーション分析

- **頻出フレーズ** - 繰り返される表現や用語
- **絵文字の使用** - 絵文字の好みと頻度
- **スラングの検出** - ゲーム固有の用語（例: "oof"、"gg"、"EZ"）
- **メッセージパターン** - 送信率、応答時間、平均長

### 興味のプロファイリング

- **お気に入りのゲーム/モード** - 最もプレイしたコンテンツ
- **プラットフォームの好み** - ジャンルとタイプの好み
- **ソーシャルなつながり** - フレンド、グループ、コミュニティ
- **クリエイターへの関心** - フォローしている開発者やクリエイター

## インストール

```bash
# すべてのゲーミングアダプターをインストール
npm install @idiomark/adapter-minecraft @idiomark/adapter-roblox @idiomark/adapter-vrchat @idiomark/adapter-fortnite

# または個別にインストール
npm install @idiomark/adapter-minecraft
```

## 使用例

### マルチプラットフォーム分析

```typescript
import { createMinecraftAdapter } from '@idiomark/adapter-minecraft'
import { createRobloxAdapter } from '@idiomark/adapter-roblox'
import { createVRChatAdapter } from '@idiomark/adapter-vrchat'
import { createFortniteAdapter } from '@idiomark/adapter-fortnite'

// 複数のゲームプラットフォームから抽出
const minecraftAdapter = createMinecraftAdapter('./logs/latest.log')
const robloxAdapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)
const vrchatAdapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)
const fortniteAdapter = createFortniteAdapter(apiKey, 'player_username')

const [minecraftData, robloxData, vrchatData, fortniteData] = await Promise.all([
  minecraftAdapter.getStructuredOutput({ limit: 500 }),
  robloxAdapter.getStructuredOutput({ includeGames: true }),
  vrchatAdapter.getStructuredOutput({ includeWorlds: true }),
  fortniteAdapter.getStructuredOutput({ includeMatches: true })
])

// 包括的なゲームパーソナリティプロファイルのために結合
const allContent = [
  ...minecraftData.rawContent,
  ...robloxData.rawContent,
  ...vrchatData.rawContent,
  ...fortniteData.rawContent
]
```

### CLI の利用

```bash
# Minecraft - サーバーログから抽出
idiomark extract --minecraft --log-path ./logs/latest.log -o minecraft-idiomark.json

# Roblox - ユーザープロフィールを抽出
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o roblox-idiomark.json

# VRChat - プロフィールとワールドを抽出
idiomark extract --vrchat --auth-token xxx --include-worlds -o vrchat-idiomark.json

# Fortnite - プレイヤー統計を抽出
idiomark extract --fortnite --api-key xxx --account-name player -o fortnite-idiomark.json
```

## プラットフォームごとの注意点

### Minecraft
- **データソース**: サーバーのログファイル（ローカル）
- **認証**: ファイルパスへのアクセス
- **レートリミット**: なし（ローカルファイルのパース）
- **固有のシグナル**: プレイスタイル（builder、fighter、explorer）、協調性、創造性、PvP 傾向

### Roblox
- **データソース**: Roblox Web API
- **認証**: `.ROBLOSECURITY` クッキー
- **レートリミット**: 60 リクエスト/分
- **固有のシグナル**: ゲームジャンルの好み、ソーシャル vs ソロ、アバターへの関心

### VRChat
- **データソース**: VRChat API
- **認証**: 認証トークン
- **レートリミット**: 100 リクエスト/分
- **固有のシグナル**: ワールドの多様性、アバターのカスタマイズ、ソーシャルの好み

### Fortnite
- **データソース**: サードパーティのトラッカー API（Epic は公開 API を提供していません）
- **認証**: トラッカーサービスの API キー
- **レートリミット**: 60 リクエスト/分（トラッカーにより異なる）
- **固有のシグナル**: K/D 分析、競争心、チームワーク（デュオ/スクワッド）、プレイスタイル

## Idiomark との統合

すべてのゲーミングアダプターは Idiomark のアダプターインターフェースに従います:

```typescript
interface PlatformAdapter {
  readonly name: string
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

出力は Idiomark コアの抽出と互換性があります:

```typescript
import { IdiomarkExtractor } from '@idiomark/core'

const extractor = new IdiomarkExtractor({
  sources: ['minecraft', 'roblox', 'vrchat', 'fortnite'],
  sampleSize: allContent.length
})

const result = await extractor.extractFromContent(allContent)
```

## ゲーミングフレームワークの拡張

新しいゲームアダプターを追加するには:

1. **アダパッケージを作成**
   ```bash
   pnpm --filter @idiomark/cli adapter create new-game --template rest
   ```

2. **パーソナリティシグナルの抽出を実装**
   - ゲーミングスタイル（builder、fighter、explorer など）
   - 価値観（協調性、競争心など）
   - コミュニケーションパターン
   - 興味のプロファイリング

3. **命名規則に従う**
   - パッケージ: `@idiomark/adapter-{game}`
   - クラス: `{Game}Adapter`
   - 型: `{Game}Auth`、`{Game}User` など

4. **レジストリを更新**
   `packages/adapters/registry.json` にエントリを追加

## 比較マトリクス

| 機能 | Minecraft | Roblox | VRChat | Fortnite |
|---------|-----------|--------|---------|----------|
| チャット分析 | ✅ | ⚠️ 限定的 | ✅ | ❌ N/A |
| ゲーム履歴 | ✅ プレイしたワールド | ✅ ゲーム一覧 | ✅ ワールド訪問 | ✅ マッチ |
| プレイヤー統計 | ✅ 推定 | ✅ 公開 | ✅ 公開 | ✅ 完全な統計 |
| フレンドデータ | ✅ 記録されていれば | ✅ 完全 | ✅ 完全 | ❌ N/A |
| 実績データ | ✅ ログ解析 | ⚠️ 限定的 | ⚠️ 限定的 | ✅ シーズンデータ |
| リアルタイム | ❌ | ❌ | ✅ 一部 | ❌ |
| API アクセス | ❌（ファイルベース） | ✅ | ✅ | ✅（トラッカー経由） |

## コントリビュート

一般的なコントリビューションガイドラインは [contributing.md](./contributing.md) を参照してください。

ゲーミングアダプターへのコントリビュート時には:
- 可能な限り実際のゲームデータでテストする
- API のレートリミットを尊重する
- 認証失敗を適切に処理する
- プラットフォーム固有のクセを文書化する
- アダプターの README に例を含める

## ライセンス

BUSL 1.1

## 関連ドキュメント

- [アダプターフレームワークドキュメント](adapter-framework.md)
- [アダプター品質ガイドライン](adapter-quality.md)
- [コミュニティガイド](community-guide.md)
