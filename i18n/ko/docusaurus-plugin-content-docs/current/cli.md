# Idiomark CLI 레퍼런스

모든 Idiomark CLI 명령에 대한 완전한 레퍼런스입니다.

## 설치

```bash
npm install -g @idiomark/cli
```

## 명령

### `idiomark extract`

연결된 플랫폼에서 성격 데이터를 추출합니다.

```bash
idiomark extract [options]
```

**옵션:**

| 플래그 | 별칭 | 설명 | 기본값 |
|------|-------|-------------|---------|
| `--twitter` | `-t` | Twitter 데이터 포함 | - |
| `--github` | `-g` | GitHub 데이터 포함 | - |
| `--reddit` | `-r` | Reddit 데이터 포함 | - |
| `--output` | `-o` | 출력 파일 경로 | `entity.idiomark` |
| `--sample-size` | `-s` | 분석할 게시물 수 | `1000` |
| `--verbose` | `-v` | 상세 출력 | `false` |

**예시:**

```bash
# Extract from Twitter only
idiomark extract --twitter -o me.idiomark

# Extract from multiple sources
idiomark extract -t -g -r -o me.idiomark

# Custom sample size
idiomark extract --github --sample-size 5000 -o me.idiomark

# Verbose output for debugging
idiomark extract -t -v -o me.idiomark
```

**출력:**

```
🎭 Idiomark Extractor

✅ Personality blueprint saved to me.idiomark

📊 Extraction Summary:
────────────────────────────────────
  Sources:        twitter, github
  Posts analyzed: 1000
  Timeframe:      90 days
  Confidence:     87.5%
────────────────────────────────────

🎭 Personality Preview:
────────────────────────────────────
  Primary tone:   casual
  Formality:      0.30
  Humor:          0.80
  Enthusiasm:     0.70
────────────────────────────────────
```

---

### `idiomark validate`

Idiomark 파일을 프로토콜 스키마와 대조해 검증합니다.

```bash
idiomark validate <file> [options]
```

**인자:**

| 인자 | 설명 |
|----------|-------------|
| `file` | 검증할 .idiomark 파일 경로 |

**옵션:**

| 플래그 | 별칭 | 설명 | 기본값 |
|------|-------|-------------|---------|
| `--strict` | `-s` | 엄격(strict) 검증 모드 활성화 | `false` |

**예시:**

```bash
# Basic validation
idiomark validate me.idiomark

# Strict validation (checks all fields)
idiomark validate me.idiomark --strict
```

**출력:**

```
✓ Idiomark Validator

✅ Valid Idiomark file

📋 File Details:
────────────────────────────────────
  Version:     1.0.0
  Entity ID:   idiomark_abc123
  Created:     2026-02-10T00:00:00Z
  Sources:     twitter, github
────────────────────────────────────

✅ All checks passed!
```

**오류 출력:**

```
❌ Validation failed

Errors found:
────────────────────────────────────
  • Missing required field: personality.voice.tone
    Field: personality.voice.tone
  • Confidence must be between 0 and 1
    Field: personality.voice.tone.confidence
────────────────────────────────────
```

---

### `idiomark serve`

성격이 적용된 로컬 추론 서버를 시작합니다.

```bash
idiomark serve <file> [options]
```

**인자:**

| 인자 | 설명 |
|----------|-------------|
| `file` | 서빙할 .idiomark 파일 경로 |

**옵션:**

| 플래그 | 별칭 | 설명 | 기본값 |
|------|-------|-------------|---------|
| `--port` | `-p` | 수신 대기할 포트 | `3000` |
| `--model` | `-m` | 사용할 AI 모델 | `gpt-4` |

**예시:**

```bash
# Start server on default port
idiomark serve me.idiomark

# Custom port
idiomark serve me.idiomark --port 8080

# Use different model
idiomark serve me.idiomark --model claude-3-opus
```

**출력:**

