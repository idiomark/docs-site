---
title: Behance
sidebar_label: Behance
---

# @idiomark/adapter-behance

Webスクレイピングを使用した、Idiomark 抽出用の Behance アダプターです。

## 重要な注意事項

**Behance には公開 API がありません。** このアダプターは Webスクレイピングを使って、公開されている Behance プロフィールからパーソナリティに関連するシグナルを抽出します。このアダプターは：

- ブロックされないよう控えめなレート制限を使用
- リクエストを最小化するインテリジェントなキャッシングを実装
- 構造変更に備えたフォールバック付き HTML パースを処理
- robots.txt とベストプラクティスを尊重

責任を持って使用し、スクレイピングが Behance の利用規約に違反する可能性があることに注意してください。このアダプターは教育および研究目的のみを意図しています。

## 機能

- **ユーザープロフィール**：表示名、自己紹介、場所、スキル、雇用情報
- **プロジェクト**：説明、タグ、ツール、分野、スタイルを含むクリエイティブ作品
- **コメント**：プロジェクトへのフィードバックとディスカッション
- **コレクション**：テーマ付きのキュレーションされたプロジェクトコレクション
- **エンゲージメント指標**：閲覧数、appraisals（高評価）、コメント、フォロワー
- **クリエイティブシグナル**：色の好み、ツールの使用、スタイルのパターン
- **コラボレーションデータ**：チームプロジェクト vs 単独作品の分析

## 認証

Behance アダプターはユーザー名ベースの認証を使用します（公開プロフィールのみ）。

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'behance_username'
  // Optional: sessionCookie for authenticated requests
})
```

## レート制限

Behance には公式 API がないため、このアダプターは控えめなレート制限を実装しています：

- **デフォルト**：毎分 30 リクエスト
- **設定可能**：`requestsPerMinute` オプションで調整
- **自動待機**：上限に近づくと一時停止
- **429 レスポンスの尊重**：レート制限エラー時に待機してリトライ

**警告**：攻撃的なスクレイピングは IP バンやアカウント制限につながる可能性があります。常に必要最小限のレートを使用してください。

## 使い方

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

const adapter = new BehanceAdapter({
  username: 'creative_user'
}, {
  requestsPerMinute: 20, // Conservative limit
  cacheEnabled: true,
  respectRateLimit: true
})

// Authenticate (verifies profile exists)
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })

// Extract personality signals specifically from Behance data
const signals = await adapter.extractPersonalitySignals()
console.log(signals.creativity)
console.log(signals.skills)
console.log(signals.collaboration)
```

## 設定オプション

```typescript
interface BehanceAdapterConfig {
  maxRetries?: number        // Default: 3
  retryDelay?: number        // Default: 1000ms
  requestTimeout?: number    // Default: 30000ms
  userAgent?: string        // Custom user agent
  respectRateLimit?: boolean // Default: true
  requestsPerMinute?: number // Default: 30
  cacheEnabled?: boolean     // Default: true
}
```

## データタイプ

| タイプ | 説明 |
|------|-------------|
| `profile` | ユーザープロフィール情報、自己紹介、スキル |
| `project` | 説明とメタデータを含むクリエイティブプロジェクト |
| `comment` | プロジェクトへのコメントとディスカッション |
| `collection` | キュレーションされたプロジェクトコレクション |

## パーソナリティシグナル

このアダプターは、クリエイティブ専門家に関連する具体的なパーソナリティシグナルを抽出します：

### 創造性の指標
- **タグ & 分野**：専門領域（UI/UX、イラストレーション、ブランディングなど）
- **ツール**：ソフトウェアの習熟度（Photoshop、Illustrator、Figma など）
- **スタイル**：ビジュアルスタイルの好み
- **色の好み**：作品における支配的な色

### ワークスタイル
- **フリーランス vs 会社**：雇用形態の好み
- **コラボレーション比率**：チーム vs 単独のプロジェクト
- **プロジェクト量**：アウトプットの頻度
- **エンゲージメント**：オーディエンスが作品にどう反応するか

### スキル分析
- **主要スキル**：上位の専門領域
- **ツールの習熟度**：ソフトウェアの専門性
- **クリエイティブ分野**：業界での専門特化

### ソーシャルプレゼンス
- **フォロワー数**：オーディエンスの規模
- **エンゲージメント率**：プロジェクトあたりの閲覧数/高評価数
- **コメントアクティビティ**：コミュニティとのやり取り

## API メソッド

### コアメソッド
- `authenticate()` - プロフィールの存在とアクセス可能性を検証
- `fetchData(options)` - パーソナリティ分析に必要なすべてのデータを取得
- `normalize(raw)` - 生のコンテンツを標準形式に正規化

