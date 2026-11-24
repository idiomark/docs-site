# PEP - Idiomark 확장 프로토콜

PEP는 특정 사용 사례를 위해 핵심 Idiomark를 확장하는 확장 프로토콜입니다.

## PEP란 무엇인가?

PEP(Idiomark Enhancement Proposal)는 다음과 같은 특화 모듈입니다:
- 특정 도메인이나 사용 사례를 위해 Idiomark를 확장합니다
- 자체 API 서버를 가집니다 (격리를 위함)
- 핵심 `@idiomark/core` 패키지를 사용합니다
- 독립적으로 활성화/비활성화할 수 있습니다

## 현재 PEP

| PEP | 포트 | 목적 | 상태 |
|-----|------|---------|--------|
| **Idiomark-Fun** | 3002 | 소셜 미디어 성격 로스트(roast) | ✅ 라이브 |
| **IdiomarkD** | 4000 | 개발자 코드 분석 | ✅ 라이브 |

## Idiomark-Fun

**목적:** 소셜 미디어 데이터로부터 재미있는 성격 로스트를 생성합니다.

**접근:**
- 웹: [http://localhost:3000/playground/idiomark-fun](http://localhost:3000/playground/idiomark-fun)
- API: `http://localhost:3002`

**예시:**

```bash
curl -X POST http://localhost:3002/api/v1/roast \
  -H "Content-Type: application/json" \
  -d '{
    "handle": "@username",
    "platform": "twitter"
  }'
```

**문서:** [Idiomark-Fun 백서](/whitepaper/idiomark-fun-v0)

## IdiomarkD

**목적:** 코드 샘플로부터 개발자의 행동 패턴을 분석합니다.

**접근:**
- 웹: [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)
- API: `http://localhost:4000`

**예시:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{
    "code_samples": [
      {
        "filePath": "src/utils.ts",
        "content": "export function add(a, b) { return a + b }"
      }
    ]
  }'
```

**문서:** [IdiomarkD 문서](/idiomarkd)

## 아키텍처

```
┌─────────────────────────────────────────────────────────────────┐
│                        Idiomark Ecosystem                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ┌─────────────────┐                                            │
│  │     Web UI      │  ← Next.js Frontend (localhost:3000)       │
│  │  /playground    │                                            │
│  │  /playground/   │                                            │
│  │    idiomark-fun      │                                            │
│  │  /playground/   │                                            │
│  │    idiomarkd         │                                            │
│  └────────┬────────┘                                            │
│           │                                                     │
│           ├──────────────────┬──────────────────┐               │
│           ▼                  ▼                  ▼               │
│  ┌─────────────────┐ ┌─────────────────┐ ┌─────────────────┐    │
│  │    Main API     │ │   Idiomark-Fun API   │ │    IdiomarkD API     │    │
│  │    :3000        │ │    :3002        │ │    :4000        │    │
│  │                 │ │                 │ │                 │    │
│  │ - Auth          │ │ - Roasts        │ │ - Code Analysis │    │
│  │ - Extraction    │ │ - Personality   │ │ - Behavioral    │    │
│  │ - Storage       │ │   Profiles      │ │   Patterns      │    │
│  └─────────────────┘ └─────────────────┘ └─────────────────┘    │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │                      @idiomark/core                               ││
│  │  - Type definitions                                         ││
│  │  - Validation schemas                                       ││
│  │  - Analysis engines                                         ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 별도 서버를 운영하는 이유

| 측면 | 격리의 이점 |
|--------|-------------------|
| **장애 격리** | PEP 크래시가 메인 API에 영향을 주지 않습니다 |
| **속도 제한** | 외부 API 제한이 격리됩니다 |
| **워크로드** | 무거운 CPU 작업이 메인 API를 차단하지 않습니다 |
| **롤백** | 사용자에게 영향을 주지 않고 PEP를 비활성화할 수 있습니다 |
| **확장** | PEP를 독립적으로 확장할 수 있습니다 |

## 모든 PEP 실행하기

```bash
# Terminal 1: Main web app
cd web && pnpm dev

# Terminal 2: Main API (optional if using web app only)
cd packages/api && pnpm dev

# Terminal 3: Idiomark-Fun
cd packages/api && pnpm dev  # or dedicated Idiomark-Fun server

# Terminal 4: IdiomarkD
cd packages/idiomarkd-api && pnpm dev
```

## 새로운 PEP 만들기

1. `packages/your-pep/`에 패키지 생성
2. 루트 `package.json`의 워크스페이스에 추가
3. 공유 기능에는 `@idiomark/core` 사용
4. Hono로 API 서버 생성
5. `web/app/playground/your-pep/`에 프런트엔드 페이지 추가
6. `web/components/navigation.tsx`에 내비게이션 링크 추가
7. `docs-site/docs/`에 문서화

## PEP 명세

모든 PEP는 다음을 준수해야 합니다:

1. 일관성을 위해 **Hono 프레임워크 사용**
2. 모니터링을 위한 **`/health` 엔드포인트 포함**
3. 보호를 위한 **속도 제한 구현**
4. 웹 접근을 위한 **CORS 지원**
5. `{ error: string, statusCode: number }` 형태의 **JSON 에러 반환**
6. API 응답에 **시맨틱 버저닝 사용**

PEP 서버 예시:

```typescript
import { Hono } from 'hono'
import { cors } from 'hono/cors'

const app = new Hono()

app.use(cors())

app.get('/health', (c) => c.json({ status: 'ok', service: 'my-pep' }))

app.post('/api/v1/process', async (c) => {
  try {
    const data = await c.req.json()
    // 데이터 처리
    return c.json({ result: '...' })
  } catch (error) {
    return c.json({ error: error.message, statusCode: 500 }, 500)
  }
})

export { app }
```

## 관련 문서

- [서비스 카탈로그](service-catalog.md)
- [API 레퍼런스](api-reference.md)
- [엔지니어링 표준](engineering/standards.md)
