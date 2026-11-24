---
title: Tiktok
sidebar_label: Tiktok
---

# @idiomark/adapter-tiktok

웹 스크래핑을 사용하는 Idiomark(Personality from Content Protocol) 추출용 TikTok 어댑터입니다.

## 개요

TikTok은 서드파티 애플리케이션을 위한 공개 API를 제공하지 않습니다. 이 어댑터는 웹 스크래핑 기법을 사용해 TikTok 웹 인터페이스에서 데이터를 추출하며, 안정적인 동작을 위해 적절한 헤더, 레이트 리밋, 에러 처리를 갖추고 있습니다.

**참고:** TikTok의 공격적인 레이트 리밋과 안티 스크래핑 조치 때문에, 이 어댑터는 신중하게 사용해야 하며 TikTok이 웹 인터페이스를 변경하면 업데이트가 필요할 수 있습니다.

## 기능

- **사용자 프로필**: 바이오, 팔로워 수, 인증 상태 등 사용자 정보 가져오기
- **영상**: 영상 콘텐츠, 캡션, 통계(조회수, 좋아요, 공유, 댓글) 추출
- **댓글**: 성격 신호 추출을 위해 영상의 댓글 수집
- **음악**: 영상의 음악 선택과 사운드 사용 추적
- **해시태그**: 해시태그 패턴과 트렌드 콘텐츠 분석
- **효과**: 필터와 효과 사용 패턴 추출
- **성격 신호**: 다음을 포함한 포괄적인 분석:
  - Voice (이모지 사용, 캡션 스타일, 은어)
  - 커뮤니케이션 (게시 빈도, 상호작용 수준)
  - 관심사 (음악 장르, 해시태그, 주제)
  - 가치관 (창의성, 진정성, 커뮤니티 참여)
  - 유머 (이모지 패턴, 트렌드/챌린지 참여)
  - 행동 (게시 일정, 듀엣/스티치 빈도)

## 설치

```bash
npm install @idiomark/adapter-tiktok
```

## 인증

TikTok 인증에는 브라우저에서 얻은 세션 쿠키가 필요합니다:

### 세션 쿠키 얻기

1. 웹 브라우저에서 TikTok에 로그인
2. 개발자 도구 열기 (F12)
3. Network 탭으로 이동
4. 페이지 새로고침
5. tiktok.com으로 가는 아무 요청 찾기
6. `Cookie` 헤더 값 복사

### 어댑터 사용

```typescript
import { TikTokAdapter, createTikTokAdapter } from '@idiomark/adapter-tiktok'

// Method 1: Using the class
const adapter = new TikTokAdapter({
  sessionCookie: 'your_session_cookie_here',
  username: 'target_username', // Optional - can use '@username' format
  csrfToken: 'optional_csrf_token'
})

// Method 2: Using the factory function
const adapter = createTikTokAdapter('your_session_cookie', {
  username: 'target_username',
  csrfToken: 'optional_csrf_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true
})
```

## API 참조

### TikTokAdapter

#### 생성자

```typescript
new TikTokAdapter(auth: TikTokAuth)
```

**파라미터:**
- `sessionCookie`: 필수. 브라우저 인증의 세션 쿠키
- `username`: 대상 사용자 이름 (@ 제외)
- `apiKey`: 선택적. 일부 엔드포인트용 API 키
- `csrfToken`: 선택적. POST 요청용 CSRF 토큰

#### 메서드

##### `authenticate(): Promise<boolean>`

인증을 검증하고 사용자 프로필을 가져옵니다.

```typescript
const authenticated = await adapter.authenticate()
console.log(authenticated) // true if successful
```

##### `fetchData(options?: FetchOptions): Promise<RawContent[]>`

대상 사용자의 사용 가능한 모든 콘텐츠를 가져옵니다.

```typescript
const content = await adapter.fetchData({
  limit: 50,
  includeVideos: true,
  includeComments: true
})
```

##### `fetchVideos(options?: TikTokFetchOptions): Promise<TikTokVideo[]>`

사용자 프로필의 영상을 가져옵니다.

```typescript
const videos = await adapter.fetchVideos({
  limit: 30
})
```

##### `fetchComments(options?: TikTokFetchOptions): Promise<TikTokComment[]>`

사용자 영상의 댓글을 가져옵니다.

