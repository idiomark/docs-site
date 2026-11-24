---
title: 시작하기 | Idiomark
description: Idiomark를 설치하고 사용하여 플랫폼과 기기 전반에서 AI 성격 프로필을 생성, 저장, 동기화하는 방법을 알아보세요.
keywords: [idiomark, getting started, installation, personality profile, ai personality, tutorial, setup]
sidebar_position: 2
---

# Idiomark - 시작하기 가이드

Idiomark에 오신 것을 환영합니다! 이 가이드는 AI 애플리케이션을 위한 성격 운반 프로필을 시작하는 데 도움을 드립니다.

---

## Idiomark란 무엇인가요?

Idiomark(성격 운반 프로토콜)는 AI 성격 프로필을 저장, 동기화, 사용하기 위한 범용 표준입니다. Idiomark 파일에는 다음이 담깁니다:

- **목소리(Voice)** - 어떤 식으로 말하는지 (톤, 스타일)
- **패턴(Patterns)** - 커뮤니케이션 습관 (이모지 사용, 문장 길이, 구두점)
- **도메인(Domains)** - 전문 분야 (프로그래밍, 디자인 등)
- **가치관(Values)** - 신념과 연상
- **지식(Knowledge)** - 자주 다루는 주제와 언급 사항

### 왜 Idiomark를 사용해야 하나요?

| 사용 사례 | 이점 |
|----------|---------|
| **AI 챗봇** | 모든 채널에서 일관된 브랜드 보이스 |
| **게임 NPC** | 고유한 대화 스타일을 가진 기억에 남는 캐릭터 |
| **가상 어시스턴트** | 선호도를 아는 개인화된 AI |
| **콘텐츠 제작** | 나의 목소리로 기사, 게시물, 이메일 생성 |
| **디지털 트윈** | 성격 프로필을 보존하고 상호작용 |

---

## 설치

:::note 사전 요구 사항
Idiomark를 설치하기 전에 다음을 확인하세요:
- **Node.js 18+** 설치 (`node --version`으로 확인)
- **pnpm 9+** 또는 npm (`pnpm --version`으로 확인)
- 생성 기능을 위한 **OpenAI API 키** 또는 호환 LLM 공급자
:::

### 옵션 1: CLI 사용 (처음이라면 권장)

:::tip 초보자에게 권장
CLI는 Idiomark를 탐색하는 가장 쉬운 방법입니다. 코드를 전혀 작성하지 않고도 성격 프로필을 추출, 조회, 사용할 수 있는 대화형 명령을 제공합니다.
:::

```bash
# Install Idiomark CLI globally
npm install -g @idiomark/cli

# Or using pnpm
pnpm add -g @idiomark/cli

# Verify installation
idiomark --version
```

### 옵션 2: 프로젝트에서 사용

```bash
# Install core package
npm install @idiomark/core

# Or with pnpm
pnpm add @idiomark/core
```

---

## 첫 Idiomark 파일 만들기

첫 성격 프로필을 만들어 봅시다!

### 1단계: 성격 추출

```bash
# Extract from Twitter/X
idiomark extract twitter --handle @yourhandle --output your-profile.idiomark

# Extract from GitHub
idiomark extract github --username yourusername --output your-profile.idiomark

# Extract from raw text
idiomark extract text --input "your-text-here" --output your-profile.idiomark
```

### 2단계: Idiomark 파일 보기

```bash
idiomark view your-profile.idiomark
```

성격 프로필이 읽기 쉬운 형식으로 표시됩니다:

```
╔═══════════════════════════════════════════════════════════════╗
║                   Personality Profile                             ║
╠═══════════════════════════════════════════════════════════════╣
║ ID: abc-123-def-456                                              ║
║ Entity: human                                                     ║
║ Sources: twitter, github                                         ║
║ Sample Size: 150 posts                                            ║
║ Extracted: 2024-01-15T10:30:00Z                                 ║
╠═══════════════════════════════════════════════════════════════╣
║ Voice                                                            ║
║   Primary Tone: friendly (confidence: 0.92)                        ║
║   Secondary: enthusiastic                                         ║
╠═══════════════════════════════════════════════════════════════╣
║ Patterns                                                         ║
║   Sentence Length: 14.2 words avg                               ║
║   Emoji Usage: high (👍, 🎉, 🚀)                                  ║
║   Punctuation: Exclamation frequent                             ║
╠═══════════════════════════════════════════════════════════════╣
║ Domains (Expertise)                                             ║
║   • TypeScript (0.95)                                            ║
║   • React (0.88)                                                 ║
║   • Web Development (0.82)                                      ║
╠═══════════════════════════════════════════════════════════════╣
║ Values                                                           ║
║   • open-source (positive, 0.91)                                 ║
║   • innovation (positive, 0.85)                                  ║
║   • clean code (positive, 0.78)                                  ║
╠═══════════════════════════════════════════════════════════════╣
║ Knowledge                                                        ║
║   Frequent Terms: typescript, react, component, interface       ║
║   Primary Topics: web development, frontend, UI/UX                ║
╚═══════════════════════════════════════════════════════════════╝
```

