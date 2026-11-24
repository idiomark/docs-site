---
title: Instagram
sidebar_label: Instagram
---

# @idiomark/adapter-instagram

Instagram Graph API를 사용하는 Idiomark 추출용 Instagram 어댑터입니다.

## 기능

- **사용자 프로필**: 소개, 웹사이트, 팔로워/팔로잉 수, 미디어 수
- **포스트**: 캡션과 해시태그가 포함된 사진, 영상, 캐러셀 앨범
- **스토리**: 멘션과 스티커가 포함된 24시간 한정 콘텐츠
- **댓글**: 답글 지원이 포함된 토론과 참여
- **릴스**: 숏폼 영상 콘텐츠 필터링
- **해시태그**: 해시태그 사용 패턴 추출 및 분석

## 인증

Instagram Graph API의 액세스 토큰으로 OAuth 2.0을 사용합니다.

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

const adapter = new InstagramAdapter({
  accessToken: 'your_access_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## 레이트 리밋

- **요청**: 사용자 액세스 토큰당 시간당 200회
- **레이트 리밋 헤더**: `x-ratelimit-remaining` 및 `x-ratelimit-reset`
- **재시도**: 레이트 리밋 초과 시 지수 백오프를 사용한 자동 재시도
- **문서**: https://developers.facebook.com/docs/instagram-api/

## 사용법

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

// Initialize adapter
const adapter = new InstagramAdapter({
  accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
})

// Authenticate
await adapter.authenticate()

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true,
  includeStories: true,
  includeReels: true,
  includeComments: true
})

// Or use specific methods
const posts = await adapter.fetchPosts({ limit: 50 })
const stories = await adapter.fetchStories({ limit: 25 })
const comments = await adapter.fetchComments({ limit: 100 })
const reels = await adapter.fetchReels({ limit: 25 })

// Extract raw text for personality analysis
const result = await adapter.extractRawText({ limit: 100 })
console.log(result.rawContent)
console.log(result.metadata)

// Health check
const health = await adapter.healthCheck()

// Get metrics
const metrics = adapter.getMetrics()
console.log(`Requests: ${metrics.requests}`)
console.log(`Calls remaining: ${metrics.callsRemaining}`)
console.log(`Reset time: ${new Date(metrics.resetTime)}`)
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `profile` | 사용자 프로필 정보 |
| `post` | 포스트 (사진, 영상, 캐러셀 앨범) |
| `story` | 24시간 한정 스토리 |
| `comment` | 댓글과 답글 |
| `reel` | 숏폼 영상 콘텐츠 |

## API 참조

### `authenticate(): Promise<boolean>`

액세스 토큰을 검증하고 사용자 프로필을 가져옵니다.

### `fetchData(options: FetchOptions): Promise<RawContent[]>`

성격 분석을 위해 모든 콘텐츠 타입을 가져옵니다.

옵션:
- `limit`: 가져올 최대 항목 수 (기본값: 50)
- `startDate`: 이 날짜 이후의 콘텐츠 필터
- `endDate`: 이 날짜 이전의 콘텐츠 필터
- `includeReplies`: 댓글 답글 포함 (기본값: true)
- `includeStories`: 스토리 포함 (기본값: true)
- `includeReels`: 릴스 포함 (기본값: true)
- `includeComments`: 댓글 포함 (기본값: true)

### `fetchPosts(options): Promise<InstagramMedia[]>`

사진, 영상, 캐러셀 앨범을 포함한 사용자의 미디어 포스트를 가져옵니다.

### `fetchStories(options): Promise<InstagramStory[]>`

사용자의 24시간 한정 스토리를 가져옵니다.

### `fetchComments(options): Promise<InstagramComment[]>`

중첩된 답글을 포함해 사용자의 미디어에 달린 댓글을 가져옵니다.

### `fetchReels(options): Promise<InstagramMedia[]>`

릴스(숏폼 영상 콘텐츠)를 가져옵니다.

### `normalize(raw: RawContent): NormalizedContent`

원본 Instagram 콘텐츠를 Idiomark 정규화 형식으로 변환합니다.

### `healthCheck(): Promise<{ healthy: boolean; latency?: number; error?: string }>`

어댑터 상태와 API 연결을 확인합니다.

### `getMetrics(): Metrics`

현재 레이트 리밋 메트릭과 요청 통계를 조회합니다.

### `reset(): Promise<void>`

어댑터 상태와 레이트 리밋 추적을 초기화합니다.

### `dispose(): Promise<void>`

민감한 데이터를 지우고 상태를 초기화합니다.

## 콘텐츠 구조

각 콘텐츠 항목은 다음을 포함합니다:
- `id`: 고유 식별자
- `type`: 콘텐츠 타입 (profile, post, comment)
- `text`: 캡션, 댓글 텍스트, 또는 프로필 정보
- `created_at`: ISO 타임스탬프
- `author`: 사용자 정보
- `metrics`: 좋아요, 댓글, 공유 수
- `metadata`: 플랫폼별 데이터 (미디어 타입, 해시태그 등)

## 에러 처리

어댑터는 다음을 처리합니다:
- 자동 재시도가 포함된 레이트 리밋 에러 (429)
- 명확한 메시지가 포함된 인증 에러 (401)
- 로깅이 포함된 네트워크 에러
- 우아한 저하(degradation)가 포함된 유효하지 않은 데이터

## 라이선스

BUSL 1.1
