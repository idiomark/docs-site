---
title: Reddit
sidebar_label: Reddit
---

# @idiomark/adapter-reddit

Idiomark(Personality Compression Protocol)용 Reddit 어댑터입니다. 포스트, 댓글, 업보트, 서브레딧 활동 등 Reddit에서 사용자 성격 데이터를 추출합니다.

## 기능

- **사용자 프로필**: 소개, 카르마 통계, 계정 메타데이터
- **포스트**: 제출한 포스트의 제목, 내용, 업보트, 댓글
- **댓글**: 깊이와 컨텍스트가 포함된 스레드 토론
- **업보트 콘텐츠**: 사용자의 관심사와 선호도를 보여줌
- **서브레딧 활동**: 사용자가 참여하는 커뮤니티

## 인증

Bearer 토큰으로 OAuth 2.0을 사용합니다.

```typescript
import { RedditAdapter } from '@idiomark/adapter-reddit'

const adapter = new RedditAdapter({
  accessToken: 'your_access_token',
  username: 'optional_username'
})

await adapter.authenticate()
```

## 레이트 리밋

Reddit은 레이트 리밋을 적용합니다:
- **분당 60회 요청** (인증 시)
- 헤더: `x-ratelimit-remaining`, `x-ratelimit-reset`

어댑터는 지수 백오프가 포함된 레이트 리밋 처리를 자동으로 수행합니다.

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
| `profile` | 사용자 프로필과 카르마 통계 |
| `post` | 제목, 내용, 메트릭이 포함된 Reddit 포스트 |
| `comment` | 스레드 깊이와 답글이 포함된 댓글 |
| `subreddit` | 서브레딧 메타데이터와 설명 |
| `upvoted` | 사용자가 업보트한 콘텐츠 (관심사를 보여줌) |

## API 문서

- [Reddit OAuth 2.0](https://www.reddit.com/dev/api/oauth)
- [Reddit JSON API](https://www.reddit.com/dev/api/)

## 라이선스

BUSL 1.1
