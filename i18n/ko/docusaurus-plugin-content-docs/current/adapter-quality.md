# 어댑터 품질 표준

이 문서는 모든 Idiomark 어댑터가 공식 저장소에 채택되기 위해 충족해야 하는 품질 기준을 정의합니다.

## 개요 {#overview}

Idiomark 어댑터는 신뢰성, 보안, 유지보수성을 보장하기 위해 엄격한 품질 표준을 충족해야 합니다. 이 표준은 자동화된 CI/CD 검사와 수동 코드 리뷰를 통해 강제됩니다.

## 품질 체크리스트

### 1. 인터페이스 구현

- [ ] **BaseAdapter 인터페이스 구현**
  - `name` 프로퍼티는 고유한 문자열 식별자
  - `authenticate()` 메서드는 `Promise<boolean>` 반환
  - `fetchData()` 메서드는 `Promise<RawContent[]>` 반환
  - `normalize()` 메서드는 `NormalizedContent` 반환

```typescript
// 필수 인터페이스 구현
export class MyAdapter implements PlatformAdapter {
  readonly name: string = 'myplatform'
  authenticate(): Promise<boolean>
  fetchData(options: FetchOptions): Promise<RawContent[]>
  normalize(raw: RawContent): NormalizedContent
}
```

### 2. TypeScript 타입

- [ ] **포괄적인 타입 정의**
  - 모든 API 응답 타입이 `types.ts`에 정의됨
  - `any` 타입 미사용 (`raw` 데이터 필드 제외)
  - `tsconfig.json`에서 strict 모드 활성화
  - 내보내는 모든 함수에 타입 어노테이션 존재
  - 제네릭 타입이 적절히 제한됨

```typescript
// 좋은 예: 올바른 타이핑
interface APIResponse<T> {
  data: T[]
  pagination: PaginationInfo
}

// 나쁜 예: any 사용
interface APIResponse {
  data: any[]
}
```

- [ ] **타입 커버리지**: 100% (모든 코드가 타이핑됨)

### 3. 속도 제한

- [ ] **속도 제한 구현**
  - 플랫폼이 문서화한 속도 제한을 존중
  - 설정 가능한 속도 제한기 사용
  - `Retry-After` 헤더가 있을 때 처리
  - 재시도를 위한 지수 백오프 구현

```typescript
// 필수 속도 제한
class MyAdapter implements PlatformAdapter {
  private rateLimiter = new RateLimiter({
    requests: 300,
    window: 15 * 60 * 1000 // 15분
  })

  async fetchData(options: FetchOptions): Promise<RawContent[]> {
    await this.rateLimiter.wait() // 항상 속도 제한 적용
    // ... 데이터 가져오기
  }
}
```

### 4. 오류 처리

- [ ] **포괄적인 오류 처리**
  - 모든 API 호출을 try/catch로 감쌈
  - 실패 모드별로 구체적인 오류 타입 사용
  - 인증 오류를 속도 제한 오류와 구분
  - 네트워크 오류를 로깅하고 적절할 때 재시도
  - 사용자에게 명확한 오류 메시지 전달

```typescript
// 필수 오류 타입
export class AuthError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'AuthError'
  }
}

export class RateLimitError extends Error {
  constructor(retryAfter?: number) {
    super('Rate limit exceeded')
    this.name = 'RateLimitError'
    this.retryAfter = retryAfter
  }
  retryAfter?: number
}

export class NetworkError extends Error {
  constructor(message: string, public retryable: boolean = true) {
    super(message)
    this.name = 'NetworkError'
  }
}
```

- [ ] **오류 처리 체크리스트**:
  - [ ] 401 Unauthorized -> 명확한 메시지와 함께 `AuthError`
  - [ ] 403 Forbidden -> 권한 상세 정보와 함께 `AuthError`
  - [ ] 429 Too Many Requests -> 재시도 지연 정보와 함께 `RateLimitError`
  - [ ] 5xx 서버 오류 -> `NetworkError` (재시도 가능)
  - [ ] 네트워크 실패 -> `NetworkError` (재시도 가능)
  - [ ] 잘못된 형식의 응답 -> 상세 정보가 포함된 검증 오류

### 5. 테스트 커버리지

- [ ] **테스트 커버리지 > 80%**
  - 모든 공개 메서드의 단위 테스트
  - API 호출의 통합 테스트 (가능한 경우)
  - 오류 경로 테스트
  - 엣지 케이스 커버리지

```bash
# 필수 테스트 명령
pnpm test                      # Run all tests
pnpm test:coverage            # Generate coverage report
pnpm test:adapter myplatform  # Test specific adapter
```

- [ ] **테스트 요구 사항**:
  - [ ] 모든 메서드에 단위 테스트 존재
  - [ ] 인증 흐름 테스트됨
  - [ ] 다양한 입력으로 데이터 정규화 테스트됨
  - [ ] 오류 사례 테스트됨 (401, 429, 500, 네트워크 오류)
  - [ ] 속도 제한 테스트됨
  - [ ] 엣지 케이스 테스트됨 (빈 응답, 잘못된 데이터 등)

