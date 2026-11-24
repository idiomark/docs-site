---
title: Gitlab
sidebar_label: Gitlab
---

# @idiomark/adapter-gitlab

Idiomark 추출을 위한 GitLab 어댑터입니다.

## 기능

- **사용자 프로필**: 바이오, 위치, 조직, 직함 등 사용자 프로필 정보 가져오기
- **커밋**: 사용자 프로젝트의 커밋 히스토리
- **이슈**: 사용자가 생성한 이슈
- **머지 리퀘스트**: 사용자가 생성한 머지 리퀘스트(PR)
- **댓글**: 이슈와 머지 리퀘스트의 노트와 댓글
- **스니펫**: 사용자가 만든 코드 스니펫

## 인증

개인 액세스 토큰으로 Bearer 토큰 인증을 사용합니다.

### GitLab 개인 액세스 토큰 발급

1. GitLab 설정 -> Access Tokens로 이동
2. `read_user`, `read_api`, `read_repository` 스코프로 토큰 생성
3. 어댑터 생성자에서 토큰 사용

## 레이트 리밋

- **요청**: 인증된 사용자 기준 분당 2,000회
- **문서**: https://docs.gitlab.com/ee/api/rest/

어댑터는 다음 방식으로 레이트 리밋을 자동 처리합니다:
- 슬라이딩 윈도우로 요청 수 추적
- 한도에 근접하면 리셋 대기 (90% 임계값)
- 매 분 윈도우가 끝나면 카운터 초기화

## 사용법

```typescript
import { GitLabAdapter } from '@idiomark/adapter-gitlab'

const adapter = new GitLabAdapter({
  token: 'your_gitlab_token',
  instanceUrl: 'https://gitlab.com/api/v4' // Optional, defaults to gitlab.com
})

// Authenticate
const authenticated = await adapter.authenticate()

// Fetch data
const data = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Extract raw text for analysis
const result = await adapter.extractRawText({ limit: 100 })
```

## 데이터 타입

| 타입 | 설명 |
|------|-------------|
| `profile` | 사용자 프로필 정보 |
| `commit` | 메시지가 포함된 Git 커밋 |
| `issue` | 설명과 라벨이 포함된 이슈 |
| `merge_request` | 토론이 포함된 머지 리퀘스트 |
| `comment` | 이슈/MR의 노트와 댓글 |
| `snippet` | 코드 스니펫 |

## 셀프호스팅 GitLab 인스턴스

셀프호스팅 GitLab 인스턴스의 경우 인스턴스 URL을 지정하세요:

```typescript
const adapter = new GitLabAdapter({
  token: 'your_token',
  instanceUrl: 'https://gitlab.example.com/api/v4'
})
```

## API 메서드

- `authenticate()` - 인증 및 사용자 프로필 가져오기
- `fetchData(options)` - 성격 분석에 필요한 모든 데이터 가져오기
- `fetchUserProfile()` - 사용자 프로필 정보 가져오기
- `fetchCommits(options)` - 사용자 프로젝트의 커밋 가져오기
- `fetchIssues(options)` - 사용자가 생성한 이슈 가져오기
- `fetchMergeRequests(options)` - 사용자가 생성한 머지 리퀘스트 가져오기
- `fetchComments(options)` - 이슈와 MR의 댓글 가져오기
- `fetchSnippets(options)` - 코드 스니펫 가져오기
- `extractRawText(options)` - 분석용 원본 텍스트 추출
- `healthCheck()` - 어댑터 상태와 지연 시간 확인
- `reset()` - 캐시된 데이터 초기화
- `dispose()` - 리소스 정리

## 라이선스

BUSL 1.1
