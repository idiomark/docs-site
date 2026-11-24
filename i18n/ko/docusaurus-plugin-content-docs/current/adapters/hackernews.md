---
title: Hackernews
sidebar_label: Hackernews
---

# @idiomark/adapter-hackernews

Idiomark(Personality & Content Profile) 추출을 위한 Hacker News 어댑터입니다. 이 어댑터는 성격 분석을 위해 Hacker News에서 제출물, 댓글, 사용자 활동을 가져옵니다.

## 기능

- **제출물**: 사용자가 제출한 포스트와 링크
- **댓글**: 토론과 응답
- **업보트 항목**: 사용자가 업보트한 스토리
- **사용자 프로필**: 카르마, 계정 나이, 소개

## 인증

인증이 필요하지 않습니다. Hacker News는 공개 API를 제공합니다.

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'username-here'
})
```

## 사용법

```typescript
import { HackerNewsAdapter } from '@idiomark/adapter-hackernews'

const adapter = new HackerNewsAdapter({
  username: 'pg'
})

await adapter.authenticate()

const result = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeSubmissions: true
})

console.log('Items fetched:', result.rawContent.length)
console.log('Interests:', result.personalitySignals?.interests)
```

## 레이트 리밋

- **API 레이트 리밋**: 일일 10,000회 요청
- **최소 요청 간격**: 요청 사이 100ms

## 라이선스

BUSL 1.1