### 6. 문서화

- [ ] **완전한 README.md**
  - 어댑터 이름과 간략한 설명
  - 지원하는 데이터 유형 (게시물, 댓글 등)
  - 인증 설정 안내
  - API 문서 링크
  - 속도 제한 정보
  - 사용 예시 코드
  - 환경 변수 참조
  - 문제 해결 섹션

```markdown
# README.md Template

## @idiomark/adapter-myplatform

MyPlatform adapter for Idiomark personality extraction.

### Supported Data

- Posts
- Comments
- Reactions

### Authentication

This adapter uses OAuth 2.0. See [MyPlatform OAuth Guide](https://docs.myplatform.com/oauth) for setup.

### Rate Limits

- 300 requests per 15 minutes
- 10,000 requests per day

### Example Usage

\`\`\`typescript
import { MyPlatformAdapter } from '@idiomark/adapter-myplatform'

const adapter = new MyPlatformAdapter({
  accessToken: process.env.MYPLATFORM_TOKEN,
  userId: 'user123'
})

const data = await adapter.fetchData({ limit: 100 })
\`\`\`

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `MYPLATFORM_TOKEN` | Yes | OAuth access token |
| `MYPLATFORM_USER_ID` | Yes | Your user ID |

### Troubleshooting

**Issue**: "Invalid access token"
**Solution**: Ensure your token is not expired and has the correct scopes.
```

- [ ] **코드 주석**
  - 모든 공개 메서드에 JSDoc 주석 존재
  - 복잡한 로직은 주석으로 설명
  - 외부 API 호출은 출처 URL과 함께 문서화

### 7. 보안

- [ ] **하드코딩된 자격 증명 금지**
  - 소스 코드에 API 키, 토큰, 비밀번호 없음
  - 모든 자격 증명에 환경 변수 사용
  - `.env.example` 파일에 필요한 변수 명시

```typescript
// 좋은 예: 환경 변수 사용
const token = process.env.MYPLATFORM_TOKEN

// 나쁜 예: 하드코딩된 자격 증명
const token = 'sk_live_abc123...'
```

- [ ] **시크릿 스캐닝**
  - 모든 PR에서 유출된 시크릿 검사
  - `gitleaks` 또는 유사 도구 사용
  - `.env` 파일 절대 커밋 금지

- [ ] **자격 증명 처리**
  - [ ] 자격 증명은 생성자/설정을 통해 전달
  - [ ] 자격 증명은 절대 로깅되지 않음
  - [ ] 토큰은 사용 전에 검증됨
  - [ ] 오류 메시지에서 민감한 데이터는 마스킹됨

### 8. 빌드 품질

- [ ] **경고 없는 빌드**
  - `strict: true`로 TypeScript 컴파일 성공
  - ESLint 경고 없음
  - 사용하지 않는 의존성 없음
  - package.json에 올바른 필드 존재

```bash
# 필수 빌드 명령 - 모두 성공해야 함
pnpm build          # TypeScript compilation
pnpm lint           # ESLint checks
pnpm typecheck      # Type checking
```

### 9. 코드 스타일

- [ ] **프로젝트 컨벤션 준수**
  - 일관된 네이밍 (변수는 camelCase, 타입은 PascalCase)
  - 2칸 들여쓰기
  - 세미콜론 필수
  - 문자열은 큰따옴표
  - 최대 줄 길이: 100자

```typescript
// 좋은 스타일
async function fetchData(options: FetchOptions): Promise<RawContent[]> {
  const { limit = 100 } = options
  return await this.api.get('/posts', { limit })
}

// 나쁜 스타일
async function fetch_data(options:any){
  return await this.get('/posts')
}
```

### 10. 성능

- [ ] **효율적인 데이터 가져오기**
  - API 호출 최소화
  - 대용량 데이터셋에 페이지네이션 사용
  - 적절한 곳에 캐싱 구현
  - 중복 데이터 가져오기 회피

```typescript
// 좋은 예: 가능하면 요청 일괄 처리
const posts = await this.fetchPosts(limit)
const comments = await Promise.all(
  posts.map(post => this.fetchComments(post.id))
)

// 나쁜 예: 순차 요청
for (const post of posts) {
  await this.fetchComments(post.id) // 느림!
}
```

- [ ] **메모리 효율성**
  - 가능하면 큰 응답을 스트리밍
  - 사용 후 리소스 정리
  - 메모리 누수 회피 (이벤트 리스너, 타이머)

### 11. 데이터 품질

- [ ] **적절한 데이터 정규화**
  - 모든 필수 필드가 채워짐
  - 날짜는 ISO 8601 문자열
  - 텍스트 콘텐츠 정리됨 (HTML 제거 등)
  - 지표는 문자열이 아닌 숫자
  - 작성자 정보가 완전함

