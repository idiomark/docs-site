---
title: Twitter
sidebar_label: Twitter
---

# @idiomark/adapter-twitter

Idiomark(Personality Profile Protocol) 추출 시스템용 Twitter/X 어댑터입니다.

## 개요

이 어댑터는 Twitter API v2에서 데이터를 가져와 분석용 성격 신호를 추출합니다. 다음 가져오기를 지원합니다:

- 사용자 프로필 정보
- 사용자 트윗 (날짜 필터링 지원)
- 트윗 답글
- 리트윗 (관심사의 신호)
- 좋아요한 트윗 (가치관의 신호)

## 설치

```bash
npm install @idiomark/adapter-twitter
```

## 인증

### Twitter Bearer 토큰 발급

이 어댑터를 사용하려면 Twitter Developer Portal의 Twitter API Bearer 토큰이 필요합니다:

1. [developer.twitter.com](https://developer.twitter.com/) 접속
2. 개발자 계정 생성 또는 로그인
3. 새 Project/App 생성
4. **Keys and tokens**로 이동
5. **Bearer Token** 생성 ("Authentication tokens" 아래)
6. 토큰 복사 - 어댑터 초기화에 필요합니다

### API 접근 티어

Twitter API v2는 레이트 리밋이 다른 여러 접근 티어가 있습니다:

| 티어 | 요청 수 | 윈도우 | 비용 | 기능 |
|------|----------|--------|------|----------|
| **Free** | 15 | 15분 | 무료 | 트윗 조회, 사용자 조회 |
| **Basic** | 100 | 24시간 | $100/월 | 검색, 리트윗, 좋아요 |
| **Pro** | 300 | 3시간 | $5,000/월 | 전체 검색, 필터링 |
| **Enterprise** | 1000+ | 1시간 | 별도 문의 | 전체 + 스트리밍 |

**참고:** 정확한 레이트 리밋을 위해 어댑터 생성 시 티어를 지정하세요:

```typescript
const adapter = createTwitterAdapter(bearerToken, { tier: 'free' })
```

## 빠른 시작

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

// Initialize with your bearer token
const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!, {
  tier: 'free' // or 'basic', 'pro', 'enterprise'
})

// Fetch structured output for personality analysis
const result = await adapter.getStructuredOutput({
  limit: 100,              // Maximum tweets to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})

console.log(result)
```

## API 참조

### TwitterAdapter

Twitter에서 데이터를 가져오는 메인 클래스입니다.

#### 생성자

```typescript
new TwitterAdapter(auth: TwitterAuth, tier?: TwitterAPITier)
```

**파라미터:**
- `auth.bearerToken` - Twitter API Bearer 토큰
- `auth.userId` - (선택) Twitter 사용자 ID
- `auth.username` - (선택) Twitter 사용자 이름
- `tier` - API 접근 티어: `'free' | 'basic' | 'pro' | 'enterprise'` (기본값: `'free'`)

#### 메서드

##### `authenticate()`

Twitter API로 인증하고 사용자 정보를 가져옵니다.

```typescript
await adapter.authenticate()
```

반환: `Promise<boolean>` - 인증 성공 시 true.

##### `fetchData(options)`

Twitter에서 원본 콘텐츠를 가져옵니다.

```typescript
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})
```

반환: `Promise<RawContent[]>`

##### `fetchUser()`

상세 사용자 프로필 정보를 가져옵니다.

```typescript
const user = await adapter.fetchUser()
console.log(user) // TwitterUser
```

##### `normalize(raw)`

원본 트윗을 표준 Idiomark 형식으로 정규화합니다.

```typescript
const normalized = adapter.normalize(rawTweet)
```

##### `getStructuredOutput(options)`

성격 신호가 포함된 구조화된 출력을 가져와 반환합니다.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true
})

console.log(output)
// {
//   rawContent: string[],
//   metadata: { sampleSize, timeframe, sources, ... },
//   personalitySignals: { voice, communication, interests, values, humor }
// }
```

##### `getRateLimitStats()`

현재 레이트 리밋 상태를 조회합니다.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   tier: 'free',
//   requestsMade: 5,
//   maxRequests: 15,
//   remaining: 10,
//   resetsAt: Date
// }
```

### 편의 함수

#### `createTwitterAdapter(bearerToken, options)`

새 어댑터 인스턴스를 생성하는 팩토리 함수입니다.

```typescript
const adapter = createTwitterAdapter(bearerToken, {
  userId: '123456789',
  username: 'username',
  tier: 'free'
})
```

#### `fetchUserTweets(bearerToken, options)`

어댑터 인스턴스를 만들지 않고 빠르게 가져옵니다.

```typescript
const result = await fetchUserTweets(bearerToken, {
  limit: 50,
  includeLikes: true
})
```

## 데이터 타입

### TwitterAdapterOutput

```typescript
interface TwitterAdapterOutput {
  rawContent: string[]              // All tweet text content
  metadata: {
    sampleSize: number              // Total number of items
    timeframe: {
      from: string                  // ISO date
      to: string                    // ISO date
    }
    sources: string[]               // ['twitter']
    tweetCount: number              // Original tweets
    replyCount: number              // Replies
    retweetCount: number            // Retweets
    likeCount: number               // Liked tweets
  }
  personalitySignals?: {
    voice: {
      hashtags: string[]            // Top 20 hashtags
      emojiUsage: Array<{           // Top 10 emojis with counts
        emoji: string
        count: number
      }>
      commonPhrases: string[]       // Common 2-3 word phrases
    }
    communication: {
      threadCount: number           // Self-replies (threads)
      replyCount: number            // Total replies
      selfReplyCount: number        // Replies to own tweets
    }
    interests: {
      hashtags: string[]            // Top hashtags
      mentions: string[]            // Top 20 mentioned accounts
      domains: string[]             // Domains from shared URLs
    }
    values: {
      likedTopics: string[]         // Topics from liked tweets
      retweetedTopics: string[]     // Topics from retweets
    }
    humor: {
      sarcasmIndicators: string[]   // Detected sarcasm patterns
      jokePatterns: string[]        // Joke tweet samples
    }
  }
}
```

### TwitterFetchOptions

```typescript
interface TwitterFetchOptions {
  limit?: number                   // Max tweets (default: 100)
  startDate?: Date                 // Filter by start date
  endDate?: Date                   // Filter by end date
  includeReplies?: boolean         // Fetch replies (default: false)
  includeRetweets?: boolean        // Fetch retweets (default: false)
  includeLikes?: boolean           // Fetch liked tweets (default: false)
  maxRepliesPerTweet?: number      // Max replies per tweet (default: 10)
  maxLikes?: number                // Max likes to fetch (default: 100)
}
```

## 에러 처리

어댑터는 특정 에러 타입을 제공합니다:

```typescript
import {
  TwitterAdapterError,
  TwitterRateLimitError,
  TwitterAuthError,
  TwitterFetchError
} from '@idiomark/adapter-twitter'

