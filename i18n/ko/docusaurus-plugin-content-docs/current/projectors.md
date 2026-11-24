# 프로젝터(Projectors)

Idiomark 성격을 외부 시스템에 적용합니다. MCP 서버, 쇼핑 에이전트, HTTP API, 게임 봇 등을 대상으로 합니다.

## 개요

**프로젝터(Projectors)**는 Idiomark 성격을 외부 시스템에 **투영(projection)**하는 어댑터입니다 (플랫폼에서 성격을 **추출**하는 어댑터와 정반대입니다).

```
┌─────────────────────┐         ┌──────────────────────┐
│  Idiomark Personality    │────────▶│  External System     │
│  (voice, values)    │  Apply  │  (MCP, UCP, Games)   │
└─────────────────────┘         └──────────────────────┘
```

## 사용 가능한 프로젝터

| 프로젝터        | 설명                                                             | 패키지                   |
| --------------- | ---------------------------------------------------------------- | ------------------------ |
| **MCP Server**  | 성격 기반 도구를 제공하는 Model Context Protocol 서버             | `@idiomark/projectors/mcp`    |
| **UCP Adapter** | Universal Commerce Protocol 쇼핑 에이전트                        | `@idiomark/projectors/ucp`    |
| **HTTP Server** | 성격으로 응답하는 REST API                                        | `@idiomark/projectors/http`   |
| **Gaming**      | 인게임 NPC와 채팅 봇 (Minecraft, Roblox, VRChat, Fortnite)       | `@idiomark/projectors/gaming` |

## 아키텍처

모든 프로젝터는 다음 기능을 제공하는 `BaseProjectionAdapter`를 확장합니다:

| 기능          | 설명                                     |
| ------------- | ---------------------------------------- |
| 속도 제한     | 설정 가능한 요청 스로틀링                |
| 캐싱          | 성격 적용 결과 캐싱                      |
| 재시도 로직   | 지수 백오프를 사용한 자동 재시도         |
| 메트릭        | 요청 카운트, 지연 시간 추적              |
| 이벤트        | 관측 가능성을 위한 이벤트 발생           |

### 성격 모드

모든 프로젝터는 세 가지 성격 적용 모드를 지원합니다:

| 모드       | 설명                            |
| ---------- | ------------------------------- |
| `strict`   | 최대 수준의 성격 적용           |
| `balanced` | 균형 잡힌 성격 (기본값)         |
| `subtle`   | 은은한 성격 힌트                |

---

## MCP 서버

당신의 성격을 도구와 리소스로 노출하는 MCP 서버를 생성합니다.

### 노출되는 도구

| 도구                | 설명                                                           |
| ------------------- | -------------------------------------------------------------- |
| `generate_response` | 당신의 성격으로 응답을 생성합니다                              |
| `get_personality`   | 성격 메타데이터를 조회합니다 (보이스, 가치, 도메인, 지식)      |
| `get_system_prompt` | 시스템 프롬프트 인코딩을 가져옵니다                            |
| `get_health`        | 메트릭이 포함된 헬스 체크                                      |

### 노출되는 리소스

| 리소스               | 설명                                         |
| -------------------- | -------------------------------------------- |
| `idiomark:///personality` | 전체 Idiomark 파일                           |
| `idiomark:///voice`       | 보이스 프로필 (톤, 격식, 유머 등)            |
| `idiomark:///values`      | 핵심 가치와 원칙                             |
| `idiomark:///domains`     | 전문 분야와 관심 분야                        |

### 사용법

```typescript
import { MCPServer } from "@idiomark/projectors/mcp";
import myPersonality from "./my-personality.idiomark";

const server = new MCPServer({
  transport: "stdio", // or 'http'
  port: 3000, // required for http transport
  personality: myPersonality,
});

await server.start();
```

### 설정

```typescript
interface MCPServerConfig {
  transport: "stdio" | "http";
  port?: number;
  personality: IdiomarkFile;
  provider?: "anthropic" | "openai" | "auto";
  model?: string;
}
```

---

## UCP 어댑터

당신의 성격을 담은 Universal Commerce Protocol 쇼핑 에이전트를 생성합니다.

### 기능