```
🚀 Idiomark Inference Server

Server starting...

🌐 Server Details:
────────────────────────────────────
  URL:       http://localhost:3000
  Model:     gpt-4
  Personality: casual
────────────────────────────────────

📝 API Endpoints:
  POST   /generate          Generate response with personality
  GET    /health           Health check
  GET    /personality      View loaded personality

💡 Example:
  curl -X POST http://localhost:3000/generate \
    -H "Content-Type: application/json" \
    -d '{"message": "Hello!"}'

✅ Server ready at http://localhost:3000
```

---

### `idiomark info`

Idiomark 파일에 대한 상세 정보를 표시합니다.

```bash
idiomark info <file>
```

**인자:**

| 인자 | 설명 |
|----------|-------------|
| `file` | 살펴볼 .idiomark 파일 경로 |

**예시:**

```bash
idiomark info me.idiomark
```

**출력:**

```
📋 Idiomark File Info

📄 Metadata:
────────────────────────────────────
  Version:        1.0.0
  ID:            idiomark_demo_example
  Created:       2026-02-10T00:00:00Z
  Last Updated:  2026-02-10T00:00:00Z
────────────────────────────────────

👤 Entity:
────────────────────────────────────
  Name:         Demo Developer
  Type:         human
  Sources:      github, twitter, reddit
────────────────────────────────────

🎭 Personality:
────────────────────────────────────
  Voice:
    Tone:          casual (87%)
    Formality:     25%
    Humor:         75%
    Sarcasm:       55%
    Enthusiasm:    82%
    Directness:    65%

    Emoji Usage:   high
    Top Emojis:    🚀 💻 🔥 ✨ 👀
────────────────────────────────────

📚 Domains:
────────────────────────────────────
  • javascript (95%)
  • typescript (89%)
  • react (86%)
────────────────────────────────────

💭 Values:
────────────────────────────────────
  ✓ open_source (90%)
  ✓ developer_experience (88%)
  ✓ type_safety (82%)
  ✗ over_engineering (71%)
────────────────────────────────────
```

---

### `idiomark projection-adapter`

Idiomark 성격을 외부 시스템에 적용하는 프로젝션 어댑터를 만들고 관리합니다.

```bash
idiomark projection-adapter <subcommand> [options]
```

**하위 명령:**
- `create` - 템플릿에서 새 어댑터 생성
- `validate` - 어댑터 검증 (TypeScript, 임포트, 스키마)
- `test` - 커버리지와 함께 어댑터 테스트
- `list` - 모든 어댑터 목록
- `info` - 어댑터 정보 표시
- `add-tools` - MCP 어댑터에 도구 추가
- `add-resources` - MCP 어댑터에 리소스 추가

**예시:**

```bash
# Create an MCP server adapter
idiomark projection-adapter create my-server --type mcp --personality me.idiomark

# Validate an adapter
idiomark projection-adapter validate ./my-server

# Test with coverage
idiomark projection-adapter test ./my-server --coverage

# List all adapters
idiomark projection-adapter list --type mcp
```

📖 **전체 문서:** 완전한 레퍼런스는 [Projectors](./projectors)를 참고하세요.

---

## 전역 옵션

| 플래그 | 설명 |
|------|-------------|
| `--version`, `-V` | 버전 번호 표시 |
| `--help`, `-h` | 도움말 표시 |

## 종료 코드

| 코드 | 의미 |
|------|---------|
| `0` | 성공 |
| `1` | 오류 |
| `2` | 검증 실패 |

## 설정

Idiomark는 환경 변수를 통해 설정할 수 있습니다:

```bash
# API key for inference
export IDIOMARK_API_KEY="your-key-here"

# Default model
export Idiomark_MODEL="gpt-4"

# Default port for serve command
export Idiomark_PORT="3000"
```

또는 `~/.idiomarkrc` 설정 파일을 통해서도 가능합니다:

```json
{
  "model": "gpt-4",
  "port": 3000,
  "outputDir": "~/.idiomark"
}
```
