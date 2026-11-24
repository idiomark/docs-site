---
title: IDE 통합 | Idiomark
description: Idiomark 개발자 프로필을 GitHub Copilot과 Cursor AI에 통합하여 나의 스타일에 맞는 개인화된 코드 생성을 경험하세요.
keywords: [idiomark, ide, copilot, cursor, github copilot, cursor ai, developer profile, code generation, idiomarkd]
sidebar_position: 15
---

import Tabs from '@theme/Tabs';
import TabItem from '@theme/TabItem';

# IDE 통합

Idiomark는 인기 있는 AI 기반 IDE와의 통합을 제공하여 나만의 개발자 스타일에 맞는 코드를 생성할 수 있게 해줍니다. IdiomarkD(개발자용 Idiomark) 프로필을 사용하면 AI 코딩 어시스턴트가 나의 컨벤션, 선호도, 패턴을 따르도록 커스터마이즈할 수 있습니다.

## 개요 {#overview}

IdiomarkD 프로필은 나의 행동적 코딩 패턴을 포착합니다:

| 차원 | 포착하는 것 | AI에 미치는 영향 |
|-----------|------------------|--------------|
| **인지 스타일** | 문제 해결 접근, 학습 스타일 | AI가 해법을 설명하는 방식 |
| **코드 구조** | 함수 길이, 복잡도 허용치, 구성 | 코드 구조 제안 |
| **네이밍 컨벤션** | 변수, 타입, 상수 네이밍 | 제안에 포함되는 변수 이름 |
| **오류 처리** | fail-fast vs 우아한 처리, 로깅 수준 | 코드의 오류 패턴 |
| **테스팅** | 커버리지 기준, 목(mock) 전략 | 테스트 생성 스타일 |
| **코드 리뷰** | 중점 영역, 잔소리 수준 | 리뷰 코멘트 스타일 |

:::info IdiomarkD란?
IdiomarkD(개발자용 Idiomark)는 개발자 행동 프로필을 위해 특별히 설계된 Idiomark 프로토콜의 확장입니다. `profile_type: "developer"`를 사용해 일반 성격 프로필과 구분합니다. 자세한 내용은 [IdiomarkD 문서](/idiomarkd)를 참고하세요.
:::

---

## IDE 선택하기

<Tabs>
  <TabItem value="copilot" label="GitHub Copilot" default>

## GitHub Copilot 통합

`@idiomark/copilot-integration` 패키지는 VS Code의 GitHub Copilot과의 통합을 제공합니다.

### 설치

```bash
# From the monorepo
cd packages/copilot-integration
npm install
npm run build
```

### 설정

#### 1. IdiomarkD 프로필 만들기

먼저 Idiomark CLI로 개발자 프로필을 만듭니다:

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. 환경 설정

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json
```

#### 3. VS Code 설정

`.vscode/settings.json`에 추가:

```json
{
  "github.copilot.inlineSuggest.count": 5,
  "github.copilot.enable": {
    "*": true
  }
}
```

### 프로그래밍 방식 사용

```typescript
import { createCopilotIntegration, COPILOT_LIMITATIONS } from '@idiomark/copilot-integration'

// Initialize integration
const integration = createCopilotIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()

if (!result.success) {
  console.error('Failed to initialize:', result.error)
}

// Get the active profile
const profile = integration.getActiveProfile()
console.log('Profile loaded:', profile?.metadata?.identity?.name)

// Check limitations
console.log('Known limitations:', COPILOT_LIMITATIONS)
```

### Copilot을 위한 프로필 구조

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Developer Name"
    }
  },
  "behavioral": {
    "cognitive_style": {
      "problem_solving": "iterative_refinement",
      "learning_style": "experimental",
      "documentation_preference": "code_first_comments_selective"
    },
    "code_structure": {
      "functional_preference": 0.7,
      "max_function_length": 25,
      "complexity_tolerance": "moderate",
      "file_organization": "co-located"
    },
    "naming": {
      "philosophy": "descriptive_over_brief",
      "conventions": {
        "variables": "camelCase",
        "types": "PascalCase",
        "constants": "UPPER_SNAKE"
      }
    },
    "error_handling": {
      "philosophy": "graceful_degradation",
      "fail_fast": false,
      "error_context": "on_error_only",
      "logging_level": "warn"
    },
    "testing": {
      "temperament": "pragmatic_not_zealot",
      "coverage_threshold": 0.7,
      "test_external_dependencies": true,
      "mock_strategy": "external_only"
    }
  }
}
```

