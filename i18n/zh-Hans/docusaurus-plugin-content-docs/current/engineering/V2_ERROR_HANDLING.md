# Idiomark V2 错误处理与回退

**版本**: 1.0.0 | **最后更新**: 2026-02-11 | **状态**: 生效中

---

## 执行摘要 {#executive-summary}

V2 功能增加了复杂度和新的故障模式。本文档定义错误处理策略、回退行为与恢复流程，确保 V2 故障永远不会破坏 V1 核心功能。

**核心原则**：V2 是增量式的。V2 故障绝不能妨碍 V1 运行。

---

## 错误处理理念 {#error-handling-philosophy}

### 黄金法则 {#the-golden-rule}

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                                                                         │
│   V2 FAILURE MUST NEVER BREAK V1 FUNCTIONALITY                            │
│                                                                         │
│   If V2 fails:                                                           │
│   1. Log the error                                                       │
│   2. Fall back to V1                                                     │
│   3. Continue operation                                                   │
│   4. Report gracefully to user                                            │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

### 错误类别 {#error-categories}

| 类别 | 定义 | 处理策略 |
|-----------|-------------|-------------------|
| **提取错误** | V2 分析在提取过程中失败 | 仅返回 V1 结果 |
| **校验错误** | V2 数据未通过 schema 校验 | 剥离 V2，保留 V1 |
| **API 错误** | LLM 服务商失败或超时 | 重试，然后回退到 V1 |
| **性能错误** | V2 超出时间/内存预算 | 中止 V2，使用 V1 |
| **解析错误** | V2 响应无法解析 | 记录日志，回退到 V1 |
| **提示词错误** | V2 提示词构建失败 | 使用 V1 提示词构建器 |

---

## 架构 {#architecture}