- **성격 통합**: 상호작용 스타일 (톤, 격식, 유머)
- **가치 정렬**: 당신의 가치에 부합하는 제품 추천
- **도메인 매칭**: 당신의 관심 분야 제품 우선순위화
- **보이스 매칭**: 당신의 커뮤니케이션 스타일로 쓰인 제품 설명

### 사용법

```typescript
import { UCPAdapter } from "@idiomark/projectors/ucp";
import myPersonality from "./my-personality.idiomark";

const adapter = new UCPAdapter({
  merchantId: "merchant-123",
  businessName: "My Store",
  personality: myPersonality,
  port: 3000,
});

const result = await adapter.start();
console.log(`Profile at: ${result.profileUrl}`);
```

### UCP 프로필 필드

```typescript
interface UCPProfile {
  ucp_version: string;
  merchant_id: string;
  business_name: string;
  capabilities: UCPCapabilities;
  personality_integration: {
    interaction_style: {
      tone: string;
      formality: number;
      directness: number;
      humor: number;
      enthusiasm: number;
    };
    recommendation_strategy: {
      values_alignment: string[];
      domain_preferences: string[];
      voice_matching: boolean;
    };
    system_prompt: string;
  };
}
```

---

## HTTP 서버

들어오는 요청에 당신의 성격을 적용하는 간단한 REST API입니다.

### 엔드포인트

| 엔드포인트       | 방식   | 설명                               |
| ---------------- | ------ | ---------------------------------- |
| `/generate`      | POST   | 성격으로 응답 생성                 |
| `/stream`        | POST   | 응답 스트리밍 (SSE)                |
| `/personality`   | GET    | 성격 JSON 보기                     |
| `/system-prompt` | GET    | 시스템 프롬프트 보기               |
| `/health`        | GET    | 메트릭이 포함된 헬스 체크          |

### 사용법

```typescript
import { HTTPServerAdapter } from "@idiomark/projectors/http";
import myPersonality from "./my-personality.idiomark";

const server = new HTTPServerAdapter({
  port: 3000,
  personality: myPersonality,
  provider: "anthropic", // or 'openai'
  model: "claude-3-opus-20240229",
});

await server.start();
```

### 요청 예시

```bash
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello!", "mode": "balanced"}'
```

---

## 게이밍 어댑터

성격 기반의 인게임 봇과 NPC를 만듭니다.

### 지원 게임

| 게임          | 어댑터             | 기능                                |
| ------------- | ------------------ | ----------------------------------- |
| **Minecraft** | `MinecraftAdapter` | 채팅 응답, 명령 처리                |
| **Roblox**    | `RobloxAdapter`    | 게임 상호작용, 소셜 기능            |
| **VRChat**    | `VRChatAdapter`    | 월드 상호작용, 아바타 행동          |
| **Fortnite**  | `FortniteAdapter`  | 배틀로얄 채팅과 명령                |

### 사용법

```typescript
import { MinecraftAdapter } from "@idiomark/projectors/gaming/minecraft";
import myPersonality from "./my-personality.idiomark";

const bot = new MinecraftAdapter({
  name: "MyBot",
  serverConfig: {
    host: "mc.hypixel.net",
    port: 25565,
  },
  personality: myPersonality,
});

await bot.connect();
```

### 게이밍 기능

- **채팅 성격**: 당신의 보이스로 하는 인게임 채팅
- **NPC 행동**: 성격 기반 캐릭터 응답
- **명령 처리**: 성격이 담긴 커스텀 명령
- **아바타 커스터마이징**: 외형으로 성격 표현

---

## CLI 빠른 시작

```bash
# 새 MCP 서버 어댑터 생성
idiomark projector create my-server --type mcp --personality me.idiomark

# Minecraft 게이밍 어댑터 생성
idiomark projector create my-mc-bot --type minecraft --personality me.idiomark

# 어댑터 검증
idiomark projector validate ./my-server

# 어댑터 테스트
idiomark projector test ./my-server

# 모든 어댑터 목록 보기
idiomark projector list
```

---

## `idiomark projector create`

템플릿으로부터 새 프로젝션 어댑터를 생성합니다.

```bash
idiomark projector create <name> [options]
```

### 인자

| 인자     | 설명                              |
| -------- | --------------------------------- |
| `name`   | 어댑터 이름 (kebab-case)          |

### 옵션

