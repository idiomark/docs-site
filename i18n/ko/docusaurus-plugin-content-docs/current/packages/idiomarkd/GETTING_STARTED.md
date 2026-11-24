# IdiomarkD 시작하기 가이드

IdiomarkD(Idiomark for Developers)를 사용해 개발자 행동 프로필을 캡처하고 적용하기 위한 퀵스타트 가이드입니다.

## IdiomarkD란 무엇인가요?

IdiomarkD는 개발자를 위해 Idiomark를 확장한 것입니다. 다음을 캡처합니다:

- **행동 레이어(Behavioral Layer)**: 문제에 접근하는 방식, 코드 구조화, 네이밍, 오류 처리, 테스팅, 코드 리뷰 방식
- **AI 성격 레이어(AI Personality Layer)**: AI 도구가 당신을 어떻게 표현하고 코드를 생성해야 하는지
- **환경 레이어(Environmental Layer)**(선택): 테마, 글꼴 크기 같은 에디터 선호 설정

## 왜 IdiomarkD인가요?

AI가 생성한 코드는 다음 이유 때문에 종종 "내 코드 같지 않게" 느껴집니다:

1. **일관성 없는 스타일**: 뒤섞인 네이밍, 서로 다른 주석 패턴
2. **잘못된 접근 방식**: 함수형을 선호하는데 명령형으로, 재귀를 선호하는데 반복문으로 작성
3. **맥락 부재**: AI는 당신의 오류 처리 철학을 모릅니다
4. **획일적인 주석**: 간결함을 선호하는데 장황하게, 상세함을 선호하는데 짧게 설명

IdiomarkD는 AI 도구가 사용할 수 있는 **기계 판독 가능한 행동 프로필**을 제공함으로써 이 문제들을 해결합니다.

## 빠른 시작

### 옵션 1: 웹 플레이그라운드 (가장 쉬움)

1. IdiomarkD API 서버를 시작합니다:
   ```bash
   cd packages/idiomarkd-api
   pnpm dev
   ```

2. [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)에 접속합니다

3. 코드 샘플을 붙여넣고 "Analyze"를 클릭합니다

### 옵션 2: HTTP API

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a: number, b: number) {\n  return a + b\n}",
        "language": "typescript"
      }
    ]
  }'
```

### 옵션 3: IdiomarkD 프로필 생성하기

**옵션 A: 수동 생성**

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "id": "my-developer-profile",
  "metadata": {
    "identity": {
      "name": "Your Name"
    },
    "created": "2026-02-13T00:00:00Z",
    "updated": "2026-02-13T00:00:00Z",
    "sources": ["manual"]
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.8,
      "max_function_length": 30,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["architecture", "maintainability", "security"],
      "nit_picks": ["inconsistency", "no_tests", "silent_failures"]
    }
  },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_but_casual",
        "certainty": "confident_with_edges"
      },
      "formality": 0.6,
      "humor": 0.3,
      "enthusiasm": 0.7,
      "directness": 0.5
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "selective",
      "comment_style": "why_not_what",
      "docstring_preference": "jsdoc"
    },
    "interaction": {
      "question_response_style": "direct_with_options",
      "error_communication": "explain_then_fix",
      "suggestion_openness": "high_but_skeptical"
    }
  }
}
```

**옵션 B: 내 코드에서 추출**

```bash
# Using the CLI
idiomark extract:developer --github -u <your-username> -t <your-token> --output my-profile.idiomarkd.json
```

### 2. 프로필 유효성 검사

```bash
idiomark validate my-profile.idiomarkd.json
```

### 3. 프로필 사용하기

**VS Code 익스텐션** ([VS Code 익스텐션](/vscode-extension) 참고)

