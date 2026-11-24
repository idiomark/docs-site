---
title: Twitch
sidebar_label: Twitch
---

# @idiomark/adapter-twitch

Idiomark 추출을 위한 Twitch 어댑터입니다.

## 기능

- **스트림**: 라이브 영상 방송
- **VOD**: 다시보기 콘텐츠
- **클립**: 스트림의 하이라이트 장면
- **채팅**: 스트림 중 실시간 채팅
- **채널**: 커뮤니티 채널

## 인증

사용자 액세스 토큰으로 OAuth 2.0을 사용합니다.

## 레이트 리밋

- **요청**: 분당 800회
- **문서**: https://dev.twitch.tv/docs/api

## 사용법

```typescript
import { TwitchAdapter } from '@idiomark/adapter-twitch'

const adapter = new TwitchAdapter({
  accessToken: 'your_access_token'
})

await adapter.authenticate()
const result = await adapter.extractData({ limit: 100 })
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `stream` | 라이브 영상 방송 |
| `vod` | 다시보기 |
| `clip` | 하이라이트 장면 |
| `chat` | 실시간 메시지 |
| `channel` | 채널 포스트 |

## 라이선스

BUSL 1.1
