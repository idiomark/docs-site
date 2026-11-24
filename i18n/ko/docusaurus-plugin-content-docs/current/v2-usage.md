# V2 사용 가이드 <VersionBadge status="beta" version="2.0" />

## V2란 무엇인가?

Idiomark V2는 심리언어학 연구에 기반한 **실험적 성격 차원**을 추가하며, 안정적인 V1과 병렬로 동작합니다.

### 핵심 원칙: 메타 스타일 개발

```
V1 Core (Stable) ←→ Guaranteed compatibility, boring but reliable
                        ↓
V2 Beta (Experimental) ←→ Research-backed, data-driven, may graduate to V1
```

**V2 필드는 선택 사항입니다** - 기존 Idiomark 파일은 변경 없이 그대로 동작합니다. 새 파일은 향상된 성격을 위해 V2 데이터를 포함할 수 있습니다.

---

## V2 성격 차원

### 1. 빅파이브 (OCEAN) 모델

과학적으로 가장 검증된 성격 모델입니다:

```typescript
big_five?: {
  openness: number           // 0-1: curiosity, creativity, adventure
  conscientiousness: number  // 0-1: discipline, organization
  extraversion: number        // 0-1: social energy
  agreeableness: number       // 0-1: empathy, cooperation
  neuroticism: number        // 0-1: emotional stability (low=stable)
}
```

**중요한 이유:**

- 단순한 "톤" 라벨보다 행동을 더 잘 예측합니다
- 심리학 연구 전반의 표준입니다
- V1이 놓치는 차원(지적 호기심, 신뢰성)을 다룹니다

**예시 프롬프트:**

> **높은 개방성**: "Interesting angle! Let me explore that..."
> **낮은 개방성**: "Here's the standard approach that works."
> **높은 성실성**: "Let me structure this properly: first X, then Y."
> **낮은 성실성**: "Whatever, let's just figure it out."

### 2. 언어 마커

심리언어학 연구에서 나온 미세한 언어 패턴입니다:

```typescript
linguistic_markers?: {
  pronouns?: {
    first_person_singular: number   // "I" usage - self-focus
    first_person_plural: number     // "we" usage - group identity
    second_person: number           // "you" usage - audience focus
  },
  hedging?: {
    frequency: 'low' | 'medium' | 'high',
    common_hedges: ["maybe", "perhaps", "might be", "sort of"]
  },
  absolutist_language?: {
    frequency: number,
    common_absolutes: ["always", "never", "every", "impossible"]
  }
}
```

**중요한 이유:**

- 인칭 대명사 사용은 사회적 초점(자기 vs 집단 vs 청중)을 드러냅니다
- 완곡 표현(hedging)은 자신감/확신 수준을 나타냅니다
- 절대적 언어는 의사 결정 스타일을 드러냅니다

**예시 프롬프트:**

> **높은 완곡 표현**: "I might suggest that we could perhaps consider..."
> **낮은 완곡 표현**: "Here's what we should do."
> **높은 절대적 언어**: "This is always the wrong approach."
> **낮은 절대적 언어**: "This often doesn't work well."

### 3. 커뮤니케이션 스타일

```typescript
communication_style?: {
  question_frequency: number        // 0-1: how often they ask questions
  self_disclosure: number          // 0-1: how much personal info shared
  task_vs_social: number          // -1 to 1: task-focused vs social-focused
  conflict_approach: 'direct' | 'diplomatic' | 'avoidant' | 'collaborative'
  explanation_style: 'terse' | 'concise' | 'balanced' | 'detailed'
}
```

**중요한 이유:**

- V1의 "톤"이 놓치는 상호작용 선호를 드러냅니다
- AI가 불일치와 설명을 다루는 방식에 영향을 줍니다

**예시 프롬프트:**

> **높은 질문 빈도**: Ask clarifying questions, engage in back-and-forth
> **낮은 질문 빈도**: Make statements, fewer questions
> **외교적 갈등 처리**: "I see your point, however have you considered..."
> **직접적 갈등 처리**: "That won't work because..."