```typescript
// 필수 정규화 형식
{
  id: string
  platform: 'myplatform'
  type: 'post' | 'comment' | 'reply'
  text: string                    // Cleaned text content
  timestamp: string               // ISO 8601 format
  author: {
    id: string
    username: string
    name: string
  }
  metrics?: {
    likes?: number
    shares?: number
    replies?: number
  }
  raw: any                        // Preserve original data
}
```

### 12. 메타데이터

- [ ] **패키지 메타데이터**
  - `package.json`에 모든 필수 필드 존재
  - 버전은 semver 준수
  - 설명이 명확하고 정확함
  - 키워드에 'idiomark', 'adapter', 플랫폼 이름 포함
  - repository 필드가 Idiomark 리포지토리를 가리킴

```json
{
  "name": "@idiomark/adapter-myplatform",
  "version": "1.0.0",
  "description": "MyPlatform adapter for Idiomark personality extraction",
  "keywords": ["idiomark", "adapter", "myplatform", "personality"],
  "repository": {
    "type": "git",
    "url": "https://github.com/idiomark/idiomarkengine.git",
    "directory": "packages/adapters/myplatform"
  }
}
```

## 자동화 검사

### CI/CD 파이프라인

모든 어댑터는 CI에서 자동으로 검사됩니다:

```yaml
# .github/workflows/adapter-test.yml
steps:
  - name: Build adapter
    run: pnpm build --filter @idiomark/adapter-${{ adapter }}

  - name: Type check
    run: pnpm typecheck --filter @idiomark/adapter-${{ adapter }}

  - name: Lint
    run: pnpm lint --filter @idiomark/adapter-${{ adapter }}

  - name: Run tests
    run: pnpm test --filter @idiomark/adapter-${{ adapter }}

  - name: Check coverage
    run: pnpm test:coverage --filter @idiomark/adapter-${{ adapter }}
```

### 검증 스크립트

제출 전에 실행하세요:

```bash
# Validate adapter against all quality standards
pnpm adapter validate myplatform

# Output:
# ✅ Implements PlatformAdapter interface
# ✅ TypeScript types are complete
# ✅ Rate limiting is configured
# ✅ Error handling is comprehensive
# ✅ Test coverage: 87.5% (>80% required)
# ✅ README is complete
# ✅ No hardcoded credentials
# ✅ Build succeeds
# ✅ All checks passed!
```

## 수동 리뷰 기준

### 코드 리뷰 체크리스트

메인테이너는 다음을 수동으로 확인합니다:

1. **아키텍처**
   - 관심사의 깔끔한 분리
   - 의존성 주입의 적절한 사용
   - 코드 중복 없음
   - 어댑터 템플릿 준수

2. **보안**
   - 입력 검증
   - 출력 인코딩
   - 안전한 자격 증명 처리
   - 로그에 민감한 데이터 없음

3. **문서화**
   - 예시가 포함된 명확한 README
   - 복잡한 로직에 대한 인라인 주석
   - 정확한 API 문서
   - 유용한 문제 해결 가이드

4. **테스팅**
   - 테스트가 정상 경로를 커버
   - 테스트가 오류 경로를 커버
   - 테스트가 유지보수 가능함
   - 목 데이터가 현실적임

## 흔한 거절 사유

| 문제 | 중요한 이유 | 해결 방법 |
|-------|----------------|------------|
| 하드코딩된 자격 증명 | 보안 위험 | 환경 변수 사용 |
| 오류 처리 누락 | 어댑터가 크래시함 | 구체적인 오류 타입과 함께 try/catch 추가 |
| 속도 제한 없음 | API 한도 초과 | 속도 제한기 구현 |
| 낮은 테스트 커버리지 | 버그가 사용자에게 도달 | 테스트 추가 |
| 타입 누락 | 런타임 오류 | TypeScript 타입 추가 |
| 문서화 없음 | 다른 사람이 사용 불가 | 완전한 README 작성 |
| 경고와 함께 빌드됨 | 품질 우려 | 모든 경고 수정 |

## 새 어댑터용 템플릿

공식 어댑터 템플릿을 사용하세요:

```bash
# Generate a new adapter with all required scaffolding
pnpm cli generate adapter

# Or manually copy the template
cp -r templates/adapter-template packages/adapters/myplatform
```

템플릿에 포함된 것:

- 사전 설정된 TypeScript 설정
- 예시 구현
- 테스트 스캐폴딩
- README 템플릿
- CI/CD 설정

## 리소스 {#resources}

- [어댑터 구현 가이드](./contributing-adapters.md)
- [PlatformAdapter 인터페이스](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts)
- [어댑터 예시](https://github.com/idiomark/idiomarkengine/tree/main/packages/adapters)
- [검증 스크립트](https://github.com/idiomark/idiomarkengine/blob/main/scripts/validate-adapter.ts)

---

**기억하세요**: 품질 표준은 Idiomark 어댑터가 신뢰할 수 있고, 안전하며, 유지보수 가능하도록 보장하기 위해 존재합니다. 의문이 들 때는 GitHub Discussion이나 PR에서 물어보세요!
