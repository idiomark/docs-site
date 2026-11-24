# Idiomark V2 エラーハンドリングとフォールバック

**バージョン**: 1.0.0 | **最終更新**: 2026-02-11 | **ステータス**: アクティブ

---

## エグゼクティブサマリー

V2 機能は複雑さと新しい障害モードをもたらします。このドキュメントでは、V2 の障害がコアとなる V1 機能を壊すことがないよう、エラーハンドリング戦略、フォールバック動作、復旧手順を定義します。

**基本原則**: V2 は追加機能です。V2 の障害が V1 の動作を妨げてはなりません。

---

## エラーハンドリングの哲学

### 黄金律

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│   V2 の障害は決して V1 の機能を壊してはならない                            │
│                                                                         │
│   V2 が失敗した場合:                                                           │
│   1. エラーをログに記録する                                                       │
│   2. V1 にフォールバックする                                                     │
│   3. 動作を継続する                                                   │
│   4. ユーザーに穏やかに報告する                                            │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### エラーのカテゴリ

| カテゴリ | 定義 | 対処戦略 |
|-----------|-------------|-------------------|
| **抽出エラー** | 抽出中に V2 解析が失敗 | V1 のみの結果を返す |
| **検証エラー** | V2 データがスキーマ検証に失敗 | V2 を除去し V1 を維持 |
| **API エラー** | LLM プロバイダーの失敗またはタイムアウト | リトライ後、V1 にフォールバック |
| **パフォーマンスエラー** | V2 が時間/メモリ予算を超過 | V2 を中断し V1 を使用 |
| **パースエラー** | V2 レスポンスをパースできない | ログを記録し V1 にフォールバック |
| **プロンプトエラー** | V2 プロンプトビルダーが失敗 | V1 プロンプトビルダーを使用 |

---

## アーキテクチャ

### フォールバック階層

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         フォールバック階層                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ TRY: 完全な V2 抽出                                            │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ V1 + 全 6 V2 ディメンションを抽出                     │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  │         │                                                           │   │
│  │         │ エラー?                                                    │   │
│  │         ▼                                                           │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ FALLBACK 1: 部分的な V2                                 │       │   │
│  │  │ V1 + 成功した V2 ディメンションのみを抽出             │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  │         │                                                           │   │
│  │         │ まだエラー?                                              │   │
│  │         ▼                                                           │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ FALLBACK 2: V1 のみ                                    │       │   │
│  │  │ V1 パーソナリティのみを抽出                              │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  │         │                                                           │   │
│  │         │ まだエラー?                                              │   │
│  │         ▼                                                           │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ FALLBACK 3: 空のプロフィール                              │       │   │
│  │  │ 最小限の有効な Idiomark ファイルを返す                            │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## エラーシナリオと対処

### シナリオ 1: LLM API の失敗

**エラー**: LLM プロバイダーがエラーを返す、またはタイムアウト

```typescript
async function extractWithFallback(
  textSamples: string[],
  enableV2: boolean
): Promise<AnalysisResult> {
  // 常に V1 を先に抽出する(ベースライン)
  const v1Result = await this.extractV1(textSamples)

  if (!enableV2) {
    return v1Result
  }

  try {
    // V2 抽出を試みる
    const v2Result = await this.extractV2(textSamples)
    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  } catch (error) {
    // V2 が失敗 - ログを記録して V1 のみを返す
    logger.warn('V2 extraction failed, returning V1 only', {
      error: error.message,
      stack: error.stack
    })

    return v1Result  // V1 データは保証されている
  }
}
```

### シナリオ 2: V2 ディメンションの部分的な失敗

**エラー**: 一部の V2 ディメンションは成功、他は失敗

```typescript
async function extractV2Parallel(
  textSamples: string[]
): Promise<PersonalityV2> {
  const results = await Promise.allSettled([
    this.extractBigFive(textSamples),
    this.extractLinguisticMarkers(textSamples),
    this.extractCommunicationStyle(textSamples),
    this.extractCognitivePatterns(textSamples),
    this.extractEmotionalPatterns(textSamples),
    this.extractSocialDynamics(textSamples)
  ])

  const v2: Partial<PersonalityV2> = {}

  // 成功した抽出だけを収集する
  results.forEach((result, index) => {
    const dimensionNames = [
      'big_five', 'linguistic_markers', 'communication_style',
      'cognitive_patterns', 'emotional_patterns', 'social_dynamics'
    ]

    if (result.status === 'fulfilled') {
      v2[dimensionNames[index]] = result.value
    } else {
      logger.warn(`${dimensionNames[index]} extraction failed`, {
        error: result.reason.message
      })
    }
  })

  // 部分的な V2 を返す(空の場合は呼び出し側が処理する)
  return v2 as PersonalityV2
}
```

### シナリオ 3: V2 レスポンスのパース失敗

**エラー**: LLM がパース不能な JSON を返す

