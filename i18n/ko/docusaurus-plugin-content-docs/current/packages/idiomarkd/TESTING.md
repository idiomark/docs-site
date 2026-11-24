# IdiomarkD 테스팅 가이드

IdiomarkD(Idiomark for Developers) 구현을 위한 포괄적인 테스팅 접근 방식입니다.

## 테스팅 전략

### 단위 테스트

**위치**: `packages/core/src/__tests__/`

| 테스트 스위트 | 목적 | 상태 |
|-----------|---------|--------|
| migration-idiomarkd.test.ts | Idiomark → IdiomarkD 하위 호환성 | ✅ |
| extraction-idiomarkd.test.ts | 코드 샘플 기반 행동 분석 | ✅ |
| integration-idiomarkd.test.ts | 플랫폼 독립적 통합 | ✅ |
| scenarios-idiomarkd.test.ts | 행동 시나리오 검증 | ✅ |

### 테스트 실행

```bash
# Run all tests
npm test

# Run specific test suite
npm test -- packages/core/src/__tests__/scenarios-idiomarkd.test.ts

# Run with coverage
npm run test:coverage
```

## 통합 테스트

### HTTP API 테스팅

IdiomarkD API 서버는 포트 4000에서 실행됩니다.

```bash
# Start the server
cd packages/idiomarkd-api
pnpm dev
```

**헬스 체크:**

```bash
curl http://localhost:4000/health
# Expected: {"status":"ok","service":"idiomarkd-api","version":"1.0.0","timestamp":"..."}
```

**Analyze 엔드포인트:**

```bash
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":[{"filePath":"test.ts","content":"const x = 1","language":"typescript"}]}'
```

**기대 응답:**

- 상태: 200
- 본문에 `behavioral`, `confidence`, `sampleCount`, `meta` 포함

**오류 케이스:**

```bash
# Missing code_samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{}'
# Expected: {"error":"code_samples array required","statusCode":400}

# Too many samples
curl -X POST http://localhost:4000/api/v1/analyze \
  -H "Content-Type: application/json" \
  -d '{"code_samples":['$(seq 1 101 | xargs -I{} echo '{"filePath":"test{}.ts","content":"x"}' | tr '\n' ',')']}'
# Expected: {"error":"max 100 samples per request","statusCode":400}
```

### 웹 플레이그라운드 테스팅

1. 모든 서비스를 시작합니다:
   ```bash
   # Terminal 1: Web app
   cd web && pnpm dev

   # Terminal 2: IdiomarkD API
   cd packages/idiomarkd-api && pnpm dev
   ```