try {
  const result = await adapter.getStructuredOutput()
} catch (error) {
  if (error instanceof TwitterRateLimitError) {
    console.log(`Rate limited. Retry after: ${error.retryAfter}ms`)
  } else if (error instanceof TwitterAuthError) {
    console.log('Authentication failed. Check your bearer token.')
  } else if (error instanceof TwitterFetchError) {
    console.log(`Fetch error: ${error.message}`)
  }
}
```

## 레이트 리밋

어댑터에는 자동 레이트 리밋이 포함되어 있습니다:

- 한도 도달 시 자동으로 대기
- 남은 요청 수 추적
- API 티어별로 설정 가능
- 한도에 근접하면 경고 로깅

현재 상태 확인:

```typescript
const stats = adapter.getRateLimitStats()
console.log(`${stats.remaining} requests remaining`)
console.log(`Resets at: ${stats.resetsAt}`)
```

## 성격 신호 추출

어댑터는 가져온 콘텐츠에서 성격 신호를 자동으로 추출합니다:

### Voice 분석
- 해시태그 빈도와 패턴
- 빈도별 이모지 사용
- 자주 쓰는 표현 (n-gram 추출)

### 커뮤니케이션 패턴
- 스레드 감지 (자기 답글)
- 답글 빈도
- 참여 패턴

### 관심사 & 도메인
- 해시태그에서 나온 주제
- 영향력 있는 멘션
- 링크된 도메인

### 가치관
- 좋아요한 트윗의 주제
- 리트윗된 콘텐츠의 주제

### 유머 & 비꼬기
- 비꼬기 지표 감지 (`/s`, `jk` 등)
- 농담 패턴 감지 (말장난, 설정/펀치라인)

## 사용 예제

### 기본 사용법

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!)

// Fetch last 90 days of tweets
const result = await adapter.getStructuredOutput({
  limit: 200,
  includeReplies: true,
  includeRetweets: true
})

console.log(`Fetched ${result.metadata.sampleSize} items`)
console.log(`Top hashtags: ${result.personalitySignals?.voice.hashtags}`)
```

### 날짜 필터 가져오기

```typescript
// Fetch tweets from a specific date range
const result = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  limit: 500
})
```

### 사용자 프로필 가져오기

```typescript
const user = await adapter.fetchUser()
console.log(`@${user.username}: ${user.description}`)
console.log(`Followers: ${user.public_metrics?.followers_count}`)
```

### 개별 트윗 정규화

```typescript
const content = await adapter.fetchData({ limit: 10 })
for (const item of content) {
  const normalized = adapter.normalize(item)
  console.log({
    id: normalized.id,
    type: normalized.type,
    text: normalized.text,
    hashtags: normalized.metadata?.hashtags
  })
}
```

### 에러 처리 예제

```typescript
import { TwitterRateLimitError, TwitterAuthError } from '@idiomark/adapter-twitter'

async function fetchWithRetry() {
  try {
    return await adapter.getStructuredOutput({ limit: 100 })
  } catch (error) {
    if (error instanceof TwitterRateLimitError) {
      console.log('Rate limited, waiting...')
      await new Promise(r => setTimeout(r, error.retryAfter || 60000))
      return fetchWithRetry() // Retry
    } else if (error instanceof TwitterAuthError) {
      console.error('Invalid credentials')
      throw error
    }
    throw error
  }
}
```

## 제한사항

- **Free 티어**: 15분당 15회 요청만 가능
- **Search API**: Basic 티어 이상 필요
- **전체 아카이브**: Enterprise 티어 필요
- **스트리밍**: 이 어댑터에서는 지원하지 않음

## 라이선스

BUSL 1.1

## 기여하기

기여를 환영합니다! 먼저 기여 가이드라인을 읽어주세요.

## 지원

관련 문제:
- **이 어댑터**: GitHub에서 이슈 오픈
- **Twitter API**: [Twitter API docs](https://developer.twitter.com/en/docs/twitter-api) 확인
- **Idiomark**: 메인 패키지 문서 참고