| 플래그          | 별칭  | 설명                                | 기본값         |
| --------------- | ----- | ----------------------------------- | -------------- |
| `--type`        | `-t`  | 어댑터 유형                         | `mcp`          |
| `--personality` | `-p`  | Idiomark 파일 경로                  | 필수           |
| `--output`      | `-o`  | 출력 디렉터리                       | `./<name>`     |
| `--description` | `-d`  | 어댑터 설명                         | 자동 생성      |
| `--port`        |       | HTTP 어댑터의 포트                  | `3000`         |
| `--transport`   |       | MCP 전송 방식 (`stdio`\|`http`)     | `stdio`        |
| `--game`        |       | 게이밍 어댑터의 게임 유형           | -              |
| `--template`    |       | 커스텀 템플릿 경로                  | -              |
| `--minimal`     |       | 최소 템플릿 생성                    | `false`        |
| `--force`       | `-f`  | 기존 디렉터리 덮어쓰기              | `false`        |
| `--dry-run`     |       | 생성 없이 파일 미리보기             | `false`        |

### 어댑터 유형

| 유형        | 설명                                |
| ----------- | ----------------------------------- |
| `mcp`       | Model Context Protocol 서버         |
| `ucp`       | Universal Commerce Protocol 어댑터  |
| `http`      | HTTP REST API 서버                  |
| `minecraft` | Minecraft 서버 봇                   |
| `roblox`    | Roblox 게임 어댑터                  |
| `vrchat`    | VRChat 월드 어댑터                  |
| `fortnite`  | Fortnite 게임 어댑터                |

### 예시

```bash
# MCP 서버 생성
idiomark projector create my-assistant \
  --type mcp \
  --personality me.idiomark

# Minecraft 봇 생성
idiomark projector create mc-server-bot \
  --type minecraft \
  --personality gamer.idiomark \
  --game minecraft

# 커스텀 포트로 HTTP 서버 생성
idiomark projector create personality-api \
  --type http \
  --personality me.idiomark \
  --port 8080

# 커스텀 템플릿으로 생성
idiomark projector create custom-server \
  --type mcp \
  --template ./my-template \
  --personality me.idiomark

# 파일을 미리보기하는 드라이런
idiomark projector create test-server \
  --type mcp \
  --personality me.idiomark \
  --dry-run

# 기존 항목 강제 덮어쓰기
idiomark projector create my-server \
  --type mcp \
  --personality me.idiomark \
  --force
```

### 출력

```
🎭 Creating Projection Adapter

📦 Adapter Type: MCP Server
👤 Personality: me.idiomark (casual, 75% humor)

📁 Output Directory: ./my-server

📝 Files to create:
────────────────────────────────────
  ✓ src/index.ts          - Entry point
  ✓ src/tools.ts          - MCP tools
  ✓ src/resources.ts      - MCP resources
  ✓ src/handlers.ts       - Request handlers
  ✓ package.json          - Dependencies
  ✓ tsconfig.json         - TypeScript config
  ✓ tsup.config.ts        - Build config
  ✓ README.md             - Documentation
────────────────────────────────────

✅ Adapter created successfully!

🚀 Next steps:
  cd my-server
  npm install
  npm run dev
```

---

## `idiomark projector validate`

프로젝션 어댑터를 검증합니다 (TypeScript, 임포트, Idiomark 스키마).

```bash
idiomark projector validate <path> [options]
```

### 인자

| 인자     | 설명                      |
| -------- | ------------------------- |
| `path`   | 어댑터 디렉터리 경로      |

### 옵션

| 플래그         | 별칭  | 설명                         | 기본값  |
| -------------- | ----- | ---------------------------- | ------- |
| `--typescript` | `-t`  | TypeScript 컴파일 검사       | `true`  |
| `--imports`    | `-i`  | 임포트 해석 여부 확인        | `true`  |
| `--schema`     | `-s`  | Idiomark 스키마 검증         | `true`  |
| `--strict`     |       | 엄격 모드 활성화             | `false` |
| `--fix`        |       | 문제 자동 수정               | `false` |

### 예시

```bash
# 기본 검증
idiomark projector validate ./my-server

# TypeScript 컴파일 건너뛰기
idiomark projector validate ./my-server --no-typescript

# 자동 수정이 포함된 엄격 검증
idiomark projector validate ./my-server --strict --fix
```

