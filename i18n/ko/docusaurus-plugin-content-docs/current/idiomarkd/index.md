# IdiomarkD - Idiomark for Developers

IdiomarkD(Idiomark for Developers)는 코드 샘플에서 개발자 행동 패턴을 분석하기 위한 **PEP(Idiomark Enhancement Proposal)**입니다.

## v1: 정적 행동 분석

정적 코드 샘플에서 개발자 행동 패턴을 분석합니다 - git 히스토리가 필요 없습니다.

### 분석 대상

| 차원 | 분석 내용 | 예시 |
|-----------|----------|--------|
| **인지 스타일** | 반복문 패턴, 주석, 반복 작업 | `for` 반복문 vs `.map()`, TODO/FIXME 빈도 |
| **코드 구조** | 함수 길이, 중첩 깊이, 구성 방식 | 3계층 중첩 = 높은 복잡도 허용도 |
| **네이밍** | 변수 컨벤션, 약어 | `camelCase` vs `UPPER_SNAKE` |
| **오류 처리** | try/catch 패턴, 로깅 | 우아한 성능 저하 vs fail-fast |
| **테스팅** | 테스트 대비 코드 비율, 모킹 전략 | TDD 광신도 vs 탐험가 |
| **코드 리뷰** | 주석, 문서화 스타일 | 협업적 vs 직설적 |

---

## API 엔드포인트

### POST /api/v1/analyze

코드 샘플에서 개발자 행동 패턴을 분석합니다.

**Base URL:** `http://localhost:4000`

#### 요청

```json
{
  "code_samples": [
    {
      "filePath": "src/components/Button.tsx",
      "content": "export function Button() {\n  return <button>Click</button>\n}",
      "language": "typescript"
    },
    {
      "filePath": "src/utils/helpers.ts",
      "content": "export const formatDate = (date: Date) => {...}",
      "language": "typescript"
    }
  ]
}
```

**제한:**
- 요청당 최대 100개 샘플
- 샘플당 최대 100KB
- 분당 100회 요청으로 속도 제한

#### 응답

```json
{
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimentation",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.65,
      "max_function_length": 18,
      "complexity_tolerance": "moderate",
      "file_organization": "co_located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
      },
      "abbreviations": ["ctx", "fmt", "cfg"],
      "anti_patterns": ["data", "temp", "obj"]
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "always_include_trace",
      "logging_level": "info"
    },
    "testing": {
      "temperament": "pragmatic_not_zealous",
      "coverage_threshold": 0.72,
      "test_external_dependencies": true,
      "mock_strategy": "mixed"
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["asynchronous_patterns", "error_handling", "logging"],
      "nit_picks": ["console_logs", "magic_numbers"]
    }
  },
  "confidence": {
    "overall": 0.82,
    "cognitive_style": 0.85,
    "code_structure": 0.78,
    "naming": 0.88,
    "error_handling": 0.75,
    "testing": 0.80,
    "code_review": 0.76
  },
  "sampleCount": 42,
  "analyzedAt": "2026-02-14T12:00:00.000Z",
  "meta": {
    "processedAt": "2026-02-14T12:00:05.123Z",
    "processingTimeMs": 123,
    "apiVersion": "1.0.0"
  }
}
```

---

## CLI 사용법

```bash
# Analyze local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd

# Analyze specific file
npx @idiomark/core analyze-code ./src/components/Button.tsx --format=idiomarkd

# Save to file
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd
```

---

## v2: 진화 패턴 (계획됨)

향후 작업 - git 히스토리와 커밋 패턴 분석.

**계획된 기능:**
- 커밋 패턴 감지 (점진적 vs 빅뱅)
- 체인지 분석 (커밋당 변경된 파일)
- PR/이슈 협업 스타일
- 수정 소요 시간
- 코드 리뷰 응답성

참고: [v2 향후 작업](/idiomarkd/v2-future)

---

## 헬스 체크

### GET /health

```bash
curl http://localhost:4000/health
```

```json
{
  "status": "ok",
  "service": "idiomarkd-api",
  "version": "1.0.0",
  "timestamp": "2026-02-14T12:00:00.000Z"
}
```

---

## 환경 변수

| 변수 | 설명 | 기본값 |
|----------|-------------|---------|
| `PORT` | 서버 포트 | 4000 |
| `HOST` | 서버 호스트 | 0.0.0.0 |
| `GITHUB_TOKEN` | GitHub API 토큰 (향후 사용) | - |
| `RATE_LIMIT_PER_MIN` | 분당 요청 수 | 100 |
| `LOG_LEVEL` | 로깅 상세 수준 | info |

---

## TypeScript 타입

```typescript
import type { CodeSample, BehavioralAnalysisResult } from '@idiomark/core/types-dev'

const samples: CodeSample[] = [
  {
    filePath: 'src/index.ts',
    content: 'export function main() {}',
    language: 'typescript',
    metadata: {
      commitHash: 'abc123',
      timestamp: '2026-02-14T12:00:00Z',
      author: 'developer'
    }
  }
]

const result: BehavioralAnalysisResult = await analyzeDeveloperBehavior(samples)
```

---

## 아키텍처

IdiomarkD v1은 별도의 서비스로 **포트 4000**에서 실행됩니다:

| 서비스 | 포트 | 용도 |
|---------|------|---------|
| **메인 API** | 3000 | 소셜 미디어 프로필용 Idiomark |
| **IdiomarkD API** | 4000 | 개발자를 위한 정적 행동 분석 |

**왜 분리했나요?**
- IdiomarkD는 CPU 집약적입니다 (코드 파싱)
- GitHub API 속도 제한이 메인 API에 영향을 주지 않습니다
- 독립적인 배포/롤백
- 개별적인 확장 가능

---

## 함께 보기

- [SDK 가이드](../sdk.md) - 프로그래매틱 Idiomark 사용
- [CLI 참조](../cli.md) - 커맨드라인 도구
