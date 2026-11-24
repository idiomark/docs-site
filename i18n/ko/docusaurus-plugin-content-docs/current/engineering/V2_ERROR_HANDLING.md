# Idiomark V2 에러 처리 및 폴백

**버전**: 1.0.0 | **마지막 업데이트**: 2026-02-11 | **상태**: 활성

---

## 요약

V2 기능은 복잡성과 새로운 실패 모드를 추가합니다. 이 문서는 V2 실패가 절대 코어 V1 기능을 깨뜨리지 않도록 에러 처리 전략, 폴백 동작, 복구 절차를 정의합니다.

**핵심 원칙**: V2는 덧붙이는 것입니다. V2 실패는 절대 V1 동작을 방해해서는 안 됩니다.

---

## 에러 처리 철학

### 황금률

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

### 에러 카테고리

| 카테고리 | 정의 | 처리 전략 |
|-----------|-------------|-------------------|
| **추출 에러** | 추출 중 V2 분석 실패 | V1 전용 결과 반환 |
| **검증 에러** | V2 데이터가 스키마 검증 실패 | V2 제거, V1 유지 |
| **API 에러** | LLM 제공자 실패 또는 타임아웃 | 재시도, 이후 V1으로 폴백 |
| **성능 에러** | V2가 시간/메모리 예산 초과 | V2 중단, V1 사용 |
| **파싱 에러** | V2 응답을 파싱할 수 없음 | 로그, V1으로 폴백 |
| **프롬프트 에러** | V2 프롬프트 빌더 실패 | V1 프롬프트 빌더 사용 |

---

## 아키텍처

### 폴백 계층 구조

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

## 에러 시나리오와 처리

### 시나리오 1: LLM API 실패

**에러**: LLM 제공자가 에러를 반환하거나 타임아웃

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

### 시나리오 2: 부분적 V2 차원 실패

**에러**: 일부 V2 차원은 성공, 다른 차원은 실패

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

### 시나리오 3: V2 응답 파싱 실패

**에러**: LLM이 파싱 불가능한 JSON을 반환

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

### 시나리오 4: V2 프롬프트 빌더 실패

**에러**: V2 데이터가 잘못되었거나 필수 필드 누락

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

### 시나리오 5: V2 검증 실패

**에러**: V2 데이터가 스키마 검증을 통과하지 못함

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

## 복구 절차

### 사용자용

**V2 추출이 실패할 때**:

```bash
# CLI automatically falls back to V1
$ idiomark extract --twitter --output profile.idiomark.json --experimental

# If V2 fails, you'll see:
# Warning: V2 extraction failed. Falling back to V1 only.
# Check logs for details.

# Result: Valid V1 Idiomark file (no personality_v2 field)
```

**V2 읽기가 실패할 때**:

```typescript
// Reader automatically handles missing/broken V2 data
const reader = await loadReader('./profile.idiomark.json')

// If V2 is broken, reader.hasV2Data() returns false
// All V1 operations work normally
```

### 개발자용

**V2 추출 에러 처리**:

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

**V2 가용성 확인**:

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

## 에러 모니터링

### 추적할 에러 메트릭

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

### 알림 임계값

| 메트릭 | 경고 | 크리티컬 | 조치 |
|--------|---------|----------|--------|
| V2 실패율 | 10% 초과 | 20% 초과 | API 문제 조사 |
| 단일 차원 실패 | 15% 초과 | 30% 초과 | 차원별 문제 확인 |
| V1 폴백율 | 5% 초과 | 15% 초과 | V2 신뢰성 검토 |
| 파싱 에러율 | 5% 초과 | 10% 초과 | 프롬프트 파싱 업데이트 |

---

## 베스트 프랙티스

### 라이브러리 작성자용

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

### 애플리케이션 개발자용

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

### CLI 사용자용

```bash
# DO: Use --experimental flag explicitly
idiomark extract --twitter --experimental

# DON'T: Assume V2 is enabled by default
idiomark extract --twitter  # V1 only, guaranteed
```

---

## 에러 시나리오 테스팅

### 단위 테스트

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

### 통합 테스트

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

## 에러 메시지

### 사용자 대상 메시지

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

### 개발자 대상 메시지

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

## 요약

| 측면 | 전략 |
|---------|-----------|
| **핵심 원칙** | V2 실패는 절대 V1을 깨뜨리지 않음 |
| **1차 폴백** | V1 전용 추출 |
| **2차 폴백** | 부분 V2 (성공한 차원만) |
| **3차 폴백** | 비어 있는 유효한 Idiomark 파일 |
| **에러 보고** | 에러 로그, 사용자에게 우아하게 알림 |
| **복구** | 다른 설정으로 재추출 |

---

**문서 소유자**: Idiomark 신뢰성 팀
**리뷰 주기**: 월간
**마지막 업데이트**: 2026-02-11
