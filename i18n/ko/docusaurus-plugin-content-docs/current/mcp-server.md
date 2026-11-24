# Idiomark MCP 서버

Idiomark MCP(Model Context Protocol) 서버는 Claude 같은 AI 어시스턴트가 성격 컨텍스트를 이해하고 적용할 수 있게 해줍니다. **성격을 위한 Context7**이라고 생각하세요 - Context7이 코드 문서를 서빙한다면, 이것은 성격 "문서"를 서빙합니다.

## 개요 {#overview}

MCP 서버는 두 가지 뚜렷이 다른 모드로 동작합니다:

```
+-------------------------------------------------------------+
|                    Idiomark MCP Server                          |
|                                                             |
|  +-------------------+       +-------------------+         |
|  |   Context Mode    |       |   Engine Mode      |         |
|  |    (Read-Only)    |       |   (Generative)     |         |
|  +-------------------+       +-------------------+         |
|                                                             |
|  Context: Like Context7 serves code,                        |
|           this serves personality "documentation"            |
|                                                             |
|  Engine:   Generates responses with personality              |
|           applied (local LLM or user's API key)             |
+-------------------------------------------------------------+
```

### 컨텍스트 모드

**읽기 전용 성격 데이터 접근입니다.** 외부 API 호출이 없으며 모든 데이터는 로컬에 머뭅니다. LLM 설정이 제공되지 않을 때의 기본 모드입니다.

**사용 가능한 도구:**
- `query_domain` - 성격에서 도메인 전문성 질의
- `check_value_conflict` - 텍스트가 성격 가치관과 충돌하는지 확인
- `get_voice` - 보이스 파라미터 가져오기 (톤, 격식, 유머 등)
- `get_system_prompt` - 이 성격을 위한 시스템 프롬프트 가져오기

**사용 가능한 리소스:**
- `idiomark:///personality` - 전체 Idiomark 성격 파일
- `idiomark:///metadata` - Idiomark 파일 메타데이터
- `idiomark:///voice` - 보이스 특성
- `idiomark:///values` - 핵심 가치관과 원칙
- `idiomark:///domains` - 도메인 전문 분야
- `idiomark:///knowledge` - 지식 그래프
- `idiomark:///patterns` - 커뮤니케이션 패턴

### 엔진 모드

**성격이 적용된 생성 모드입니다.** LLM(로컬 또는 클라우드)이 필요합니다. 모든 컨텍스트 도구에 더해 생성 도구가 활성화됩니다.

**추가 도구:**
- `generate_response` - 성격이 적용된 AI 응답 생성
- `apply_voice` - 텍스트를 성격 보이스에 맞게 변환
- `suggest_actions` - 성격 가치관에 기반한 행동 제안
- `evaluate_alignment` - 텍스트가 성격과 얼마나 잘 맞는지 평가

:::tip 프라이버시 우선
최대 프라이버시를 위해서는 Ollama 같은 로컬 LLM과 함께 엔진 모드를 사용하세요. 성격 데이터는 절대 내 컴퓨터를 떠나지 않습니다.
:::

## 설치

```bash
npm install @idiomark/mcp
```

또는 npx로 직접 사용 (설치 불필요):

```bash
npx @idiomark/mcp --file ./me.idiomark
```

### 요구 사항

- Node.js 18.0.0 이상
- Idiomark 파일 (성격 청사진)

## 빠른 시작

### 컨텍스트 모드 (기본)

가장 간단한 설정 - LLM 없이 성격 데이터에 읽기 전용 접근:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark'
  // No llm config = Context mode
})

await server.start()
```

### 로컬 LLM과 함께하는 엔진 모드

데이터를 디바이스에 두면서 생성 기능을 사용:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'ollama',
      model: 'llama3.2'
    }
  }
})

await server.start()
```

### 클라우드 LLM과 함께하는 엔진 모드

자신의 API 키를 사용해 생성 기능 활용:

```typescript
import { IdiomarkMCPServer } from '@idiomark/mcp'

const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  mode: {
    mode: 'engine',
    llm: {
      type: 'anthropic',
      apiKey: process.env.ANTHROPIC_API_KEY
    }
  }
})

await server.start()
```

:::warning 데이터 전송
클라우드 LLM(Anthropic, OpenAI) 사용 시 성격 데이터가 LLM 공급자에게 전송됩니다. 이 데이터 전송을 수락하는 경우에만 이 옵션을 사용하세요.
:::

## CLI 사용

MCP 서버에는 빠른 설정과 테스트를 위한 CLI가 포함되어 있습니다.

### 기본 명령

