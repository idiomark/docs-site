# Idiomark - アーキテクチャドキュメント

Idiomark のシステムアーキテクチャ、データフロー、設計決定を深掘りします。

---

## 目次

1. [システムアーキテクチャ](#system-architecture)
2. [コンポーネント設計](#component-design)
3. [データフロー](#data-flows)
4. [セキュリティモデル](#security-model)
5. [スケーラビリティの考慮点](#scalability-considerations)
6. [設計決定](#design-decisions)

---

## データフロー概要

Idiomark はユーザーデータを構造化されたパイプラインで処理し、さまざまなプラットフォームの生コンテンツを AI で使えるパーソナリティプロファイルへと変換します。

```mermaid
---
title: Idiomark Data Flow
---
flowchart LR
    subgraph Sources["Data Sources"]
        direction TB
        A1["Twitter/X"]
        A2["GitHub"]
        A3["Reddit"]
        A4["Discord"]
        A5["Bluesky"]
    end

    subgraph Adapters["Platform Adapters"]
        direction TB
        B1["Twitter Adapter"]
        B2["GitHub Adapter"]
        B3["Reddit Adapter"]
        B4["Discord Adapter"]
        B5["Bluesky Adapter"]
    end

    subgraph Core["Idiomark Core"]
        direction TB
        C1["Extractor"]
        C2["Analyzer"]
        C3["Generator"]
    end

    subgraph Output["Output"]
        direction TB
        D1["Idiomark File"]
        E1["Inference Engine"]
        F1["AI Response"]
    end

    A1 --> B1
    A2 --> B2
    A3 --> B3
    A4 --> B4
    A5 --> B5

    B1 & B2 & B3 & B4 & B5 --> C1

    C1 --> C2
    C2 --> C3
    C3 --> D1

    D1 --> E1
    E1 --> F1

    style Sources fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    style Adapters fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Core fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style Output fill:#fce4ec,stroke:#880e4f,stroke-width:2px
```

### 主要ステージ

| ステージ | 説明 |
|-------|-------------|
| **データソース** | ソーシャルプラットフォーム、コードリポジトリ、フォーラム、メッセージアプリからのユーザーコンテンツ |
| **アダプター** | データを共通フォーマットに正規化するプラットフォーム固有のコネクタ |
| **Extractor** | 生コンテンツを処理し、関連するパーソナリティシグナルを抽出 |
| **Analyzer** | NLP 分析、パターン検出、特性の識別を実行 |
| **Generator** | 検証済みパーソナリティプロファイルを備えた構造化 Idiomark ファイルを作成 |
| **推論エンジン** | Idiomark ファイルを読み込み、コンテキストを考慮した AI 応答を生成 |

---

## システムアーキテクチャ {#system-architecture}

### ハイレベルな概要

```
┌─────────────────────────────────────────────────────────────────────────┐
│                              Applications                                │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Web App    │  │   iOS App    │  │ Android App  │  │    CLI       │  │
│  │   (Next.js)  │  │   (Swift)    │  │  (Kotlin)    │  │   (Node.js)  │  │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘  │
└─────────┼─────────────────┼─────────────────┼─────────────────┼────────────┘
          │                 │                 │                 │
          └─────────────────┴─────────────────┴─────────────────┘
                                    │
          ┌───────────────────────────────────────────────────┐
          │              Idiomark Layer (Monorepo)        │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │  Core   │  │Storage  │  │  Sync   │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │Adapters │  │Identity │  │  Teams  │  │ ... │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐  │
          │  │ Mobile  │  │Version  │  │ Browser │  │ ... │  │
          │  │  SDKs   │  │ History │  │Extension│  │     │  │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘  │
          └──────────────────────────┬────────────────────────────┘
                                     │
          ┌──────────────────────────┴────────────────────────────┐
          │                   External Services                     │
          │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────┐   │
          │  │   AWS   │  │Cloudflare│  │  OpenAI  │  │ ... │   │
          │  │   S3    │  │    R2    │  │  Anthropic│ │     │   │
          │  └─────────┘  └─────────┘  └─────────┘  └─────┘   │
          └──────────────────────────────────────────────────────┘
```

### パッケージの依存関係

```
@idiomark/core
  └── (no internal dependencies)

@idiomark/adapters
  └── @idiomark/core

@idiomark/storage
  ├── @idiomark/core
  ├── @aws-sdk/client-s3
  └── @cloudflare/workers-types

@idiomark/sync
  ├── @idiomark/storage
  └── ws (WebSocket)

@idiomark/identity
  └── @idiomark/core
  ├── tweetnacl (crypto)
  ├── @noble/curves (crypto)
  └── uuid

@idiomark/teams
  ├── @idiomark/core
  ├── @idiomark/storage
  └── zod (validation)

@idiomark/mobile-sdk-ios
  ├── @idiomark/storage
  ├── @idiomark/sync
  └── @idiomark/inference

@idiomark/mobile-sdk-android
  ├── @idiomark/storage
  ├── @idiomark/sync
  ├── @idiomark/inference
  └── okhttp3 (networking)
```

---

## コンポーネント設計 {#component-design}

### 1. Core（@idiomark/core）

**目的**: Idiomark ファイルの抽出、検証、生成。

**主要クラス**:

```typescript
IdiomarkExtractor     // Extract personality from content
IdiomarkGenerator     // Generate Idiomark file from personality
IdiomarkValidator     // Validate Idiomark file structure
IdiomarkReader        // Consume personality for inference
```

**設計原則**:
- データ変換には純粋な関数型プログラミング
- イミュータブルなデータ構造
- ランタイム検証には Zod
- 拡張性のためのアダプターパターン

### 2. Storage（@idiomark/storage）

**目的**: キャッシュと暗号化を備えたマルチプロバイダーのクラウドストレージ。

**アーキテクチャ**:

```
┌──────────────────────────────────────────────┐
│              IdiomarkStorage (Manager)             │
│  ┌─────────────────────────────────────────┐  │
│  │     AbstractStorageAdapter (Base)      │  │
│  │  - Event emission                       │  │
│  │  - Retry logic with exponential backoff  │  │
│  │  - In-memory caching with TTL            │  │
│  │  - Rate limiting                         │  │
│  └─────────────────────────────────────────┘  │
│                     │                        │
│  ┌──────────────┐   ┌──────────────┐        │
│  │ S3Adapter    │   │ R2Adapter    │   ...   │
│  └──────────────┘   └──────────────┘        │
└──────────────────────────────────────────────┘
```

**デザインパターン**:
- **アダプターパターン**: プロバイダー固有の実装を持つ抽象基底クラス
- **ストラテジーパターン**: 異なるストレージ戦略（キャッシュファースト、ライトスルー）
- **オブザーバーパターン**: ライフサイクルフックのためのイベント発火

### 3. Sync（@idiomark/sync）

**目的**: リアルタイムの WebSocket ベース同期。

**アーキテクチャ**:

```
┌─────────────────────────────────────────────────────┐
│                    Sync Server                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Server (ws library)          │  │
│  │  - Connection manager                        │  │
│  │  - JWT authentication                        │  │
│  │  - Broadcast engine                           │  │
│  │  - Heartbeat monitor                         │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐                │
│  │ Channel:     │  │ Channel:     │                │
│  │ idiomark:{fileId}  │  │ user:{userId} │                │
│  └──────────────┘  └──────────────┘                │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│                    Sync Client                        │
│  ┌──────────────────────────────────────────────┐  │
│  │     WebSocket Client                         │  │
│  │  - Auto-reconnection                          │  │
│  │  - Offline event queue                       │  │
│  │  - Message routing                            │  │
│  │  - Subscription management                   │  │
│  └──────────────────────────────────────────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │        Offline Queue                         │   │
│  │  - Stores events when disconnected          │   │
│  │  - Flushes on reconnect                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**デザインパターン**:
- **パブリッシャー・サブスクライバー**: チャネルベースのメッセージング
- **コマンドパターン**: メッセージ型にカプセル化されたアクション
- **ステートパターン**: 接続状態の管理

### 4. Identity（@idiomark/identity）

**目的**: ZK 証明によるプライバシー保護型のアイデンティティ検証。

**アーキテクチャ**:

```
┌─────────────────────────────────────────────────────┐
│                 Identity Verification                 │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │   Crypto     │  │    Claims   │  │Verifier │  │
│  │  - Keys      │  │  - Issue     │  │- Verify │  │
│  │  - Sign      │  │  - Revoke    │  │- Score  │  │
│  │  - DID       │  │  - Validate  │  │         │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │     Zero-Knowledge Proof System             │   │
│  │  - Ownership proofs                         │   │
│  │  - Timestamp proofs                         │   │
│  │  - Authorship proofs                         │   │
│  │  - Membership proofs                        │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**デザインパターン**:
- **ビルダーパターン**: 流れるようなクレーム構築
- **ストラテジーパターン**: 異なる証明タイプ
- **ファクトリーパターン**: 鍵とクレームの生成

### 5. Teams（@idiomark/teams）

**目的**: RBAC を備えたチームコラボレーション。

**アーキテクチャ**:

```
┌─────────────────────────────────────────────────────┐
│                   Team Collaboration                   │
│                                                       │
│  ┌──────────────┐  ┌──────────────┐  ┌─────────┐  │
│  │ TeamManager  │  │MemberManager │  │Resource │  │
│  │ - CRUD       │  │ - Add/Remove  │  │Manager │  │
│  │ - Stats      │  │ - Roles      │  │- Share  │  │
│  └──────────────┘  └──────────────┘  └─────────┘  │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Permission Checker (RBAC)           │   │
│  │  - Role-based access control                │   │
│  │  - Resource ownership checks                │   │
│  │  - Permission conditions                    │   │
│  └─────────────────────────────────────────────┘   │
│                                                       │
│  ┌─────────────────────────────────────────────┐   │
│  │         Invitation Manager                   │   │
│  │  - Token-based invites                     │   │
│  │  - Email delivery                          │   │
│  │  - Expiration handling                      │   │
│  └─────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────┘
```

**デザインパターン**:
- **ACL パターン**: ロール継承を備えたアクセス制御リスト
- **Specification パターン**: 権限の条件
- **リポジトリパターン**: データアクセスの抽象化

### 6. モバイル SDK

#### iOS SDK

```
┌─────────────────────────────────────────────┐
│              IdiomarkSDK (Swift)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - @Published properties                │  │
│  │  - ObservableObject protocol           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │ Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Swift Concurrency               │  │
│  │  - async/await                         │  │
│  │  - Actor pattern                        │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

#### Android SDK

```
┌─────────────────────────────────────────────┐
│             IdiomarkSDK (Kotlin)                    │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         State Management               │  │
│  │  - StateFlow                            │  │
│  │  - Coroutines                           │  │
│  └─────────────────────────────────────────┘  │
│                                               │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  │
│  │Storage  │  │  Sync    │  │Inference │  │
│  │  Client  │  │  Client  │  │  Client  │  │
│  └──────────┘  └──────────┘  └──────────┘  │
│                                               │
│  ┌─────────────────────────────────────────┐  │
│  │         Android Architecture           │  │
│  │  - Singleton object                    │  │
│  │  - Lazy initialization                  │  │
│  │  - OkHttp networking                   │  │
│  └─────────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## データフロー {#data-flows}

### フロー 1: パーソナリティ抽出

```
User Content (Tweets, Posts, Code)
        ↓
┌─────────────────────────────────────────────────┐
│              Platform Adapters                  │
│  - TwitterAdapter                            │
│  - GitHubAdapter                             │
│  - RedditAdapter                             │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│               IdiomarkAnalyzer                     │
│  - NLP processing                            │
│  - Pattern extraction                        │
│  - Domain detection                          │
│  - Value analysis                            │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkGenerator                     │
│  - Structure validation                      │
│  - File creation                            │
│  - Signature generation                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌─────┴─────┐
        │ Idiomark File │
        └─────────┘
```

### フロー 2: クラウドストレージ

```
┌─────────────────────────────────────────────────┐
│               Application                      │
│  - Web, iOS, Android, CLI                     │
└──────────────┬────────────────────────────────┘
               │
               ↓
┌─────────────────────────────────────────────────┐
│              IdiomarkStorage                        │
│  - Encryption (AES-256-GCM)                   │
│  - Compression                               │
│  - ETag calculation                          │
└──────────────┬────────────────────────────────┘
               │
               ↓
        ┌───────┴────────┐
        │ Storage Adapter │
        │  (S3, R2, FS)  │
        └────────────────┘
               │
               ↓
        ┌─────────────────┐
        │  Cloud Storage   │
        │  (S3, R2, etc.) │
        └─────────────────┘
```

### フロー 3: リアルタイム同期

```
┌──────────────────────┐         ┌──────────────────────┐
│    Client A          │         │    Client B          │
│  ┌────────────────┐  │         │  ┌────────────────┐  │
│  │  Local Storage │  │         │  │  Local Storage │  │
│  └───────┬────────┘  │         │  └───────┬────────┘  │
└────────┼───────────┘         └────────┼───────────┘
         │                             │
         └──────────┬──────────────────┘
                    │ WebSocket
                    ↓
         ┌──────────────────────┐
         │   Sync Server        │
         │  - Broadcast engine  │
         │  - Presence tracker │
         └──────────────────────┘
```

### フロー 4: アイデンティティ検証

```
┌──────────────────────┐
│      User            │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Generate Keys       │
│  - ed25519 keypair  │
│  - DID generation   │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Issue Claim         │
│  - Platform link     │
│  - ZK proof         │
│  - Signature        │
└──────────┬───────────┘
           │
           ↓
┌──────────────────────┐
│  Verify Claim        │
│  - Proof validation │
│  - Signature check  │
│  - Trust scoring    │
└──────────────────────┘
```

---

## セキュリティモデル {#security-model}

### 暗号化戦略

1. **クライアントサイド暗号化**
   - アップロード前にファイルを暗号化
   - AES-256-GCM 暗号化
   - 鍵は安全に保存（Keychain/Keystore）

2. **ゼロ知識証明**
   - プライベートデータを明かさずに所有を証明
   - コンパクトな証明のための zk-SNARKs
   - オンチェーンの検証コントラクト

3. **認証**
   - JWT ベースの API 認証
   - トークンのローテーションとリフレッシュ
   - 多要素認証のサポート

### データプライバシー {#data-privacy}

| データ型 | ストレージ | 暗号化 | アクセス |
|-----------|---------|------------|--------|
| Idiomark ファイル | 保存時に暗号化 | AES-256-GCM | 所有者 + 共有ユーザー |
| アイデンティティ鍵 | 暗号化 | ハードウェアバックアップ | 所有者のみ |
| 同期トークン | 一時的 | 通信中は TLS | 認証済みユーザー |
| 監査ログ | 暗号化 | AES-256 | チーム管理者 |

---

## スケーラビリティの考慮点 {#scalability-considerations}

### ストレージのスケーリング

- **S3/R2**: 無限の水平スケーリング向けに設計
- **CDN キャッシュ**: 公開ファイルはエッジでキャッシュ
- **ETag キャッシュ**: 不要な転送を削減
- **ページネーション**: すべての一覧操作がページネーションに対応

### 同期のスケーリング

- **コネクションプーリング**: WebSocket サーバーは水平スケール可能
- **チャネルシャーディング**: チャネルのサブセットへのブロードキャスト
- **メッセージキュー**: 信頼性のためのオフラインキュー
- **ハートビート**: ping-pong による keep-alive

### API レートリミット

| ティア | リクエスト/分 | 同時実行 | バースト |
|------|-------------|-----------|-------|
| Free | 60 | 5 | 10 |
| Pro | 600 | 50 | 100 |
| Enterprise | 6000 | 500 | 1000 |

---

## 設計決定 {#design-decisions}

### なぜモノレポなのか？

- **型の共有**: すべてのパッケージで一貫したモデル
- **統合されたテスト**: パッケージ横断の統合テスト
- **リリースの簡素化**: すべてのパッケージをまとめてバージョン管理
- **コード共有**: 共通ユーティリティを一箇所に

### なぜ TypeScript なのか？

- **型安全性**: コンパイル時にエラーを検出
- **優れた IDE サポート**: オートコンプリート、リファクタリング
- **導入の容易さ**: ほとんどの開発者に馴染みがある
- **クロスプラットフォーム**: Node.js、ブラウザ、モバイルで動作

### なぜパッケージを分けるのか？

- **ツリーシェイキング**: 必要なものだけをインポート
- **独立したリリース**: パッケージごとに別々にバージョン管理
- **明確な境界**: 各パッケージは単一の責務を持つ
- **柔軟性**: 必要に応じて組み合わせ可能

### なぜモバイル SDK なのか？

- **ネイティブパフォーマンス**: WebView より優れる
- **オフライン対応**: ローカルキャッシュと同期
- **プッシュ通知**: リアルタイム更新
- **プラットフォーム機能**: ネイティブ UI コンポーネント

---

## パフォーマンス最適化 {#performance-optimization}

### 抽出の最適化

- **チャンク化**: 大きなコンテンツをチャンクに分割
- **並列処理**: 複数のソースを同時に処理
- **キャッシュ**: 過去の抽出結果を再利用
- **差分更新**: 変更されたコンテンツのみ更新

### ストレージの最適化

- **圧縮**: アップロード前に Gzip 圧縮
- **バッチ操作**: 複数の操作を結合
- **遅延ロード**: 必要なものだけを読み込む
- **インデックス**: ID、タグ、メタデータによる高速ルックアップ

### 同期の最適化

- **差分同期**: 変更されたデータのみ同期
- **圧縮**: WebSocket メッセージの圧縮
- **コネクションプーリング**: 接続の再利用
- **スマート再接続**: 指数バックオフ

---

**アーキテクチャドキュメント終わり**
