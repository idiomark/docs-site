---
title: Pinterest
sidebar_label: Pinterest
---

# @idiomark/adapter-pinterest

Idiomark(Personality & Communication Protocol) 추출을 위한 Pinterest 어댑터입니다.

## 기능

- **핀**: 설명, 링크, 메타데이터가 포함된 비주얼 북마크
- **보드**: 관심사와 구성 패턴을 보여주는 정리된 모음
- **보드 섹션**: 보드 내 하위 모음
- **댓글**: 핀에 대한 토론
- **사용자 프로필**: 계정 정보와 통계
- **성격 신호**: 미적 선호도, 관심사, 커뮤니케이션 패턴 분석

## 인증

Pinterest API v5의 액세스 토큰으로 OAuth 2.0을 사용합니다.

### 액세스 토큰 발급

1. https://developers.pinterest.com/ 에서 Pinterest 개발자 계정 생성
2. Pinterest Developers 포털에서 새 앱 생성
3. OAuth 2.0 흐름을 통해 액세스 토큰 획득
4. 어댑터에 액세스 토큰 전달

## 레이트 리밋

Pinterest v5 API는 다음을 허용합니다:
- **인증된 요청 기준 시간당 1,000회**
- 레이트 리미터가 한도에 근접 시 자동으로 대기를 처리합니다
- `getRateLimitStats()`로 현재 레이트 리밋 상태를 확인하세요

문서: https://developers.pinterest.com/docs/api/v5/

## 사용법

### 기본 사용법

```typescript
import { PinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = new PinterestAdapter({
  accessToken: 'your_access_token'
})

// Authenticate
await adapter.authenticate()

// Fetch data
const result = await adapter.fetchData({ limit: 100 })

// Get structured output with personality signals
const structured = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeLikes: true
})

console.log(structured.metadata)
console.log(structured.personalitySignals)
```

### 팩토리 함수 사용

```typescript
import { createPinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = createPinterestAdapter('your_access_token', {
  userId: 'optional_user_id',
  username: 'optional_username'
})

const data = await adapter.fetchData({ limit: 50 })
```

### 빠른 데이터 가져오기

```typescript
import { fetchUserPinterestData } from '@idiomark/adapter-pinterest'

const result = await fetchUserPinterestData('your_access_token', {
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeComments: true,
  includeBoards: true
})
```

## 메서드

### `authenticate(): Promise<boolean>`

Pinterest API로 인증하고 사용자 프로필을 가져옵니다.

### `fetchData(options): Promise<RawContent[]>`

성격 분석에 필요한 모든 데이터를 가져옵니다.

**옵션:**
- `limit`: 가져올 최대 항목 수 (기본값: 100)
- `startDate`: 이 날짜 이후 생성된 콘텐츠 필터
- `endDate`: 이 날짜 이전 생성된 콘텐츠 필터
- `includeComments`: 핀에 달린 댓글 포함 (기본값: false)
- `includeLikes`: 좋아요한 핀 포함 (기본값: false)
- `includeBoards`: 사용자 보드 포함 (기본값: true)
- `maxPins`: 가져올 최대 핀 수
- `maxBoards`: 가져올 최대 보드 수
- `maxComments`: 가져올 최대 댓글 수
- `maxLikes`: 가져올 최대 좋아요 수

### `fetchPins(options): Promise<PinterestPin[]>`

페이지네이션 지원과 함께 사용자 프로필의 핀을 가져옵니다.

### `fetchBoards(options): Promise<PinterestBoard[]>`

페이지네이션 지원과 함께 사용자 프로필의 보드를 가져옵니다.

### `fetchBoardSections(boardId, options): Promise<PinterestBoardSection[]>`

특정 보드 내 섹션을 가져옵니다.

### `fetchBoardPins(boardId, options): Promise<PinterestPin[]>`

특정 보드의 핀을 가져옵니다.

### `fetchComments(options): Promise<PinterestComment[]>`

사용자의 핀에 달린 댓글을 가져옵니다.

### `fetchLikes(options): Promise<PinterestLike[]>`

사용자가 좋아요/저장한 핀을 가져옵니다.

### `fetchUser(): Promise<PinterestUser>`

사용자 프로필 정보를 가져옵니다.

### `getStructuredOutput(options): Promise<PinterestAdapterOutput>`

성격 신호가 포함된 구조화된 출력을 데이터와 함께 반환합니다.

### `getRateLimitStats()`

현재 레이트 리밋 통계를 반환합니다:
- `requestsMade`: 현재 윈도우에서 수행한 요청 수
- `maxRequests`: 윈도우당 허용되는 최대 요청 수
- `remaining`: 현재 윈도우의 남은 요청 수
- `resetsAt`: 레이트 리밋 윈도우가 리셋되는 시점

### `normalize(raw): NormalizedContent`

원본 Pinterest 콘텐츠를 표준 Idiomark 형식으로 정규화합니다.

## 데이터 타입

### 핀 (Pin)

다음을 포함하는 비주얼 북마크:
- `id`: 고유 식별자
- `title`: 핀 제목
- `description`: 핀 설명
- `link`: 소스 URL
- `media`: 미디어 정보 (이미지, 영상)
- `created_at`: 생성 타임스탬프
- `metrics`: 참여 지표 (저장 수, 댓글 수)

### 보드 (Board)

다음을 포함하는 큐레이션 모음:
- `id`: 고유 식별자
- `name`: 보드 이름
- `description`: 보드 설명
- `category`: 보드 카테고리
- `pin_count`: 보드의 핀 수
- `follower_count`: 팔로워 수
- `privacy`: 개인정보 설정 (PUBLIC, SECRET 등)

### 댓글 (Comment)

다음을 포함하는 핀에 대한 토론:
- `id`: 고유 식별자
- `text`: 댓글 텍스트
- `created_at`: 생성 타임스탬프
- `likes`: 좋아요 수
- `reply_count`: 답글 수

### 성격 신호

어댑터는 다음을 포함한 성격 신호를 추출합니다:

- **Voice**: 자주 쓰는 표현, 설명 길이, 카테고리
- **관심사**: 보드 이름, 핀 도메인, 카테고리
- **미적 감각**: 핀/보드 수, 리치 미디어 사용, 선호 색상
- **커뮤니케이션**: 댓글 패턴, 감성 분석

## 에러 처리

어댑터는 특정 에러 타입을 제공합니다:

```typescript
import {
  PinterestAdapterError,
  PinterestRateLimitError,
  PinterestAuthError,
  PinterestFetchError
} from '@idiomark/adapter-pinterest'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof PinterestRateLimitError) {
    console.log('Rate limit exceeded, please wait')
  } else if (error instanceof PinterestAuthError) {
    console.log('Authentication failed, check your token')
  } else if (error instanceof PinterestFetchError) {
    console.log('Fetch error:', error.message)
  }
}
```

## 라이선스

BUSL 1.1
