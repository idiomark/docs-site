# Idiomark V2 パフォーマンスとベンチマーク

**バージョン**: 1.0.0 | **最終更新**: 2026-02-11 | **ステータス**: アクティブ

---

## エグゼクティブサマリー

このドキュメントでは、Idiomark V2 機能のパフォーマンス期待値、ベンチマーク、最適化戦略を定義します。V2 は心理言語学的解析を追加するため、測定可能な計算オーバーヘッドが発生します。

**基本原則**: V2 はユーザーエクスペリエンスに大きな影響を与えるべきではありません。パフォーマンス予算により、V2 が実用的なままであることを保証します。

---

## パフォーマンス予算

### 抽出のパフォーマンス

| 操作 | V1 ベースライン | V1 + V2 | オーバーヘッド | 予算 |
|------------|---------------|-----------|----------|--------|
| 小規模抽出(500 語) | 約 3 秒 | 約 3.2 秒 | +200ms | < 500ms |
| 中規模抽出(2,000 語) | 約 8 秒 | 約 8.5 秒 | +500ms | < 1 秒 |
| 大規模抽出(10,000 語) | 約 35 秒 | 約 37 秒 | +2 秒 | < 5 秒 |

### メモリ使用量

| 操作 | V1 ベースライン | V1 + V2 | オーバーヘッド | 予算 |
|------------|---------------|-----------|----------|--------|
| 抽出(アイドル時) | 約 50MB | 約 60MB | +10MB | < 50MB |
| 抽出(ピーク時) | 約 150MB | 約 180MB | +30MB | < 100MB |
| リーダー(読み込み後) | 約 5MB | 約 8MB | +3MB | < 10MB |

### プロンプト構築

| 操作 | V1 ベースライン | V1 + V2 | オーバーヘッド | 予算 |
|------------|---------------|-----------|----------|--------|
| プロンプト構築 | < 1ms | < 5ms | +4ms | < 10ms |
| プロンプトサイズ | 約 800 トークン | 約 1200 トークン | +400 トークン | < 500 トークン |

---

## コンポーネントのベンチマーク

### 1. 言語マーカー解析

これはルールベース(LLM なし)なので、非常に高速であるべきです:

```
Test: Analyze 10,000 words for linguistic markers

Target:
  - Duration: < 50ms
  - Memory: < 5MB
  - Accuracy: > 95%

Implementation:
  - Regex-based pattern matching
  - Single-pass text analysis
  - Pre-compiled word lists
```

**ベンチマーク結果(目標)**:

| 入力サイズ | 所要時間 | メモリ | スループット |
|------------|----------|---------|------------|
| 100 語 | < 1ms | < 1MB | > 100k words/sec |
| 1,000 語 | < 5ms | < 2MB | > 200k words/sec |
| 10,000 語 | < 50ms | < 5MB | > 200k words/sec |

### 2. Big Five 抽出(LLM ベース)

```
Test: Extract OCEAN scores from text samples

Target:
  - Small (500 words): < 3s total
  - Medium (2,000 words): < 8s total
  - Large (10,000 words): < 35s total

Breakdown:
  - Text preprocessing: ~5% of time
  - LLM API call: ~90% of time
  - Response parsing: ~5% of time
```

**最適化戦略**:

```typescript
// 1. 大きなテキストのバッチ処理
async function extractBigFiveLargeText(text: string) {
  const chunks = splitIntoChunks(text, 2000)  // 2000 words per chunk

  // 各チャンクを並列に抽出
  const chunkResults = await Promise.all(
    chunks.map(chunk => llmCall(BIG_FIVE_PROMPT, chunk))
  )

  // 結果を集約
  return aggregateBigFiveScores(chunkResults)
}

// 2. 共通パターンのキャッシュ
const bigFiveCache = new LRUCache<string, BigFivePersonality>({
  max: 1000,
  ttl: 1000 * 60 * 60  // 1 hour
})

async function extractBigFiveCached(text: string) {
  const hash = hashText(text)

  if (bigFiveCache.has(hash)) {
    return bigFiveCache.get(hash)
  }

  const result = await extractBigFive(text)
  bigFiveCache.set(hash, result)

  return result
}
```

### 3. コミュニケーションスタイル抽出(LLM ベース)

