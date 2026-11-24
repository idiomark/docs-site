# Idiomark - 개발자 온보딩 가이드

> **마지막 업데이트**: 2026-02-11
> **Idiomark 팀에 오신 것을 환영합니다!**

## 목차

1. [환영](#welcome)
2. [1일차: 설정](#day-1-setup)
3. [1주차: 기초](#week-1-foundation)
4. [2주차: 첫 기여](#week-2-first-contribution)
5. [1개월차: 숙련](#month-1-proficiency)
6. [리소스](#resources)
7. [도움 받기](#getting-help)

---

## 환영 {#welcome}

Idiomark 팀에 합류하게 되어 기쁩니다! 이 가이드는 빠르고 편안하게 적응하는 데 도움이 될 것입니다.

### Idiomark란?

Idiomark는 AI 애플리케이션을 위한 인간의 성격과 커뮤니케이션 스타일을 표현하는 오픈 표준입니다. 다음과 같이 생각할 수 있습니다:

- **"성격을 위한 OAuth"** - 성격을 표현하는 표준 방식
- **"성격 피드를 위한 RSS"** - 이식 가능한 성격 프로필
- **"성격을 위한 ActivityPub"** - 연합(federated) 성격 데이터

### 우리의 미션

> "AI 애플리케이션을 위한 성격 모델링의 민주화"

우리는 성격이 다음과 같아야 한다고 믿습니다:

- **이식성** - AI 서비스 간에 성격을 이동
- **투명성** - AI가 당신을 어떻게 인식하는지 이해
- **통제권** - 무엇을 누구와 공유할지 결정

### 우리의 문화

| 가치                    | 의미                               |
| ------------------------ | ------------------------------------------- |
| **기본은 열린 것**      | 내부 도구가 아닌 공개용으로 빌드    |
| **자신 있게 출시** | 병합 전에 테스트, 문서, 마무리      |
| **공개적으로 배우기**      | 진행 상황, 실패, 배운 점 공유     |
| **사용자 자율성 존중**  | 프라이버시와 사용자 통제는 타협 불가 |

---

## 1일차: 설정 {#day-1-setup}

### 1. 환경 설정 (30분)

#### 사전 준비

다음이 있는지 확인하세요:

| 도구        | 최소 버전 | 확인 방법       |
| ----------- | --------------- | ---------------- |
| **Node.js** | 18.x LTS        | `node --version` |
| **pnpm**    | 9.x             | `pnpm --version` |
| **Git**     | 2.x             | `git --version`  |
| **VS Code** | 최신          | `code --version` |

#### pnpm 설치 (아직 없다면)

```bash
npm install -g pnpm
```

### 2. 저장소 클론 (5분)

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark

# Install dependencies
pnpm install

# Verify installation
pnpm -r build
pnpm test
```

### 3. 개발 환경 (15분)

#### VS Code 확장 설치

최상의 개발 경험을 위해 다음 확장을 설치하세요:

```bash
# From VS Code command palette (Cmd+Shift+P)
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension orta.vscode-jest
code --install-extension ms-vscode.vscode-typescript-next
```

#### Git 훅 구성

```bash
# Install husky for pre-commit hooks
pnpm install

# Verify hooks
cat .husky/pre-commit
```

### 4. 첫 빌드 (10분)

```bash
# Build all packages
pnpm -r build

# Verify builds
ls packages/core/dist
ls packages/cli/dist
ls packages/adapters/github/dist
```

### 5. 테스트 실행 (5분)

```bash
# Run all tests
pnpm test

# Run specific package tests
pnpm --filter @idiomark/core test

# Run tests with coverage
pnpm test --coverage
```

### 6. API 키 설정 (5분)

```bash
# For local development (optional)
# Create .env file in packages/core
cat > packages/core/.env << EOF
ANTHROPIC_API_KEY=your_key_here
OPENAI_API_KEY=your_key_here
EOF
```

### ✅ 1일차 체크리스트

- [ ] 개발 환경 설정 완료
- [ ] 저장소 클론 및 의존성 설치 완료
- [ ] 모든 패키지 빌드 성공
- [ ] 모든 테스트 통과
- [ ] VS Code 확장 설치 완료
- [ ] Slack 참여
- [ ] GitHub 접근 확인

---

## 1주차: 기초 {#week-1-foundation}

### 목표: 코드베이스 아키텍처 이해

### 1일차: 아키텍처 개요

**읽기** (1시간):

1. [README.md](https://github.com/idiomark/idiomarkengine/blob/main/README.md) - 프로젝트 개요
2. [PRD.md](../prd.md) - 제품 요구사항
3. [adapter-framework.md](../adapter-framework.md) - 어댑터 동작 방식

**활동** (1시간):

```bash
# Explore the codebase structure
find packages -type f -name "*.ts" | head -20

# Read the main entry points
cat packages/core/src/index.ts
cat packages/cli/src/index.ts
cat packages/web/app/page.tsx
```

**산출물**: 패키지 간 관계를 보여주는 다이어그램 작성.

### 2일차: 코어 패키지 심층 탐구

**읽기** (1시간):

1. [Core Types](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/types.ts) - 데이터 구조
2. [Extractor](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/extractor.ts) - 메인 추출 로직
3. [Analyzer](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/analyzer.ts) - LLM 통합

**활동** (2시간):

```bash
# Run core tests with watch mode
pnpm --filter @idiomark/core test --watch

# Make a small change and see tests update
# Try: Add a console.log in extractor.ts
```

**연습**: 텍스트에서 간단한 추출 수행:

```typescript
// Create test-file.ts
import { extractFromTextString } from "@idiomark/core";

const result = await extractFromTextString(
  "I love building open source software!",
);

console.log(result.personality);
```

실행: `node --loader ts-node/esm test-file.ts`

### 3일차: 어댑터 프레임워크

**읽기** (1시간):

1. [Base Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/base.ts) - 베이스 클래스
2. [GitHub Adapter](https://github.com/idiomark/idiomarkengine/blob/main/packages/adapters/github/src/index.ts) - 예제 구현
3. [Adapter Registry](https://github.com/idiomark/idiomarkengine/blob/main/packages/core/src/adapters/registry.ts) - 발견 메커니즘

**활동** (2시간):

```bash
# List available adapters
cat packages/adapters/registry.json

# Test GitHub adapter (if you have a token)
GITHUB_TOKEN=your_token pnpm extract --github --sample-size 10

# Examine adapter output
ls -la idiomark-output/
cat idiomark-output/*.idiomark.json | jq .
```

**연습**: GitHub 어댑터에 디버그 로깅 추가:

```typescript
// In packages/adapters/github/src/index.ts
console.log("Fetching repos for user:", username);
console.log("Found repos:", repos.length);
```

### 4일차: CLI 사용법

**읽기** (30분):

1. [CLI README](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/README.md) - CLI 문서
2. [CLI Source](https://github.com/idiomark/idiomarkengine/blob/main/packages/cli/src/index.ts) - 명령어 구현

**활동** (2.5시간):

```bash
# Explore all CLI commands
idiomark --help

# Test extraction
idiomark extract --help

# Test validation
idiomark validate --help

# Test info command on sample file
idiomark info examples/sample.idiomark.json
```

**연습**: 커스텀 프로필 생성:

```bash
# Extract your own GitHub profile
idiomark extract --github --sample-size 100 --output ./my-profile
```

### 5일차: 웹 인터페이스

**읽기** (30분):

1. [Web README](https://github.com/idiomark/idiomarkengine/blob/main/web/README.md) - 웹 앱 개요
2. [Web Components](https://github.com/idiomark/idiomarkengine/tree/main/web/components) - UI 컴포넌트

**활동** (1시간):

```bash
# Start web dev server
cd packages/web
pnpm dev

# Open http://localhost:3000
# Explore the interface
```

**연습**: UI 변경:

```typescript
// In web/app/page.tsx
// Change the hero text
<h1 className="text-4xl font-bold">
  Hello, [Your Name]! 👋
</h1>
```

### ✅ 1주차 체크리스트

- [ ] 아키텍처 이해 (다이어그램 작성)
- [ ] 코어 패키지 코드 리뷰 완료
- [ ] 어댑터 프레임워크 이해
- [ ] CLI 명령어 테스트 완료
- [ ] 웹 인터페이스 탐색 완료
- [ ] 첫 코드 변경 및 테스트 완료

---

## 2주차: 첫 기여 {#week-2-first-contribution}

### 목표: 의미 있는 첫 기여 만들기

### 1일차: 이슈 선정

**좋은 첫 이슈**:

```bash
# Find issues tagged as good first issue
# Visit: https://github.com/idiomark/idiomarkengine/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22

# Or check bounties for paid work
cat bounties.yaml | grep -A 5 'status: open' | head -20
```

**첫 이슈 선정 기준**:

- 작은 범위 (4시간 이내 완료 가능)
- 명확히 정의된 요구사항
- 수용 기준 존재
- 크리티컬 패스에 없음

### 2-3일차: 구현

**워크플로우**:

1. **브랜치 생성**

```bash
git checkout -b feature/your-issue-number
```

2. **변경 작업**

```bash
# Edit files
code packages/core/src/file.ts

# Watch tests
pnpm test --watch
```

3. **테스트 실행**

```bash
# Run affected tests only
pnpm test --filter @idiomark/core

# Run with coverage
pnpm test --coverage
```

4. **타입 체크**

```bash
pnpm -r type-check
```

5. **린트**

```bash
pnpm -r lint
```

### 4일차: 코드 리뷰

**제출 전**:

- [ ] 모든 테스트 통과
- [ ] 커버리지 감소 없음
- [ ] 린트 에러 없음
- [ ] 문서 업데이트 (필요 시)
- [ ] Changelog 업데이트

**PR 생성**:

```bash
# Push to GitHub
git push origin feature/your-issue-number

# Create PR via GitHub web interface
# Or use gh CLI:
gh pr create --title "Fix #123: Add feature X" --body "Fixes #123"
```

### 5일차: 피드백 반영

**프로세스**:

1. PR 코멘트의 피드백 검토
2. 요청된 변경 수행
3. 동일 브랜치에 푸시
4. 재리뷰 요청
5. 남은 피드백 반영

**머지!** 🎉

### ✅ 2주차 체크리스트

- [ ] 이슈 선정 및 이해 완료
- [ ] 구현 완료
- [ ] 테스트 추가/업데이트
- [ ] PR 생성 및 승인
- [ ] 변경 사항 머지

---

## 1개월차: 숙련 {#month-1-proficiency}

### 목표: 생산적인 기여자 되기

### 3-4주차: 지식 심화

#### 집중 분야 선택

**코어 팀 집중 분야**:

- LLM 통합과 프롬프트 엔지니어링
- 분석 정확도 개선
- 성능 최적화

**어댑터 팀 집중 분야**:

- 새 어댑터 구현
- 어댑터 신뢰성
- Rate limit 처리

**웹 팀 집중 분야**:

- UI/UX 개선
- 실시간 업데이트
- 시각화

**플랫폼 팀 집중 분야**:

- 인프라 확장성
- 배포 자동화
- 모니터링과 알림

#### 스프린트 계획

```bash
# Plan your sprint
# 1. Pick 2-3 issues for the sprint
# 2. Estimate effort (hours)
# 3. Create GitHub project board
# 4. Track progress
```

### 1개월차 목표

#### 기술 역량

- [ ] 모노레포 탐색에 능숙
- [ ] 어댑터 아키텍처 이해
- [ ] 새 기능 구현 가능
- [ ] 이슈를 독립적으로 디버깅 가능

#### 프로세스 역량

- [ ] 고품질 PR 생성
- [ ] 타인의 PR 리뷰
- [ ] 설계 논의 참여
- [ ] 결정 문서화

#### 산출물

- [ ] 이슈 3-5개 완료
- [ ] 이슈 1-2개 리뷰
- [ ] ADR 1개 작성 (해당 시)
- [ ] 블로그 포스트 또는 개발 로그 1개 (선택)

---

## 리소스 {#resources}

### 문서

| 문서                  | 용도                | 위치                                                     |
| ------------------------- | ---------------------- | ------------------------------------------------------------ |
| **PRD**                   | 제품 요구사항   | [docs/prd.md](../prd.md)                             |
| **Adapter Framework**     | 어댑터 개발    | [docs/adapter-framework.md](../adapter-framework.md) |
| **API Docs**              | API 레퍼런스          | [docs/engineering/API.md](./api.md)                          |
| **Engineering Standards** | 코드 품질           | [docs/engineering/STANDARDS.md](./standards.md)              |
| **ADRs**                  | 아키텍처 결정 | [docs/engineering/ADRS.md](./adr.md)                         |

### 도구

| 도구                   | 용도             | 링크                                                 |
| ---------------------- | ------------------- | ---------------------------------------------------- |
| **GitHub**             | 코드 호스팅        | https://github.com/idiomark/idiomarkengine             |
| **GitHub Issues**      | 이슈 추적      | https://github.com/idiomark/idiomarkengine/issues      |
| **GitHub Discussions** | Q&A, 논의    | https://github.com/idiomark/idiomarkengine/discussions |
| **Slack**              | 일상 커뮤니케이션 | [your-org].slack.com                                 |
| **Notion**             | 문서       | https://notion.so/idiomark                       |
| **Figma**              | 디자인 목업      | https://figma.com/file/idiomark                  |

### 학습 리소스

**외부 리소스**:

- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)
- [React Documentation](https://react.dev/)
- [Next.js Documentation](https://nextjs.org/docs)
- [Anthropic Claude API](https://docs.anthropic.com/)
- [OpenAI API](https://platform.openai.com/docs/)

---

## 도움 받기 {#getting-help}

### 언제 물어볼까

| 질문 유형             | 문의처      | 예상 응답    |
| ------------------------- | ----------------- | -------------------- |
| **빠른 문법 질문** | Slack #dev        | 1시간 이내             |
| **아키텍처 질문** | GitHub Discussion | 24시간 이내           |
| **버그 리포트**            | GitHub Issue      | 48시간 이내 트리아지   |
| **기능 요청**       | GitHub Discussion | 커뮤니티 논의 |
| **온보딩 장애**    | Slack #onboarding | 2시간 이내            |
| **프로덕션 이슈**      | 온콜 엔지니어  | 15분 이내         |

### 좋은 질문하기

**템플릿**:

```markdown
## Question: [Short title]

### Context

What I'm trying to accomplish...

### What I've tried

Steps I've taken...

### Expected vs Actual

I expected X but got Y...

### Environment

- OS: [e.g., macOS 14]
- Node version: [e.g., 20.x]
- Package version: [e.g., 1.2.3]

### Code/Logs

\`\`\`typescript
// Relevant code snippet
\`\`\`

Error message or logs here...
```

### 오피스 아워

| 세션                          | 시간                 | 주제              |
| -------------------------------- | -------------------- | ------------------ |
| **신규 기여자 오피스 아워** | 수요일 2-3pm PT  | 온보딩 도움    |
| **아키텍처 오피스 아워**    | 목요일 10-11am PT | 설계 논의 |
| **버그 트리아지**                   | 금요일 9-10am PT    | 이슈 트리아지       |

### 멘토십 프로그램

**신규 기여자 대상**:

1. `#onboarding`에서 멘토 요청
2. 1:1 세션 예약
3. 코드 리뷰 지원 받기
4. 2주, 1개월, 3개월 시점의 진행 체크포인트

**멘토 대상**:

- 멘티와 주간 미팅
- 첫 몇 개의 PR 함께 리뷰
- 코드베이스 탐색 지원
- 성장 피드백 제공

---

## 개발 워크플로우

### 일일 워크플로우

1. **아침**
   - Slack 알림 확인
   - 할당된 GitHub 이슈 검토
   - 당일 작업 계획

2. **개발**
   - 기능 브랜치 생성/체크아웃
   - 코드 + 테스트 작성
   - 자주 테스트 실행

3. **퇴근 전**
   - 작업을 GitHub에 푸시
   - 준비되면 PR 생성/업데이트
   - 이슈 상태 업데이트

### Git 워크플로우

```bash
# 1. Update main branch
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/issue-number

# 3. Make changes and commit
git add .
git commit -m "feat: add feature X"

# 4. Push and create PR
git push origin feature/issue-number
gh pr create --title "feat: Add feature X" --body "Closes #123"
```

### 커밋 메시지 형식

```
<type>: <subject>

<body>

<footer>
```

**타입**: feat, fix, docs, refactor, test, chore

**예제**:

```
feat: add Reddit adapter support

Implements Reddit adapter using OAuth2 authentication.

Closes #45
```

```
fix: handle rate limit expiry correctly

Previously, we used the wrong timestamp format
for rate limit reset calculation.

Fixes #67
```

---

## 일반적인 작업

### 프로젝트 실행

```bash
# Development mode (all packages)
pnpm dev

# Development mode (specific package)
pnpm --filter @idiomark/web dev

# Production build
pnpm -r build

# Run tests
pnpm test
```

### 디버깅

```bash
# Debug Node.js code
node --inspect-brk $(which idiomark) extract --github
# Then open chrome://inspect in Chrome

# Debug tests
pnpm test --debug

# Debug web app
cd packages/web && pnpm dev
# Then use VS Code debugger
```

### 어댑터 작업

```bash
# List adapters
idiomark adapter list

# Create new adapter
idiomark adapter create myplatform --template rest

# Test adapter
idiomark adapter test ./my-adapter

# Validate adapter
idiomark adapter validate ./my-adapter
```

---

## 다음 단계

온보딩 후에는:

1. **팀 합류** - 코어, 어댑터, 웹, 또는 플랫폼
2. **집중 분야 선택** - 한 분야의 전문성 심화
3. **정기적인 기여** - 주당 1-2개 PR 목표
4. **논의 참여** - 아키텍처, 설계, 계획
5. **타인 멘토링** - 새 기여자 돕기 (3개월 이후)

---

## 커리어 성장

### 성장 경로

| 레벨            | 기준                                   | 기간   |
| ---------------- | ------------------------------------------ | ---------- |
| **Contributor**  | 머지된 PR 1개 이상                              | -          |
| **Collaborator** | 머지된 PR 5개 이상, 활동적 리뷰어             | 3개월   |
| **Maintainer**   | 머지된 PR 20개 이상, ADR 작성자, 리뷰어       | 6개월   |
| **Lead**         | 도메인 전문가, 주요 기능의 테크 리드 | 12개월 이상 |

### 역량 개발

**기술 역량**:

- TypeScript 숙련
- Node.js 베스트 프랙티스
- LLM 통합
- API 설계
- 시스템 설계

**소프트 스킬**:

- 기술 문서 작성
- 코드 리뷰
- 멘토링
- 커뮤니케이션
- 리더십

---

**다시 한번 환영합니다! 당신이 여기 있어 기쁩니다.** 🚀

**질문이 있나요?** `#onboarding`으로 오시거나 eng@idiomark.org로 이메일 보내주세요