### 제한 사항

:::warning 중요한 제한 사항
GitHub Copilot의 공개 API는 커스텀 통합에 상당한 제한이 있습니다:

1. **시스템 프롬프트 불가**: Copilot Chat API는 커스텀 시스템 프롬프트를 지원하지 않음
2. **설정만 가능**: VS Code 워크스페이스 설정을 통한 주입만 가능
3. **런타임 컨텍스트 불가**: 초기화 후 Copilot 컨텍스트를 수정할 수 없음
4. **토큰 한도**: 프로필 주입이 제안 토큰을 사용함
:::

### 우회 방법

Copilot의 API가 제한적이므로 다음 대안적 접근을 사용하세요:

#### 설정 주석

Copilot이 인식하도록 코드에 특수 주석을 추가합니다:

```typescript
// @idiomarkd-config
// Developer: Senior Full Stack Developer
// Problem Solving: iterative_refinement
// Learning: experimental
// Functional: 0.7
// Naming: camelCase
```

#### 커스텀 스니펫

나의 스타일에 맞는 VS Code 스니펫을 생성합니다:

```json
// .vscode/snippets.code-snippets
{
  "Error Handler": {
    "prefix": "eh",
    "body": [
      "try {",
      "  $1",
      "} catch (error) {",
      "  console.warn('[${2:module}]', error)",
      "  $3",
      "}"
    ],
    "description": "Error handler with graceful degradation"
  }
}
```

  </TabItem>
  <TabItem value="cursor" label="Cursor AI">

## Cursor AI 통합

`@idiomark/cursor-integration` 패키지는 Cursor AI 에디터와의 통합을 제공합니다.

### 설치

```bash
# From the monorepo
cd packages/cursor-integration
npm install
npm run build
```

### 설정

#### 1. IdiomarkD 프로필 만들기

```bash
# Analyze your codebase to generate a IdiomarkD profile
npx @idiomark/core analyze-code ./src --format=idiomarkd > my-developer-profile.idiomarkd.json
```

#### 2. 환경 변수 설정

```bash
# Set the profile path
export IdiomarkD_PROFILE=/path/to/your/profile.idiomarkd.json

# Launch Cursor
cursor .
```

### 프로그래밍 방식 사용

```typescript
import {
  initCursorIntegration,
  createCursorIntegration
} from '@idiomark/cursor-integration'

// Initialize with environment-based profile
const result = await initCursorIntegration()

if (result.success) {
  console.log('IdiomarkD loaded successfully')

  // Get the integration instance
  const integration = createCursorIntegration()

  // Get active profile
  const profile = integration.getActiveProfile()
  console.log('Profile loaded:', profile?.metadata?.identity?.name)

  // Generate prompt injection for Cursor
  const prompt = integration.getPromptInjection()
  console.log('Prompt injection:', prompt)
}
```

### 프롬프트 주입 형식

통합은 다음을 포함하는 시스템 프롬프트를 생성합니다:

```markdown
## Developer Profile
**Name:** Senior Full Stack Developer
**Version:** 1.1.0

## Behavioral Preferences

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming Conventions
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE

### Error Handling
- **Philosophy:** graceful_degradation
- **Fail Fast:** No
- **Error Context:** on_error_only
- **Logging:** warn

### Testing
- **Temperament:** pragmatic_not_zealot
- **Coverage Target:** 0.7
- **Test External:** Yes
- **Mock Strategy:** external_only
```

### AI 성격 레이어 추가

더 세밀한 제어를 위해 AI 성격 레이어를 선택적으로 추가할 수 있습니다:

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "behavioral": { ... },
  "ai_personality": {
    "voice": {
      "tone": {
        "primary": "professional_friendly",
        "certainty": 0.8
      },
      "formality": "semi_formal",
      "humor": "subtle"
    },
    "code_generation": {
      "prefer_patterns_over_raw_code": true,
      "include_explanations": "on_request",
      "comment_style": "minimal_but_meaningful"
    },
    "interaction": {
      "question_response_style": "direct_with_context",
      "error_communication": "suggestive_not_prescriptive",
      "suggestion_openness": "offers_alternatives"
    }
  }
}
```

### Cursor Rules 파일

프로필을 참조하는 `.cursorrules` 파일을 프로젝트 루트에 만듭니다:

```
# IdiomarkD Integration