Big Five と類似していますが、より少ないサンプルで済む場合があります:

```
Target:
  - Small (500 words): < 2s
  - Medium (2,000 words): < 5s
  - Large (10,000 words): < 20s

Optimization:
  - Can be inferred from smaller sample size
  - Cacheable patterns
  - Less context required than Big Five
```

---

## プロンプトサイズの最適化

V2 プロンプトは大きなトークンオーバーヘッドを追加します。最小化のための戦略:

### 1. テンプレートの最適化

**最適化前**:

```
{{ Big Five explanation (200 tokens) }}
{{ Communication Style explanation (150 tokens) }}
{{ Linguistic Markers explanation (150 tokens) }}
{{ Cognitive Patterns explanation (150 tokens) }}
{{ Emotional Patterns explanation (150 tokens) }}
{{ Social Dynamics explanation (150 tokens) }}
Total: ~950 tokens overhead
```

**最適化後**:

```
{{ Condensed V2 framework (200 tokens) }}
{{ Only present dimensions (varies) }}
Total: ~200-500 tokens overhead
```

### 2. 選択的なディメンション読み込み

```typescript
interface PromptOptions {
  includeV2?: boolean
  v2Dimensions?: Array<keyof PersonalityV2>
}

function buildPrompt(
  personality: Personality,
  personalityV2: PersonalityV2 | undefined,
  options: PromptOptions
): string {
  let prompt = buildV1Prompt(personality)

  if (options.includeV2 && personalityV2) {
    const dimensions = options.v2Dimensions || Object.keys(personalityV2)

    for (const dim of dimensions) {
      if (personalityV2[dim]) {
        prompt += buildDimensionPrompt(dim, personalityV2[dim])
      }
    }
  }

  return prompt
}

// 使用例: 重要なディメンションだけを含める
const prompt = buildPrompt(
  personality,
  personality_v2,
  {
    includeV2: true,
    v2Dimensions: ['big_five', 'communication_style']  // 他はスキップ
  }
)
```

### 3. 遅延プロンプト構築

```typescript
class CachedPromptBuilder {
  private cache = new Map<string, string>()

  build(idiomarkFile: IdiomarkFileV2, message: string): string {
    const cacheKey = this.getCacheKey(idiomarkFile)

    // キャッシュされたパーソナリティセクションを再利用
    let personalitySection = this.cache.get(cacheKey)

    if (!personalitySection) {
      personalitySection = this.buildPersonalitySection(idiomarkFile)
      this.cache.set(cacheKey, personalitySection)
    }

    // メッセージ固有の部分だけを再構築
    return `${personalitySection}\n\nUser: ${message}\nResponse:`
  }

  private getCacheKey(file: IdiomarkFileV2): string {
    // personality_v2 構造のハッシュ
    return JSON.stringify(file.personality_v2)
  }
}
```

---

## LLM API の最適化

### プロバイダーの選択

| プロバイダー | 速度 | 品質 | コスト | 推奨 |
|----------|-------|---------|------|----------------|
| Anthropic Claude | 速い | 高 | 中 | **プライマリ** |
| OpenAI GPT-4 | 中 | 高 | 高 | セカンダリ |
| OpenAI GPT-3.5 | 速い | 中 | 低 | テスト用 |
| ローカル Llama | 変動 | 中 | 低 | 実験的 |

### 並列抽出

```typescript
// すべての V2 ディメンションを並列に抽出
async function extractV2Parallel(text: string): Promise<PersonalityV2> {
  const [
    bigFive,
    linguisticMarkers,  // No LLM needed
    communicationStyle,
    cognitivePatterns,
    emotionalPatterns,
    socialDynamics
  ] = await Promise.all([
    extractBigFive(text),
    extractLinguisticMarkers(text),  // 高速、ローカル
    extractCommunicationStyle(text),
    extractCognitivePatterns(text),
    extractEmotionalPatterns(text),
    extractSocialDynamics(text)
  ])

  return {
    big_five: bigFive,
    linguistic_markers: linguisticMarkers,
    communication_style: communicationStyle,
    cognitive_patterns: cognitivePatterns,
    emotional_patterns: emotionalPatterns,
    social_dynamics: socialDynamics
  }
}
```