```bash
# Context mode (automatic)
npx @idiomark/mcp --file ./me.idiomark

# Engine mode (local LLM)
npx @idiomark/mcp --file ./me.idiomark --llm-type ollama

# Engine mode (API key)
npx @idiomark/mcp --file ./me.idiomark --llm-type anthropic --api-key $ANTHROPIC_API_KEY

# HTTP transport
npx @idiomark/mcp --file ./me.idiomark --transport http --port 3000
```

### CLI 옵션

| 플래그 | 별칭 | 설명 | 기본값 |
|------|-------|-------------|---------|
| `--file` | `-f` | Idiomark 파일 경로 (필수) | - |
| `--transport` | `-t` | 전송 방식: stdio 또는 http | `stdio` |
| `--port` | `-p` | HTTP 전송용 포트 | `3000` |
| `--llm-type` | | LLM 공급자 | - |
| `--llm-model` | `-m` | 모델 이름 | `llama3.2` (ollama용) |
| `--api-key` | `-k` | 클라우드 LLM용 API 키 | - |
| `--llm-base-url` | | LLM API의 커스텀 베이스 URL | - |
| `--accept-data-upload` | | 클라우드 LLM으로 데이터 전송 수락 | `false` |
| `--help` | `-h` | 도움말 메시지 표시 | - |

### 지원되는 LLM 공급자

#### 로컬 LLM (프라이버시 우선)

| 공급자 | 타입 | 프라이버시 | API 키 |
|----------|------|---------|---------|
| **Ollama** | `ollama` | 완전 - 데이터가 로컬에 머뭄 | 불필요 |
| **LM Studio** | `lmstudio` | 완전 - 데이터가 로컬에 머뭄 | 불필요 |
| **LocalAI** | `localai` | 완전 - 데이터가 로컬에 머뭄 | 불필요 |
| **Jan** | `jan` | 완전 - 데이터가 로컬에 머뭄 | 불필요 |

#### 클라우드 LLM (사용자 API 키)

| 공급자 | 타입 | 프라이버시 | API 키 |
|----------|------|---------|---------|
| **Anthropic** | `anthropic` | 공급자로 데이터 전송 | 필요 |
| **OpenAI** | `openai` | 공급자로 데이터 전송 | 필요 |

## Claude Desktop 통합

MCP 서버는 Claude Desktop과 매끄럽게 통합됩니다.

### 간단한 설정

Claude Desktop 설정 파일에 다음을 추가합니다 (macOS: `~/Library/Application Support/Claude/claude_desktop_config.json`):

```json
{
  "mcpServers": {
    "my-personality": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark"
      ]
    }
  }
}
```

### 로컬 LLM (Ollama) 사용

프라이버시를 지키면서 생성 기능 사용:

```json
{
  "mcpServers": {
    "my-personality-engine": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "ollama",
        "--llm-model",
        "llama3.2"
      ]
    }
  }
}
```

### 클라우드 API 키 사용

최대 기능 활용:

```json
{
  "mcpServers": {
    "my-personality-api": {
      "command": "npx",
      "args": [
        "-y",
        "@idiomark/mcp",
        "--file",
        "/Users/you/.idiomark/me.idiomark",
        "--llm-type",
        "anthropic",
        "--api-key",
        "${ANTHROPIC_API_KEY}"
      ],
      "env": {
        "ANTHROPIC_API_KEY": "${ANTHROPIC_API_KEY}"
      }
    }
  }
}
```

:::info 설정 파일 위치
- **macOS**: `~/Library/Application Support/Claude/claude_desktop_config.json`
- **Windows**: `%APPDATA%\Claude\claude_desktop_config.json`
- **Linux**: `~/.config/Claude/claude_desktop_config.json`
:::

## API 레퍼런스

### IdiomarkMCPServer 클래스

MCP 서버를 만들기 위한 메인 서버 클래스입니다.

#### 생성자

```typescript
new IdiomarkMCPServer(config: IdiomarkMCPServerConfig)
```

#### 설정 옵션

```typescript
interface IdiomarkMCPServerConfig {
  // Path to Idiomark file or IdiomarkFile object
  idiomarkFile: string | IdiomarkFile

  // Transport type (default: 'stdio')
  transport?: 'stdio' | 'http'

  // Port for HTTP transport (default: 3000)
  port?: number

  // Server mode configuration
  mode?: ServerModeConfig

  // Key provider for encrypted Idiomark files
  keyProvider?: () => string | Promise<string>
}
```

#### 메서드

##### `start()`

MCP 서버를 시작합니다.

```typescript
await server.start()
```

##### `stop()`

MCP 서버를 중지합니다.

```typescript
await server.stop()
```

