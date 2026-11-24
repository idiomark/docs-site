---
title: Medium
sidebar_label: Medium
---

# @idiomark/adapter-medium

Idiomark(Personality & Content Profile) 추출을 위한 Medium 어댑터입니다. 이 어댑터는 성격 분석을 위해 Medium에서 장문 아티클, 출판물, 사용자 상호작용을 가져옵니다.

## 기능

- **포스트**: RSS 피드(공개) 또는 API(인증)를 통한 전체 아티클
- **출판물**: 사용자가 기여하는 큐레이션 출판물
- **댓글**: 사용자 포스트에 대한 응답과 토론
- **하이라이트**: 사용자가 아티클에서 하이라이트한 구절
- **시리즈**: 여러 파트로 구성된 스토리 모음
- **글쓰기 스타일 분석**: 단어 수, 읽기 시간, 주제 추출

## 인증

Medium 어댑터는 두 가지 동작 모드를 지원합니다:

### 1. RSS 피드 모드 (인증 불필요)

Medium의 RSS 피드를 통해 공개 포스트를 가져옵니다. 사용자 이름만 필요합니다.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  username: 'username-here'
})
```

### 2. OAuth API 모드 (인증)

Medium의 OAuth API를 통해 댓글과 하이라이트를 포함한 사용자 콘텐츠 전체에 접근합니다.

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-medium-access-token',
  username: 'username-here'
})
```