### 4. 인지 패턴

```typescript
cognitive_patterns?: {
  thinking_style: 'analytical' | 'intuitive' | 'creative' | 'pragmatic'
  decision_making: 'quick' | 'deliberate' | 'collaborative' | 'data_driven'
  information_processing: 'detailed' | 'big_picture' | 'synthesizing'
  learning_preference: 'theoretical' | 'hands_on' | 'observational'
}
```

**중요한 이유:**

- 누군가 무엇을 생각하는지(WHAT)만큼 어떻게 생각하는지(HOW)가 중요합니다
- 설명 스타일과 문제 해결 접근에 영향을 줍니다

**예시 프롬프트:**

> **분석적**: "Let me break this down into components and analyze each."
> **직관적**: "My gut tells me this approach feels right."
> **큰 그림**: "The overall strategy matters more than the details."
> **상세함**: "Let me examine each aspect carefully."

### 5. 감정 패턴

```typescript
emotional_patterns?: {
  baseline_tone: 'optimistic' | 'neutral' | 'realistic' | 'pessimistic'
  expressiveness: number              // 0-1: how freely emotions shown
  emotional_contagion: number        // 0-1: picks up others' emotions
  emotion_word_diversity: 'low' | 'medium' | 'high'
}
```

**중요한 이유:**

- "열정" 하나만으로는 너무 거칩니다
- 감정의 폭이 응답을 더 사람답게 만듭니다
- 기본 톤이 전체 응답의 색조에 영향을 줍니다

**예시 프롬프트:**

> **낙관적 기본 톤**: Generally positive, looks for opportunities
> **현실적 기본 톤**: Balanced optimism/pessimism, acknowledges constraints
> **높은 표현력**: Uses emotional language, shows feelings
> **낮은 표현력**: More reserved, less emotional language

### 6. 사회적 역학

```typescript
social_dynamics?: {
  leadership_style: 'directive' | 'collaborative' | 'supportive' | 'situational'
  status_orientation: number           // 0-1: how much hierarchy matters
  humor_targets?: {
    self_deprecating: boolean
    targets_others: boolean
    targets_situations: boolean
    taboo_topics: string[]
  }
}
```

**중요한 이유:**

- 사람이 집단/위계를 어떻게 헤쳐 나가는지 드러냅니다
- 유머의 타깃은 매우 개인 특유의 성격 요소입니다

**예시 프롬프트:**

> **지시적 리더십**: "Here's what we need to do."
> **협력적 리더십**: "What are your thoughts on this approach?"
> **높은 위계 지향**: Uses formal language, references authority
> **자기 비하 유머**: Makes self the joke, builds rapport

---

## V2로 추출하기

### CLI를 통해

```bash
# Extract with V2 dimensions (experimental)
idiomark extract --twitter --output me.idiomark.json --experimental

# View what V2 fields were extracted
idiomark info me.idiomark.json
```

### 프로그래밍 방식으로

```typescript
import { PersonalityAnalyzer, analyzeText } from "@idiomark/core";

const analyzer = new PersonalityAnalyzer({
  provider: "anthropic",
  enableV2: true, // Enable experimental dimensions
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const result = await analyzer.analyze(textSamples);

// result.personality will include V2 fields if enabled
console.log(result.personality.big_five); // V2 data
console.log(result.personality.voice); // V1 data (always present)
```

---

## V2로 소비하기

### V2 인식 프롬프트 빌딩

```typescript
import { buildResponsePromptFromIdiomarkFile } from "@idiomark/core";

// Automatically uses V2 if available, falls back to V1
const prompt = buildResponsePromptFromIdiomarkFile(idiomarkFile, userMessage);

// If idiomarkFile.personality_v2 exists:
// → Uses enhanced V2 prompt with all experimental dimensions
// If only idiomarkFile.personality exists:
// → Uses V1 prompt (backward compatible)
```

