---
title: 추론 엔진
sidebar_label: Inference
description: AI 응답에 성격을 적용 — Idiomark의 핵심 제품
---

# 추론 엔진

`@idiomark/inference`는 Idiomark의 핵심 제품입니다 — AI 응답에 성격 특성을 적용합니다. Idiomark 파일을 로드하고 엔진을 공급자에 연결하면 모든 응답이 캐릭터에 맞게 돌아옵니다.

## 설치

```bash
pnpm add @idiomark/inference
```

## 빠른 시작

```typescript
import { InferenceEngine, createPrompt } from "@idiomark/inference";

// Load a Idiomark personality file
const myIdiomark = JSON.parse(fs.readFileSync("my-personality.idiomark.json"));

// Create the engine
const engine = new InferenceEngine({
  idiomark: myIdiomark,
  provider: "anthropic",
  mode: "balanced",
});

// Get personality-enhanced responses
const response = await engine.respond("How do I center a div?");
console.log(response.content);
// "Sure thing! 🚀 Just use flexbox or grid..."
```

## 응답 모드

성격이 출력에 얼마나 강하게 영향을 주는지 제어합니다:

| 모드       | 설명                                                       |
| ---------- | ----------------------------------------------------------------- |
| `strict`   | 성격을 그대로 따름 — 모든 응답이 완전히 캐릭터에 맞음 |
| `balanced` | 성격 + 유용성 (기본값) — 자연스러운 혼합               |
| `subtle`   | 가벼운 성격 터치 — 최소한의 스타일 영향             |
| `custom`   | 사용자 정의 혼합 — 세밀한 제어                           |

## 프롬프트 유틸리티

성격 인지 프롬프트를 직접 만듭니다:

```typescript
import { createPrompt, applyPersonality } from "@idiomark/inference";

// Create a system prompt from Idiomark data
const systemPrompt = createPrompt(idiomarkFile);

// Apply personality to any message
const enhanced = applyPersonality(message, idiomarkFile);
```

## API 레퍼런스

| 메서드                | 설명                       |
| --------------------- | --------------------------------- |
| `respond(message)`    | 성격이 반영된 응답 가져오기 |
| `setPersonality(idiomark)` | 활성 성격 갱신     |
| `setMode(mode)`       | 응답 모드 변경              |
| `setContext(context)` | 대화 이력 설정          |
| `clearContext()`      | 대화 이력 비우기        |

## 내보내기(Exports)

```typescript
// Engine
export { InferenceEngine } from "./inference";

// Types
export type {
  InferenceOptions,
  InferenceResponse,
  ResponseMode,
} from "./types";

// Utilities
export { createPrompt, applyPersonality } from "./prompts";
```

## 관련 문서

- [SDK](./sdk.md) — Idiomark 파일 연산을 위한 핵심 SDK
- [CLI](./cli.md) — 커맨드라인에서 Idiomark 파일 관리
- [예시](./examples.md) — 엔드투엔드 사용 예시