1. 커맨드 팔레트를 엽니다 (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
2. "IdiomarkD: Load Profile"을 선택합니다
3. `my-profile.idiomarkd.json` 파일을 선택합니다
4. 프로필이 로드되고 상태 표시줄이 갱신됩니다

**Cursor 통합** ([Cursor 통합](/ide-integrations) 참고)

```bash
export IdiomarkD_PROFILE=/path/to/my-profile.idiomarkd.json
cursor .
```

## 프로필 이해하기

### 인지 스타일 (Cognitive Style)

| 값 | 설명 | 예시 |
|-------|-------------|---------|
| `iterative_refinement` | 반복을 통해 점진적으로 솔루션을 만듦 | 테스트하면서 코드를 점진적으로 개선 |
| `divide_conquer` | 문제를 작은 모듈로 분할 | 관심사의 깔끔한 분리 |
| `mvp_first` | 기본 기능을 먼저 동작하게 만듦 | 다듬기 전 빠른 프로토타이핑 |
| `spike_first` | 구현 전 실험적 프로토타입 제작 | 개념 증명 탐색 |

### 코드 구조

| 필드 | 범위 | 설명 |
|-------|-------|-------------|
| `functional_preference` | 0.0-1.0 | 높을수록 함수형 스타일 (map/filter/reduce) |
| `max_function_length` | 제한 없음 | 줄 단위 평균 함수 길이 |
| `complexity_tolerance` | `minimal`, `moderate`, `high` | 중첩 깊이 허용도 |
| `file_organization` | `co-located`, `domain_driven`, `layered` | 코드 파일 구성 방식 |

### 오류 처리

| 철학 | 설명 |
|----------|-------------|
| `graceful_degradation` | 오류 반환과 함께 try-catch 사용 | 우아하게 성능 저하 후 실행 계속 |
| `fail_fast` | 오류를 즉시 throw | 입력 검증, 조기 실패 |
| `defensive` | 광범위한 검증 | null 체크, 방어적 복사 |

## 행동 차원

### 1. 인지 스타일
- **문제 해결**: 복잡한 문제에 어떻게 접근하나요?
- **학습 스타일**: 새로운 기술을 어떻게 학습하나요?
- **문서화**: 코드 우선인가요, 주석 우선인가요?

### 2. 코드 구조
- **함수형 선호도**: 명령형 vs 함수형
- **함수 길이**: 함수당 평균 줄 수
- **복잡도**: 최소, 중간, 높은 중첩 허용도
- **구성**: co-located, 도메인 주도, 레이어드

### 3. 네이밍
- **철학**: 서술적인가요, 간결한가요?
- **변수**: camelCase, PascalCase, UPPER_SNAKE?
- **타입**: 타입 네이밍 컨벤션
- **상수**: 상수 네이밍 컨벤션

### 4. 오류 처리
- **철학**: 오류에 대한 접근 방식
- **Fail Fast**: 즉시 throw하나요, 먼저 검증하나요?
- **오류 컨텍스트**: 스택 트레이스인가요, 오류 시에만인가요?
- **로깅**: silent, fatal, error, warn, info, debug?

### 5. 테스팅
- **성향**: 실용주의, TDD 광신도, 탐험가?
- **커버리지**: 목표 커버리지 임계값 (0.0-1.0)
- **외부 의존성**: 실제 API를 테스트하나요, 모두 모킹하나요?
- **모킹**: 외부 전용, 혼합, 최소?

### 6. 코드 리뷰
- **스타일**: 협업, 직설적, 멘토링?
- **중점 영역**: 리뷰에서 가장 중요하게 보는 것은?
- **자잘한 지적**: 주석을 유발하는 흔한 문제

## AI 성격 레이어

### 보이스 (Voice)
- **톤**: 전문적, 캐주얼, 기술적, 친근함
- **확신도**: 단서를 붙인 확신, 매우 확실, 불확실
- **격식**: 0.0 (캐주얼) ~ 1.0 (격식)
- **유머**: 0.0 ~ 1.0
- **열정**: 0.0 ~ 1.0
- **직설력**: 0.0 ~ 1.0

### 코드 생성
- **패턴 선호**: 라이브러리를 사용하나요, raw 코드를 쓰나요?
- **설명 포함**: 항상, 선택적, 아니면 없음?
- **주석 스타일**: 이유 중심, 결과만, 이유+방법?
- **독스트링**: JSDoc, TSDoc, 없음?

### 상호작용
- **질문**: 옵션과 함께 직접적으로, 소크라테스식, 설명형?
- **오류**: 설명 후 수정, 수정만, 인지만?
- **제안**: 높지만 회의적, 균형, 보수적?

## 유효성 검사

유효한 IdiomarkD 파일은 다음을 포함해야 합니다:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer"
}
```

필수 필드:
- ✅ `identity`를 포함한 `metadata`
- ✅ 6개 하위 차원 전체를 포함한 `behavioral`

선택 필드:
- ⭕ `ai_personality` 레이어
- ⭕ `environmental` 레이어

## 신뢰도 점수

모든 분석에는 신뢰도 점수(0.0-1.0)가 포함됩니다:

- **전체(Overall)**: 모든 차원의 평균
- **차원별**: 각 행동 차원의 개별 신뢰도

**점수 해석:**
- **0.9-1.0**: 매우 높은 신뢰 - 명확한 패턴, 풍부한 근거
- **0.7-0.8**: 높은 신뢰 - 강한 패턴, 좋은 근거
- **0.5-0.6**: 보통 - 일부 패턴, 제한된 근거
- **0.3-0.4**: 낮은 신뢰 - 약한 패턴, 최소한의 근거
- **0.0-0.2**: 매우 낮은 신뢰 - 명확한 패턴 없음, 데이터 부족

## 파일 구조

```
your-project/
├── docs/
│   └── idiomarkd/
│       ├── GETTING_STARTED.md (this file)
│       ├── API_REFERENCE.md
│       ├── FIELD_DEFINITIONS.md
│       └── ...
├── packages/
│   ├── core/
│   │   └── src/
│   │       ├── types-dev.ts (type definitions)
│   │       ├── schemas-dev.ts (Zod schemas)
│   │       ├── validator-dev.ts (validation logic)
│   │       ├── analyzer-dev.ts (behavioral analysis)
│   │       └── integration-dev.ts (platform-agnostic API)
│   ├── cli/
│   │   └── src/
│   │       └── commands/
│   │           └── extract-developer.ts (CLI extraction)
│   ├── adapters/
│   │   └── github/
│   │       └── src/
│   │           ├── index.ts (GitHub adapter)
│   │           └── developer-extractor.ts (code sample fetcher)
│   └── vscode-extension/
│       └── src/
│           └── extension.ts (VS Code extension)
```

## 다음 단계

1. **프로필 생성** - 추출 또는 수동 생성 사용
2. **검증** - CLI로 구조 확인
3. **통합** - 에디터에서 사용 (VS Code, Cursor 등)
4. **반복** - 사용하면서 다듬기

## 문제 해결

### 추출 실패

**문제**: "No code samples found"
- **원인**: 비공개 저장소 또는 TypeScript/JavaScript 파일 없음
- **해결**: 토큰에 `repo` 스코프 추가, 저장소에 코드 파일 있는지 확인

**문제**: "GitHub authentication failed"
- **원인**: 잘못되었거나 만료된 토큰
- **해결**: 새 토큰 생성, 권한 확인

### 유효성 검사 오류

**문제**: "Invalid IdiomarkD file"
- **원인**: 필수 필드 누락, 잘못된 enum 값
- **해결**: 스키마 대비 프로필 확인, 오류 수정

### 통합 문제

**문제**: "Profile not applying in Cursor"
- **원인**: 환경 변수가 올바르게 설정되지 않음
- **해결**: `IdiomarkD_PROFILE`에 전체 경로 설정, Cursor 재시작

**문제**: "Copilot not recognizing profile"
- **원인**: 설정 전용 API, 제한된 Copilot 기능
- **해결**: 힌트가 담긴 코드 주석, 커스텀 스니펫 사용

## 리소스

- [설치 가이드](/installation) - Idiomark 프로토콜 전체 설치
- [테스팅 가이드](TESTING.md) - IdiomarkD 테스트 방법
- [API 참조](API_REFERENCE.md) - 완전한 API 문서
- 통합 가이드 - 도구와의 통합 방법
- 필드 정의 - 상세 필드 설명

## 지원

- **GitHub Issues**: https://github.com/idiomark/idiomarkengine/issues
- **Discussions**: https://github.com/orgs/idiomark-community/discussions