### V2 성격 프롬프트 섹션

V2 데이터가 있으면 시스템 프롬프트에 다음이 포함됩니다:

```markdown
## Big Five Personality Traits (OCEAN)

**Openness:** high (75%) - curiosity/adventure
**Conscientiousness:** moderate (50%) - organization/discipline
...

## Linguistic Markers

**Pronoun Usage:**

- First person singular ("I"): 65%
- First person plural ("we"): 12%
  ...

## Communication Style

**Question Frequency:** high
**Self-Disclosure:** moderate
**Conflict Approach:** diplomatic
...
```

---

## 마이그레이션 경로

### 1단계: 현재 (병렬)

- ✅ Idiomark 파일에서 V2 데이터는 선택 사항
- ✅ V1과 V2가 공존
- ✅ 소비자 측 자동 감지

### 2단계: 데이터 수집

- 📊 어떤 V2 차원이 사용되는지 추적
- 📊 사용자 만족도 측정
- 📊 LLM 출력 품질 모니터링

### 3단계: 승급

가치가 입증된 차원은 V1 핵심으로 이동합니다:

| V2 차원             | 성공 지표                              | 승급 기준                  |
| ------------------- | -------------------------------------- | ------------------------- |
| 빅파이브            | 긍정 피드백 80% 초과                   | V1.1.0에서 표준으로 채택  |
| 언어 마커           | 사용자 인식과의 명확한 상관관계        | V1 보이스에 추가          |
| 커뮤니케이션 스타일 | 사용량 1만 초과                        | 코어에 통합               |
| 인지 패턴           | 높은 요청률                            | 실험 단계에서 승급        |

### 4단계: V1.1.0 릴리스

승급된 V2 기능은 안정적인 V1의 일부가 됩니다:

```json
{
  "idiomark": "1.1.0",
  "personality": {
    // V1 core + graduated V2 features
    "voice": {
      /* original */
    },
    "big_five": {
      /* was V2, now V1 */
    },
    "linguistic_markers": {
      /* was V2, now V1 */
    }
  }
}
```

---

## 예시

### 완전한 V2 Idiomark 파일

```json
{
  "idiomark": "2.0.0-beta",
  "id": "idiomark_v2_example",
  "personality": {
    // V1 core (always present)
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.85 },
      "formality": 0.3,
      "humor": 0.7
    },
    "patterns": {
      "sentence_length": { "mean": 14.2, "stddev": 4.5 },
      "emoji_usage": { "frequency": "high", "top_emojis": ["🚀", "💻", "🔥"] }
    },
    "domains": [{ "name": "software_development", "confidence": 0.9 }],
    "values": [
      { "name": "open_source", "sentiment": "positive", "confidence": 0.95 }
    ],
    "knowledge": {
      "frequent_terms": ["component", "hook", "state", "interface"],
      "topics": { "primary": ["web_development", "react"] }
    },

    // V2 experimental (optional)
    "big_five": {
      "openness": 0.82,
      "conscientiousness": 0.71,
      "extraversion": 0.58,
      "agreeableness": 0.64,
      "neuroticism": 0.35,
      "confidence": 0.87
    },

    "linguistic_markers": {
      "hedging": {
        "frequency": "medium",
        "common_hedges": ["maybe", "kind of", "I think"]
      },
      "absolutist_language": {
        "frequency": 0.15,
        "common_absolutes": ["always", "never"]
      }
    },

    "communication_style": {
      "question_frequency": 0.72,
      "self_disclosure": 0.45,
      "conflict_approach": "diplomatic",
      "explanation_style": "detailed"
    },

    "cognitive_patterns": {
      "thinking_style": "analytical",
      "decision_making": "data_driven",
      "information_processing": "detailed",
      "learning_preference": "hands_on"
    },

    "emotional_patterns": {
      "baseline_tone": "optimistic",
      "expressiveness": 0.68,
      "emotional_contagion": 0.72
    },

    "social_dynamics": {
      "leadership_style": "collaborative",
      "status_orientation": 0.32,
      "humor_targets": {
        "self_deprecating": true,
        "targets_others": false
      }
    }
  }
}
```

