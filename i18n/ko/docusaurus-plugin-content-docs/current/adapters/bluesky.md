---
title: Bluesky
sidebar_label: Bluesky
---

# @idiomark/adapter-bluesky

Idiomark(Personality Compression Protocol)용 Bluesky 어댑터입니다. AT Protocol을 사용하여 Bluesky에서 포스트, 좋아요, 팔로우 등 사용자 성격 데이터를 추출합니다.

## 기능

- **사용자 프로필**: 표시 이름, 소개, 아바타, 배너
- **포스트(Skeets)**: 텍스트 콘텐츠, 임베드, 답글 체인
- **좋아요**: 관심사를 보여주는 즐겨찾기 콘텐츠
- **팔로우**: 소셜 커넥션과 네트워크 분석

## 인증

AT Protocol OAuth/JWT 인증을 사용합니다.

```typescript
import { BlueskyAdapter } from '@idiomark/adapter-bluesky'

const adapter = new BlueskyAdapter({
  accessJwt: 'your_access_jwt',
  refreshJwt: 'optional_refresh_jwt',
  did: 'did:plc:...' // optional, will be fetched
})

await adapter.authenticate()
```

## 레이트 리밋

Bluesky 레이트 리밋:
- **엔드포인트마다 다름** (일반적으로 넉넉함)
- 서드파티 접근에는 앱 패스워드를 권장합니다

어댑터는 레이트 리밋 에러에 대한 백오프를 구현합니다.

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
| `profile` | DID와 핸들이 포함된 AT Protocol 프로필 |
| `post` | 텍스트와 임베드가 포함된 포스트(스킷) |
| `like` | 선호도를 보여주는 좋아요한 포스트 |

## AT Protocol

이 어댑터는 AT Protocol(XRPC)을 사용합니다:
- 분산형 신원
- 휴대 가능한 소셜 그래프
- 다른 AT Protocol 앱과 상호 운용 가능

## API 문서

- [Bluesky API Documentation](https://docs.bsky.app/)
- [AT Protocol Spec](https://atproto.com/)
- [Lexicon Schemas](https://lexicons.dev/)

## 라이선스

BUSL 1.1