---

## 성격 사용하기

### 응답 생성

```bash
# Interactive chat mode
idiomark chat your-profile.idiomark

# Single prompt
idiomark ask your-profile.idiomark "What's your opinion on React vs Vue?"
```

### 코드에서 사용

```typescript
import { loadIdiomarkFile, generateResponse } from '@idiomark/core'

// Load personality
const personality = await loadIdiomarkFile('./your-profile.idiomark')

// Generate response
const response = await generateResponse(personality, {
  message: "Hello! How are you today?"
})

console.log(response.content)
```

---

## 클라우드 스토리지 & 싱크

### 클라우드에 저장

```bash
# Configure API
idiomark config set apiKey your-api-key
idiomark config set baseURL https://api.idiomark.org

# Upload your personality
idiomark push your-profile.idiomark
```

### 기기 간 동기화

```bash
# Enable sync
idiomark sync enable

# Pull latest changes
idiomark pull

# Push your changes
idiomark push
```

---

## 모바일 통합

### iOS 앱

```swift
import IdiomarkSDK

// Load personality
let file = try await IdiomarkSDK.shared.load(id: "your-profile-id")

// Generate response
let response = try await IdiomarkSDK.shared.respond(
    message: "Hello!",
    personalityId: "your-profile-id"
)
```

### Android 앱

```kotlin
import xyz.idiomark.sdk.IdiomarkSDK

// Load personality
val file = IdiomarkSDK.load("your-profile-id")

// Generate response
val response = IdiomarkSDK.respond(
    message = "Hello!",
    personalityId = "your-profile-id"
)
```

---

## 다음 단계

### 더 알아보기

- 📖 [전체 문서](./intro.md)
- 🔌 [API 레퍼런스](./api-reference.md)
- 📱 [SDK 가이드](./sdk.md)

### 탐색

- 🔗 **예시**: [examples/](examples/) 디렉터리 둘러보기
- 🌐 **커뮤니티**: [Discord](https://discord.gg/idiomark) 참여

### 구축

- 🏗️ **플랫폼 어댑터**: 즐겨 쓰는 플랫폼을 위한 어댑터 만들기
- 🔌 **통합**: 기존 도구에 Idiomark 추가
- 🎮 **애플리케이션**: Idiomark 기반 앱과 게임 만들기

---

## 일반적인 워크플로우

### 워크플로우 1: 성격 만들고 사용하기

```bash
# 1. Extract personality
idiomark extract twitter --handle @user --output user.idiomark

# 2. Upload to cloud
idiomark push user.idiomark

# 3. Use in your app
idiomark ask user.idiomark "Introduce yourself"
```

### 워크플로우 2: 팀 협업

```bash
# 1. Create a team
idiomark teams create "My Team" --tier pro

# 2. Invite members
idiomark teams invite user@example.com --role admin

# 3. Share personality
idiomark teams share user.idiomark --scope team

# 4. Members can now use it
idiomark ask user.idiomark "Hello!" --as-team "My Team"
```

### 워크플로우 3: 신원 검증

```bash
# 1. Generate identity keys
idiomark identity generate

# 2. Issue ownership claim
idiomark identity claim twitter --handle @user

# 3. Verify claim
idiomark identity verify claim-id

# 4. Check trust score
idiomark identity trust your-did
```

---

## 문제 해결 {#troubleshooting}

:::warning 흔한 문제와 해결책
대부분의 설치 문제는 PATH 설정이나 누락된 의존성에서 비롯됩니다. 오류가 발생하면 다음 단계를 순서대로 시도하세요:
1. Node.js와 pnpm이 올바르게 설치되었는지 확인
2. 전역 설치 대신 `npx @idiomark/cli` 사용
3. `idiomark config get apiKey`로 API 키가 올바르게 설정되었는지 확인
:::

### "Command not found: idiomark"

```bash
# Install CLI globally
npm install -g @idiomark/cli

# Or use npx
npx @idiomark/cli --help
```

### "Invalid API key"

```bash
# Set your API key
idiomark config set apiKey YOUR_API_KEY

# Verify
idiomark config get apiKey
```

### "Personality not found"

```bash
# Check available personalities
idiomark list

# Make sure you're using the correct ID
idiomark view personality-id
```

---

## 도움 받기 {#getting-help}

- 📖 [문서](./intro.md)
- 💬 [Discord 커뮤니티](https://discord.gg/idiomark)
- 🐛 [GitHub Issues](https://github.com/idiomark/idiomark/issues)
- 📧 [이메일 지원](mailto:support@idiomark.protocol)

---

**즐거운 성격 구축 되세요! 🎉**