##### `getTools()`

현재 모드에 따라 사용 가능한 MCP 도구를 가져옵니다.

```typescript
const tools = server.getTools()
```

##### `getResources()`

사용 가능한 MCP 리소스를 가져옵니다.

```typescript
const resources = server.getResources()
```

### 모드 설정 타입

#### ContextModeConfig

```typescript
interface ContextModeConfig {
  mode: 'context'
  // Context mode is read-only - no LLM config needed
}
```

#### EngineModeConfig

```typescript
interface EngineModeConfig {
  mode: 'engine'
  llm: LLMConfig
  acceptDataUpload?: boolean // For cloud LLMs
}
```

#### LLM 설정 타입

**로컬 LLM:**

```typescript
interface LocalLLMConfig {
  type: 'ollama' | 'lmstudio' | 'localai' | 'jan'
  model: string
  baseUrl?: string
}
```

**클라우드 LLM:**

```typescript
interface CloudLLMConfig {
  type: 'anthropic' | 'openai'
  apiKey: string
  model?: string
  baseUrl?: string
}
```

## 도구 레퍼런스

### 컨텍스트 모드 도구

#### query_domain

성격에서 도메인 전문성을 질의합니다. 신뢰도 점수와 근거를 반환합니다.

```typescript
// Input
{
  domain: string // Domain name (e.g., "rust", "web-development")
}

// Output
{
  found: boolean,
  domain: { name: string, confidence: number, evidence: string[] } | null,
  message: string
}
```

#### check_value_conflict

텍스트가 성격 가치관과 충돌하는지 확인합니다.

```typescript
// Input
{
  text: string // Text to check against values
}

// Output
{
  hasConflict: boolean,
  conflicts: Array<{ name: string, sentiment: string }>,
  message: string
}
```

#### get_voice

성격의 보이스 파라미터를 가져옵니다.

```typescript
// Input
{} // No parameters required

// Output
{
  tone: { primary: string, confidence: number },
  formality: number,    // 0-1
  humor: number,        // 0-1
  sarcasm: number,      // 0-1
  enthusiasm: number,   // 0-1
  directness: number    // 0-1
}
```

#### get_system_prompt

이 성격을 위한 시스템 프롬프트를 가져옵니다.

```typescript
// Input
{
  mode?: 'strict' | 'balanced' | 'subtle',  // default: 'balanced'
  includeInstructions?: boolean              // default: true
}

// Output: string (system prompt)
```

### 엔진 모드 도구 (추가)

#### generate_response

성격이 적용된 AI 응답을 생성합니다.

```typescript
// Input
{
  message: string,
  mode?: 'strict' | 'balanced' | 'subtle',
  context?: Array<{
    role: 'user' | 'assistant' | 'system',
    content: string
  }>
}

// Output: string (generated response)
```

#### apply_voice

의미를 보존하면서 텍스트를 성격 보이스에 맞게 변환합니다.

```typescript
// Input
{
  text: string,
  strength?: number  // 0-1, default 1
}

// Output: string (transformed text)
```

#### suggest_actions

성격 가치관과 도메인에 기반해 행동을 제안합니다.

```typescript
// Input
{
  situation: string,
  options?: string[]  // Optional predefined options to consider
}

// Output: string (suggested actions with reasoning)
```

#### evaluate_alignment

텍스트가 성격과 얼마나 잘 맞는지 평가합니다.

```typescript
// Input
{
  text: string,
  aspect?: 'voice' | 'values' | 'overall'  // default: 'overall'
}

// Output: string (alignment score, strengths, weaknesses, suggestions)
```

## 리소스 레퍼런스

MCP 리소스를 통해 성격 데이터에 직접 접근합니다:

| URI | 이름 | 설명 |
|-----|------|-------------|
| `idiomark:///personality` | Personality | 전체 Idiomark 성격 파일 |
| `idiomark:///metadata` | Metadata | Idiomark 파일 메타데이터 (엔티티 정보, 추출 세부 사항) |
| `idiomark:///voice` | Voice Profile | 보이스 특성 |
| `idiomark:///values` | Core Values | 가치관과 원칙 |
| `idiomark:///domains` | Domain Knowledge | 신뢰도 점수가 포함된 전문 분야 |
| `idiomark:///knowledge` | Knowledge Graph | 자주 쓰는 용어, 언급, 주제 |
| `idiomark:///patterns` | Communication Patterns | 글쓰기 패턴 (문장 길이, 이모지 사용) |

## HTTP 전송

stdio가 아닌 시나리오에서는 HTTP 전송을 사용하세요:

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark',
  transport: 'http',
  port: 3000
})

