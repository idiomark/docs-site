---
title: Stackexchange
sidebar_label: Stackexchange
---

# @idiomark/adapter-stackexchange

Idiomark(Personality Compression Protocol)용 Stack Exchange 어댑터입니다. 질문, 답변, 댓글, 평판 등 Stack Exchange 네트워크(Stack Overflow, Super User 등)에서 사용자 성격 데이터를 추출합니다.

## 기능

- **사용자 프로필**: 평판, 배지, 계정 통계
- **질문**: 제목, 설명, 태그, 투표, 답변
- **답변**: 코드 솔루션, 설명, 채택 상태
- **댓글**: 기술 토론과 명확화

## 인증

API 키 또는 OAuth 2.0 인증을 사용합니다.

```typescript
import { StackExchangeAdapter } from '@idiomark/adapter-stackexchange'

const adapter = new StackExchangeAdapter({
  apiKey: 'your_api_key', // optional
  accessToken: 'your_access_token', // optional
  accountId: 'user_account_id',
  site: 'stackoverflow' // default, supports all 170+ sites
})

await adapter.authenticate()
```

## 레이트 리밋

Stack Exchange는 쿼터 한도를 적용합니다:
- **일일 300회 요청** (IP 기반)
- 액세스 토큰이 있는 인증된 앱은 더 높은 한도 제공

어댑터는 쿼터를 추적하며 한도에 근접하면 경고합니다.

## 사용법

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `profile` | 사용자 평판, 배지, 통계 |
| `question` | 태그, 투표, 답변이 포함된 질문 |
| `answer` | 코드와 채택 상태가 포함된 답변 |
| `comment` | 기술 댓글과 토론 |

## 지원 사이트

이 어댑터는 170개 이상의 모든 Stack Exchange 사이트에서 동작합니다:
- Stack Overflow
- Super User
- Server Fault
- Mathematics
- Physics
- 그 외 160개 이상

## API 문서

- [Stack Exchange API](https://api.stackexchange.com/)
- [Stack Exchange API Documentation](https://api.stackexchange.com/docs)

## 라이선스

BUSL 1.1