```typescript
async function extractBigFiveSafe(
  textSamples: string[]
): Promise<BigFivePersonality | undefined> {
  try {
    const response = await this.llmCall(BIG_FIVE_PROMPT, textSamples)

    // パースを試みる
    const parsed = JSON.parse(response)

    // 構造を検証
    if (!validateBigFive(parsed)) {
      throw new Error('Invalid Big Five structure')
    }

    return parsed
  } catch (error) {
    logger.error('Big Five extraction failed', {
      error: error.message,
      responseLength: response?.length
    })

    // undefined を返す - 欠落ディメンションは呼び出し側が処理する
    return undefined
  }
}
```

### シナリオ 4: V2 プロンプトビルダーの失敗

**エラー**: V2 データが不正、または必須フィールドが欠落

```typescript
function buildPromptWithFallback(
  idiomarkFile: IdiomarkFile,
  message: string,
  options: PromptOptions
): string {
  try {
    // V2 対応ビルダーを試す
    return buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options)
  } catch (error) {
    logger.warn('V2 prompt builder failed, using V1', {
      error: error.message
    })

    // V1 のみのビルダーにフォールバック
    return buildResponsePrompt(idiomarkFile.personality, message, options)
  }
}
```

### シナリオ 5: V2 検証の失敗

**エラー**: V2 データがスキーマ検証を通過しない

```typescript
function validateAndCleanV2(
  personality_v2: PersonalityV2
): PersonalityV2 | undefined {
  const cleaned: PersonalityV2 = {}

  // 各ディメンションを検証
  for (const [key, value] of Object.entries(personality_v2)) {
    try {
      // このディメンションのバリデーターを実行
      const validator = validators[key as keyof PersonalityV2]

      if (validator && validator(value)) {
        cleaned[key] = value
      } else {
        logger.warn(`V2 dimension ${key} failed validation`)
      }
    } catch (error) {
      logger.warn(`V2 dimension ${key} validation error`, {
        error: error.message
      })
    }
  }

  // 有効なディメンションがなければ undefined を返す
  return Object.keys(cleaned).length > 0 ? cleaned : undefined
}
```

---

## 復旧手順

### ユーザー向け

**V2 抽出が失敗した場合**:

```bash
# CLI は自動的に V1 にフォールバックする
$ idiomark extract --twitter --output profile.idiomark.json --experimental

# V2 が失敗した場合は次のように表示される:
# Warning: V2 extraction failed. Falling back to V1 only.
# Check logs for details.

# 結果: 有効な V1 Idiomark ファイル(personality_v2 フィールドなし)
```

**V2 の読み取りが失敗した場合**:

```typescript
// リーダーは欠落/破損した V2 データを自動的に処理する
const reader = await loadReader('./profile.idiomark.json')

// V2 が壊れている場合、reader.hasV2Data() は false を返す
// すべての V1 操作は通常どおり動作する
```

### 開発者向け

**V2 抽出エラーの処理**:

```typescript
const analyzer = new PersonalityAnalyzer({
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: true,
  onError: (error, context) => {
    // カスタムエラーハンドラ
    if (context.phase === 'v2_extraction') {
      // ログは記録するがスローはしない
      console.warn('V2 extraction failed:', error.message)
      // 自動的に V1 にフォールバックする
    }
  }
})
```

**V2 の利用可否の確認**:

```typescript
const reader = await loadReader('./profile.idiomark.json')

// V2 を使う前に必ず確認する
if (reader.hasV2Data()) {
  // V2 を安全に使える
  const bigFive = reader.getV2Dimension('big_five')
  console.log('Openness:', bigFive?.openness)
} else {
  // V1 のみを使用
  console.log('V1 voice:', reader.getPersonality().voice.primary)
}
```

---

## エラー監視

### 追跡すべきエラーメトリクス

```typescript
interface V2ErrorMetrics {
  extraction: {
    totalAttempts: number
    v2Success: number
    v2PartialSuccess: number  // Some dimensions succeeded
    v2Failure: number  // All dimensions failed
    v1Fallback: number
  }

  byDimension: {
    [dimension: string]: {
      attempts: number
      success: number
      failure: number
      avgLatency: number
    }
  }

  byErrorType: {
    [errorType: string]: {
      count: number
      lastOccurrence: Date
      commonContexts: string[]
    }
  }
}
```

### アラートのしきい値

| メトリクス | 警告 | 重大 | アクション |
|--------|---------|----------|--------|
| V2 失敗率 | > 10% | > 20% | API の問題を調査 |
| 単一ディメンションの失敗 | > 15% | > 30% | ディメンション固有の問題を確認 |
| V1 フォールバック率 | > 5% | > 15% | V2 の信頼性を見直す |
| パースエラー率 | > 5% | > 10% | プロンプトパースを更新 |

---

## ベストプラクティス

### ライブラリ作者向け

