# Idiomark에 기여하기

기여에 관심을 가져주셔서 감사합니다! Idiomark는 개방형 프로토콜이며 커뮤니티의 기여를 환영합니다.

## 기여 방법

다양한 형태의 기여를 환영합니다:

- **어댑터** - 새 플랫폼을 위한 통합 구축 (바운티 획득!)
- **문서** - 가이드와 예시 개선
- **버그 리포트** - 문제 발견과 수정에 도움
- **기능 요청** - 개선 사항 제안
- **코드 리뷰** - 풀 리퀘스트 검토
- **커뮤니티** - 다른 사용자 돕기

### 어댑터 기여자

어댑터를 만들고 싶으신가요? 다음을 참고하세요:

- **[어댑터 기여 가이드](./contributing-adapters.md)** - 어댑터 빌드를 위한 단계별 가이드
- **[어댑터 품질 표준](./adapter-quality.md)** - 품질 기준과 체크리스트
- **[바운티](https://idiomark.org/bounties)** - 어댑터를 만들어 보수를 받으세요
- **[Hall of Fame](https://idiomark.org/hall-of-fame)** - 기여자 확인

## 빠른 시작

1. 리포지토리 포크
2. 포크 복제: `git clone https://github.com/YOUR_USERNAME/idiomark.git`
3. 의존성 설치: `pnpm install`
4. 변경 작업
5. 풀 리퀘스트 제출

## 개발

### 사전 요구 사항

- Node.js 18+
- pnpm 9+

### 설정

```bash
# Install dependencies
pnpm install

# Run in development mode
pnpm dev

# Run tests
pnpm test

# Build all packages
pnpm build
```

### 프로젝트 구조

```
idiomark/
├── packages/
│   ├── cli/          # Command-line interface
│   ├── core/         # Core extraction/validation logic
│   ├── sdk/          # Developer SDK
│   └── adapters/     # Platform adapters (Twitter, GitHub, etc.)
├── docs/             # Protocol specification
├── examples/         # Example .idiomark files
└── turbo.json        # Monorepo config
```

## 기여 가이드라인

### 코드 스타일

- 모든 새 코드에 TypeScript 사용
- 기존 코드 스타일 준수
- 내보내는 항목에 JSDoc 주석 추가
- 함수는 작고 집중적으로 유지

### 커밋 메시지

컨벤셔널 커밋을 사용하세요:

```
feat: add Twitter platform adapter
fix: resolve validation error for missing fields
docs: update spec with new personality dimensions
test: add tests for IdiomarkExtractor
```

### 변경 사항 제출

1. 새 브랜치 생성: `git checkout -b feature/my-feature`
2. 변경 작업
3. 새 기능에 대한 테스트 작성
4. 모든 테스트 통과 확인: `pnpm test`
5. 풀 리퀘스트 제출

## 이슈 보고

이슈를 보고할 때는 다음을 포함해 주세요:

- Idiomark 버전
- Node.js 버전
- 운영체제
- 재현 단계
- 기대 동작
- 실제 동작

## 문서

- **[빠른 시작 가이드](./quickstart.md)** - 5분 만에 시작하기
- **[프로토콜 명세](./spec.md)** - 완전한 프로토콜 명세
- **[어댑터 구현](./adapters-guide.md)** - 어댑터의 동작 방식
- **[SDK 문서](./sdk.md)** - 개발자 SDK 가이드
- **[예시](./examples.md)** - 사용 예시
- **[FAQ](./faq.md)** - 자주 묻는 질문

## 어댑터 기여 흐름

```mermaid
graph LR
    A[Choose Adapter] --> B[Claim Bounty]
    B --> C[Implement]
    C --> D[Test]
    D --> E[Submit PR]
    E --> F[Review]
    F --> G[Merge]
    G --> H[Get Paid!]
```

1. [bounties.yaml](https://github.com/idiomark/idiomarkengine/blob/main/bounties.yaml)에서 사용 가능한 어댑터 **둘러보기**
2. 이슈에 댓글을 달거나 CLI를 사용해 **클레임**
3. [contributing-adapters.md](./contributing-adapters.md)를 따라 **구현**
4. 커버리지 80% 이상을 확보하도록 **테스트**
5. [어댑터 템플릿](https://github.com/idiomark/idiomarkengine/blob/main/.github/PULL_REQUEST_TEMPLATE/adapter.md)으로 PR **제출**
6. 메인테이너와 함께 **리뷰** (승인 2개 이상 필요)
7. **병합** 후 바운티 지급 수령

## Hall of Fame

최상위 기여자는 [Hall of Fame](https://idiomark.org/hall-of-fame)에서 인정받습니다. 어댑터를 만들어 등록되세요!

## 라이선스

기여함으로써 귀하는 자신의 기여가 Business Source License 1.1에 따라 라이선스되는 것에 동의하게 됩니다.
