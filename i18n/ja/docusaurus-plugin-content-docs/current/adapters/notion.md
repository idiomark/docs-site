---
title: Notion
sidebar_label: Notion
---

# @idiomark/adapter-notion

Idiomark（Personality Compute Protocol）抽出用の Notion アダプターです。

## 機能

- **ユーザープロフィール**：基本的なユーザー情報
- **ページ**：タイトルとコンテンツを含むすべてのページ
- **データベース**：構造化されたデータコレクション
- **ページコンテンツ**：テキスト、見出し、リスト、Todo、コードブロックを含むページ全体のコンテンツ
- **データベースアイテム**：データベースに保存された項目（ジャーナリング、メモなど）
- **ブロックコンテンツ**：個々のコンテンツブロック（段落、見出し、リスト、コールアウト、引用、コード）

## データタイプ

| データタイプ | 説明 | パーソナリティの洞察 |
|-----------|-------------|---------------------|
| ページ | タイトルとコンテンツを含むドキュメント | 整理スタイル、関心のあるトピック |
| ページコンテンツ | ページ全体のテキストと構造 | 文体、表現パターン |
| データベース | 構造化されたデータコレクション | 整理の好み |
| データベースアイテム | 個々のデータベースエントリ | ジャーナリング習慣、メモのスタイル |
| ブロック | コンテンツブロック（テキスト、リスト、Todo） | コミュニケーションスタイル、タスク管理 |

## 認証

このアダプターは Notion API との OAuth2 認証を使用します。

```typescript
import { NotionAdapter } from '@idiomark/adapter-notion'

const adapter = new NotionAdapter({
  accessToken: 'your-access-token'
})
```

### アクセストークンの取得方法

1. https://www.notion.so/my-integrations でインテグレーションを作成
2. アクセストークン（Internal Integration Token）を取得
3. ページ/データベースをインテグレーションと共有

## 使い方

```typescript
// Authenticate and fetch data
await adapter.authenticate()

// Search for pages
const pages = await adapter.searchPages({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Extract personality-relevant content
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Get raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText()
```

## レート制限

Notion はレート制限を適用しています：
- **リクエスト上限**：毎秒 3 リクエスト

このアダプターは自動リトライ付きのレート制限を実装しています。

## パーソナリティ分析

Notion アダプターは以下に関する洞察を提供します：

- **文体**：言語パターン、語彙、表現
- **整理力**：構造の好み（ページ vs データベース、階層構造）
- **タスク管理**：Todo の活用、チェックボックスのパターン、タスク完了率
- **自己省察**：ジャーナリングの頻度、省察の深さ
- **計画力**：目標設定、プロジェクト計画の習慣
- **創造性**：さまざまなコンテンツタイプの活用、創造的表現
- **ノート術**：情報の整理、ナレッジマネジメントのスタイル
- **関心**：ページやデータベースに現れるトピックとテーマ

## API カバレッジ

| エンドポイント | アクセス | データタイプ |
|----------|--------|-----------|
| `/users/me` | Profile | ユーザープロフィール |
| `/search` | Search | ページとデータベース |
| `/blocks/{id}/children` | Content | ページのコンテンツブロック |
| `/databases/{id}/query` | Database | データベースアイテム |

## 対応コンテンツタイプ

このアダプターは以下からテキストを抽出します：

- **テキストブロック**：段落とプレーンテキスト
- **見出し**：H1、H2、H3 ヘッダー（階層構造）
- **リスト**：箇条書きと番号付きリスト
- **Todo**：チェックボックス項目（タスク管理）
- **引用**：ブロック引用
- **コールアウト**：強調表示されたコールアウトボックス
- **コード**：言語タグ付きコードブロック
- **トグル**：折りたたみ可能なコンテンツセクション
- **区切り線**：ページの区切り

## 制限事項

- インテグレーションと共有されたコンテンツのみにアクセスします
- ページ/データベースへのアクセスはインテグレーションに明示的に許可する必要があります
- インテグレーションと共有されていない非公開ページにはアクセスできません
- 大規模なワークスペースではレート制限のため慎重な利用が必要です
- 複雑にネストされたコンテンツには複数回の API 呼び出しが必要な場合があります

## ライセンス

BUSL 1.1

## リンク

- [Notion API ドキュメント](https://developers.notion.com/)
- [Idiomark ドキュメント](https://docs.idiomark.org)