### 출력

```
🔍 Validating Projection Adapter

📂 Path: ./my-server

🔎 Checks:
────────────────────────────────────
  ✓ TypeScript compilation
  ✓ Import resolution
  ✓ Idiomark schema validation
  ✓ File structure
────────────────────────────────────

✅ Adapter is valid!
```

---

## `idiomark projector test`

다양한 테스트 모드로 프로젝션 어댑터를 테스트합니다.

```bash
idiomark projector test <path> [options]
```

### 인자

| 인자     | 설명                      |
| -------- | ------------------------- |
| `path`   | 어댑터 디렉터리 경로      |

### 옵션

| 플래그          | 별칭  | 설명                      | 기본값  |
| --------------- | ----- | ------------------------- | ------- |
| `--unit`        | `-u`  | 단위 테스트 실행          | `true`  |
| `--integration` | `-I`  | 통합 테스트 실행          | `false` |
| `--coverage`    | `-c`  | 커버리지 리포트 생성      | `false` |
| `--personality` | `-p`  | 특정 Idiomark 성격으로 테스트 | -       |
| `--watch`       | `-w`  | 감시 모드                 | `false` |
| `--verbose`     | `-v`  | 상세 출력                 | `false` |

### 예시

```bash
# 단위 테스트 실행
idiomark projector test ./my-server

# 커버리지가 포함된 전체 테스트 스위트
idiomark projector test ./my-server \
  --integration \
  --coverage

# 특정 성격으로 테스트
idiomark projector test ./my-server \
  --personality ./test-personality.idiomark

# 개발용 감시 모드
idiomark projector test ./my-server --watch
```

### 출력

```
🧪 Testing Projection Adapter

📂 Path: ./my-server

🔬 Running tests...
────────────────────────────────────
  ✓ Unit tests (12/12 passed)
  ✓ Integration tests (5/5 passed)
  ✓ Personality application
────────────────────────────────────

📊 Coverage Report:
────────────────────────────────────
  Statements: 94.5%
  Branches:   89.2%
  Functions:  96.8%
  Lines:      94.5%
────────────────────────────────────

✅ All tests passed!
```

---

## `idiomark projector list`

워크스페이스의 모든 프로젝터를 나열합니다.

```bash
idiomark projector list [options]
```

### 옵션

| 플래그     | 별칭  | 설명             | 기본값  |
| ---------- | ----- | ---------------- | ------- |
| `--type`   | `-t`  | 유형으로 필터링  | 전체    |
| `--status` | `-s`  | 상태로 필터링    | 전체    |
| `--search` |       | 이름으로 검색    | -       |
| `--json`   | `-j`  | JSON 출력        | `false` |
| `--table`  |       | 테이블 형식      | `true`  |

### 예시

```bash
# 모든 어댑터 나열
idiomark projector list

# 유형으로 필터링
idiomark projector list --type mcp

# 상태로 필터링
idiomark projector list --status production

# 이름으로 검색
idiomark projector list --search "bot"

# JSON 출력
idiomark projector list --json
```

### 출력

```
📋 Projection Adapters

┏━━━━━━━━━━━━━━━━━━━━┳━━━━━━━━━┳━━━━━━━━━━━━━┳━━━━━━━━━━━━┓
┃ Name               ┃ Type    ┃ Status      ┃ Port       ┃
┡━━━━━━━━━━━━━━━━━━━━╇━━━━━━━━━╇━━━━━━━━━━━━━╇━━━━━━━━━━━━┩
│ my-assistant       │ MCP     │ production  │ -          │
│ mc-bot             │ Minecraft│ dev        │ 25565      │
│ personality-api    │ HTTP    │ staging     │ 8080       │
│ shopping-agent     │ UCP     │ experimental│ -          │
└────────────────────┴─────────┴─────────────┴────────────┘

Total: 4 adapters
```

---

## `idiomark projector info`

어댑터에 대한 상세 정보를 표시합니다.

```bash
idiomark projector info <path> [options]
```

### 인자

| 인자     | 설명                      |
| -------- | ------------------------- |
| `path`   | 어댑터 디렉터리 경로      |

### 옵션