### データ取得
- `fetchUserProfile()` - ユーザープロフィール情報を取得
- `fetchProjects(options)` - ユーザーのクリエイティブプロジェクトを取得
- `fetchProjectComments(options)` - プロジェクトへのコメントを取得
- `fetchCollections(options)` - キュレーションされたコレクションを取得
- `extractPersonalitySignals()` - Behance 固有のパーソナリティデータを抽出

### ユーティリティ
- `extractRawText(options)` - 分析用の生テキストを抽出
- `healthCheck()` - プロフィールにアクセス可能か確認
- `reset()` - キャッシュを消去して状態をリセット
- `getMetrics()` - リクエスト/キャッシュの統計を取得
- `dispose()` - リソースを解放

## 制限事項

1. **公式 API なし**：すべてのデータは公開ページからスクレイピングされます
2. **レートに敏感**：攻撃的に使用するとブロックされる可能性があります
3. **構造変更**：HTML 構造の変更によりスクレイピングが動作しなくなる可能性があります
4. **認証コンテンツ**：非公開/年齢制限コンテンツにはアクセスできません
5. **動的コンテンツ**：一部のコンテンツは JavaScript で読み込まれるため、取得できない場合があります

## ベストプラクティス

1. **控えめな制限を使う**：毎分 10〜20 リクエストから始める
2. **キャッシュを有効化**：重複リクエストを削減
3. **エラーを優雅に処理**：プロフィールは非公開または削除されている場合があります
4. **ブロックを監視**：429 や 403 レスポンスに注意
5. **プライバシーを尊重**：公開プロフィールのみをスクレイピング
6. **遅延を追加**：リクエストを時間的に分散させる

## 法的事項

Webスクレイピングは Behance の利用規約に違反する可能性があります。このアダプターは以下の目的で提供されています：

- 教育目的
- 公開されているデータに関する研究
- 自分自身のプロフィールでの個人利用

**必ず：**
- 使用前に Behance の利用規約を確認する
- robots.txt を尊重する
- 必要最小限のレート制限を使用する
- 公式 API が利用可能な場合はそちらを検討する

## 例：完全なワークフロー

```typescript
import { BehanceAdapter } from '@idiomark/adapter-behance'

async function analyzeBehanceUser(username: string) {
  const adapter = new BehanceAdapter(
    { username },
    { requestsPerMinute: 15 }
  )

  // Check accessibility
  const health = await adapter.healthCheck()
  if (!health.healthy) {
    throw new Error('Profile not accessible')
  }

  // Extract personality signals
  const signals = await adapter.extractPersonalitySignals()
  if (!signals) {
    throw new Error('Could not extract signals')
  }

  // Analyze creative style
  console.log('Primary Domains:', signals.skills.domains)
  console.log('Work Style:', signals.workStyle)
  console.log('Collaboration Ratio:', signals.collaboration)

  // Fetch detailed content
  const projects = await adapter.fetchProjects({ limit: 50 })
  console.log(`Analyzed ${projects.length} projects`)

  // Extract text for NLP analysis
  const textData = await adapter.extractRawText({ limit: 100 })
  console.log(`Extracted ${textData.rawContent.length} text samples`)

  return signals
}
```

## データプライバシー

このアダプターがアクセスするのは：
- 公開プロフィール情報
- 公開共有されているプロジェクト
- 公開のコメントとディスカッション

非公開または認証が必要なコンテンツにはアクセスしません。

## トラブルシューティング

### プロフィールが見つからない
- ユーザー名が正しいか確認
- プロフィールが公開されているか確認
- アカウントが有効か確認

### レート制限
- `requestsPerMinute` を下げる
- キャッシュを有効化する
- バッチ間に遅延を追加する

### データの欠落
- 一部のコンテンツは動的に読み込まれます（JavaScript）
- 年齢制限/非公開コンテンツにはアクセスできません
- HTML 構造が変更されている可能性があります

### ビルドの問題
```bash
cd packages/adapters/behance
npm install
npm run build
```

## ライセンス

BUSL 1.1

## コントリビューション

このアダプターを変更する際は：

1. レート制限の動作をテストする
2. 複数のプロフィールで HTML パースを検証する
3. 構造変更へのフォールバックを追加する
4. 新機能のドキュメントを更新する
5. アクティブと非アクティブの両方のプロフィールでテストする

## リソース

- [Behance](https://www.behance.net/)
- [Adobe Behance 利用規約](https://www.behance.net/terms)
- [Idiomark ドキュメント](/)

## 関連アダプター

- `@idiomark/adapter-dribbble` - 類似のクリエイティブプラットフォーム
- `@idiomark/adapter-github` - 開発者ポートフォリオ向け
- `@idiomark/adapter-linkedin` - ビジネスプロフィール向け
