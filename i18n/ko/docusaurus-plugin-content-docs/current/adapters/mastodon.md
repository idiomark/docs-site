---
title: Mastodon
sidebar_label: Mastodon
---

# @idiomark/adapter-mastodon

Idiomark(Personality Compression Protocol)용 Mastodon 어댑터입니다. 툿, 답글, 부스트, 즐겨찾기 등 Mastodon과 Fediverse에서 사용자 성격 데이터를 추출합니다.

## 기능

- **사용자 프로필**: 소개, 필드, 팔로워 수, 인증 상태
- **툿**: 콘텐츠, 미디어, 메타데이터가 포함된 포스트
- **부스트**: 관심사를 보여주는 공유 콘텐츠
- **즐겨찾기**: 선호도를 보여주는 좋아요한 콘텐츠
- **답글**: 컨텍스트가 포함된 스레드 대화

## 인증

OAuth 2.0 Bearer 토큰 인증을 사용합니다.

```typescript
import { MastodonAdapter } from '@idiomark/adapter-mastodon'

const adapter = new MastodonAdapter({
  accessToken: 'your_access_token',
  instance: 'mastodon.social', // or any Mastodon instance
  username: 'optional_username'
})

await adapter.authenticate()
```

## 레이트 리밋

Mastodon 레이트 리밋은 인스턴스마다 다릅니다:
- **일반적으로 5분당 300회 요청**
- 헤더: `x-ratelimit-remaining`, `x-ratelimit-reset`

어댑터는 백오프가 포함된 레이트 리밋 처리를 자동으로 수행합니다.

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
| `profile` | 소개와 필드가 포함된 사용자 프로필 |
| `toot` | 콘텐츠, 미디어, 참여도가 포함된 포스트 |
| `favorite` | 선호도를 보여주는 좋아요한 포스트 |
| `boost` | 확산을 보여주는 리블로그 포스트 |

## Fediverse 지원

이 어댑터는 Mastodon 호환 인스턴스라면 어디서든 동작합니다:
- mastodon.social
- fosstodon.org
- mastodon.online
- 그 외 1,000개 이상의 인스턴스

## API 문서

- [Mastodon REST API](https://docs.joinmastodon.org/)
- [Mastodon Rate Limits](https://docs.joinmastodon.org/client/limitations)

## 라이선스

BUSL 1.1