### 回退层级 {#fallback-hierarchy}

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                         FALLBACK HIERARCHY                               │
├─────────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  ┌─────────────────────────────────────────────────────────────────────┐   │
│  │ TRY: Full V2 Extraction                                            │   │
│  │                                                                  │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ Extract V1 + All 6 V2 Dimensions                     │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  │         │                                                           │   │
│  │         │ Error?                                                    │   │
│  │         ▼                                                           │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ FALLBACK 1: Partial V2                                 │       │   │
│  │  │ Extract V1 + Successful V2 Dimensions Only             │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  │         │                                                           │   │
│  │         │ Still Error?                                              │   │
│  │         ▼                                                           │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ FALLBACK 2: V1 Only                                    │       │   │
│  │  │ Extract V1 personality only                              │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  │         │                                                           │   │
│  │         │ Still Error?                                              │   │
│  │         ▼                                                           │   │
│  │  ┌──────────────────────────────────────────────────────────┐       │   │
│  │  │ FALLBACK 3: Empty Profile                              │       │   │
│  │  │ Return minimal valid Idiomark file                            │       │   │
│  │  └──────────────────────────────────────────────────────────┘       │   │
│  └─────────────────────────────────────────────────────────────────────┘   │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 错误场景与处理 {#error-scenarios-and-handling}

### 场景 1：LLM API 故障 {#scenario-1-llm-api-failure}

**错误**：LLM 服务商返回错误或超时

```typescript
async function extractWithFallback(
  textSamples: string[],
  enableV2: boolean
): Promise<AnalysisResult> {
  // Always extract V1 first (baseline)
  const v1Result = await this.extractV1(textSamples)

  if (!enableV2) {
    return v1Result
  }

  try {
    // Attempt V2 extraction
    const v2Result = await this.extractV2(textSamples)
    return {
      ...v1Result,
      personality_v2: v2Result.personality
    }
  } catch (error) {
    // V2 failed - log and return V1 only
    logger.warn('V2 extraction failed, returning V1 only', {
      error: error.message,
      stack: error.stack
    })

    return v1Result  // Guaranteed to have V1 data
  }
}
```

### 场景 2：部分 V2 维度失败 {#scenario-2-partial-v2-dimension-failure}

**错误**：部分 V2 维度成功，部分失败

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

  // Collect only successful extractions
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

  // Return partial V2 (caller handles empty case)
  return v2 as PersonalityV2
}
```

### 场景 3：V2 响应解析失败 {#scenario-3-v2-response-parse-failure}

**错误**：LLM 返回无法解析的 JSON

```typescript
async function extractBigFiveSafe(
  textSamples: string[]
): Promise<BigFivePersonality | undefined> {
  try {
    const response = await this.llmCall(BIG_FIVE_PROMPT, textSamples)

    // Attempt to parse
    const parsed = JSON.parse(response)

    // Validate structure
    if (!validateBigFive(parsed)) {
      throw new Error('Invalid Big Five structure')
    }

    return parsed
  } catch (error) {
    logger.error('Big Five extraction failed', {
      error: error.message,
      responseLength: response?.length
    })

    // Return undefined - caller will handle missing dimension
    return undefined
  }
}
```

### 场景 4：V2 提示词构建失败 {#scenario-4-v2-prompt-builder-failure}

**错误**：V2 数据格式损坏或缺少必需字段

```typescript
function buildPromptWithFallback(
  idiomarkFile: IdiomarkFile,
  message: string,
  options: PromptOptions
): string {
  try {
    // Try V2-aware builder
    return buildResponsePromptFromIdiomarkFile(idiomarkFile, message, options)
  } catch (error) {
    logger.warn('V2 prompt builder failed, using V1', {
      error: error.message
    })

    // Fallback to V1-only builder
    return buildResponsePrompt(idiomarkFile.personality, message, options)
  }
}
```

### 场景 5：V2 校验失败 {#scenario-5-v2-validation-failure}

**错误**：V2 数据未通过 schema 校验

```typescript
function validateAndCleanV2(
  personality_v2: PersonalityV2
): PersonalityV2 | undefined {
  const cleaned: PersonalityV2 = {}

  // Validate each dimension
  for (const [key, value] of Object.entries(personality_v2)) {
    try {
      // Run validator for this dimension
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

  // Return undefined if no valid dimensions
  return Object.keys(cleaned).length > 0 ? cleaned : undefined
}
```

---

## 恢复流程 {#recovery-procedures}

### 面向用户 {#for-users}

**当 V2 提取失败时**：

```bash
# CLI automatically falls back to V1
$ idiomark extract --twitter --output profile.idiomark.json --experimental

# If V2 fails, you'll see:
# Warning: V2 extraction failed. Falling back to V1 only.
# Check logs for details.

# Result: Valid V1 Idiomark file (no personality_v2 field)
```

**当 V2 读取失败时**：

```typescript
// Reader automatically handles missing/broken V2 data
const reader = await loadReader('./profile.idiomark.json')

// If V2 is broken, reader.hasV2Data() returns false
// All V1 operations work normally
```

### 面向开发者 {#for-developers}

**处理 V2 提取错误**：

```typescript
const analyzer = new PersonalityAnalyzer({
  provider: 'anthropic',
  apiKey: process.env.ANTHROPIC_API_KEY,
  enableV2: true,
  onError: (error, context) => {
    // Custom error handler
    if (context.phase === 'v2_extraction') {
      // Log but don't throw
      console.warn('V2 extraction failed:', error.message)
      // Will fall back to V1 automatically
    }
  }
})
```

**检查 V2 可用性**：

```typescript
const reader = await loadReader('./profile.idiomark.json')

// Always check before using V2
if (reader.hasV2Data()) {
  // Safe to use V2
  const bigFive = reader.getV2Dimension('big_five')
  console.log('Openness:', bigFive?.openness)
} else {
  // Use V1 only
  console.log('V1 voice:', reader.getPersonality().voice.primary)
}
```

---

## 错误监控 {#error-monitoring}

### 需要追踪的错误指标 {#error-metrics-to-track}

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

### 告警阈值 {#alerting-thresholds}

| 指标 | 警告 | 严重 | 动作 |
|--------|---------|----------|--------|
| V2 失败率 | > 10% | > 20% | 排查 API 问题 |
| 单维度失败率 | > 15% | > 30% | 检查该维度特有的问题 |
| V1 回退率 | > 5% | > 15% | 复查 V2 可靠性 |
| 解析错误率 | > 5% | > 10% | 更新提示词解析逻辑 |

---

## 最佳实践 {#best-practices}

### 面向库作者 {#for-library-authors}

```typescript
// DO: Always provide V1 fallback
function analyzePersonality(text: string) {
  try {
    return analyzeWithV2(text)
  } catch (error) {
    return analyzeWithV1(text)  // Guaranteed to work
  }
}

// DON'T: Let V2 errors propagate
function analyzePersonality(text: string) {
  return analyzeWithV2(text)  // May throw!
}
```

### 面向应用开发者 {#for-application-developers}

```typescript
// DO: Check V2 availability
const reader = await loadReader(profilePath)
if (reader.hasV2Data()) {
  displayBigFive(reader.getV2Dimension('big_five'))
}

// DON'T: Assume V2 exists
const bigFive = reader.getV2Dimension('big_five')  // May be undefined!
displayBigFive(bigFive.openness)  // Will crash!
```

### 面向 CLI 用户 {#for-cli-users}

```bash
# DO: Use --experimental flag explicitly
idiomark extract --twitter --experimental

# DON'T: Assume V2 is enabled by default
idiomark extract --twitter  # V1 only, guaranteed
```

---

## 测试错误场景 {#testing-error-scenarios}

### 单元测试 {#unit-tests}

```typescript
describe('V2 Error Handling', () => {
  it('should fall back to V1 when V2 extraction fails', async () => {
    // Mock V2 failure
    mockLLMCall.mockRejectedValueOnce(new Error('API Error'))

    const result = await analyzer.analyze(samples)

    // Should have V1 data
    expect(result.personality).toBeDefined()

    // Should not have V2 data
    expect(result.personality_v2).toBeUndefined()
  })

  it('should return partial V2 when some dimensions fail', async () => {
    // Mock: Big Five succeeds, Communication Style fails
    mockLLMCall
      .mockResolvedValueOnce({ big_five: { ... } })  // Success
      .mockRejectedValueOnce(new Error('Failed'))     // Failure

    const result = await analyzer.analyze(samples)

    // Should have successful dimension
    expect(result.personality_v2.big_five).toBeDefined()

    // Should not have failed dimension
    expect(result.personality_v2.communication_style).toBeUndefined()
  })

  it('should handle malformed V2 data gracefully', () => {
    const badIdiomark = {
      personality: { ... },
      personality_v2: { big_five: "not an object" }  // Invalid
    }

    const reader = new IdiomarkReader(badIdiomark)

    // Should not crash
    expect(reader.hasV2Data()).toBe(false)

    // V1 should still work
    expect(reader.getPersonality()).toBeDefined()
  })
})
```

### 集成测试 {#integration-tests}

```typescript
describe('V2 Fallback Integration', () => {
  it('should complete extraction even when V2 fails completely', async () => {
    // Simulate complete V2 failure
    const analyzer = new PersonalityAnalyzer({
      enableV2: true,
      llmClient: new FailingLLMClient()  // Always throws
    })

    const result = await analyzer.analyze(samples)

    // Extraction should complete
    expect(result).toBeDefined()

    // V1 should be present
    expect(result.personality).toBeDefined()

    // V2 should be absent
    expect(result.personality_v2).toBeUndefined()
  })
})
```

---

## 错误信息 {#error-messages}

### 面向用户的信息 {#user-facing-messages}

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

### 面向开发者的信息 {#developer-facing-messages}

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

## 总结 {#summary}

| 方面 | 策略 |
|---------|-----------|
| **核心原则** | V2 故障绝不破坏 V1 |
| **首要回退** | 仅 V1 提取 |
| **次级回退** | 部分 V2（仅保留成功的维度） |
| **第三级回退** | 空但有效的 Idiomark 文件 |
| **错误报告** | 记录错误，优雅地告知用户 |
| **恢复** | 使用不同设置重新提取 |

---

**文档负责人**：Idiomark 可靠性团队
**审查周期**：每月
**最后更新**：2026-02-11
