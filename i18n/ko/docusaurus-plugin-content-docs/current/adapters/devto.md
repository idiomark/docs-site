---
title: Devto
sidebar_label: Devto
---

# @idiomark/adapter-devto

Idiomark(Personality & Content Profile) 추출을 위한 DEV.to 어댑터입니다. 이 어댑터는 성격 분석을 위해 DEV.to에서 블로그 포스트, 댓글, 사용자 상호작용을 가져옵니다.

## 기능

- **포스트**: 블로그 아티클과 기술 콘텐츠
- **댓글**: 포스트에 대한 토론과 응답
- **사용자 프로필**: 소개, 위치, 소셜 링크
- **태그**: 기술 주제와 관심사
- **참여도**: 반응, 댓글, 조회수

## 인증

DEV.to 어댑터는 API 키 인증을 사용합니다:

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-devto-api-key',
  username: 'username-here'
})
```

API 키는 https://dev.to/settings/account 에서 발급받을 수 있습니다.

## 사용법

```typescript
import { DevtoAdapter } from '@idiomark/adapter-devto'

const adapter = new DevtoAdapter({
  apiKey: 'your-api-key',
  username: 'johndoe'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 50,
  includeComments: true,
  includeArticles: true
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

## 레이트 리밋

- **API 레이트 리밋**: IP당 시간당 1,000회 요청
- **최소 요청 간격**: 요청 사이 1초
- **자동 레이트 리밋 처리**: 내장

## 라이선스

BUSL 1.1