```typescript
const comments = await adapter.fetchComments({
  videoLimit: 5,
  commentLimit: 100
})
```

##### `getStructuredOutput(options?: TikTokFetchOptions): Promise<TikTokAdapterOutput>`

Idiomark 성격 분석에 최적화된 구조화된 데이터를 반환합니다.

```typescript
const output = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log(output.personalitySignals)
```

##### `getRateLimitStats()`

현재 레이트 리밋 상태를 반환합니다.

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   requestsMade: 15,
//   maxRequests: 30,
//   remaining: 15,
//   resetsAt: Date
// }
```

### TikTokFetchOptions

```typescript
interface TikTokFetchOptions {
  limit?: number              // Max items to fetch (default: 30)
  startDate?: Date            // Start date for content filtering
  endDate?: Date              // End date for content filtering
  includeVideos?: boolean     // Include videos (default: true)
  includeComments?: boolean   // Include comments (default: false)
  includeReplies?: boolean    // Include comment replies
  includeMusic?: boolean      // Include music metadata
  includeHashtags?: boolean   // Include hashtag data
  includeEffects?: boolean     // Include effect data
  includeDuets?: boolean       // Include duet videos
  includeStitches?: boolean   // Include stitch videos
  videoLimit?: number         // Limit videos to process
  commentLimit?: number       // Limit comments per video
  scrapeLikes?: boolean       // Attempt to scrape liked videos
  scrapeShares?: boolean      // Attempt to scrape shared videos
}
```

## 성격 신호

어댑터는 다음과 같은 성격 신호를 추출합니다:

### Voice
- **이모지 사용**: 사용된 이모지의 빈도와 종류
- **자주 쓰는 표현**: 캡션에서 반복되는 문구
- **은어 감지**: TikTok 특유의 은어 패턴
- **캡션 스타일**: 분류 (유머러스, 영감을 주는, 정보 제공 등)

### 커뮤니케이션
- **게시 빈도**: 일평균 게시 수
- **댓글 스타일**: 댓글에서의 참여 패턴
- **상호작용 수준**: 오디언스와의 전반적 참여

### 관심사
- **음악 장르**: 사용된 오디오 트랙과 아티스트
- **해시태그 패턴**: 가장 자주 사용된 해시태그
- **효과 사용**: 필터와 효과 선호도
- **콘텐츠 주제**: 콘텐츠의 지배적 테마

### 가치관
- **창의성 점수**: 효과 사용과 독창성 기반
- **진정성 점수**: 은어와 자연어 패턴 기반
- **커뮤니티 참여**: 댓글 상호작용 지표
- **협업 수준**: 듀엣과 스티치 참여

### 유머
- **이모지 패턴**: 유머 관련 이모지 사용
- **트렌드 참여**: 바이럴 트렌드 따르기
- **챌린지 참여**: 해시태그 챌린지 참여
- **농담 패턴**: 유머러스한 콘텐츠 패턴 감지

### 행동
- **게시 일정**: 게시 피크 시간대와 요일
- **듀엣 빈도**: 듀엣을 통한 협업
- **스티치 빈도**: 응답과 리액션 콘텐츠
- **응답 시간**: 댓글에 응답하는 데 걸리는 시간
- **효과 사용**: 필터와 효과 사용 통계
- **일관성 점수**: 게시 일정의 규칙성

## 레이트 리밋

TikTok은 레이트 리밋에 공격적입니다. 어댑터에는 내장 레이트 리밋이 포함되어 있습니다:

- **최대 요청**: 분당 30회 (보수적 설정)
- **자동 대기**: 레이트 리밋 도달 시 자동으로 대기
- **지수 백오프**: 레이트 리밋 에러에 적용

### 모범 사례

1. **배치 요청**: 각 세션에서 가능한 한 많은 데이터를 가져오기
2. **결과 캐싱**: 가져온 데이터를 로컬에 저장해 반복 요청 방지
3. **한도 모니터링**: `getRateLimitStats()`로 사용량 추적
4. **에러 처리**: 항상 `TikTokRateLimitError`를 catch하고 처리하기

```typescript
try {
  const data = await adapter.fetchData({ limit: 50 })
} catch (error) {
  if (error instanceof TikTokRateLimitError) {
    console.log('Rate limited. Wait before retrying.')
    // Wait for retryAfter duration
    await new Promise(resolve => setTimeout(resolve, error.retryAfter || 60000))
  }
}
```

## 에러 처리

어댑터는 특정 에러 타입을 제공합니다:

```typescript
import {
  TikTokAdapterError,
  TikTokRateLimitError,
  TikTokAuthError,
  TikTokFetchError
} from '@idiomark/adapter-tiktok'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof TikTokAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof TikTokRateLimitError) {
    console.error('Rate limited. Wait:', error.retryAfter)
  } else if (error instanceof TikTokFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## 데이터 타입

### TikTokUser

```typescript
interface TikTokUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  verified: boolean
  followerCount: number
  followingCount: number
  likesCount: number
  videoCount: number
  isPrivate: boolean
  isBusiness: boolean
}
```

### TikTokVideo

```typescript
interface TikTokVideo {
  id: string
  desc: string
  createTime: string
  author: TikTokUser
  music: TikTokMusic
  stats: TikTokVideoStats
  duration: number
  hashtags: TikTokHashtag[]
  effects: TikTokEffect[]
  duetEnabled: boolean
  stitchEnabled: boolean
}
```

### TikTokComment

```typescript
interface TikTokComment {
  id: string
  text: string
  user: TikTokUser
  createTime: string
  likes: number
  isPinned: boolean
  isReply: boolean
  replies?: TikTokComment[]
}
```

## 사용 예제

### 기본 프로필 분석

```typescript
import { TikTokAdapter } from '@idiomark/adapter-tiktok'

const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'example_user'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({
  limit: 50,
  includeVideos: true,
  includeComments: true
})

console.log('Personality Signals:', result.personalitySignals)
console.log('Metadata:', result.metadata)
```

### 트렌드 분석

```typescript
const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'trending_creator'
})

const { personalitySignals } = await adapter.getStructuredOutput({
  limit: 100
})

// Analyze trend participation
console.log('Trend Participation:', personalitySignals.humor.trendParticipation)
console.log('Challenge Participation:', personalitySignals.humor.challengeParticipation)
console.log('Top Hashtags:', personalitySignals.interests.hashtags)
```

### 음악 선호도 분석

```typescript
const { personalitySignals } = await adapter.getStructuredOutput()

// Analyze music choices
console.log('Music Genres:', personalitySignals.interests.musicGenres)

// Correlate with posting style
console.log('Caption Style:', personalitySignals.voice.captionStyle)
console.log('Posting Schedule:', personalitySignals.behavior.postingSchedule)
```

## 제한사항

1. **공식 API 없음**: TikTok이 인터페이스를 변경하면 깨질 수 있는 웹 스크래핑에 의존합니다
2. **레이트 리밋**: 공격적인 레이트 리밋 때문에 신중한 사용이 필요합니다
3. **인증**: 세션 쿠키는 만료되며 갱신이 필요합니다
4. **비공개 계정**: 팔로우하지 않은 비공개 계정의 콘텐츠에 접근할 수 없습니다
5. **과거 데이터**: 오래된 콘텐츠에 대한 접근이 제한됩니다

## 기여하기

이 어댑터에 기여할 때:

1. **신중하게 테스트**: 현실적인 레이트 리밋 사용
2. **변경 문서화**: 새 기능이 있으면 README 업데이트
3. **에러 처리**: 항상 적절한 에러 처리 구현
4. **프라이버시 존중**: 사용자 자격증명 노출 금지

## 법적 고지

이 어댑터는 교육 및 연구 목적으로만 사용됩니다. 사용자는 다음에 대한 책임이 있습니다:
- TikTok 서비스 약관 준수
- 사용자 프라이버시와 저작권 존중
- 데이터를 윤리적이고 합법적으로 사용
- 데이터 수집에 필요한 권한 확보

## 라이선스

BUSL 1.1

## 지원

문제와 질문:
- GitHub Issues: [idiomark](https://github.com/idiomark/idiomarkengine)
- 문서: `/packages/adapters/tiktok/docs` 참고

## 변경 로그

### v1.0.0
- 최초 릴리스
- 웹 스크래핑 구현
- 프로필, 영상, 댓글 가져오기
- 성격 신호 추출
- 레이트 리밋과 에러 처리