| 플래그           | 별칭  | 설명              | 기본값  |
| ---------------- | ----- | ----------------- | ------- |
| `--json`         | `-j`  | JSON 출력         | `false` |
| `--dependencies` | `-d`  | 의존성 표시       | `true`  |

### 예시

```bash
# 어댑터 정보 표시
idiomark projector info ./my-server

# JSON 출력
idiomark projector info ./my-server --json
```

### 출력

```
📋 Adapter Information

📁 Path: ./my-server

📦 Metadata:
────────────────────────────────────
  Name:           my-assistant
  Type:           MCP Server
  Version:        1.0.0
  Status:         production
  Created:        2026-02-10
  Last Updated:   2026-02-11
────────────────────────────────────

👤 Personality:
────────────────────────────────────
  File:           me.idiomark
  Tone:           casual
  Formality:      0.30
  Humor:          0.75
────────────────────────────────────

📦 Dependencies:
────────────────────────────────────
  @idiomark/core           ^2.0.0
  @idiomark/inference      ^2.0.0
  @idiomark/projectors ^2.0.0
────────────────────────────────────

🔧 Configuration:
────────────────────────────────────
  Transport:      stdio
  Port:           -
  Build Target:   es2022
────────────────────────────────────
```

---

## `idiomark projector add-tools`

기존 MCP 어댑터에 도구를 추가합니다.

```bash
idiomark projector add-tools <path> [options]
```

### 인자

| 인자     | 설명                      |
| -------- | ------------------------- |
| `path`   | 어댑터 디렉터리 경로      |

### 옵션

| 플래그          | 별칭  | 설명                | 기본값  |
| --------------- | ----- | ------------------- | ------- |
| `--interactive` | `-i`  | 대화형 모드         | `false` |
| `--tool`        | `-t`  | 추가할 도구 이름    | -       |

### 예시

```bash
# 대화형 모드
idiomark projector add-tools ./my-server --interactive

# 특정 도구 추가
idiomark projector add-tools ./my-server \
  --tool search \
  --tool calculate
```

---

## `idiomark projector add-resources`

기존 MCP 어댑터에 리소스를 추가합니다.

```bash
idiomark projector add-resources <path> [options]
```

### 인자

| 인자     | 설명                      |
| -------- | ------------------------- |
| `path`   | 어댑터 디렉터리 경로      |

### 옵션

| 플래그          | 별칭  | 설명                  | 기본값  |
| --------------- | ----- | --------------------- | ------- |
| `--interactive` | `-i`  | 대화형 모드           | `false` |
| `--resource`    | `-r`  | 추가할 리소스 이름    | -       |

### 예시

```bash
# 대화형 모드
idiomark projector add-resources ./my-server --interactive

# 특정 리소스 추가
idiomark projector add-resources ./my-server \
  --resource config \
  --resource logs
```

---

## 생성되는 어댑터 구조

### MCP 어댑터

```
my-server/
├── src/
│   ├── index.ts          # 진입점
│   ├── tools.ts          # MCP 도구 정의
│   ├── resources.ts      # MCP 리소스
│   └── handlers.ts       # 요청 핸들러
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### 게이밍 어댑터 (Minecraft)

```
mc-bot/
├── src/
│   ├── index.ts          # 진입점
│   ├── client.ts         # 게임 클라이언트
│   ├── chat.ts           # 채팅 핸들러
│   └── commands.ts       # 명령 핸들러
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

### HTTP 어댑터

```
personality-api/
├── src/
│   ├── index.ts          # 서버 설정
│   ├── routes.ts         # API 라우트
│   └── middleware.ts     # 미들웨어
├── package.json
├── tsconfig.json
├── tsup.config.ts
└── README.md
```

---

## 환경 변수

| 변수              | 설명                     | 기본값  |
| ----------------- | ------------------------ | ------- |
| `IDIOMARK_API_KEY`     | 추론용 API 키            | -       |
| `Idiomark_MODEL`       | 기본 모델                | `gpt-4` |
| `Idiomark_ADAPTER_DIR` | 기본 출력 디렉터리       | `.`     |

## 관련 명령

- [`idiomark extract`](./cli.md#idiomark-extract) - 플랫폼에서 성격 추출
- [`idiomark validate`](./cli.md#idiomark-validate) - Idiomark 파일 검증
- [`idiomark serve`](./cli.md#idiomark-serve) - 추론 서버 시작