---

## CLI 사용법

```bash
# Chat with V2-enhanced personality
idiomark chat profile-v2.idiomark.json

# The CLI automatically detects and uses V2 data if available

# Generate single response
idiomark respond profile-v2.idiomark.json "What's your take on this?"

# Start server with V2 personality
idiomark serve profile-v2.idiomark.json -p 3000
```

---

## 프로그래밍 방식 사용

```typescript
import {
  IdiomarkReader,
  loadReader,
  buildResponsePromptFromIdiomarkFile,
} from "@idiomark/core";

// Load Idiomark file - automatically detects V2
const reader = await loadReader("./profile.idiomark.json");

// Check if V2 data is present
const hasV2 = reader.getPersonalitySummary().big_five !== undefined;

// Generate response - uses V2 or V1 automatically
const response = await reader.respond(
  "Tell me about your decision-making process",
);

// V2-aware prompt building
const prompt = buildResponsePromptFromIdiomarkFile(
  reader["idiomarkFile"], // Access internal IdiomarkFile
  "What's your approach to problem-solving?",
);
```

---

## 폴백 동작

이 시스템은 **하위 및 상위 호환**됩니다:

1. **오래된 Idiomark 파일 (V1만)**: V1 프롬프트 빌더 사용
2. **새로운 Idiomark 파일 (V1 + V2)**: V2 강화 프롬프트 빌더 사용
3. **V2 전용 파일** (미래): V2 차원만 사용

```typescript
// Automatic fallback in buildResponsePromptFromIdiomarkFile
const personality = idiomarkFile.personality_v2 || idiomarkFile.personality;

return personality.big_five
  ? buildResponsePromptV2(idiomarkFile.personality_v2, message, options)
  : buildResponsePrompt(idiomarkFile.personality, message, options);
```

---

## V2 테스트하기

```bash
# Create a test Idiomark file with V2 data
cp examples/demo.idiomark.json test-v2.idiomark.json

# Edit to add V2 dimensions
# (Add big_five, linguistic_markers, etc.)

# Test with chat command
idiomark chat test-v2.idiomark.json

# Verify V2 is being used
# System prompt should include V2 sections
```

---

## FAQ

**Q: V2가 기존 Idiomark 파일을 깨뜨리나요?**
A: 아니요. V2는 완전히 선택 사항이며 하위 호환됩니다. 기존 파일은 변경 없이 동작합니다.

**Q: 항상 V2를 사용해야 하나요?**
A: 향상된 성격 차원이 필요할 때 V2를 사용하세요. 기본적인 성격에는 V1으로 충분합니다.

**Q: V2가 동작하는지 어떻게 알 수 있나요?**
A: 추론 서버 로그에서 시스템 프롬프트를 확인하거나 상세 모드를 활성화하세요. V2 섹션이 나타납니다.

**Q: V1과 V2 데이터를 섞을 수 있나요?**
A: 네. V1 핵심 + 일부 V2 차원을 가질 수 있습니다. 시스템은 존재하는 것을 모두 사용합니다.

**Q: V2 기능을 V1으로 승급시키려면 어떻게 하나요?**
A: 성공 지표(사용자 피드백, 출력 품질)를 추적하세요. 차원의 가치가 입증되면 다음 마이너 버전에서 승급시킵니다.

---

## 함께 보기

- [V2 전략](./engineering/v2-strategy.md) - 메타 스타일 개발 전략
- `types-v2.ts` - V2 타입 정의
- `personality-prompt.ts` - V2 프롬프트 빌더

---

**상태**: 실험적 - 데이터와 피드백에 따라 변경될 수 있습니다.
