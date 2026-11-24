# Idiomark Adapter Generator CLI - 사용자 가이드

## 개요 {#overview}

Idiomark Adapter Generator CLI는 최소한의 수작업으로 새 어댑터를 생성하는 완전히 동작하는 커맨드라인 도구입니다. 명령 하나를 실행하면 동작하는 어댑터 스켈레톤을 얻을 수 있습니다.

## 설치

CLI는 `@idiomark/cli` 패키지에 포함되어 있습니다:

```bash
cd /e/dev/projects/idiomark
pnpm install
pnpm build
```

## 사용 가능한 명령

### 1. 새 어댑터 생성

```bash
idiomark adapter create <name> [options]
```

**옵션:**
- `-t, --template <type>` - 어댑터 템플릿 (rest, graphql, scrape, rss, email, forum)
- `-a, --auth <type>` - 인증 방식 (oauth2, bearer, apikey, none)
- `-b, --base-url <url>` - API 베이스 URL
- `-d, --docs <url>` - API 문서 URL
- `-o, --output <path>` - 출력 디렉터리
- `-D, --description <text>` - 어댑터 설명
- `-i, --interactive` - 프롬프트가 포함된 대화형 모드

**예시:**
```bash
idiomark adapter create discord --template rest --auth oauth2 --base-url https://discord.com/api/v10
```

**생성되는 파일:**
```
packages/adapters/discord/
├── package.json
├── tsconfig.json
├── tsup.config.ts
├── README.md (with API docs link)
└── src/
    ├── index.ts (adapter implementation)
    ├── types.ts (TypeScript types)
    ├── api.ts (API client)
    └── config.ts (configuration)
```

### 2. 어댑터 검증

```bash
idiomark adapter validate <name>
```

**옵션:**
- `-s, --strict` - 엄격(strict) 검증 모드

**검사 항목:**
- BaseAdapter 인터페이스를 올바르게 구현하는지
- 적절한 TypeScript 타입을 갖추고 있는지
- 필수 함수를 내보내는지
- README가 완성되어 있는지
- 빌드가 성공하는지

### 3. 어댑터 테스트

```bash
idiomark adapter test <name> [options]
```

**옵션:**
- `-m, --mock` - 목(mock) 데이터 사용 (기본값)
- `-l, --live` - 실제 API 호출 수행
- `-u, --username <user>` - 특정 사용자로 테스트

### 4. 어댑터 목록

```bash
idiomark adapter list
```

**표시 내용:**
- 설치된 모든 어댑터
- 각 어댑터의 상태 (working, deprecated, experimental)
- API 가용 여부
- 속도 제한 정보

### 5. 어댑터 정보

```bash
idiomark adapter info <name>
```

**상세 정보 표시:**
- 설명
- API 문서 링크
- 인증 설정
- 속도 제한
- 사용 예시

## 어댑터 템플릿 {#adapter-templates}

### REST API
엔드포인트 기반의 전통적인 REST API에 적합합니다.

### GraphQL
쿼리/뮤테이션을 지원하는 GraphQL API에 적합합니다.

### Web Scraper
공개 API가 없는 플랫폼에 적합합니다. 탐지 회피 조치가 포함됩니다.

### RSS/Atom Feed
블로그, 뉴스 사이트, 피드에 적합합니다.

### Email/Newsletter
메일 서버와 뉴스레터(IMAP/POP3)에 적합합니다.

### Forum/Community
토론 포럼과 커뮤니티 플랫폼에 적합합니다.

## 예시 워크플로우

1. **새 어댑터 생성:**
```bash
idiomark adapter create reddit --template rest --auth bearer --base-url https://oauth.reddit.com
```

2. **어댑터 디렉터리로 이동:**
```bash
cd packages/adapters/reddit
```

3. **의존성 설치:**
```bash
npm install
```

4. **`src/index.ts`에서 어댑터 메서드 구현**

5. **어댑터 빌드:**
```bash
npm run build
```

6. **어댑터 검증:**
```bash
idiomark adapter validate reddit
```

7. **어댑터 테스트:**
```bash
idiomark adapter test reddit --live
```

## 생성 코드의 특징

생성되는 모든 어댑터에는 다음이 포함됩니다:
- 타입 정의를 갖춘 완전한 TypeScript 지원
- 적절한 오류 처리
- 속도 제한 (해당되는 경우)
- 캐싱 지원
- 인증 처리 (OAuth2, Bearer, API Key 또는 없음)
- README에 포함된 사용 예시
- tsup 기반 빌드 설정
- 테스트 파일 템플릿

## 대화형 모드

단계별 안내가 필요하면 대화형 플래그를 사용하세요:

```bash
idiomark adapter create myadapter --interactive
```

다음 항목에 대한 입력을 요청받게 됩니다:
- 어댑터 템플릿 유형
- 인증 방식
- API 베이스 URL
- 문서 URL
- 설명
- 출력 디렉터리

## 프로젝트 구조

```
packages/cli/
├── src/
│   ├── commands/
│   │   └── adapter.ts          # Main adapter commands
│   ├── generators/
│   │   ├── rest-generator.ts   # REST API generator
│   │   ├── graphql-generator.ts # GraphQL generator
│   │   ├── scrape-generator.ts  # Web scraper generator
│   │   ├── rss-generator.ts     # RSS feed generator
│   │   ├── email-generator.ts   # Email generator
│   │   └── forum-generator.ts   # Forum generator
│   ├── validators/
│   │   └── adapter-validator.ts # Adapter validation
│   ├── utils/
│   │   └── test-runner.ts       # Test execution
│   └── index.ts                # CLI entry point
└── package.json
```

## 기여

새 어댑터 템플릿을 추가하려면:

1. `src/generators/`에 새 제너레이터 파일을 만듭니다
2. `generate[Template]Adapter` 함수를 구현합니다
3. `commands/adapter.ts`의 generators 객체에 추가합니다
4. CLI 도움말 텍스트를 갱신합니다

## 라이선스

BUSL 1.1
