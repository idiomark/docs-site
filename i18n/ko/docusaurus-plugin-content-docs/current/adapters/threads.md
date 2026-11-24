---
title: Threads
sidebar_label: Threads
---

# @idiomark/adapter-threads

Idiomark용 Threads.net 어댑터 - Threads 포스트, 답글, 미디어에서 성격 신호를 추출합니다.

## 기능

- **포스트 추출**: 텍스트 콘텐츠가 포함된 사용자의 스레드 가져오기
- **답글 분석**: 답글과 스레드 대화 추출
- **인용 포스트**: 인용/리포스트된 콘텐츠 추적
- **미디어 감지**: 이미지, 영상, 캐러셀 포스트 식별
- **레이트 리밋**: API 준수를 위한 내장 레이트 리미터
- **성격 신호**: voice, 커뮤니케이션 패턴, 관심사, 가치관 추출

## 설치

```bash
pnpm add @idiomark/adapter-threads
```

## 인증

Threads는 OAuth 2.0을 사용합니다. 다음이 필요합니다:

1. [Meta for Developers](https://developers.facebook.com/)에서 앱 등록
2. Threads API 활성화
3. 액세스 토큰 발급

```typescript
import { createThreadsAdapter } from '@idiomark/adapter-threads'

const adapter = createThreadsAdapter('your-access-token')
```

## 사용법

```typescript
// Fetch user threads
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true,
  includeQuotes: true,
  includeMedia: true
})

console.log(result.personalitySignals)
```

## 데이터 타입

- `ThreadsPost` - 메인 스레드 포스트
- `ThreadsReply` - 포스트에 대한 답글
- `ThreadsUser` - 사용자 프로필 정보
- `ThreadsMedia` - 미디어 첨부 (이미지, 영상, 캐러셀)

## 레이트 리밋

Threads API에는 레이트 리밋이 있습니다:
- 기본값: 시간당 200회 요청
- 적절한 인증 필요

## 라이선스

BUSL 1.1