2. [http://localhost:3000/playground/idiomarkd](http://localhost:3000/playground/idiomarkd)에 접속합니다

3. 테스트 케이스:
   - [ ] 빈 입력 시 유효성 검사 오류 표시
   - [ ] 단일 파일이 올바르게 분석됨
   - [ ] 여러 파일이 정상 동작함
   - [ ] 모든 탭에서 결과가 표시됨
   - [ ] Export 버튼이 동작함
   - [ ] 로딩 상태가 올바르게 표시됨

### 수동 테스트 체크리스트

#### 1. 코드 샘플 추출

- [ ] 공개 저장소에서 추출
- [ ] 비공개 저장소에서 추출
- [ ] 커스텀 샘플 크기로 추출
- [ ] 특정 파일 확장자로 추출
- [ ] 테스트 파일 제외하고 추출
- [ ] 저장소 누락 시 오류 처리 확인

#### 2. 행동 분석

- [ ] 인지 스타일 감지 확인
- [ ] 코드 구조 계산 확인
- [ ] 네이밍 컨벤션 추출 검증
- [ ] 오류 처리 패턴 검토
- [ ] 테스팅 접근 방식 분석
- [ ] 코드 리뷰 스타일 확인

#### 3. 프로필 유효성 검사

- [ ] IdiomarkD 스키마 대비 유효성 검사
- [ ] 필수 필드 존재 확인
- [ ] 신뢰도 점수 0-1 범위 확인
- [ ] enum 값 유효성 확인
- [ ] behavioral 레이어 완전성 검증

#### 4. 에디터 통합

- [ ] **VS Code**: 프로필 로드, 상태 표시줄 확인, 변환 적용
- [ ] **Cursor**: 프로필 로드, 프롬프트 주입 확인
- [ ] **Copilot**: 설정 주입 확인 (제한적 API)

## 시나리오 테스팅

### 인지 스타일

| 스타일 | 기대 코드 | 테스트 케이스 |
|--------|--------------|----------|
| iterative_refinement | 점진적 다듬기를 위한 반복문 | ✅ |
| divide_conquer | 모듈화된 함수 | ✅ |
| mvp_first | 단순 구현 우선 | ✅ |
| spike_first | 실험적 프로토타입 | ⏳ |

### 코드 구조

| 선호도 | 기대 패턴 | 테스트 케이스 |
|-----------|----------------|----------|
| 높은 함수형 (0.7+) | `.map()`, `.filter()` | ✅ |
| 낮은 함수형 (0.3-) | for 반복문 | ✅ |
| 짧은 함수 (`<20`) | 단일 목적 함수 | ✅ |

### 네이밍 컨벤션

| 컨벤션 | 변수 | 타입 | 상수 |
|-----------|----------|-------|----------|
| camelCase | `userName` | `UserService` | `MAX_RETRIES` | ✅ |
| PascalCase | `UserName` | `UserService` | `MaxRetries` | ⏳ |
| UPPER_SNAKE | `USER_NAME` | `USER_SERVICE` | `MAX_RETRIES` | ⏳ |

### 오류 처리

| 철학 | 패턴 | 테스트 케이스 |
|-----------|---------|----------|
| graceful_degradation | 반환과 함께 try-catch | ✅ |
| fail_fast | 조기 검증 throw | ✅ |
| defensive | 모든 곳에 null 체크 | ⏳ |

### 테스팅 접근 방식

| 성향 | 기대 패턴 | 테스트 케이스 |
|------------|----------------|----------|
| pragmatic_not_zealous | 핵심 경로 테스트 | ✅ |
| tdd_zealot | 모킹을 포함한 전체 커버리지 | ✅ |
| exploratory | 개발 중 테스트 작성 | ⏳ |

## 검증 기준

### 성공적인 테스트

- ✅ 모든 테스트 통과
- ✅ 신뢰도 점수가 합리적임 (> 0.5)
- ✅ 행동 차원이 수동 검사 결과와 일치
- ✅ 프로필이 오류 없이 검증 통과

### 조사 필요

- ⚠️ 낮은 신뢰도 (`< 0.5`)
- ⚠️ 샘플 간 일관성 없는 패턴
- ⚠️ 유효한 프로필에서의 테스트 실패

## 실제 개발자 검증

### 준비

1. **테스트 계획 수립**
   - 테스팅 시나리오 정의
   - 테스트 저장소 준비
   - 성공 기준 설정

2. **테스터 모집**
   - 개발자 3-5명 대상
   - 다양한 경험 수준 포함
   - 서로 다른 전문 분야 포함

3. **초기 프로필 생성**
   - 공개 코드에서 추출
   - IdiomarkD 파일 생성
   - 신뢰도 수준 문서화

4. **연구 수행**
   - 2주간의 테스팅 기간
   - 일일 피드백 체계
   - 주간 점검

5. **결과 분석**
   - 생성 결과 vs 기대 결과 비교
   - 정성적 피드백 수집
   - 불일치 문서화

### 성공 지표

- ✅ 생성된 코드가 "내 코드 같다" > 80%
- ✅ 행동 선호도 정확도 > 70%
- ✅ 프로덕션에서 사용할 의향 > 60%
- ✅ 전체 만족도 > 3.5/5

## 이슈 추적

테스팅 중 발견된 이슈를 문서화합니다:

| 이슈 | 심각도 | 설명 | 해결 |
|-------|----------|-------------|----------|
| 낮은 신뢰도 | 높음 | 샘플 수 부족 | 샘플 크기 증가 |
| 잘못된 패턴 | 중간 | 분석 오류 | 알고리즘 확인 |
| 유효성 검사 오류 | 낮음 | 스키마 불일치 | validator 업데이트 |
| 성능 | 높음 | 느린 추출 | AST 최적화 |

## 테스트 데이터

### 샘플 저장소

테스팅에 사용할 저장소:

**공개 저장소**:
- https://github.com/torvalds/linux - C, 중간 규모
- https://github.com/torvalds/typescript - TypeScript, 대규모
- https://github.com/vitejs/vite - 모던 패턴
- https://github.com/facebook/react - 인기 프레임워크

**테스트 계정**:
- 테스팅을 위한 전용 GitHub 계정 생성
- 충돌 방지를 위해 테스트 저장소 사용

## 지속적 통합

CI/CD 파이프라인에 추가합니다:

```yaml
# .github/workflows/test-idiomarkd.yml
name: Test IdiomarkD
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - run: npm install
      - run: npm test
```