await server.start()
```

### HTTP 엔드포인트

| 메서드 | 경로 | 설명 |
|--------|------|-------------|
| `POST` | `/` | JSON-RPC 메시지 핸들러 |
| `GET` | `/health` | 헬스 체크 엔드포인트 |

### 헬스 체크 응답

```json
{
  "status": "ok",
  "server": "idiomark-mcp",
  "mode": "context"
}
```

## 보안

### 암호화된 Idiomark 파일

Idiomark 파일은 추가 보안을 위해 암호화할 수 있습니다. 키는 로컬에 유지되며 데이터는 절대 내 컴퓨터를 떠나지 않습니다.

```typescript
const server = new IdiomarkMCPServer({
  idiomarkFile: './me.idiomark.enc',
  keyProvider: async () => {
    // Return decryption key
    return await getKeyFromUser()
  }
})
```

### 클라우드 LLM 데이터 동의

클라우드 LLM 사용에는 명시적 동의가 필요합니다:

```bash
npx @idiomark/mcp \
  --file ./me.idiomark \
  --llm-type anthropic \
  --api-key $ANTHROPIC_API_KEY \
  --accept-data-upload
```

:::caution 중요
클라우드 LLM 사용 시 데이터가 전송되기 전에 경고가 표시됩니다. 성격 데이터가 LLM 공급자에게 전송된다는 것을 이해하고 수락하는 경우에만 진행하세요.
:::

## 모드 비교

| 기능 | 컨텍스트 모드 | 엔진 모드 (로컬) | 엔진 모드 (클라우드) |
|---------|-------------|---------------------|---------------------|
| **프라이버시** | 최대 - 데이터가 로컬에 머뭄 | 최대 - 데이터가 로컬에 머뭄 | 공급자로 데이터 전송 |
| **질의 도구** | 있음 | 있음 | 있음 |
| **생성 도구** | 없음 | 있음 | 있음 |
| **LLM 필요** | 아니요 | 있음 (로컬) | 있음 (API 키) |
| **응답 생성** | 아니요 | 있음 | 있음 |
| **보이스 변환** | 아니요 | 있음 | 있음 |
| **행동 제안** | 아니요 | 있음 | 있음 |
| **정합성 평가** | 아니요 | 있음 | 있음 |

## 유사 도구와의 비교

| 기능 | @idiomark/mcp | Context7 | Clueo |
|---------|----------|----------|-------|
| **목적** | 성격 컨텍스트 | 코드 컨텍스트 | 성격 엔진 |
| **데이터 추출** | 43개 이상 플랫폼 | 코드베이스 | 수동 설정 |
| **소스 공개** | 예 (BUSL 1.1) | 예 (BUSL 1.1) | 예 (BUSL 1.1) |
| **MCP 서버** | 예 | 예 | 예 |
| **로컬 LLM** | 예 | 아니요 | 예 |
| **사용자 API 키** | 예 | 아니요 | 아니요 |

## 아키텍처

```
@idiomark/mcp/
+-- src/
|   +-- server.ts       # Main MCPServer class
|   +-- modes/
|   |   +-- context.ts  # Context mode implementation
|   |   +-- engine.ts   # Engine mode implementation
|   +-- types.ts        # TypeScript types
|   +-- cli.ts          # CLI entry point
|   +-- index.ts        # Main exports
+-- package.json
+-- tsconfig.json
+-- tsup.config.ts
+-- README.md
```

## 문제 해결 {#troubleshooting}

### 흔한 문제

**서버 시작 실패:**
- Node.js 18+가 설치되어 있는지 확인
- Idiomark 파일 경로가 올바른지 확인
- 파일 권한 확인

**Ollama 연결 실패:**
- Ollama가 실행 중인지 확인: `ollama serve`
- 모델이 설치되어 있는지 확인: `ollama pull llama3.2`
- 베이스 URL 확인 (기본값: `http://localhost:11434`)

**클라우드 LLM 인증 실패:**
- API 키가 유효한지 확인
- 환경 변수가 올바르게 설정되었는지 확인
- API 크레딧이 남아 있는지 확인

### 디버그 모드

디버깅을 위해 상세 로깅을 활성화합니다:

```bash
DEBUG=idiomark:* npx @idiomark/mcp --file ./me.idiomark
```

## 리소스 {#resources}

- [Idiomark GitHub](https://github.com/idiomark)
- [Context7](https://github.com/upstash/context7) - 이 프로젝트의 영감
- [MCP 명세](https://spec.modelcontextprotocol.io/) - Model Context Protocol 문서
- [Ollama](https://ollama.ai/) - 로컬 LLM 런타임
