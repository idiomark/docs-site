---
title: Github
sidebar_label: Github
---

# @idiomark/adapter-github

Idiomark(Personality Compression Protocol) 시스템용 GitHub 어댑터입니다. 이 어댑터는 커밋, 이슈, 풀 리퀘스트, 댓글, 디스커션 등 GitHub 프로필에서 성격 관련 데이터를 추출합니다.

## 설치

```bash
npm install @idiomark/adapter-github
```

## 인증

이 어댑터를 사용하려면 GitHub 개인 액세스 토큰이 필요합니다. https://github.com/settings/tokens 에서 생성하세요.

**필요한 스코프:**
- `public_repo` - 공개 리포지토리 접근용
- `read:org` - 조직 리포지토리에 접근하는 경우

## 사용법

### 기본 사용법

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here'
})

// Authenticate
await adapter.authenticate()

// Fetch all data with default options (last 90 days, limit 100)
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} items from: ${metadata.sources.join(', ')}`)
```

### 고급 사용법

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'

const adapter = new GitHubAdapter({
  token: 'your-github-token-here',
  username: 'specific-username' // Optional: will be fetched from token
})

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of items to fetch
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,    // Include comments and replies
  includeReactions: true   // Include reaction data
})

// Normalize content to standard Idiomark format
const normalized = content.map(item => adapter.normalize(item))
```

### 특정 데이터 타입 가져오기

```typescript
// Fetch only commits
const commits = await adapter.fetchCommits({
  limit: 200,
  startDate: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000), // Last 90 days
  endDate: new Date()
})

// Fetch only issues
const issues = await adapter.fetchIssues({ limit: 50 })

// Fetch only pull requests
const pullRequests = await adapter.fetchPullRequests({ limit: 50 })

// Fetch comments
const comments = await adapter.fetchComments({ limit: 100 })

// Fetch discussions (if enabled on repos)
const discussions = await adapter.fetchDiscussions({ limit: 50 })

// Fetch user profile
const profile = await adapter.fetchUserProfile()
```

## 데이터 소스

어댑터는 여러 소스에서 성격 신호를 추출합니다:

### 1. 사용자 프로필
- 소개와 위치
- 회사와 블로그
- 계정 생성일
- 공개 활동 통계 (팔로워, 리포지토리 등)

### 2. 커밋
- 커밋 메시지 (커뮤니케이션 스타일을 보여줌)
- 커밋 빈도
- 리포지토리 컨텍스트 (언어, 도메인)
- 코드 리뷰 패턴 (커밋 댓글을 통해)

### 3. 이슈
- 이슈 제목과 설명
- 사용자가 문제를 표현하는 방식
- 기술 언어 사용
- 협업 패턴 (라벨, 리액션)

### 4. 풀 리퀘스트
- PR 설명
- 코드 리뷰 접근 방식
- 기술적 의사결정
- 협업 스타일

### 5. 댓글
- 코드 리뷰에서의 커뮤니케이션
- 기술적 설명
- 토론에서의 톤과 스타일
- 상호작용 패턴

### 6. 디스커션 (사용 가능한 경우)
- 커뮤니티 참여
- 리더십 패턴
- 지식 공유

## 감지되는 성격 신호

어댑터는 다음과 같은 성격 관련 신호를 포착합니다:

### 커뮤니케이션 스타일
- 기술적 표현 대 캐주얼한 표현
- 코드 리뷰 댓글에서의 직접성
- 메시지에서의 이모지 사용
- 질문 대 진술 패턴

### 기술 도메인
- 프로그래밍 언어 (리포지토리에서)
- 프레임워크와 도구 (코드/커밋에서)
- 전문 분야 (이슈/PR에서)

### 협업 패턴
- 피드백을 주는 방식
- 비판에 대한 반응
- 토론에서의 리더십
- 멘토링 행동

### 작업 패턴
- 커밋 빈도와 시간대
- PR 설명의 상세 수준
- 이슈 보고 스타일
- 코드 구성 선호도

## 레이트 리밋

어댑터는 GitHub API 레이트 리밋을 자동으로 처리합니다:

**비인증:**
- Core API: 시간당 60회 요청
- Search API: 분당 10회 요청

**인증:**
- Core API: 시간당 5,000회 요청
- Search API: 분당 30회 요청

어댑터는 필요 시 레이트 리밋 리셋을 자동으로 기다립니다. 더 나은 한도를 위해 토큰 사용을 권장합니다.

## 에러 처리

```typescript
try {
  const content = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    console.error('Invalid token')
  } else if (error.message.includes('404')) {
    console.error('User or repository not found')
  } else if (error.message.includes('rate limit')) {
    console.error('Rate limit exceeded')
  }
}
```

### 비공개 프로필

사용자 프로필이 비공개이거나 토큰에 권한이 없는 경우, 어댑터는:
- 프로필 데이터에 `null`을 반환
- 비공개 리포지토리를 건너뜀
- 공개 데이터 가져오기를 계속함

## 출력 형식

```typescript
interface GitHubAdapterOutput {
  rawContent: string[]        // Array of all text content
  metadata: {
    sampleSize: number        // Number of items extracted
    timeframe: {
      from: string           // ISO date string
      to: string            // ISO date string
    }
    sources: string[]         // Types of data collected
  }
}
```

## API 제한사항

1. **커밋 히스토리**: 사용자가 접근 가능한 리포지토리로 제한됩니다. 비공개 리포지토리에는 적절한 토큰 스코프가 필요합니다.

2. **디스커션**: 리포지토리에 GitHub Discussions가 활성화된 경우에만 사용할 수 있습니다.

3. **Search API**: GitHub의 검색 랭킹 때문에 일부 고급 검색 쿼리는 모든 결과를 반환하지 않을 수 있습니다.

4. **비공개 프로필**: 엄격한 개인정보 설정을 가진 사용자의 경우 데이터가 제한됩니다.

5. **과거 데이터**: 매우 오래된 커밋이나 활동은 API를 통해 접근할 수 없을 수 있습니다.

## 예제

### 전체 성격 프로필 추출

```typescript
import { GitHubAdapter } from '@idiomark/adapter-github'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractGitHubPersonality(username: string, token: string) {
  const adapter = new GitHubAdapter({ token, username })
  await adapter.authenticate()

  // Fetch last 6 months of activity
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 1000,
    includeReplies: true
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: username,
      type: 'human',
      sources: ['github']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return idiomark
}
```

### 개발자 스타일 비교

```typescript
async function compareDevelopers(usernames: string[], token: string) {
  const results = await Promise.all(
    usernames.map(async (username) => {
      const adapter = new GitHubAdapter({ token, username })
      const { rawContent } = await adapter.extractRawText({ limit: 200 })

      // Analyze commit message style
      const commits = rawContent.filter(c => c.type === 'commit')
      const avgCommitLength = commits.reduce((sum, c) =>
        sum + c.text.split(' ').length, 0
      ) / commits.length

      return { username, avgCommitLength, totalCommits: commits.length }
    })
  )

  return results
}
```

## 기여하기

기여를 환영합니다! 가이드라인은 메인 Idiomark 리포지토리를 참고하세요.

## 라이선스

BUSL 1.1

## 링크

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [GitHub REST API Documentation](https://docs.github.com/en/rest)
