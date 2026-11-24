---
title: Youtube
sidebar_label: Youtube
---

# @idiomark/adapter-youtube

Idiomark(Personality Compression Protocol)용 YouTube 어댑터입니다. 영상, 댓글, 설명, 채널 정보 등 YouTube에서 사용자 성격 데이터를 추출합니다.

## 기능

- **채널 정보**: 구독자 수, 조회수, 채널 설명
- **영상**: 제목, 설명, 조회수, 좋아요, 댓글
- **댓글**: 참여 지표가 포함된 스레드 토론
- **플레이리스트**: 사용자 플레이리스트와 활동

## 인증

API 키 인증을 사용합니다.

```typescript
import { YouTubeAdapter } from '@idiomark/adapter-youtube'

const adapter = new YouTubeAdapter({
  apiKey: 'your_api_key',
  channelId: 'your_channel_id'
})

await adapter.authenticate()
```

## 레이트 리밋

YouTube는 쿼터 한도를 적용합니다:
- **일일 10,000 쿼터 단위**
- 대부분의 API 호출은 각각 약 100 단위 소모

어댑터는 쿼터 사용량을 추적하며 한도에 근접하면 경고합니다.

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
| `channel` | YouTube 채널 메타데이터와 통계 |
| `video` | 제목, 설명, 메트릭이 포함된 영상 |
| `comment` | 좋아요와 답글이 포함된 댓글 |

## API 문서

- [YouTube Data API v3](https://developers.google.com/youtube/v3)
- [YouTube Quota Calculator](https://developers.google.com/youtube/v3/determine_quota_cost)

## 라이선스

BUSL 1.1
