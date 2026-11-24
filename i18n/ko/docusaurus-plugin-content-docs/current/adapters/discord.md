---
title: Discord
sidebar_label: Discord
---

# @idiomark/adapter-discord

Idiomark(Personality Compression Protocol)용 Discord 어댑터입니다. 메시지, 리액션, 프레즌스, 길드 활동 등 Discord에서 사용자 성격 데이터를 추출합니다.

## 기능

- **사용자 프로필**: 사용자 이름, 디스크리미네이터, 봇 여부
- **메시지**: 리액션과 컨텍스트가 포함된 채널 메시지
- **길드 활동**: 서버 가입과 참여
- **리액션**: 참여 패턴을 보여주는 이모지 리액션

## 인증

봇 토큰 인증을 사용합니다.

```typescript
import { DiscordAdapter } from '@idiomark/adapter-discord'

const adapter = new DiscordAdapter({
  botToken: 'your_bot_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## 레이트 리밋

Discord는 레이트 리밋을 적용합니다:
- **초당 50회 요청** (전역)
- 헤더: `x-ratelimit-remaining`, `x-ratelimit-reset`

어댑터가 레이트 리밋을 자동으로 처리합니다.

## 사용법

```typescript
// Fetch all user data
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true
})

// Extract raw text for analysis
const { rawContent, metadata } = await adapter.extractRawText({ limit: 100 })
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `profile` | 디스크리미네이터가 포함된 사용자 프로필 |
| `message` | 리액션이 포함된 Discord 메시지 |
| `guild` | 서버/길드 메타데이터 |

## API 문서

- [Discord API Documentation](https://discord.com/developers/docs/intro)
- [Discord Rate Limits](https://discord.com/developers/docs/topics/rate-limits)

## 라이선스

BUSL 1.1