**高速化**: 並列抽出により、逐次処理と比べて合計時間を約 50% 削減できます。

### 複数ユーザー向けのバッチ処理

```typescript
// 複数の抽出を 1 回の API 呼び出しにまとめる
async function batchExtractBigFive(
  userTexts: Array<{ userId: string, text: string }>
): Promise<Map<string, BigFivePersonality>> {
  const prompt = `
Extract Big Five personality for each user below:

${userTexts.map((u, i) => `
User ${i + 1} (ID: ${u.userId}):
${u.text.substring(0, 500)}...
`).join('\n')}

Output JSON mapping user IDs to OCEAN scores:
{
  "user_id_1": { "openness": 0.5, ... },
  "user_id_2": { "openness": 0.7, ... }
}
  `.trim()

  const response = await llmCall(prompt)

  return new Map(Object.entries(response))
}
```

**メリット**:
- 複数ユーザーを 1 回の API 呼び出しで処理
- バッチ処理によるレイテンシ削減
- ユーザーあたりのコスト低下

---

## モニタリングとアラート

### 追跡すべきメトリクス

```typescript
// packages/core/src/monitoring/performance.ts
export interface PerformanceMetrics {
  extraction: {
    duration_v1: number
    duration_v2: number
    overhead_ms: number
    overhead_percent: number
  }

  prompt: {
    build_duration_ms: number
    v1_token_count: number
    v2_token_count: number
    token_overhead: number
  }

  memory: {
    heap_used_mb: number
    heap_total_mb: number
    external_mb: number
  }

  api: {
    llm_calls_count: number
    llm_duration_total_ms: number
    llm_duration_avg_ms: number
    cache_hit_rate: number
  }
}

export function recordExtractionMetrics(
  v1Duration: number,
  v2Duration: number,
  result: AnalysisResult
): void {
  const metrics: PerformanceMetrics = {
    extraction: {
      duration_v1: v1Duration,
      duration_v2: v2Duration,
      overhead_ms: v2Duration - v1Duration,
      overhead_percent: ((v2Duration - v1Duration) / v1Duration) * 100
    },
    // ...
  }

  // モニタリングサービスに送信
  monitor.track('idiomark.extraction', metrics)
}
```

### アラートのしきい値

| メトリクス | 警告 | 重大 | アクション |
|--------|---------|----------|--------|
| V2 オーバーヘッド | > 500ms | > 2000ms | ボトルネックを調査 |
| メモリオーバーヘッド | > 50MB | > 100MB | リークがないか確認 |
| プロンプトサイズ | > 1500 トークン | > 2500 トークン | テンプレートを最適化 |
| LLM の失敗 | > 5% | > 10% | API ステータスを確認 |
| キャッシュヒット率 | < 20% | < 10% | キャッシュ戦略を見直す |

---

## パフォーマンステスト

### ベンチマークスイート

```typescript
// tests/performance/benchmark.ts
import { performance } from 'perf_hooks'

export class PerformanceBenchmark {
  async benchmarkExtraction(
    sampleTexts: Array<{ size: number, text: string }>
  ): Promise<BenchmarkResults> {
    const results = []

    for (const sample of sampleTexts) {
      // ウォームアップ
      await this.runExtraction(sample.text, { enableV2: false })

      // V1 ベースライン
      const v1Start = performance.now()
      await this.runExtraction(sample.text, { enableV2: false })
      const v1Duration = performance.now() - v1Start

      // V2 抽出
      const v2Start = performance.now()
      await this.runExtraction(sample.text, { enableV2: true })
      const v2Duration = performance.now() - v2Start

      results.push({
        wordCount: sample.size,
        v1Duration,
        v2Duration,
        overhead: v2Duration - v1Duration,
        overheadPercent: ((v2Duration - v1Duration) / v1Duration) * 100
      })
    }

    return results
  }

  async benchmarkPromptBuilding(
    iterations: number = 1000
  ): Promise<PromptBenchmarkResults> {
    const idiomarkFile = await loadTestFile()

    const start = performance.now()

    for (let i = 0; i < iterations; i++) {
      buildResponsePromptFromIdiomarkFile(idiomarkFile, 'test message')
    }

    const duration = performance.now() - start

    return {
      totalDuration: duration,
      avgDuration: duration / iterations,
      operationsPerSecond: iterations / (duration / 1000)
    }
  }
}
```