This project uses Idiomark for Developers for code generation consistency.

## Developer Profile

- **Problem Solving**: Iterative refinement - prefer incremental improvements
- **Code Structure**: Functional preference (0.7), max 25 lines per function
- **Naming**: Descriptive over brief, camelCase variables, PascalCase types
- **Error Handling**: Graceful degradation, warn-level logging
- **Testing**: Pragmatic (70% coverage), mock external dependencies only

## Code Review Focus Areas

- Architecture and maintainability
- Error handling patterns
- Asynchronous code patterns
```

  </TabItem>
</Tabs>

---

## 일반 통합 패턴

### 프로필 로딩 패턴

두 통합 모두 비슷한 패턴으로 프로필을 로드합니다:

```typescript
interface IntegrationOptions {
  /** Path to IdiomarkD profile file */
  profilePath?: string
  /** Enable debug logging */
  debug?: boolean
}

interface IntegrationResult {
  success: boolean
  profile?: DevBehavior
  error?: string
}
```

### 환경 감지

두 통합 모두 각자의 환경을 감지합니다:

```typescript
// Copilot environment detection
const isCopilot = typeof window !== 'undefined' && (
  'vscode' in (window as any).constructor.name ||
  'github.github' in (window as any).document.URL
)

// Cursor environment detection
const isCursor = !!process.env.CURSOR_VERSION ||
  (typeof window !== 'undefined' &&
   'cursor' in (window as any).navigator.userAgent.toLowerCase())
```

### 프로필 검증

모든 프로필은 사용 전에 검증됩니다:

```typescript
// Required fields for IdiomarkD profiles
const requiredFields = {
  idiomark: 'string',           // Version string
  profile_type: 'developer', // Must be "developer"
  behavioral: {
    cognitive_style: 'object',
    code_structure: 'object',
    naming: 'object',
    error_handling: 'object',
    testing: 'object'
  }
}
```

---

## IdiomarkD 프로필 만들기

### 기존 코드에서

```bash
# Analyze your local codebase
npx @idiomark/core analyze-code ./src --format=idiomarkd > profile.idiomarkd.json

