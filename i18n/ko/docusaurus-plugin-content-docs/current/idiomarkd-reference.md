# IdiomarkD - 개발자용 Idiomark

IdiomarkD(개발자용 Idiomark)는 코드 샘플에서 개발자 행동 패턴을 분석하기 위한 PEP(Idiomark Enhancement Proposal)입니다.

## IdiomarkD란?

IdiomarkD는 개발자가 무엇을 작성하는지뿐 아니라 어떻게 작성하는지를 포착합니다. 다음을 분석합니다:

| 차원 | 분석 항목 | 감지 예시 |
|-----------|----------|-------------------|
| **인지 스타일** | 루프 패턴, 주석, 반복 | `for` 루프 vs `.map()`, TODO/FIXME 빈도 |
| **코드 구조** | 함수 길이, 중첩 깊이, 구성 | 3단계 중첩 = 높은 복잡도 허용치 |
| **네이밍** | 변수 컨벤션, 축약어 | `camelCase` vs `UPPER_SNAKE` |
| **오류 처리** | try/catch 패턴, 로깅 | 우아한 처리 vs fail-fast |
| **테스팅** | 테스트-코드 비율, 목(mock) 전략 | TDD 광신도 vs 탐험적 접근 |
| **코드 리뷰** | 코멘트, 문서화 스타일 | 협업적 vs 직설적 |

## 아키텍처 {#architecture}

IdiomarkD는 격리를 위해 독립형 API 서버로 실행됩니다:

```
Main API (3000)    → Social media personality extraction
Idiomark-Fun API (3002) → Social media personality roasts
IdiomarkD API (4000)    → Developer code analysis ← YOU ARE HERE
```

## 빠른 시작

### 옵션 1: 웹 플레이그라운드

[http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd) 방문

### 옵션 2: API 직접 호출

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

### 옵션 3: 프로그래밍 방식

```typescript
import { analyzeDeveloperBehavior, type CodeSample } from '@idiomark/core/analyzer-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/utils.ts',
    content: '...',
    language: 'typescript'
  }
]

const result = await analyzeDeveloperBehavior(samples)
console.log(result.behavioral.cognitive_style.problem_solving)
```

## API 레퍼런스

### POST /api/v1/analyze

코드 샘플의 행동 패턴을 분석합니다.

**요청:**

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() { ... }",
      "language": "typescript"
    }
  ]
}
```

**응답:**

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "function_length_preference": "short",
      "nesting_tolerance": "moderate",
      "organization_style": "co-located"
    },
    "naming": {
      "variable_style": "camelCase",
      "function_style": "camelCase",
      "constant_style": "UPPER_SNAKE"
    },
    "error_handling": {
      "approach": "graceful_degradation",
      "logging_style": "warn",
      "recovery_pattern": "try_catch"
    },
    "testing": {
      "strategy": "pragmatic",
      "coverage_preference": "moderate",
      "mock_usage": "external_only"
    },
    "code_review": {
      "comment_frequency": "selective",
      "documentation_style": "brief",
      "collaboration_style": "collaborative"
    }
  },
  "confidence": {
    "overall": 0.85,
    "cognitive_style": 0.9,
    "code_structure": 0.8,
    "naming": 0.95,
    "error_handling": 0.7,
    "testing": 0.75,
    "code_review": 0.6
  },
  "sampleCount": 42,
  "meta": {
    "processedAt": "2026-02-15T12:00:00Z",
    "processingTimeMs": 150,
    "apiVersion": "1.0.0"
  }
}
```

## 행동 차원

### 인지 스타일

개발자가 문제에 접근하는 방식:

| 값 | 설명 |
|-------|-------------|
| `iterative_refinement` | 루프와 반복 개선으로 점진적으로 구축 |
| `divide_conquer` | 문제를 작고 격리된 모듈로 분할 |
| `mvp_first` | 기본 기능을 먼저 동작하게 만듦 |
| `spike_first` | 구현 전 실험적 프로토타입 작성 |

### 코드 구조

개발자가 코드를 구성하는 방식:

| 필드 | 값 |
|-------|--------|
| `function_length_preference` | `short` (&lt;10 lines), `medium` (10-30), `long` (&gt;30) |
| `nesting_tolerance` | `minimal` (1-2), `moderate` (3-4), `high` (5+) |
| `organization_style` | `co-located`, `domain_driven`, `layered` |

### 네이밍 컨벤션

변수와 함수의 네이밍 패턴:

| 컨벤션 | 예시 |
|------------|---------|
| `camelCase` | `userName`, `getUserById` |
| `PascalCase` | `UserName`, `GetUserById` |
| `UPPER_SNAKE` | `USER_NAME`, `MAX_RETRIES` |
| `kebab-case` | `user-name` (files) |

### 오류 처리

오류와 실패에 대한 접근 방식:

| 접근 | 설명 |
|----------|-------------|
| `graceful_degradation` | 폴백을 포함한 try-catch, 실행 계속 |
| `fail_fast` | 잘못된 입력 시 즉시 throw |
| `defensive` | 철저한 검증, null 체크 |

### 테스팅 전략

| 전략 | 설명 |
|----------|-------------|
| `tdd_zealot` | 테스트 우선, 100% 커버리지 목표 |
| `pragmatic` | 핵심 경로 테스트, 70% 커버리지 |
| `exploratory` | 수동 테스팅, 최소한의 자동화 테스트 |

### 코드 리뷰 스타일

| 스타일 | 설명 |
|-------|-------------|
| `collaborative` | 제안, 설명, 가르침 |
| `direct` | 간결한 피드백, 문제에 집중 |
| `mentoring` | 상세한 설명, 코드 예시 |

## 신뢰도 점수

모든 분석에는 신뢰도 점수(0.0-1.0)가 포함됩니다:

| 점수 | 해석 |
|-------|----------------|
| 0.9-1.0 | 매우 높음 - 뚜렷한 패턴, 풍부한 근거 |
| 0.7-0.8 | 높음 - 강한 패턴, 좋은 근거 |
| 0.5-0.6 | 중간 - 일부 패턴, 제한된 근거 |
| 0.3-0.4 | 낮음 - 약한 패턴, 최소한의 근거 |
| 0.0-0.2 | 매우 낮음 - 뚜렷한 패턴 없음, 데이터 부족 |

## 제한

| 제한 | 값 |
|-------|-------|
| 요청당 최대 샘플 수 | 100 |
| 최대 샘플 크기 | 100KB |
| 속도 제한 | 분당 100회 요청/IP |

## 서버 실행

```bash
# From repository root
cd packages/idiomarkd-api
pnpm install
pnpm dev

# Server runs on http://localhost:4000
```

## v1 vs v2

| 버전 | 내용 | 상태 |
|---------|------|--------|
| **v1** | 정적 코드 분석 (현재) | ✅ 구현됨 |
| **v2** | Git 이력/변화 패턴 | 📋 계획됨 |

IdiomarkD v2는 다음을 분석할 예정입니다:
- 커밋 패턴 (점진적 vs 한 번에 대규모)
- 체인지(churn) 분석 (커밋당 변경 파일 수)
- PR/이슈 협업 스타일
- 수정 소요 시간

## 관련 문서

- [IdiomarkD 문서](/idiomarkd) - IdiomarkD 전체 레퍼런스
- [코어 패키지](https://github.com/idiomark/idiomarkengine/tree/main/packages/core)
- [웹 플레이그라운드](http://localhost:3000/playground/idiomarkd)
