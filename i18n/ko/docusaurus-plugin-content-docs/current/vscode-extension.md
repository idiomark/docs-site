---
title: VS Code 확장 | IdiomarkD 개발자 프로필
description: Visual Studio Code에서 IdiomarkD(개발자를 위한 Idiomark) 프로필을 직접 로드하고 적용합니다. 코드 스타일을 변환하고, 주석을 생성하고, 개발자 성격을 워크플로우에 적용합니다.
keywords: [vscode, visual studio code, extension, idiomarkd, developer profile, code style, personality, copilot]
sidebar_position: 12
---

# IdiomarkD VS Code 확장

Visual Studio Code에서 IdiomarkD(개발자를 위한 Idiomark) 프로필을 로드하고 적용하여 코드 스타일을 변환하고, 개인화된 주석을 생성하고, 개발자 성격 특성을 코딩 워크플로우에 적용하세요.

## 개요

IdiomarkD VS Code 확장을 사용하면 개발자가 자신의 성격 프로필을 개발 환경에 직접 로드할 수 있습니다. 로드되면 프로필은 코드를 선호하는 스타일에 맞게 변환하고, 당신의 보이스에 맞는 주석을 생성하며, 일관된 코딩 경험을 제공할 수 있습니다.

```mermaid
flowchart LR
    A[Load .idiomarkd.json] --> B[Profile Active]
    B --> C{Apply Profile}
    C --> D[Code Transformation]
    C --> E[Comment Generation]
    C --> F[Style Enforcement]
```

## 기능

| 기능 | 설명 |
|---------|-------------|
| **프로필 로딩** | 파일 피커나 설정에서 IdiomarkD 프로필 로드 |
| **상태 표시줄 인디케이터** | 상태 표시줄에 활성 개발자 프로필과 상태 표시 |
| **코드 변환** | 코드 스타일 선호 적용 (네이밍, 주석, 오류 처리) |
| **주석 생성** | 개발자 스타일에 맞는 주석 생성 |
| **설정** | VS Code 설정을 통해 활성 프로필과 설정 관리 |
| **커맨드 팔레트** | Ctrl+Shift+P로 모든 IdiomarkD 명령에 빠르게 접근 |

## 설치

### 소스에서 설치 (개발 빌드)

확장은 현재 개발 중입니다. 수동으로 설치하세요:

1. **확장 빌드:**
   ```bash
   cd packages/vscode-extension
   pnpm install
   pnpm run build
   ```

2. **VS Code에 설치:**
   - VS Code 열기
   - `F5`를 눌러 Extension Development Host 실행
   - 또는 수동 설치:
     - 커맨드 팔레트에서 `Extensions: Install from VSIX...`로 이동
     - 빌드된 확장 패키지 선택

### 수동 설치

```bash
# Clone the repository
git clone https://github.com/idiomark/idiomarkengine.git
cd idiomark/packages/vscode-extension

# Install dependencies
pnpm install

# Build the extension
pnpm run build

# Package as VSIX (optional)
pnpm run package
```

그다음 확장을 로드하세요:
1. VS Code 열기
2. Extensions로 이동 (`Ctrl+Shift+X` / `Cmd+Shift+X`)
3. 오른쪽 위의 "..." 메뉴 클릭
4. "Install from VSIX..." 선택
5. 생성된 `.vsix` 파일 선택

:::note
확장은 향후 릴리스에서 Visual Studio Code Marketplace에 제공될 예정입니다.
:::

## 사용법

### 프로필 로드하기

워크스페이스에서 활성화할 IdiomarkD 프로필을 로드합니다:

