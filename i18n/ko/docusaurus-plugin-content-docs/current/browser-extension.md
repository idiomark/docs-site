# Idiomark 브라우저 확장

ChatGPT, Claude 및 기타 AI 어시스턴트에 성격 프로필을 직접 주입합니다.

## 개요 {#overview}

Idiomark 브라우저 확장은 자주 쓰는 AI 챗 플랫폼에 성격 주입 기능을 제공합니다. 클릭 한 번으로 일반적인 AI 응답을 나의 목소리나 브랜드에 맞는 개인화된 대화로 바꿀 수 있습니다.

## 기능

| 기능 | 설명 |
|----------|-------------|
| **멀티 플랫폼 지원** | ChatGPT (chat.openai.com, chatgpt.com), Claude (claude.ai), Perplexity (perplexity.ai)에서 동작 |
| **성격 주입** | 시스템 프롬프트와 API 가로채기를 통해 Idiomark 프로필 주입 |
| **프로필 관리** | 여러 성격 프로필을 가져오고, 저장하고, 전환 |
| **시각 표시기** | 페이지에서 현재 활성화된 성격을 확인 |
| **원클릭 활성화** | 프로필을 클릭하기만 하면 대화에 주입됨 |
| **프로필 편집기 UI** | 실시간 슬라이더와 컨트롤로 커스텀 성격 생성 |
| **이모지 피커** | 10개 카테고리의 80개 이상 이모지에서 성격 아바타 선택 |
| **지식 도메인** | 70개 이상의 도메인에서 전문 분야 선택 |
| **가치관 편집기** | 감성 가중치(sentiment weighting)를 적용해 성격 가치관 설정 |
| **라이브 미리보기** | 생성된 시스템 프롬프트를 실시간으로 확인 |

## 설치

### Chrome / Edge / Brave

1. 확장을 빌드합니다:
```bash
cd packages/browser-extension
pnpm install
pnpm run build
```

2. 확장을 로드합니다:
   - `chrome://extensions/`로 이동
   - **Developer mode** 활성화 (우측 상단 토글)
   - **Load unpacked** 클릭
   - `packages/browser-extension/dist` 폴더 선택

### Firefox

1. 확장을 빌드합니다 (위와 동일)
2. 확장을 로드합니다:
   - `about:debugging#/runtime/this-firefox`로 이동
   - **Load Temporary Add-on** 클릭
   - `packages/browser-extension/dist/manifest.json` 선택

## 사용법

### 기본 사용법