# Analyze specific files
npx @idiomark/core analyze-code ./src/components/*.tsx --format=idiomarkd

# Analyze with sample size limit
npx @idiomark/core analyze-code ./src --samples=50 --format=idiomarkd
```

### 수동 생성

선호도에 따라 프로필을 수동으로 만듭니다:

```typescript
const profile = {
  idiomark: "1.1.0",
  profile_type: "developer",
  metadata: {
    identity: {
      name: "Your Name"
    }
  },
  behavioral: {
    cognitive_style: {
      problem_solving: "iterative_refinement", // or: decomposition, pattern_matching
      learning_style: "experimental", // or: documentation_first, tutorial_based
      documentation_preference: "code_first_comments_selective" // or: comments_first, minimal
    },
    code_structure: {
      functional_preference: 0.7, // 0-1 scale
      max_function_length: 25,
      complexity_tolerance: "moderate", // low, moderate, high
      file_organization: "co-located" // or: feature_based, layer_based
    },
    naming: {
      philosophy: "descriptive_over_brief", // or: concise_practical
      conventions: {
        variables: "camelCase",
        types: "PascalCase",
        constants: "UPPER_SNAKE",
        files: "kebab-case"
      }
    },
    error_handling: {
      philosophy: "graceful_degradation", // or: fail_fast, defensive
      fail_fast: false,
      error_context: "on_error_only", // or: always_include_trace
      logging_level: "warn" // debug, info, warn, error
    },
    testing: {
      temperament: "pragmatic_not_zealot", // or: tdd_advocate, coverage_maximalist
      coverage_threshold: 0.7,
      test_external_dependencies: true,
      mock_strategy: "external_only" // or: none, all, mixed
    }
  }
}
```

---

## 문제 해결 {#troubleshooting}

### 흔한 문제

<Tabs>
  <TabItem value="copilot-issues" label="Copilot">

#### "Copilot environment not detected"

Copilot 확장이 설치되고 활성화된 VS Code 내에서 실행 중인지 확인하세요.

**해결책:**
```bash
# Verify VS Code is running
code --version

# Check Copilot extension is installed
code --list-extensions | grep copilot
```

#### "Failed to load profile"

프로필 파일이 잘못되었거나 필수 필드가 없을 수 있습니다.

**해결책:**
```bash
# Validate the profile
idiomark validate profile.idiomarkd.json --strict

# Check file exists
ls -la $IdiomarkD_PROFILE
```

#### "No runtime context modification"

Copilot API의 알려진 제한입니다.

**해결책:** 설정 주석이나 커스텀 스니펫을 우회 방법으로 사용하세요.

  </TabItem>
  <TabItem value="cursor-issues" label="Cursor">

#### "Not running in Cursor environment"

Cursor가 올바르게 설치되어 있고 Cursor에서 실행 중인지 확인하세요.

**해결책:**
```bash
# Verify Cursor is installed
which cursor

# Launch from Cursor
cursor /path/to/project
```

#### "Profile not loading from environment"

환경 변수가 설정되지 않았을 수 있습니다.

**해결책:**
```bash
# Verify environment variable
echo $IdiomarkD_PROFILE

# Set it correctly
export IdiomarkD_PROFILE=/absolute/path/to/profile.idiomarkd.json
```

#### "Prompt injection not working"

통합이 올바르게 초기화되었는지 확인하세요.

**해결책:**
```typescript
const integration = createCursorIntegration({
  profilePath: '/absolute/path/to/profile.idiomarkd.json',
  debug: true
})

const result = await integration.init()
console.log('Init result:', result)
```

  </TabItem>
</Tabs>

### 디버그 모드

상세 로깅을 위해 디버그 모드를 활성화하세요:

```typescript
const integration = createIntegration({
  profilePath: '/path/to/profile.idiomarkd.json',
  debug: true // Enable debug logging
})
```

### 프로필 검증 오류

| 오류 | 원인 | 해결 방법 |
|-------|-------|----------|
| `Invalid IdiomarkD file: must have profile_type "developer"` | 잘못된 프로필 유형 | `"profile_type": "developer"` 추가 |
| `Invalid IdiomarkD file: missing behavioral layer` | 필수 필드 누락 | `behavioral` 객체 추가 |
| `Failed to load profile: ENOENT` | 파일을 찾을 수 없음 | 파일 경로 확인 |
| `Failed to load profile: Unexpected token` | 잘못된 JSON | JSON 문법 검증 |

---

## API 레퍼런스

### Copilot 통합

```typescript
import {
  createCopilotIntegration,
  COPILOT_LIMITATIONS,
  COPILOT_WORKAROUNDS
} from '@idiomark/copilot-integration'

// Types
interface CopilotIntegrationOptions {
  profilePath?: string
  debug?: boolean
}

interface CopilotIntegrationResult {
  success: boolean
  profile?: DevBehavior
  method: 'config' | 'comment' | 'environment'
  error?: string
}

// Methods
const integration = createCopilotIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.isActive()
integration.dispose()
```

### Cursor 통합

```typescript
import {
  createCursorIntegration,
  initCursorIntegration
} from '@idiomark/cursor-integration'

// Types
interface CursorIntegrationOptions {
  profilePath?: string
  debug?: boolean
  maxTokens?: number
}

interface CursorIntegrationResult {
  success: boolean
  profile?: DevBehavior
  promptInjection?: string
  error?: string
}

// Methods
const integration = createCursorIntegration(options)
await integration.init()
integration.getActiveProfile()
integration.getPromptInjection()
integration.isActive()
integration.dispose()

// Helper function
const result = await initCursorIntegration()
```

---

## 함께 보기

- [IdiomarkD 문서](/idiomarkd) - 개발자용 Idiomark 전체 레퍼런스
- [SDK 가이드](sdk.md) - 프로그래밍 방식의 Idiomark 사용
- [CLI 레퍼런스](cli.md) - 커맨드라인 도구
- [형식 명세](format.md) - Idiomark 파일 형식 세부 사항
- [브라우저 확장](browser-extension.md) - ChatGPT와 Claude 통합