### 負荷テスト

```bash
# パフォーマンスベンチマークを実行
pnpm test:performance

# 期待される出力:
#
# Extraction Performance:
#   500 words:  V1=2.8s, V2=3.0s, overhead=200ms (7%)
#   2000 words: V1=7.5s, V2=8.0s, overhead=500ms (6%)
#   10000 words: V1=34s, V2=36s, overhead=2000ms (5%)
#
# Prompt Building:
#   V1: 0.5ms avg, 2000 ops/sec
#   V2: 3ms avg, 333 ops/sec
#
# Memory Usage:
#   Base: 50MB
#   V2 overhead: +10MB (20%)
```

---

## 最適化ロードマップ

### フェーズ 1: 即時(1〜2 週目)

- [ ] 並列 V2 抽出の実装
- [ ] プロンプトキャッシュの追加
- [ ] 言語マーカーの正規表現パターンの最適化
- [ ] パフォーマンス監視の追加

### フェーズ 2: 短期(1 か月目)

- [ ] 選択的ディメンション読み込みの実装
- [ ] 結果キャッシュレイヤーの追加
- [ ] プロンプトテンプレートの最適化
- [ ] バッチ抽出の実装

### フェーズ 3: 中期(2〜3 か月目)

- [ ] ストリーミング抽出の実装
- [ ] 増分 V2 更新の追加
- [ ] 差分抽出(変更されたディメンションのみ)の実装
- [ ] ローカル LLM オプションの探索

### フェーズ 4: 長期(4 か月目以降)

- [ ] V2 ディメンション向け事前学習モデルの実装
- [ ] エッジコンピューティング対応の追加
- [ ] 分散抽出の実装
- [ ] 特定の LLM プロバイダー向けの最適化

---

## パフォーマンスと品質のトレードオフ

### Conservative モード(高速)

```typescript
const analyzer = new PersonalityAnalyzer({
  enableV2: true,
  mode: 'conservative',  // 高速、低品質
  v2Options: {
    dimensions: ['big_five', 'linguistic_markers'],  // 最も速いものだけ
    sampleSize: 500,  // 小さいサンプル
    parallel: false  // 安定性のため逐次処理
  }
})

// 期待値: 2000 語で < 5 秒
// 品質: 基本的なパーソナリティには十分
```

### Balanced モード(デフォルト)

```typescript
const analyzer = new PersonalityAnalyzer({
  enableV2: true,
  mode: 'balanced',  // デフォルト
  v2Options: {
    dimensions: ['big_five', 'linguistic_markers', 'communication_style'],
    sampleSize: 2000,
    parallel: true
  }
})

// 期待値: 2000 語で約 8 秒
// 品質: ほとんどのユースケースに対応
```

### Thorough モード(高品質)

```typescript
const analyzer = new PersonalityAnalyzer({
  enableV2: true,
  mode: 'thorough',  // 低速、最高品質
  v2Options: {
    dimensions: 'all',  // 全 6 ディメンション
    sampleSize: 5000,
    parallel: true,
    retries: 3,
    aggregate: true  // 複数回の抽出を集約
  }
})

// 期待値: 5000 語で約 20 秒
// 品質: リサーチグレードのパーソナリティプロフィール
```

---

## まとめ

| 側面 | 目標 | ステータス |
|--------|---------|--------|
| **抽出オーバーヘッド** | < 15% | ⬜ 検証待ち |
| **メモリオーバーヘッド** | < 50MB | ⬜ 検証待ち |
| **プロンプトトークンオーバーヘッド** | < 500 | ⬜ 検証待ち |
| **言語マーカーの速度** | 1 万語で < 50ms | ⬜ 検証待ち |
| **キャッシュヒット率** | > 30% | ⬜ 検証待ち |

**次のステップ**:
1. パフォーマンス監視の実装
2. ベンチマークスイートの実行
3. ボトルネックの特定
4. ホットパスの最適化
5. 実測値と期待値の比較をドキュメント化

---

**ドキュメントオーナー**: Idiomark パフォーマンスチーム
**レビュー頻度**: 週次
**最終更新**: 2026-02-11