1. [chat.openai.com](https://chat.openai.com) 또는 [claude.ai](https://claude.ai)로 이동
2. 브라우저 툴바에서 Idiomark 확장 아이콘 클릭
3. 목록에서 성격 프로필 선택
4. 우측 상단에 활성화된 성격을 보여주는 색상 표시기가 나타남
5. 대화 시작 - AI가 주입된 성격으로 응답합니다!

### 프로필 가져오기

`.idiomark` 파일이면 무엇이든 가져올 수 있습니다:

1. 확장 아이콘을 클릭해 팝업 열기
2. 하단의 **Import .idiomark File** 클릭
3. 컴퓨터에서 `.idiomark` 또는 `.idiomark.json` 파일 선택
4. 프로필이 목록에 나타나고 바로 사용 가능

### 샘플 프로필

확장에는 두 가지 데모 성격이 포함되어 있습니다:

1. **Sarcastic Developer**
   - 높은 냉소(90%), 낮은 격식
   - 프로그래밍 유머와 가벼운 회의주 사용
   - 적합한 용도: 기술 토론, 코드 리뷰

2. **Enthusiastic Mentor**
   - 높은 열정(95%), 매우 격려하는 톤
   - 이모지와 긍정적 강화를 많이 사용
   - 적합한 용도: 학습, 동기 부여, 가르치기

## 동작 방식

### 주입 방식

확장은 플랫폼에 따라 다른 주입 전략을 사용합니다:

#### ChatGPT (시스템 프롬프트 주입)

```
User Message → [Extension Intercepts] → Add System Message → Send to API
                                           ↓
                                    [Idiomark Personality Context]
```

1. 확장이 OpenAI API로 가는 `fetch()` 호출을 가로챔
2. 전체 성격 컨텍스트가 담긴 시스템 메시지를 주입
3. AI가 성격을 적용해 자연스럽게 응답

#### Claude (메시지 가로채기)

```
User Message → [Extension Modifies] → Prepend Personality → Send to API
                        ↓
              [Idiomark Context + Original Message]
```

1. 확장이 나가는 메시지를 수정
2. 각 메시지 앞에 성격 컨텍스트를 추가
3. AI가 성격을 인지한 상태로 응답

### 성격 컨텍스트

주입되는 컨텍스트에는 다음이 포함됩니다:

- **목소리 & 톤**: 기본 톤, 격식, 유머, 냉소 수준
- **커뮤니케이션 패턴**: 문장 길이, 이모지 사용, 구두점
- **전문 분야**: 이 성격이 잘 아는 주제
- **핵심 가치관**: 이 성격이 중시하는 것
- **지식 베이스**: 자주 쓰는 용어, 주제, 전문 지식

## 개발

### 프로젝트 구조

```
packages/browser-extension/
├── src/
│   ├── manifest.json          # Extension manifest (Manifest V3)
│   ├── background.ts          # Service worker (state management)
│   ├── popup.ts/html/css      # Extension popup UI
│   ├── injected.ts            # Page context script (fetch override)
│   ├── content-scripts/
│   │   ├── chatgpt.ts        # ChatGPT-specific logic
│   │   ├── claude.ts         # Claude-specific logic
│   │   └── perplexity.ts     # Perplexity-specific logic
│   ├── components/
│   │   ├── TraitSlider.ts     # Range slider for personality traits
│   │   ├── EmojiPicker.ts     # Emoji selection component
│   │   ├── LivePreview.ts      # Real-time prompt preview
│   │   ├── KnowledgeDomainEditor.ts  # Expertise domain selector
│   │   ├── ValuesEditor.ts    # Values with sentiment weighting
│   │   ├── ProfileEditor.ts   # Main profile editor (integrates all)
│   │   └── index.ts          # Component exports
│   ├── types/
│   │   └── extension.ts       # TypeScript types
│   └── services/
│       ├── prompt-builder.ts  # Generates personality prompts
│       └── cloud-api.ts       # Idiomark.cloud API client
├── scripts/
│   └── copy-assets.js       # Post-build asset copying
├── docs/
│   └── PROFILE_EDITOR.md    # Component documentation
├── icons/                   # Extension icons (needs to be created)
├── test/
│   └── load-components.html # Component testing page
├── vite.config.ts            # Build config (Vite without CRXJS)
└── package.json
```

### 빌드

```bash
# Development build (watch mode)
pnpm run dev

# Production build
pnpm run build
```

빌드 과정:
1. Vite가 모든 TypeScript 파일을 번들링
2. `src/manifest.json`을 `dist/`로 복사
3. `dist/src/popup.html`을 `dist/popup.html`로 이동
4. CSS 및 기타 에셋을 올바른 위치로 복사

### 빌드

```bash
# Development build (watch mode)
pnpm run dev

# Production build
pnpm run build
```

### 테스트

1. 확장 빌드: `pnpm run build`
2. 브라우저에 로드 (위의 설치 참고)
3. 지원 플랫폼으로 이동 (ChatGPT 또는 Claude)
4. 브라우저 콘솔(F12)을 열어 `[Idiomark]` 접두사가 붙은 디버그 로그 확인
5. 다른 프로필을 주입해 보고 응답을 관찰

## 문제 해결 {#troubleshooting}

### 확장이 로드되지 않음
- `pnpm run build`를 먼저 실행했는지 확인
- `dist` 폴더가 존재하고 모든 파일을 담고 있는지 확인
- 올바른 폴더를 로드하고 있는지 확인

### 주입이 동작하지 않음
- 프로필 선택 후 페이지를 새로고침
- 브라우저 콘솔에서 오류 확인 (F12)
- 지원되는 도메인에 있는지 확인:
  - `chat.openai.com` / `chatgpt.com`
  - `claude.ai`

### 프로필 표시기가 보이지 않음
- 콘텐츠 스크립트가 로드되지 않았을 수 있음
- 페이지 새로고침 시도
- 확장이 해당 사이트에 대한 권한을 갖고 있는지 확인

### 성격이 응답에 적용되지 않음
- API가 변경되었을 수 있음 (확장은 API 호출 가로채기 방식으로 동작)
- 새 대화를 시작해 보기
- 성공적인 주입을 보여주는 `[Idiomark]` 로그를 콘솔에서 확인

## 프라이버시 & 보안 {#privacy--security}

- **로컬 우선**: 모든 프로필은 브라우저의 로컬 스토리지에 저장됨
- **텔레메트리 없음**: 확장은 외부 서버로 데이터를 전송하지 않음
- **권한 범위**: AI 플랫폼 URL에 대한 권한만 요청
- **오픈 소스**: 코드는 [github.com/idiomark/idiomarkengine](https://github.com/idiomark/idiomarkengine)에서 전부 감사 가능

## 프로필 편집기

브라우저 확장에는 커스텀 성격을 만들기 위한 온전한 기능의 프로필 편집기가 포함되어 있습니다:

### 프로필 만들기

1. 확장 아이콘 클릭
2. "Select Personality" 옆의 "+" 버튼 클릭
3. 탭 인터페이스가 있는 프로필 편집기 모달이 열림:

### Voice 탭
- **Primary Tone**: Professional vs Casual 슬라이더
- **Formality**: 얼마나 격식 있게/정중하게 (0-100%)
- **Humor**: 유머 사용량 (0-100%)
- **Sarcasm**: 냉소 수준 (0-100%)
- **Enthusiasm**: 에너지 수준 (0-100%)
- **Directness**: 직접적 vs 간접적 정도 (0-100%)

### Patterns 탭
- **Emoji Frequency**: 이모지 사용 빈도 (0-100%)
- **Sentence Length**: 짧은 vs 긴 문장 (0-100%)
- **Punctuation**: 최소한의 vs 풍부한 구두점 (0-100%)

### Knowledge 탭
카테고리별 70개 이상의 옵션에서 전문 도메인 선택:
- Technology (software-dev, web-dev, devops, cybersecurity 등)
- Business (management, marketing, sales, finance 등)
- Creative (design, photography, music-production 등)
- 그리고 9개의 추가 카테고리

### Values 탭
감성 가중치를 적용해 성격 가치관 설정:
- 가치관 선택 (growth, honesty, creativity 등)
- 감성 선택: negative (-1), neutral (0), positive (+1)
- 예시:
  - "Honesty" (+1): 진실과 투명성 중시
  - "Privacy" (+1): 개인 정보 보호
  - "Growth" (0): 자기 계발에 대한 중립적 입장

### Preview 탭
- 생성된 시스템 프롬프트를 실시간으로 확인
- ChatGPT, Claude, Perplexity 형식 간 전환
- 슬라이더를 조정하면 즉시 업데이트

## 로드맵 {#roadmap}

- [ ] 더 많은 AI 플랫폼 지원 (Copilot, Gemini 등)
- [ ] 프로필 공유 및 .idiomark 파일로 내보내기
- [ ] Idiomark.cloud에서 프로필 가져오기
- [ ] 사용 분석 대시보드
- [ ] 프로필별 커스텀 지시문
- [ ] 확장 아이콘 (src/icons/*.png 생성)

## 기여

기여를 환영합니다! 참고:
- [CONTRIBUTING.md](/contributing) - 일반 기여 가이드라인
- [브라우저 확장 README](https://github.com/idiomark/idiomarkengine/tree/main/packages/browser-extension) - 기술 세부 사항

## 라이선스

BUSL 1.1 © 2025 Idiomark Contributors