1. 커맨드 팔레트 열기 (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
2. `IdiomarkD: Load Profile` 입력 후 선택
3. 파일 피커에서 `.idiomarkd.json` 파일 선택
4. 프로필이 로드되고 상태 표시줄이 갱신되어 활성 프로필을 표시합니다

```
┌─────────────────────────────────────────────────┐
│ VS Code Status Bar                              │
│ ... | $(account) Your Name | ...                │
│      └── IdiomarkD Profile Indicator                 │
└─────────────────────────────────────────────────┘
```

### 프로필 적용하기

로드한 프로필을 적용해 활성 에디터의 코드를 변환합니다:

1. 에디터에서 파일 열기
2. (선택 사항) 코드의 일부를 선택하거나, 아무것도 선택하지 않으면 파일 전체가 변환됩니다
3. 커맨드 팔레트 열기 (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
4. `IdiomarkD: Apply Active Profile` 입력 후 선택
5. 코드가 프로필의 스타일 선호에 맞게 변환됩니다

:::tip
선택하지 않으면 문서 전체가 변환됩니다. 특정 코드 블록만 변환하려면 해당 섹션을 선택하세요.
:::

### 프로필 정보 보기

현재 로드된 프로필에 대한 세부 정보를 봅니다:

1. 커맨드 팔레트 열기 (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
2. `IdiomarkD: Show Active Profile` 입력 후 선택
3. 프로필 세부 정보가 담긴 새 Markdown 문서가 열립니다:

```markdown
## IdiomarkD Profile

**Developer:** Your Name
**Version:** 1.1.0

### Cognitive Style
- **Problem Solving:** iterative_refinement
- **Learning Style:** experimental
- **Documentation:** code_first_comments_selective

### Code Structure
- **Functional Preference:** 0.7
- **Max Function Length:** 25
- **Complexity:** moderate
- **Organization:** co-located

### Naming
- **Philosophy:** descriptive_over_brief
- **Variables:** camelCase
- **Types:** PascalCase
- **Constants:** UPPER_SNAKE
```

### 프로필 지우기

활성 프로필을 제거합니다:

1. 커맨드 팔레트 열기 (`Ctrl+Shift+P` 또는 `Cmd+Shift+P`)
2. `IdiomarkD: Clear Profile` 입력 후 선택
3. 프로필이 언로드되고 상태 표시줄이 갱신됩니다

## 명령 레퍼런스

| 명령 | 설명 | 키보드 단축키 |
|---------|-------------|-------------------|
| `IdiomarkD: Load Profile` | 파일에서 IdiomarkD 프로필 로드 | - |
| `IdiomarkD: Apply Active Profile` | 로드된 프로필을 활성 에디터에 적용 | - |
| `IdiomarkD: Show Active Profile` | 새 문서에 프로필 세부 정보 표시 | - |
| `IdiomarkD: Clear Profile` | 활성 프로필 제거 | - |

## 설정

VS Code 설정에서 확장을 구성하세요 (`Ctrl+,` 또는 `Cmd+,`). "IdiomarkD"를 검색하면 사용 가능한 모든 설정을 찾을 수 있습니다:

### 설정 레퍼런스

| 설정 | 타입 | 기본값 | 설명 |
|---------|------|---------|-------------|
| `idiomarkd.activeProfile` | `string` | `""` | 활성 IdiomarkD 프로필 파일 경로. 시작 시 프로필을 자동으로 로드하려면 이 값을 설정하세요. |
| `idiomarkd.showStatusBar` | `boolean` | `true` | 상태 표시줄에 IdiomarkD 상태 인디케이터 표시 |
| `idiomarkd.autoApply` | `boolean` | `false` | 새 코드에 프로필 자동 적용 (실험적) |

### JSON으로 설정하기

`settings.json`에 다음을 추가하세요:

```json
{
  "idiomarkd.activeProfile": "/path/to/your/profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true,
  "idiomarkd.autoApply": false
}
```

### 워크스페이스 설정

팀의 일관성을 위해 `.vscode/settings.json`에 IdiomarkD 설정을 추가하세요:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/team-profile.idiomarkd.json",
  "idiomarkd.showStatusBar": true
}
```

## 프로필 구조

IdiomarkD 프로필은 `profile_type: "developer"`를 가진 JSON 파일입니다. 코딩 스타일, 선호, 행동 패턴을 담습니다.

### 필수 필드

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Your Name"
    }
  },
  "behavioral": {
    // ... behavioral traits
  }
}
```

### 완전한 프로필 예시

```json
{
  "idiomark": "1.1.0",
  "profile_type": "developer",
  "metadata": {
    "identity": {
      "name": "Jane Developer",
      "handle": "@janedev"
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
        "constants": "UPPER_SNAKE",
        "files": "kebab-case"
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
    },
    "code_review": {
      "style": "collaborative_not_adversarial",
      "focus_areas": ["architecture", "maintainability", "security"],
      "nit_picks": ["inconsistency", "no_tests", "silent_failures"]
    }
  },
  "ai_personality": {
    "code_generation": {
      "include_explanations": "always",
      "comment_style": "why_not_what"
    }
  }
}
```

### 행동 특성 레퍼런스

| 특성 카테고리 | 속성 | 값 |
|----------------|------------|--------|
| **인지 스타일** | `problem_solving` | `iterative_refinement`, `planned_architecture`, `exploratory` |
| | `learning_style` | `experimental`, `documentation_first`, `tutorial_based` |
| | `documentation_preference` | `code_first_comments_selective`, `document_everything`, `minimalist` |
| **코드 구조** | `functional_preference` | `0.0` - `1.0` (명령형에서 함수형으로) |
| | `max_function_length` | 숫자 (줄 수) |
| | `complexity_tolerance` | `low`, `moderate`, `high` |
| | `file_organization` | `co-located`, `by-feature`, `by-layer` |
| **네이밍** | `philosophy` | `descriptive_over_brief`, `brief_over_descriptive`, `balanced` |
| | `conventions.variables` | `camelCase`, `snake_case`, `PascalCase` |
| | `conventions.types` | `PascalCase`, `camelCase`, `UPPER_SNAKE` |
| | `conventions.constants` | `UPPER_SNAKE`, `camelCase` |
| **오류 처리** | `philosophy` | `graceful_degradation`, `fail_fast`, `defensive` |
| | `fail_fast` | `true`, `false` |
| | `error_context` | `always`, `on_error_only`, `minimal` |
| | `logging_level` | `debug`, `info`, `warn`, `error` |

## 키보드 단축키

확장은 기본 키보드 단축키를 정의하지 않습니다. 커스텀 키바인딩을 추가할 수 있습니다:

1. Keyboard Shortcuts 열기 (`Ctrl+K Ctrl+S` 또는 `Cmd+K Cmd+S`)
2. "IdiomarkD" 검색
3. + 버튼을 클릭해 선호하는 단축키 추가

### 권장 단축키

```json
// keybindings.json
[
  {
    "key": "ctrl+alt+l",
    "command": "idiomarkd.loadProfile"
  },
  {
    "key": "ctrl+alt+a",
    "command": "idiomarkd.applyProfile"
  },
  {
    "key": "ctrl+alt+s",
    "command": "idiomarkd.showActiveProfile"
  }
]
```

## 문제 해결

### 프로필이 로드되지 않음

**증상:** 프로필을 로드하려고 할 때 오류 메시지가 표시됩니다.

**해결 방법:**
1. 파일이 유효한 JSON인지 확인 (JSON 검증기 사용)
2. `profile_type`이 `"developer"`로 설정되어 있는지 확인
3. 모든 필수 필드가 있는지 확인
4. VS Code Output 패널에서 상세 오류 메시지 확인

```
Error: Not a IdiomarkD (developer) profile
```

이 오류는 프로필 파일은 존재하지만 `profile_type: "developer"`가 없다는 의미입니다.

### 코드 변환이 동작하지 않음

**증상:** Apply Profile 명령이 코드를 변환하지 않습니다.

**해결 방법:**
1. 프로필이 로드되어 있는지 확인 (상태 표시줄 확인)
2. 에디터에 활성 파일이 열려 있는지 확인
3. 콘솔에서 오류 확인 (`Help > Toggle Developer Tools`)
4. VS Code 창 재시도 (`Developer: Reload Window`)

### 상태 표시줄이 표시되지 않음

**증상:** 상태 표시줄에 IdiomarkD 인디케이터가 없습니다.

**해결 방법:**
1. `idiomarkd.showStatusBar`가 `true`로 설정되어 있는지 확인
2. VS Code 창 재시도
3. 확장이 활성화되었는지 확인 (Extensions 패널 확인)

### 재시작 시 프로필이 지워짐

**증상:** VS Code 재시작 후 프로필을 다시 로드해야 합니다.

**해결 방법:**
`idiomarkd.activeProfile` 설정을 프로필 경로로 지정하세요:

```json
{
  "idiomarkd.activeProfile": "/absolute/path/to/your/profile.idiomarkd.json"
}
```

또는 워크스페이스 상대 경로를 사용하세요:

```json
{
  "idiomarkd.activeProfile": "${workspaceFolder}/.idiomark/profile.idiomarkd.json"
}
```

## 아키텍처

확장은 `@idiomark/core`의 플랫폼 중립 통합 인터페이스를 사용합니다:

```mermaid
graph TB
    A[VS Code Extension] --> B[IdiomarkDStateManager]
    B --> C[EditorIntegration Interface]
    C --> D[DevBehavior Type]
    C --> E[CodeTransformation Type]
    D --> F[Profile JSON]
    E --> G[Transformed Code]
```

### 핵심 구성 요소

| 구성 요소 | 설명 |
|-----------|-------------|
| `IdiomarkDStateManager` | 확장 상태, 프로필 로딩, 상태 표시줄 관리 |
| `EditorIntegration` | 프로필 로드와 적용을 위한 표준 인터페이스 |
| `DevBehavior` | 로드된 개발자 프로필을 나타내는 TypeScript 타입 |
| `CodeTransformation` | 코드 스타일 변환 결과 |

### 확장 활성화

확장은 VS Code 시작 시(`onStartup`) 활성화됩니다. 활성화 시 다음을 수행합니다:

1. `IdiomarkDStateManager` 인스턴스 생성
2. 모든 명령 등록
3. 상태 표시줄 아이템 생성
4. 설정에 지정된 프로필 로드

## 제한 사항

:::warning 현재 제한 사항

- **코드 변환**: 네이밍 컨벤션과 주석에 집중한 기본 구현
- **실시간 변환 없음**: 프로필을 수동으로 적용해야 함
- **AI 통합 없음**: 프로필 로딩만 가능, 직접적인 코드 생성 없음
- **단일 프로필**: 한 번에 하나의 프로필만 활성화 가능
- **언어 서버 없음**: 실시간 코드 완성이나 검증 없음

:::

## 향후 개선 사항

다음 기능은 향후 릴리스에서 계획되어 있습니다:

- [ ] 실시간 코드 완성을 위한 언어 서버 통합
- [ ] 입력 중 실시간 코드 변환
- [ ] 빠른 전환이 가능한 멀티 프로필 지원
- [ ] 프로필 검증과 오류 피드백
- [ ] GitHub Copilot, Cursor 등 AI 도구와의 통합
- [ ] 팀 프로필 공유와 동기화
- [ ] Visual Studio Code Marketplace 출시

## 개발

### 소스에서 빌드

```bash
# Navigate to extension directory
cd packages/vscode-extension

# Install dependencies
pnpm install

# Build the extension
pnpm run build

# Watch mode for development
pnpm run watch

# Run tests
pnpm test

# Package for release
pnpm run package
```

### 디버깅

1. VS Code에서 확장 폴더 열기
2. `F5`를 눌러 Extension Development Host 실행
3. 확장이 디버깅이 활성화된 새 VS Code 창에서 실행됩니다
4. 필요에 따라 소스 코드에 중단점 설정

### 프로젝트 구조

```
packages/vscode-extension/
├── src/
│   └── extension.ts       # 메인 확장 코드
├── out/                   # 컴파일된 출력
├── package.json           # 확장 매니페스트
├── tsconfig.json          # TypeScript 설정
└── tsup.config.ts         # 빌드 설정
```

## 관련 문서

- [Idiomark 형식 명세](/format) - Idiomark 파일 형식 알아보기
- [시작하기](/getting-started) - 첫 번째 프로필 만들기
- [CLI 레퍼런스](/cli) - 프로필 관리에 Idiomark CLI 사용
- [SDK 레퍼런스](/sdk) - 커스텀 통합 빌드

## 기여하기

VS Code 확장에 대한 기여를 환영합니다! 참고:

- [기여 가이드](/contributing) - 일반적인 기여 가이드라인
- [GitHub 저장소](https://github.com/idiomark/idiomarkengine/tree/main/packages/vscode-extension) - 소스 코드

## 라이선스

BUSL 1.1 - 자세한 내용은 [LICENSE](https://github.com/idiomark/idiomarkengine/blob/main/LICENSE)를 참고하세요.
