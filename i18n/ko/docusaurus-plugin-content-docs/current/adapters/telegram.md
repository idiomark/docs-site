---
title: Telegram
sidebar_label: Telegram
---

# @idiomark/adapter-telegram

Idiomark 추출을 위한 Telegram 어댑터입니다.

## 기능

- **메시지**: 개인 및 그룹 채팅의 텍스트 메시지
- **편집**: 편집된 메시지와 편집 이력 추적
- **전달 콘텐츠**: 전달된 메시지 식별 및 추적
- **채널**: 채널 포스트와 메타데이터 가져오기
- **레이트 리밋**: Telegram의 초당 30 메시지 제한에 대한 내장 처리

## 인증

Telegram Bot API를 통한 봇 토큰 인증을 사용합니다.

봇 토큰은 Telegram의 [@BotFather](https://t.me/botfather)에서 발급받을 수 있습니다.

## 레이트 리밋

- **요청**: 봇 기준 초당 30회
- **티어 지원**: 봇 및 유저봇 티어
- **문서**: https://core.telegram.org/bots/api

## 사용법

```typescript
import { TelegramAdapter, createTelegramAdapter } from '@idiomark/adapter-telegram'

// Using the class directly
const adapter = new TelegramAdapter({
  botToken: 'your_bot_token'
})

// Or using the convenience function
const adapter = createTelegramAdapter('your_bot_token', {
  tier: 'bot' // or 'userbot'
})

// Authenticate
await adapter.authenticate()

// Fetch messages
const messages = await adapter.fetchMessages({
  limit: 100,
  includeForwarded: true
})

// Fetch channel posts
const channelPosts = await adapter.fetchChannelPosts({
  limit: 50,
  channelIds: ['@mychannel']
})

// Fetch edited messages
const editedMessages = await adapter.fetchEditedMessages({
  limit: 50
})

// Get structured output for Idiomark analysis
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeChannelPosts: true,
  includeEditedMessages: true,
  includeForwarded: true
})
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `message` | 엔티티(해시태그, 멘션, URL)가 포함된 다이렉트 메시지 |
| `channel_post` | 채널의 포스트 |
| `edited_message` | 편집된 메시지 |
| `forwarded` | 다른 채팅/사용자에게서 전달된 메시지 |

## 옵션

| 옵션 | 타입 | 기본값 | 설명 |
|---------|-------|----------|-------------|
| `limit` | `number` | `100` | 가져올 최대 메시지 수 |
| `startDate` | `Date` | - | 이 날짜 이후의 메시지만 가져오기 |
| `endDate` | `Date` | - | 이 날짜 이전의 메시지만 가져오기 |
| `channelIds` | `string[]` | - | 가져올 특정 채널 ID/사용자 이름 |
| `includeChannelPosts` | `boolean` | `false` | 결과에 채널 포스트 포함 |
| `includeEditedMessages` | `boolean` | `false` | 결과에 편집된 메시지 포함 |
| `includeForwarded` | `boolean` | `true` | 결과에 전달된 메시지 포함 |

## 에러 처리

어댑터는 특정 에러 타입을 포함합니다:

- `TelegramAdapterError` - 기본 에러 클래스
- `TelegramAuthError` - 인증 실패
- `TelegramRateLimitError` - 레이트 리밋 초과
- `TelegramFetchError` - 데이터 가져오기 에러

## 성격 신호

어댑터는 다음과 같은 성격 신호를 추출합니다:

- **Voice**: 해시태그, 이모지 사용, 자주 쓰는 표현
- **커뮤니케이션**: 메시지 수, 답장 패턴, 편집 빈도
- **관심사**: 해시태그와 멘션에서 나온 주제
- **공유**: 전달된 메시지 분석

## 라이선스

BUSL 1.1
