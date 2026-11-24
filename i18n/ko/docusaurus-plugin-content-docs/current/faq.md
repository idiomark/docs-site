# Idiomark FAQ

Idiomark에 대해 자주 묻는 질문들입니다.

---

## 목차

1. [일반 질문](#general-questions)
2. [기술 질문](#technical-questions)
3. [프라이버시 & 보안](#privacy--security)
4. [통합](#integration)
5. [비즈니스](#business)
6. [문제 해결](#troubleshooting)

---

## 일반 질문 {#general-questions}

### Idiomark란 무엇인가요?

**Idiomark**는 인간의 성격과 커뮤니케이션 스타일을 추출, 구조화, 표준화하기 위한 개방형 표준으로, AI 애플리케이션에 활용됩니다. AI 시스템이 당신만의 고유한 목소리에 맞는 방식으로 소통할 수 있게 해줍니다.

다음에 비유할 수 있습니다:

- 성격 승인을 위한 **OAuth**
- 성격 피드를 위한 **RSS**
- 성격 연합(federation)을 위한 **ActivityPub**

### Idiomark가 왜 필요한가요?

현재 AI 추론은 상품화되었습니다. OpenRouter, Anthropic, 오픈소스 모델 중 무엇을 쓰든, 기본값으로는 전부 획일적인 기업풍 응답을 생성합니다.

Idiomark는 다음 방식으로 **추론 이후의 성격 문제**를 해결합니다:

1. **목소리 보존** - AI 상호작용 전반에서 커뮤니케이션 스타일 유지
2. **브랜드 일관성** - AI 에이전트가 브랜드를 올바르게 대표하도록 보장
3. **규모에 맞는 개인화** - 여러 AI 서비스에 동시에 성격 배포
4. **이식성** - 재학습 없이 공급자 간에 성격 이동

```
Without Idiomark:      You + AI Model -> Generic Corporate Response
With Idiomark:         You + Idiomark + AI Model -> "You-like" Response
```

### Idiomark는 안전한가요?

네. Idiomark는 프라이버시 우선 원칙으로 설계되었습니다:

- **로컬 우선** - 데이터 처리는 내 컴퓨터에서 이루어짐
- **원본 저장 없음** - 원본 플랫폼 데이터는 영구 저장되지 않음
- **사용자 통제** - `.idiomark` 파일의 소유와 통제는 본인에게 있음
- **투명성** - 오픈소스 프로토콜로 누구나 감사 가능
- **삭제권** - `.idiomark` 파일은 언제든지 삭제 가능

### Idiomark는 누구를 위한 것인가요?

- **개인** - AI 상호작용에서 개인의 목소리 보존
- **콘텐츠 크리에이터** - AI 생성 콘텐츠 전반의 브랜드 일관성 유지
- **개발자** - AI 애플리케이션에 성격 레이어 추가
- **기업** - 고객 서비스 전반에 일관된 브랜드 보이스 배포
- **연구자** - 성격 패턴과 커뮤니케이션 스타일 연구

### Idiomark와 프롬프트 엔지니어링의 차이는 무엇인가요?

| 측면          | 프롬프트 엔지니어링  | Idiomark                        |
| --------------- | ------------------- | -------------------------- |
| **방식**      | 수동 지시문 | 구조화된 데이터 추출 |
| **일관성** | 모델별로 상이     | 모델 무관             |
| **정확도**    | 주관적          | 정량화 가능한 지표       |
| **확장성** | 프롬프트별 수동   | 파일 하나, 다양한 용도        |
| **이식성** | 공급자 종속   | 범용 표준         |

---

## 기술 질문 {#technical-questions}

### 추출은 어떻게 동작하나요?

추출 과정은 세 단계로 진행됩니다:

1. **인증** - 승인된 플랫폼으로의 OAuth 2.0 플로우
2. **데이터 수집** - 최근 게시물, 댓글, 반응 가져오기
3. **분석** - NLP 처리로 다음을 추출:
   - 목소리 차원 (톤, 격식, 유머, 냉소)
   - 커뮤니케이션 패턴 (문장 길이, 이모지 사용)
   - 지식 도메인 (주제, 전문 분야)
   - 가치관과 신념 (핵심 이슈에 대한 감성)

```bash
# Single command extraction
idiomark extract --twitter --github --output me.idiomark
```

### 어떤 플랫폼이 지원되나요?

| 플랫폼    | 상태  | 데이터 유형                   |
| ----------- | ------- | ---------------------------- |
| Twitter     | 계획됨 | 트윗, 답글, 좋아요       |
| GitHub      | 계획됨 | 이슈, PR, 댓글, 리포지토리 |
| Reddit      | 계획됨 | 게시물, 댓글, 업보트     |
| LinkedIn    | 로드맵 | 게시물, 댓글              |
| Mastodon    | 로드맵 | 게시물, 부스트                |
| YouTube     | 로드맵 | 댓글, 자막        |
| Discord     | 로드맵 | 메시지                     |
| Generic/RSS | 계획됨 | 피드 기반 콘텐츠 전반       |

플랫폼을 추가하고 싶으신가요? [어댑터 가이드](./adapters-guide.md)를 참고하세요.

### .idiomark 파일 형식이란 무엇인가요?

`.idiomark` 파일은 구조화된 성격 데이터를 담은 JSON 문서입니다:

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2026-02-10T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Your Name",
      "type": "human",
      "sources": ["twitter", "github"]
    }
  },
  "personality": {
    "voice": {
      "tone": { "primary": "casual", "confidence": 0.87 },
      "formality": 0.3,
      "humor": 0.8,
      "sarcasm": 0.6
    },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ]
  }
}
```

완전한 스키마 문서는 [format.md](./format.md)를 참고하세요.

### 정확한 추출에 얼마나 많은 데이터가 필요한가요?

| 최소        | 권장 | 최적       |
| --------- | ----------- | ------------- |
| 500 단어 | 2,500 단어 | 10,000 단어 이상 |
| ~50개 게시물 | ~250개 게시물  | ~1,000개 게시물 이상 |
| 1개월   | 6개월    | 12개월 이상    |

데이터가 적을수록 신뢰도 점수가 낮아집니다. 프로토콜에는 모든 성격 차원에 대한 신뢰도 지표가 포함되어 있습니다.

### .idiomark 파일을 편집할 수 있나요?

네. `.idiomark` 파일은 사람이 읽을 수 있는 JSON입니다. 값을 수동으로 조정할 수 있습니다:

```json
{
  "personality": {
    "voice": {
      "humor": 0.9 // Adjusted from 0.7
    }
  }
}
```

편집 후 다음으로 검증하세요:

```bash
idiomark validate my-file.idiomark
```

### Idiomark는 다른 언어를 어떻게 처리하나요?

현재 명세(v1.0.0)는 주로 영어 콘텐츠를 위해 설계되었습니다. 다국어 지원은 향후 버전에서 계획되어 있습니다.

비영어권 콘텐츠의 경우:

- 기본 추출은 동작할 수 있지만 신뢰도가 낮아집니다
- 추출 후 `.idiomark` 파일을 수동으로 편집하는 것을 고려하세요
- 리포지토리에서 다국어 지원 토론에 참여하세요

### 어떤 AI 모델이 Idiomark와 함께 동작하나요?

Idiomark는 설계상 **모델 무관**입니다. 시스템 프롬프트나 컨텍스트를 받아들이는 모든 AI 모델에서 동작합니다:

| 모델        | 통합 방식 | 테스트됨  |
| ------------ | ------------------ | ------- |
| GPT-4        | System prompt      | Yes     |
| GPT-3.5      | System prompt      | Yes     |
| Claude 3     | System prompt      | Yes     |
| Llama 2      | Prompt prefix      | Planned |
| Mistral      | Prompt prefix      | Planned |
| Local models | Prompt injection   | Yes     |

---

## 프라이버시 & 보안 {#privacy--security}

### 내 데이터는 어디로 가나요?

**지정하지 않은 곳으로는 아무 데도 가지 않습니다.**

- 추출은 내 컴퓨터에서 **로컬로** 이루어짐
- `.idiomark` 파일은 기본적으로 **로컬에** 저장됨
- 성격 파일을 어디에 사용할지는 내가 선택
- 선택적 클라우드 서비스는 명시적인 옵트인이 필요

### OAuth는 안전한가요?

네. Idiomark는 다음 보안 조치를 갖춘 업계 표준 OAuth 2.0을 사용합니다:

- **최소 스코프** - 공개 콘텐츠에 대한 읽기 권한만 요청
- **토큰 저장** - 토큰은 로컬에 저장되며 제3자에게 절대 전송되지 않음
- **철회 가능** - 플랫폼 설정을 통해 언제든지 접근 철회 가능

| 플랫폼 | 필요 스코프                 |
| -------- | ------------------------------- |
| Twitter  | `tweet.read`, `users.read`      |
| GitHub   | `read:org`, `read:user`, `repo` |
| Reddit   | `history`, `read`, `subscribe`  |

### 프로필을 삭제할 수 있나요?

네. Idiomark 데이터를 완전히 제거하려면:

1. `.idiomark` 파일 삭제
2. 플랫폼 설정에서 OAuth 토큰 철회
3. `~/.idiomark/`의 캐시된 데이터 정리

```bash
# Remove all Idiomark data
rm -rf ~/.idiomark/
rm my-profile.idiomark
```

### 비공개 메시지는 어떻게 되나요?

Idiomark는 **비공개 메시지에 절대 접근하지 않습니다**. 공개/발행된 콘텐츠만 분석됩니다:

- 트윗 (공개)
- GitHub 이슈/PR (공개)
- Reddit 게시물/댓글 (공개)
- 블로그 게시물 (공개)

비공개 대화(DM, 비공개 리포지토리)는 제외됩니다.

### .idiomark 파일은 암호화되나요?

기본적으로 `.idiomark` 파일은 가독성과 이식성을 위해 일반 JSON입니다. 민감한 애플리케이션의 경우:

- 선호하는 방식으로 저장 시 암호화
- API 키에는 환경 변수 사용
- `.idiomark` 파일을 공개 리포지토리에 커밋하지 않기

향후 버전에서는 내장 암호화 지원이 포함될 수 있습니다.

### 다른 사람이 내 .idiomark 파일을 사용할 수 있나요?

내 `.idiomark` 파일은 공개 성격을 나타냅니다. 공유하면 다른 사람이 내 목소리로 콘텐츠를 생성할 수 있습니다.

**모범 사례:**

- `.idiomark` 파일을 공개 소셜 미디어 프로필처럼 다루기
- 메타데이터에 민감한 정보 포함하지 않기
- 상업적 사용 시 워터마킹이나 서명 검증 고려

---

## 통합 {#integration}

### AI 모델과 함께 Idiomark를 어떻게 사용하나요?

#### CLI 방식

```bash
idiomark serve me.idiomark --port 3000

# In another terminal
curl -X POST http://localhost:3000/generate \
  -H "Content-Type: application/json" \
  -d '{"message": "What is Idiomark?"}'
```

#### SDK 방식 (JavaScript)

```typescript
import { IdiomarkClient } from "@idiomark/sdk";

const client = new IdiomarkClient({
  apiKey: process.env.OPENAI_API_KEY,
});

const result = await client.generate({
  message: "Explain React to a beginner",
  personality: require("./me.idiomark"),
});

console.log(result.response);
```

#### SDK 방식 (Python)

```python
from idiomark_sdk import IdiomarkClient
import json

client = IdiomarkClient(api_key="your-api-key")

with open('me.idiomark') as f:
    personality = json.load(f)

result = client.generate(
    message="Explain React to a beginner",
    personality=personality
)

print(result.response)
```

### Idiomark는 API를 제공하나요?

네. Idiomark 추론 API는 프로덕션용으로 제공됩니다:

```bash
curl -X POST https://api.idiomark.org/v1/generate \
  -H "Authorization: Bearer $IDIOMARK_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, world!",
    "personality_url": "https://cdn.example.com/me.idiomark"
  }'
```

완전한 API 문서는 [sdk.md](./sdk.md)를 참고하세요.

### 기존 프롬프트와 함께 Idiomark를 사용할 수 있나요?

네. Idiomark는 **시스템 프롬프트 오버레이**로 동작합니다:

```typescript
// Your existing prompt
const systemPrompt = "You are a helpful coding assistant.";

// Idiomark-enhanced
const idiomarkPrompt = generateIdiomarkPrompt(myIdiomarkFile);
const combinedPrompt = `${systemPrompt}\n\n${idiomarkPrompt}`;
```

Idiomark 성격은 기존 지시문을 대체하는 것이 아니라 보강합니다.

### 애플리케이션에 Idiomark를 어떻게 통합하나요?

1. **CLI** - 로컬 개발에는 `idiomark serve` 명령 사용
2. **SDK** - `@idiomark/sdk` (JavaScript) 또는 `idiomark-sdk` (Python) 설치
3. **API** - 프로덕션에는 호스팅된 추론 API 사용
4. **커스텀** - 프로토콜 직접 구현 ([spec.md](spec.md) 참고)

### Idiomark는 에이전트와 함께 동작하나요?

네. Idiomark는 에이전트 시스템에 이상적입니다:

```typescript
// AutoGPT example
const agent = new AutoGPT({
  personality: loadIdiomarkFile("./brand-voice.idiomark"),
  // Agent will communicate in brand voice
});
```

### 여러 성격을 조합할 수 있나요?

네. 여러 `.idiomark` 파일을 블렌딩할 수 있습니다:

```typescript
const blended = blendPersonalities(
  [loadIdiomarkFile("./primary.idiomark"), loadIdiomarkFile("./secondary.idiomark")],
  {
    weights: [0.7, 0.3], // 70% primary, 30% secondary
  },
);
```

---

## 비즈니스 {#business}

### Idiomark는 무료인가요?

**프로토콜**은 무료이며 오픈소스(MIT 라이선스)입니다.

| 구성 요소           | 가격                       |
| ------------------- | ----------------------------- |
| CLI 도구            | 무료                          |
| 프로토콜 명세       | 무료                          |
| SDK                 | 무료                          |
| 추론 API       | 프리미엄 (넉넉한 무료 등급) |
| 레지스트리            | 프리미엄                      |
| 엔터프라이즈 기능 | 유료                          |

### Idiomark를 상업적으로 사용할 수 있나요?

네. 프로토콜은 상업적 사용을 허용하는 MIT 라이선스입니다:

- Idiomark 위에 제품 구축
- Idiomark 기반 서비스 재판매
- 독점 확장 기능 생성
- 출처 표기 불필요 (표기해 주시면 감사합니다)

### 다른 Idiomark는 어떤가요?

네, 다른 회사의 Idiomark는 알고 있습니다. 우리가 그 약어를 가져올 겁니다.

6개월 후에 "Idiomark protocol"을 검색해 보세요. 뭐가 먼저 나오는지 지켜보세요.

### 비즈니스 모델은 무엇인가요?

"Red Hat + Docker" 플레이북을 따릅니다:

1. **개방형 프로토콜** - 커뮤니티 채택, 생태계 성장
2. **독점 인프라** - 기업이 지불할 의사가 있는 관리형 서비스
3. **표준이 해자가 됨** - 성격 레이어의 선점자 우위

**수익원:**

- 관리형 추출 (원클릭 GUI)
- 성격 레지스트리 (암호화 저장소)
- 추론 API (수익 배분)
- 분석 대시보드 (브랜드 모니터링)
- 엔터프라이즈 배포 (화이트 라벨)

### 기여할 수 있나요?

네. 가이드라인은 [contributing.md](./contributing.md)를 참고하세요.

기여가 필요한 분야:

- 플랫폼 어댑터
- 언어 지원
- SDK 구현
- 문서 개선

---

## 문제 해결 {#troubleshooting}

### "idiomark: command not found"

**원인:** CLI가 설치되지 않았거나 PATH에 없음

**해결책:**

```bash
# Reinstall globally
npm install -g @idiomark/cli

# Or use npx (no install needed)
npx @idiomark/cli extract --twitter

# Verify installation
which idiomark  # Unix/Linux/Mac
where idiomark  # Windows
```

### "Cannot find module '@idiomark/core'"

**원인:** 모노레포의 워크스페이스 링킹 문제

**해결책:**

```bash
# From project root
pnpm install

# Rebuild all packages
pnpm build

# Verify links
pnpm --filter @idiomark/cli exec idiomark --version
```

### "OAuth authorization failed"

**원인:** OAuth 토큰 만료 또는 철회됨

**해결책:**

```bash
# Clear cached tokens
rm -rf ~/.idiomark/tokens/

# Re-authenticate
idiomark extract --twitter --github
```

### "Validation failed: confidence out of range"

**원인:** 수동 편집으로 잘못된 값이 들어감

**해결책:**

- 모든 0-1 점수는 0.0과 1.0 사이여야 합니다
- 신뢰도 점수는 0.0에서 1.0 사이여야 합니다
- 상세 오류는 `idiomark validate --strict` 실행

### "Rate limit exceeded"

**원인:** 플랫폼 속도 제한 도달

**해결책:**

```bash
# Wait for rate limit to reset
# Twitter: 3 hours, GitHub: 1 hour, Reddit: 1 minute

# Reduce sample size
idiomark extract --twitter --sample-size 500

# Extract from fewer sources
idiomark extract --github  # instead of --twitter --github --reddit
```

### "Personality output doesn't match my voice"

**원인:** 데이터 부족 또는 분석의 한계

**해결책:**

```bash
# Increase sample size
idiomark extract --sample-size 5000

# Extract from more platforms
idiomark extract --twitter --github --reddit

# Manually adjust the .idiomark file
# Edit the personality.voice section and re-validate
```

### "Server won't start on port 3000"

**원인:** 포트가 이미 사용 중

**해결책:**

```bash
# Use different port
idiomark serve me.idiomark --port 3001

# Or kill existing process
lsof -ti:3000 | xargs kill -9  # Unix/Linux/Mac
netstat -ano | findstr :3000   # Windows
```

### 추가 도움 받기

- [GitHub Issues](https://github.com/idiomark/idiomarkengine/issues) 확인
- Discord 참여 (곧 제공 예정)
- [전체 명세](./spec.md) 읽기
- [CLI 레퍼런스](./cli.md)와 [SDK 가이드](./sdk.md) 검토

---

아직 궁금한 점이 있으신가요? [이슈를 열어주시거나](https://github.com/idiomark/idiomarkengine/issues/new) 토론을 시작해 주세요.
