---
title: Tumblr
sidebar_label: Tumblr
---

# @idiomark/adapter-tumblr

Idiomark용 Tumblr 어댑터 - Tumblr 포스트, 리블로그, 노트에서 성격 신호를 추출합니다.

## 기능

- **포스트 추출**: 텍스트, 사진, 영상, 오디오, 인용 포스트 가져오기
- **리블로그 분석**: 리블로그된 콘텐츠와 콘텐츠 체인 추적
- **노트 추출**: 좋아요, 답글, 리블로그 가져오기
- **태그 분석**: 관심사 분석을 위한 해시태그와 태그 추출
- **콘텐츠 타입 감지**: 서로 다른 포스트 타입 식별
- **성격 신호**: voice, 커뮤니케이션 패턴, 관심사, 가치관 추출

## 설치

```bash
pnpm add @idiomark/adapter-tumblr
```

## 인증

Tumblr은 API 키를 사용합니다 (OAuth 1.0a 선택 사항):

1. [Tumblr API](https://www.tumblr.com/oauth/apps)에서 앱 등록
2. OAuth Consumer Key(API 키) 발급
3. 선택 사항으로 인증된 요청을 위한 액세스 토큰 발급

```typescript
import { createTumblrAdapter } from '@idiomark/adapter-tumblr'

const adapter = createTumblrAdapter('your-api-key', {
  blogIdentifier: 'your-blog-name',
  accessToken: 'optional-access-token'
})
```

## 사용법

```typescript
// Fetch user posts
const result = await adapter.getStructuredOutput({
  limit: 100,
  includeReblogs: true,
  includeNotes: true,
  postType: undefined // or 'text', 'photo', 'video', etc.
})

console.log(result.personalitySignals)
```

## 데이터 타입

- `TumblrPost` - 모든 포스트 타입 (텍스트, 사진, 영상, 오디오, 인용, 링크, 채팅, 답변)
- `TumblrNote` - 좋아요, 리블로그, 답글
- `TumblrUser` - 사용자와 블로그 정보

## 레이트 리밋

Tumblr API에는 레이트 리밋이 있습니다:
- 공개 API: IP당 시간당 약 1,000회 요청
- 인증 시: 사용자당 시간당 약 5,000회 요청

## 라이선스

BUSL 1.1
