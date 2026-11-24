---
title: Slack
sidebar_label: Slack
---

# @idiomark/adapter-slack

Idiomark 추출을 위한 Slack 어댑터 - Web API 통합이 포함된 완전한 구현입니다.

## 기능

- **메시지**: 채널 메시지, DM, MPIM
- **리액션**: 메시지에 달린 이모지 리액션 (콘텐츠로 추출)
- **스레드**: 전체 스레드 대화 지원
- **파일**: 문서와 미디어 공유 분석
- **레이트 리밋**: 티어 기반 레이트 리밋 처리
- **성격 신호**: Voice, 커뮤니케이션, 관심사, 협업

## 인증

봇 토큰 인증(OAuth)을 사용합니다:

```typescript
const adapter = new SlackAdapter({
  botToken: 'xoxb-your-bot-token'
})
```

### 필요한 봇 스코프

| 스코프 | 용도 |
|-------|---------|
| `channels:history` | 공개 채널 메시지 |
| `groups:history` | 비공개 채널 메시지 |
| `im:history` | 다이렉트 메시지 |
| `mpim:history` | 그룹 DM |
| `channels:read` | 채널 목록 |
| `users:read` | 사용자 프로필 |
| `files:read` | 파일 정보 |

## 레이트 리밋

Slack의 티어 기반 레이트 리밋을 구현합니다:

| 티어 | 한도 | 엔드포인트 |
|------|-------|-----------|
| 1 | 1/min | auth.test |
| 2 | 20/min | conversations.info, users.info |
| 3 | 50/min | conversations.history, replies |
| 4 | 200/min | conversations.list |

## 사용법

```typescript
import { SlackAdapter } from '@idiomark/adapter-slack'

const adapter = new SlackAdapter({
  botToken: process.env.SLACK_BOT_TOKEN
})

await adapter.authenticate()
const result = await adapter.extractRawText({
  limit: 100,
  includeReplies: true,
  includeReactions: true
})

console.log(`Extracted ${result.metadata.sampleSize} items`)
console.log(`Personality signals:`, result.personalitySignals)
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `message` | 채널/DM 메시지 |
| `reply` | 스레드 답글 |
| `reaction` | 이모지 리액션 |
| `file` | 공유된 문서 |
| `profile` | 사용자 프로필 데이터 |

## 성격 신호

- **Voice**: 이모지 사용, 자주 쓰는 표현
- **커뮤니케이션**: 스레드 수, 답글 패턴
- **관심사**: 채널, 멘션, 도메인
- **협업**: 공유한 파일, 참여한 채널

## API 참조

주요 API 메서드는 위의 사용법 예제를 참고하세요.

## 라이선스

BUSL 1.1