```typescript
// すべきこと: 常に V1 フォールバックを提供する
function analyzePersonality(text: string) {
  try {
    return analyzeWithV2(text)
  } catch (error) {
    return analyzeWithV1(text)  // 動作は保証されている
  }
}

// すべきでないこと: V2 エラーを伝播させる
function analyzePersonality(text: string) {
  return analyzeWithV2(text)  // スローする可能性がある!
}
```

### アプリケーション開発者向け

```typescript
// すべきこと: V2 の利用可否を確認する
const reader = await loadReader(profilePath)
if (reader.hasV2Data()) {
  displayBigFive(reader.getV2Dimension('big_five'))
}

// すべきでないこと: V2 の存在を決め打ちする
const bigFive = reader.getV2Dimension('big_five')  // undefined の可能性!
displayBigFive(bigFive.openness)  // クラッシュする!
```

### CLI ユーザー向け

```bash
# すべきこと: --experimental フラグを明示的に使う
idiomark extract --twitter --experimental

# すべきでないこと: V2 がデフォルトで有効だと決め打ちする
idiomark extract --twitter  # V1 のみ、動作保証あり
```

---

## エラーシナリオのテスト

### ユニットテスト

```typescript
describe('V2 Error Handling', () => {
  it('should fall back to V1 when V2 extraction fails', async () => {
    // V2 の失敗をモック
    mockLLMCall.mockRejectedValueOnce(new Error('API Error'))

    const result = await analyzer.analyze(samples)

    // V1 データがあるはず
    expect(result.personality).toBeDefined()

    // V2 データはないはず
    expect(result.personality_v2).toBeUndefined()
  })

  it('should return partial V2 when some dimensions fail', async () => {
    // モック: Big Five は成功、Communication Style は失敗
    mockLLMCall
      .mockResolvedValueOnce({ big_five: { ... } })  // 成功
      .mockRejectedValueOnce(new Error('Failed'))     // 失敗

    const result = await analyzer.analyze(samples)

    // 成功したディメンションがあるはず
    expect(result.personality_v2.big_five).toBeDefined()

    // 失敗したディメンションはないはず
    expect(result.personality_v2.communication_style).toBeUndefined()
  })

  it('should handle malformed V2 data gracefully', () => {
    const badIdiomark = {
      personality: { ... },
      personality_v2: { big_five: "not an object" }  // 無効
    }

    const reader = new IdiomarkReader(badIdiomark)

    // クラッシュしないはず
    expect(reader.hasV2Data()).toBe(false)

    // V1 は引き続き動作するはず
    expect(reader.getPersonality()).toBeDefined()
  })
})
```

### 統合テスト

```typescript
describe('V2 Fallback Integration', () => {
  it('should complete extraction even when V2 fails completely', async () => {
    // V2 の完全な失敗をシミュレート
    const analyzer = new PersonalityAnalyzer({
      enableV2: true,
      llmClient: new FailingLLMClient()  // 常にスロー
    })

    const result = await analyzer.analyze(samples)

    // 抽出は完了するはず
    expect(result).toBeDefined()

    // V1 は存在するはず
    expect(result.personality).toBeDefined()

    // V2 は存在しないはず
    expect(result.personality_v2).toBeUndefined()
  })
})
```

---

## エラーメッセージ

### ユーザー向けメッセージ

```typescript
const ERROR_MESSAGES = {
  V2_EXTRACTION_FAILED: {
    title: 'V2 extraction unavailable',
    message: 'Personality was extracted using V1 only. Your profile is fully functional.',
    suggestion: 'V2 features are experimental. Try again later or use --no-experimental flag.'
  },

  V2_PARTIAL_SUCCESS: {
    title: 'Partial V2 extraction',
    message: 'Some V2 dimensions could not be extracted.',
    suggestion: 'Your profile includes available V2 data. Missing dimensions were skipped.'
  },

  V2_INVALID_DATA: {
    title: 'V2 data validation failed',
    message: 'V2 data in this profile could not be loaded.',
    suggestion: 'Re-extract the profile or contact support.'
  }
}
```

### 開発者向けメッセージ

```typescript
logger.error('V2 extraction failed', {
  dimension: 'big_five',
  error: error.message,
  stack: error.stack,
  context: {
    sampleCount: textSamples.length,
    totalWords: textSamples.join(' ').split(' ').length,
    llmProvider: 'anthropic',
    model: 'claude-3-opus-20240229',
    duration: 3500
  }
})
```

---

## まとめ

| 側面 | 戦略 |
|---------|-----------|
| **基本原則** | V2 の障害は決して V1 を壊さない |
| **第一フォールバック** | V1 のみの抽出 |
| **第二フォールバック** | 部分的な V2(成功したディメンションのみ) |
| **第三フォールバック** | 空の有効な Idiomark ファイル |
| **エラー報告** | エラーをログに記録し、ユーザーに穏やかに通知 |
| **復旧** | 別の設定で再抽出 |

---

**ドキュメントオーナー**: Idiomark 信頼性チーム
**レビュー頻度**: 月次
**最終更新**: 2026-02-11