액세스 토큰을 받으려면 Medium에 애플리케이션을 등록하고 OAuth 2.0 흐름을 완료해야 합니다. 자세한 내용은 [Medium OAuth 문서](https://docs.medium.com/docs/oauth-20)를 참고하세요.

## 레이트 리밋

어댑터는 설정 가능한 레이트 리밋으로 정중한 스크래핑을 구현합니다:

- **RSS 피드 접근**: 분당 최대 30회 요청
- **최소 요청 간격**: 요청 사이 1초
- **자동 레이트 리밋 처리**: 한도에 도달하면 대기

## 사용법

### 기본 사용법 (RSS 피드)

```typescript
import { MediumAdapter, createMediumAdapter } from '@idiomark/adapter-medium'

// Create adapter with username only
const adapter = new MediumAdapter({
  username: 'johndoe'
})

// Fetch user's posts
await adapter.authenticate()
const content = await adapter.fetchData({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Get structured output for Idiomark analysis
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,
  includeReplies: false,
  includeHighlights: false,
  includeSeries: false
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

### 인증 사용법 (전체 API 접근)

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-access-token',
  username: 'johndoe'
})

await adapter.authenticate()

// Fetch all content types
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,   // Publications user contributes to
  includeReplies: true,        // Comments on user's posts
  includeHighlights: true,     // User's highlights
  includeSeries: true          // Multi-part series
})
```

### 편의 함수

```typescript
import { fetchUserPosts, fetchAuthenticatedPosts } from '@idiomark/adapter-medium'

// Quick fetch from RSS feed
const result = await fetchUserPosts('johndoe', {
  limit: 50
})

// Quick fetch with authentication
const result = await fetchAuthenticatedPosts('your-access-token', {
  limit: 50,
  includeReplies: true
})
```

## 데이터 타입

| 타입 | 설명 | 인증 필요 |
|------|-------------|---------------|
| `post` | 아티클과 블로그 포스트 | 아니오 (RSS) |
| `publication` | 큐레이션 출판물 | 부분적 |
| `comment` | 토론과 응답 | 예 |
| `highlight` | 하이라이트된 구절 | 예 |
| `series` | 여러 파트 모음 | 예 |

## 출력 구조

```typescript
{
  rawContent: string[]           // Text content for analysis
  metadata: {
    sampleSize: number           // Number of items fetched
    timeframe: {
      from: string              // ISO date start
      to: string                // ISO date end
    }
    sources: string[]           // Data types included
  }
  personalitySignals?: {
    writingStyle: {
      avgWordCount: number      // Average words per article
      avgReadingTime: number    // Average reading time (minutes)
      topics: string[]          // Extracted topics/tags
    }
    interests: {
      tags: string[]            // All tags used
      publications: string[]    // Publications contributed to
    }
    engagement: {
      totalClaps: number       // Total claps received
      totalComments: number    // Total comments made
    }
  }
}
```

## 가져오기 옵션

```typescript
interface MediumFetchOptions {
  limit?: number              // Maximum items to fetch (default: 50)
  startDate?: Date           // Filter posts after this date
  endDate?: Date             // Filter posts before this date
  includeReplies?: boolean    // Include comments (default: true)
  includePublications?: boolean // Include publications (default: true)
  includeHighlights?: boolean  // Include highlights (default: false)
  includeSeries?: boolean      // Include series (default: false)
}
```

## 레이트 리밋 관리

```typescript
// Check rate limit status
const stats = adapter.getRateLimitStats()
console.log('Requests remaining:', stats.remainingPerMinute)

// Reset rate limiter (use with caution)
adapter.resetRateLimiter()
```

## 에러 처리

어댑터는 특정 에러 타입을 제공합니다:

```typescript
import {
  MediumAdapterError,
  MediumAuthError,
  MediumFetchError,
  MediumRateLimitError
} from '@idiomark/adapter-medium'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof MediumAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof MediumRateLimitError) {
    console.error('Rate limit exceeded, please wait')
  } else if (error instanceof MediumFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## 제한사항

1. **공개 API 접근**: Medium의 공개 API 기능은 제한적입니다. 대부분의 기능은 OAuth 인증이 필요합니다.

2. **출판물 스크래핑**: 출판물은 JavaScript 렌더링 때문에 스크래핑이 어렵습니다. API 접근 없이는 이 기능이 제한됩니다.

3. **참여 지표**: Clap 수와 상세 메트릭은 API 접근이 필요하며 모든 포스트에서 사용 가능하지 않을 수 있습니다.

4. **과거 데이터**: RSS 피드는 일반적으로 최근 포스트(최근 10~20개 아티클)만 포함합니다.

5. **비공개 콘텐츠**: RSS를 통해서는 공개 포스트만 접근할 수 있습니다. 비공개/초안 포스트에는 전체 OAuth 인증이 필요합니다.

## API 참조

### 클래스: MediumAdapter

`@idiomark/core`의 `PlatformAdapter` 인터페이스를 구현합니다.

#### 메서드

- `authenticate(): Promise<boolean>` - Medium으로 인증
- `fetchData(options): Promise<RawContent[]>` - 모든 콘텐츠 가져오기
- `normalize(raw): NormalizedContent` - 콘텐츠를 표준 형식으로 정규화
- `fetchPosts(options): Promise<MediumPost[]>` - 아티클 가져오기
- `fetchPublications(options): Promise<MediumPublication[]>` - 출판물 가져오기
- `fetchComments(options): Promise<MediumComment[]>` - 댓글 가져오기
- `fetchHighlights(options): Promise<MediumHighlight[]>` - 하이라이트 가져오기
- `fetchSeries(): Promise<MediumSeries[]>` - 시리즈 가져오기
- `getStructuredOutput(options): Promise<MediumAdapterOutput>` - 포맷된 출력 가져오기
- `getRateLimitStats()` - 레이트 리밋 통계 조회
- `resetRateLimiter()` - 레이트 리미터 초기화

### 팩토리 함수

- `createMediumAdapter(options): MediumAdapter` - 어댑터 인스턴스 생성
- `fetchUserPosts(username, options): Promise<MediumAdapterOutput>` - 빠른 RSS 가져오기
- `fetchAuthenticatedPosts(token, options): Promise<MediumAdapterOutput>` - 빠른 인증 가져오기

## 라이선스

BUSL 1.1

## 링크

- [Medium API Documentation](https://docs.medium.com/docs/api)
- [Medium OAuth Documentation](https://docs.medium.com/docs/oauth-20)
- [RSS Feed Format](https://medium.com/feed/@username)
