# Idiomark - 運用ランブック

> **最終更新**: 2026-02-11
> **管理者**: オペレーションチーム
> **オンコール**: @idiomark-on-call

:::note ツールは計画中

このページで説明する `idiomark-ops` 運用 CLI は**計画中であり、未リリースです**。以下のコマンドは目標となるインターフェースを記述したものです。

:::


## 目次

1. [概要](#overview)
2. [アラートとモニタリング](#alerting--monitoring)
3. [インシデント対応](#incident-response)
4. [よくある運用](#common-operations)
5. [デプロイ](#deployment)
6. [スケーリング手順](#scaling-procedures)
7. [バックアップと復旧](#backup--recovery)
8. [セキュリティインシデント](#security-incidents)

---

## 概要 {#overview}

このランブックには、Idiomark インフラの運用手順をまとめています。本番インシデントに対応するオンコールエンジニア向けに設計されています。

### インフラコンポーネント

| コンポーネント | 目的 | 担当 |
|------------|-----------|--------|
| **Web API** | 抽出と解析のエンドポイント | バックエンドチーム |
| **ワーカープール** | 非同期ジョブ処理 | プラットフォームチーム |
| **キャッシュ層** | Redis キャッシュ | データチーム |
| **データベース** | メタデータの保存 | データチーム |
| **CDN** | 静的アセットの配信 | インフラチーム |
| **モニタリング** | メトリクスとアラート | SRE チーム |

### 環境

| 環境 | URL | 目的 |
|-------------|------|---------|
| **本番環境** | api.idiomark.org | 実トラフィック |
| **ステージング** | staging-api.idiomark.org | 本番前テスト |
| **開発環境** | dev.idiomark.org | 機能開発 |

### サービスステータス

- **ステータスページ**: https://status.idiomark.org
- **インシデントダッシュボード**: https://grafana.idiomark.org/d/incidents
- **エラーバジェット**: https://grafana.idiomark.org/d/error-budget

---

## アラートとモニタリング {#alerting--monitoring}

### アラートチャンネル

| チャンネル | 目的 | エスカレーション |
|----------|---------|-------------|
| `#idiomark-alerts-critical` | P0 インシデント | 即時(5 分) |
| `#idiomark-alerts-high` | P1 インシデント | 15 分 |
| `#idiomark-alerts-info` | P2 以上のインシデント | 1 時間 |
| `on-call@idiomark.org` | メール / SMS | 重大時のみ |

### アラートの重要度レベル

| 重要度 | 対応時間 | 例 |
|----------|---------------|----------|
| **P0 - 重大** | 5 分 | サービス全体の停止 |
| **P1 - 高** | 15 分 | 顕著な性能劣化 |
| **P2 - 中** | 1 時間 | 部分的な性能劣化 |
| **P3 - 低** | 翌営業日 | 軽微な問題 |

### 主要なメトリクス

#### SLO インジケーター

| メトリクス | SLO | アラートしきい値 |
|--------|------|----------------|
| **API 可用性** | 99.9% | < 99.5% (P1) |
| **API レイテンシ (p95)** | < 500ms | > 1000ms (P1) |
| **API レイテンシ (p99)** | < 1000ms | > 2000ms (P2) |
| **エラー率** | < 0.1% | > 0.5% (P1) |
| **ワーカーキューの深さ** | < 1000 | > 5000 (P2) |

#### ビジネスメトリクス

| メトリクス | 目標 | アラートしきい値 |
|--------|---------|----------------|
| **抽出成功率** | > 95% | < 90% (P2) |
| **解析精度** | > 0.8 の信頼度 | < 0.7 平均 (P2) |
| **アダプターの健全性** | 100% | いずれかのアダプターが不健全 (P2) |

### ダッシュボード

1. **メインダッシュボード**: https://grafana.idiomark.org/d/main
   - リクエストレート、レイテンシ、エラー
   - アダプターの健全性
   - キューの深さ

2. **LLM 使用状況**: https://grafana.idiomark.org/d/llm
   - トークン消費量
   - コスト追跡
   - プロバイダーの健全性

3. **キャッシュパフォーマンス**: https://grafana.idiomark.org/d/cache
   - ヒット率
   - メモリ使用量
   - 退避率

---

## インシデント対応 {#incident-response}

### インシデントのライフサイクル

```
Detection → Triage → Response → Resolution → Post-Mortem
```

### ステップ 1: 検知と受領

**いつ**: PagerDuty / Slack アラートが発報したとき

**アクション**:
1. Slack でアラートを受領
2. インシデントチャンネルに参加: `#idiomark-incident-{timestamp}`
3. 影響に基づいて重要度レベルを設定
4. インシデントチケットを作成: https://idiomark.org/incidents/new

**重要度の評価**:

| 基準 | 重要度 |
|----------|-----------|
| サービス全体の停止、全ユーザーが影響 | P0 |
| 重大な劣化、ほとんどのユーザーが影響 | P1 |
| 部分的な劣化、一部のユーザーが影響 | P2 |
| 軽微な問題、回避策あり | P3 |

### ステップ 2: トリアージ

**目標**: 範囲と影響を把握する

**チェックリスト**:
- [ ] アラートが誤検知でないことを確認
- [ ] 影響を受けるユーザーを特定(全員 / 一部)
- [ ] ステータスページで最近の変更を確認
- [ ] エラー率スパイクとの相関を確認
- [ ] 最近のデプロイを確認

**コマンド**:

```bash
# 最近のデプロイを確認
idiomark-ops deployments recent

# エラーログを確認
idiomark-ops logs --since 1h --level error

# サービスの健全性を確認
idiomark-ops health --all

# ベースラインと比較
idiomark-ops metrics compare --baseline 24h-ago
```

### ステップ 3: 対応

**目標**: サービスを復旧させるか回避策を実装する

**決定ツリー**:

```
問題は最近のものか(1 時間以内)?
├─ Yes: 最後のデプロイをロールバックできるか?
│   ├─ Yes: ロールバック → 検証 → 記録
│   └─ No: 調査を継続
└─ No: 調査を継続

特定のコンポーネントが故障しているか?
├─ Yes: そのコンポーネントを再起動できるか?
│   ├─ Yes: 再起動 → 監視 → 記録
│   └─ No: コンポーネント固有のランブックを確認
└─ No: 依存関係の健全性を確認

問題は外部依存関係に関連しているか?
├─ Yes: プロバイダーのステータスページを確認
│   ├─ プロバイダー停止: 待機 / フォールバックを有効化
│   └─ プロバイダー劣化: キャッシュを有効化
└─ No: 詳細な調査が必要
```

**よくある軽減策**:

```bash
# デプロイをロールバック
idiomark-ops deployments rollback <version>

# サービスを再起動
idiomark-ops services restart --service api

# メンテナンスモードを有効化
idiomark-ops maintenance enable --reason "Investigating issues"

# ワーカーをスケールアップ
idiomark-ops workers scale --replicas 10

# キャッシュをクリア(キャッシュ破損が疑われる場合)
idiomark-ops cache flush --all
```

### ステップ 4: 解決

**目標**: サービスが復旧したことを確認する

**検証チェックリスト**:
- [ ] 主要なメトリクスが正常値に回復
- [ ] エラー率がしきい値以下
- [ ] アクティブなアラートの発報なし
- [ ] サンプルリクエストが成功
- [ ] 内部スモークテストが合格

**コマンド**:

```bash
# スモークテストを実行
idiomark-ops test smoke

# ヘルスエンドポイントを検証
curl https://api.idiomark.org/health

# 最近のログでエラーを確認
idiomark-ops logs --since 5m --level error
```

### ステップ 5: インシデント後

**目標**: 学び、再発を防ぐ

**アクション**:
1. インシデントチケットにタイムラインを記録
2. ポストモーテムドキュメントのドラフトを作成
3. ポストモーテムミーティングを予定(P0/P1 の場合)
4. フォローアップタスクを作成
5. 新しい手順が判明したらランブックを更新

**ポストモーテムテンプレート**:

```markdown
# Post-Mortem: {Incident Title}

**Date**: YYYY-MM-DD
**Severity**: P0 / P1 / P2 / P3
**Duration**: X hours
**Incident ID**: INC-{number}

## Summary

[2-3 sentence summary of what happened and impact]

## Timeline

| Time (UTC) | Event |
|-------------|--------|
| 14:23 | Alert fired |
| 14:25 | Incident declared |
| ... | ... |

## Root Cause

[What caused the incident? Use 5 Whys if needed]

## Resolution

[How was it fixed?]

## Impact

- **Users Affected**: {number or percentage}
- **Duration**: {time}
- **Error Budget Consumed**: {percentage}

## Follow-up Actions

| Action | Owner | Due Date |
|--------|--------|----------|
| ... | ... | ... |
```

---

## よくある運用 {#common-operations}

### ヘルスチェック

#### すべてのサービスを確認

```bash
idiomark-ops health check --all

# 出力例:
# ✓ API: healthy (latency: 45ms)
# ✓ Workers: healthy (12/12 replicas)
# ✓ Cache: healthy (hit rate: 87%)
# ✓ Database: healthy (connections: 45/100)
# ⚠ GitHub Adapter: rate limited (resets in 5m)
```

#### 特定のサービスを確認

```bash
idiomark-ops health check --service api
idiomark-ops health check --service workers
idiomark-ops health check --adapter github
```

### ログへのアクセス

#### 最近のログ

```bash
# 最後の 100 行
idiomark-ops logs tail

# レベルでフィルタ
idiomark-ops logs tail --level error

# サービスでフィルタ
idiomark-ops logs tail --service api

# 特定の時刻以降
idiomark-ops logs tail --since 1h
```

#### ログ検索

```bash
# エラーを検索
idiomark-ops logs search "ERROR"

# コンテキスト付きで検索
idiomark-ops logs search "timeout" --context 5

# 期間を指定して検索
idiomark-ops logs search "failed" --from "2025-02-11T10:00:00Z" --to "2025-02-11T12:00:00Z"
```

### メトリクスへのアクセス

#### 現在のメトリクス

```bash
# API メトリクス
idiomark-ops metrics api

# 出力:
# Requests/sec: 145
# p50 Latency: 45ms
# p95 Latency: 234ms
# p99 Latency: 567ms
# Error Rate: 0.05%

# ワーカーメトリクス
idiomark-ops metrics workers

# 出力:
# Queue Depth: 234
# Processing Rate: 45/sec
# Avg Job Duration: 12.3s
```

#### 履歴メトリクス

```bash
# ベースラインと比較
idiomark-ops metrics compare --baseline yesterday

# カスタム期間
idiomark-ops metrics query "rate(requests[5m])" --from 1h ago

# 上位のエラー
idiomark-ops metrics errors --top 10
```

### キャッシュ操作

#### キャッシュ統計の表示

```bash
idiomark-ops cache stats

# 出力:
# Memory: 1.2GB / 4GB (30%)
# Hit Rate: 87.3%
# Keys: 1,234,567
# Evictions: 456
```

#### キャッシュのフラッシュ

```bash
# すべてのキャッシュをフラッシュ
idiomark-ops cache flush --all

# 特定のパターンをフラッシュ
idiomark-ops cache flush --pattern "github:*"

# 期限切れのみフラッシュ
idiomark-ops cache flush --expired
```

#### キャッシュのウォームアップ

```bash
# よくあるクエリを事前読み込み
idiomark-ops cache warm --sources github,twitter --samples 100
```

### アダプター操作

#### アダプターの健全性を確認

```bash
idiomark-ops adapters health

# 出力:
# github: ✓ healthy (rate limit: 4873/5000)
# twitter: ✓ healthy (rate limit: 87/100)
# reddit: ⚠ degraded (high latency: 2.3s)
```

#### アダプターのテスト

```bash
idiomark-ops adapters test github --auth token=xxx

# 出力:
# ✓ Authentication: passed
# ✓ Fetch content: passed (234 items)
# ✓ Normalize: passed
# Performance: OK (avg: 234ms)
```

#### アダプターの無効化/有効化

```bash
# アダプターをグローバルに無効化
idiomark-ops adapters disable github --reason "Rate limit issues"

# アダプターを有効化
idiomark-ops adapters enable github

# 無効化されたアダプターを表示
idiomark-ops adapters list --disabled
```

---

## デプロイ {#deployment}

### デプロイプロセス

#### デプロイ前チェックリスト

- [ ] CI ですべてのテストが合格
- [ ] コードのレビューと承認済み
- [ ] 変更履歴の更新済み
- [ ] アクティブな P0/P1 インシデントなし
- [ ] ステージングデプロイの検証済み
- [ ] ロールバック計画の文書化済み

#### デプロイコマンド

```bash
# ステージングへデプロイ
idiomark-ops deploy --env staging --version 1.2.3

# ステージングを検証
idiomark-ops test smoke --env staging

# 本番環境へデプロイ
idiomark-ops deploy --env production --version 1.2.3

# デプロイを監視
idiomark-ops deployments status --env production
```

#### デプロイの検証

```bash
# バージョンを確認
curl https://api.idiomark.org/version

# スモークテストを実行
idiomark-ops test smoke --env production

# エラー率を確認
idiomark-ops metrics errors --since 5m

# 問題があればロールバック
idiomark-ops deployments rollback --env production
```

### デプロイ戦略

#### ローリングデプロイ(デフォルト)

```bash
idiomark-ops deploy --strategy rolling --replicas 10
```

**プロセス**: 2 レプリカずつ置き換え、健全性を確認しながら継続。

**所要時間**: 10 レプリカで約 5 分

**ロールバック**: 2 分

#### ブルーグリーンデプロイ

```bash
idiomark-ops deploy --strategy blue-green
```

**プロセス**: 新しいインフラにデプロイし、検証して、トラフィックを切り替える。

**所要時間**: 約 10 分

**ロールバック**: 即時(トラフィックの切り替え)

#### カナリアデプロイ

```bash
idiomark-ops deploy --strategy canary --percentage 10
```

**プロセス**: トラフィックの 10% にデプロイし、監視しながら徐々に増やす。

**所要時間**: 約 30 分(監視込み)

**ロールバック**: 即時(割合の調整)

---

## スケーリング手順 {#scaling-procedures}

### 水平スケーリング

#### API サーバーのスケーリング

```bash
# 特定のレプリカ数にスケール
idiomark-ops scale api --replicas 20

# CPU ベースのオートスケール
idiomark-ops scale api --auto --min 5 --max 50 --target-cpu 70
```

#### ワーカーのスケーリング

```bash
# ワーカープールをスケール
idiomark-ops scale workers --replicas 50

# キューの深さに基づいてスケール
idiomark-ops scale workers --auto --queue-threshold 1000
```

### 垂直スケーリング

```bash
# インスタンスタイプをアップグレード
idiomark-ops instances upgrade --service api --type m5.2xlarge

# 変更を適用
idiomark-ops instances apply --rolling
```

### データベースのスケーリング

#### リードレプリカ

```bash
# リードレプリカを追加
idiomark-ops database add-replica --region us-west-2

# レプリカをプライマリに昇格
idiomark-ops database promote --replica replica-2
```

#### コネクションプーリング

```bash
# 接続上限を更新
idiomark-ops database config --max-connections 500 --pool-size 100
```

### キャッシュのスケーリング

```bash
# Redis クラスタをスケール
idiomark-ops cache scale --cluster-mode replication --shards 8

# Redis ノードを追加
idiomark-ops cache add-node --region eu-west-1
```

---

## バックアップと復旧 {#backup--recovery}

### バックアップスケジュール

| データの種類 | 頻度 | 保持期間 |
|------------|------------|------------|
| **データベース** | 毎時 | 30 日 |
| **キャッシュ** | 毎日 | 7 日 |
| **ログ** | 継続的 | 90 日 |
| **Idiomark ファイル** | オンデマンド | 永久(ユーザー所有) |

### バックアップ操作

#### バックアップの作成

```bash
# データベースのバックアップ
idiomark-ops backup database --name "pre-deploy-$(date +%Y%m%d)"

# キャッシュのバックアップ
idiomark-ops backup cache

# 設定のバックアップ
idiomark-ops backup config --include-secrets
```

#### バックアップの一覧表示

```bash
idiomark-ops backup list

# 出力:
# ID: backup-20250211-001 | Type: database | Size: 2.3GB | Date: 2025-02-11 10:00:00
# ID: backup-20250211-002 | Type: cache | Size: 1.1GB | Date: 2025-02-11 11:00:00
```

### 復旧手順

#### データベースの復旧

```bash
# 利用可能なバックアップを一覧表示
idiomark-ops backup list --type database

# 特定のバックアップを復元
idiomark-ops backup restore backup-20250211-001 --env staging

# ポイントインタイムリカバリ
idiomark-ops backup restore --to "2025-02-11T10:30:00Z"
```

#### キャッシュの復旧

```bash
# キャッシュは一時的なもの - フラッシュして再構築
idiomark-ops cache flush --all

# よくあるクエリからキャッシュをウォームアップ
idiomark-ops cache warm --sources github,twitter --samples 1000
```

#### 障害復旧

**シナリオ**: リージョン全体の障害

```bash
# DR リージョンを起動
idiomark-ops dr activate --region eu-west-1

# DR 環境を検証
idiomark-ops health check --region eu-west-1

# DNS を切り替え
idiomark-ops dns switch --region eu-west-1

# 監視
idiomark-ops metrics watch --region eu-west-1
```

---

## セキュリティインシデント {#security-incidents}

### インシデントの分類

| タイプ | 対応時間 | エスカレーション |
|------|---------------|-------------|
| **データ流出** | 即時 | 経営陣、法務 |
| **不正アクセス** | 15 分 | セキュリティチームリード |
| **DDoS 攻撃** | 5 分 | CTO、インフラリード |
| **脆弱性の開示** | 24 時間 | セキュリティチーム |

### セキュリティ対応手順

#### 進行中の攻撃

```bash
# インシデントモードを有効化
idiomark-ops security incident-mode enable --reason "Active attack detected"

# 悪意のある IP をブロック
idiomark-ops firewall block --ip 192.168.1.100 --reason "Attack source"

# レート制限を有効化
idiomark-ops security rate-limit --threshold 10/minute

# CAPTCHA を有効化
idiomark-ops security captcha enable

# DDoS 耐性のためスケール
idiomark-ops scale api --replicas 100
```

#### データ流出への対応

1. **封じ込め**(0〜30 分)
   - 影響を受けるシステムを特定
   - 影響を受けるシステムを分離
   - 証拠を保全

2. **調査**(30 分〜24 時間)
   - 流出の範囲を特定
   - 影響を受けたデータを特定
   - 影響を評価

3. **通知**(24〜72 時間)
   - 法務レビュー
   - ユーザーへの通知
   - 規制への届出(必要な場合)

4. **是正**(1〜7 日)
   - 脆弱性のパッチ適用
   - モニタリングの強化
   - ポリシーの更新

### セキュリティ監査

```bash
# セキュリティスキャンを実行
idiomark-ops security scan --type vulnerability

# コード内のシークレットを確認
idiomark-ops security scan --type secrets

# コンプライアンスチェック
idiomark-ops security compliance --standard SOC2
```

---

## ランブックのメンテナンス

### 更新のタイミング

このランブックを更新するタイミング:
- 重大なインシデントの後
- 新しい手順が追加されたとき
- アーキテクチャが変わったとき
- 四半期レビュー

### 更新プロセス:

1. ブランチを作成: `runbook/update-{date}`
2. 該当セクションを編集
3. `runbook` ラベル付きで PR を提出
4. レビューと承認
5. マージとデプロイ

---

## 緊急連絡先

| 役割 | 氏名 | 連絡先 |
|-------|-------|----------|
| **オンコールエンジニア** | [Name] | +1 (555) XXX-XXXX |
| **エンジニアリングリード** | [Name] | +1 (555) XXX-XXXX |
| **CTO** | [Name] | +1 (555) XXX-XXXX |
| **法務** | legal@idiomark.org | legal@idiomark.org |

### 外部連絡先

| サービス | 連絡先 |
|---------|----------|
| **クラウドプロバイダー** | AWS サポート: 1-800-XXX-XXXX |
| **CDN プロバイダー** | Cloudflare: support@cloudflare.com |
| **LLM プロバイダー - Anthropic** | support@anthropic.com |
| **LLM プロバイダー - OpenAI** | support@openai.com |

---

**このランブックについての質問はこちらへ:** info@idiomark.org
