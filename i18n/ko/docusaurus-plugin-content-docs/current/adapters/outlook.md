---
title: Outlook
sidebar_label: Outlook
---

# @idiomark/adapter-outlook

[Idiomark](https://github.com/your-repo/idiomark)용 Outlook/Microsoft 365 어댑터입니다. 이 어댑터는 성격 분석을 위해 Microsoft Graph API를 통해 Microsoft 365에서 데이터를 가져옵니다.

## 기능

- **이메일 분석**: 전체 내용과 메타데이터가 포함된 보낸/받은/임시 이메일 가져오기
- **캘린더 인사이트**: 캘린더 이벤트, 회의, 약속 조회
- **연락처 네트워크**: 전문 및 개인 정보가 포함된 연락처 가져오기
- **작업 관리**: Outlook 작업과 Microsoft Todo 항목 분석
- **리치 메타데이터**: 카테고리, 플래그, 중요도 등 추출

## 성격 신호

이 어댑터는 다음에서 성격 관련 데이터를 추출합니다:

### 이메일 글쓰기 스타일
- **격식**: 단어 수, 문장 구조, 문장부호 패턴
- **응답 패턴**: 이메일 빈도, 답장 시간, 스레딩 행동
- **톤 분석**: 제목, 인사, 맺음말
- **구성**: 폴더, 카테고리, 규칙 사용

### 캘린더 구성
- **계획 범위**: 이벤트를 얼마나 미리 잡는지
- **시간 선호**: 선호하는 회의 시간과 요일
- **회의 패턴**: 1:1 대 그룹 회의 빈도
- **시간 엄수**: 회의 참석과 응답 패턴

### 작업 관리
- **완료율**: 완료된 작업 대 활성 작업의 비율
- **우선순위 처리**: 높음/중간/낮음 우선순위 작업 분포
- **후속 이행**: 작업 경과와 기한 초과 패턴
- **구성 스타일**: 카테고리와 알림 사용

### 커뮤니케이션 선호도
- **직접성**: 이메일 길이와 복잡도
- **네트워크 규모**: 연락처 수와 분포
- **업무 대 개인**: 업무 및 개인 커넥션의 균형
- **응답성**: 평균 응답 시간

## 설치

```bash
npm install @idiomark/adapter-outlook
# or
pnpm add @idiomark/adapter-outlook
# or
yarn add @idiomark/adapter-outlook
```

## 인증

이 어댑터는 Microsoft Graph API 인증에 OAuth 2.0 액세스 토큰을 사용합니다.

### 액세스 토큰 발급

1. [Azure Portal](https://portal.azure.com/)에서 **애플리케이션 등록**
   - Azure Active Directory > App registrations로 이동
   - 새 등록 생성
   - Application (client) ID 기록

2. **API 권한 구성**:
   - Microsoft Graph 권한 추가
   - 위임된 권한 (사용자 데이터용):
     - `Mail.Read`
     - `Mail.ReadWrite`
     - `Calendar.Read`
     - `Contacts.Read`
     - `Tasks.Read`
     - `Tasks.ReadWrite`
   - 또는 서비스 간 통신용 애플리케이션 권한

3. 선호하는 OAuth 흐름으로 **액세스 토큰 발급**:
   - 인증 코드 흐름 (웹 앱에 권장)
   - 클라이언트 자격증명 흐름 (백그라운드 서비스용)
   - 디바이스 코드 흐름 (CLI 도구용)

### 어댑터 사용

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: 'your-oauth2-access-token',
  userId: 'optional-user-id',  // Will be fetched automatically
  tenantId: 'optional-tenant-id'  // For multi-tenant scenarios
})

// Authenticate
const isAuthenticated = await adapter.authenticate()

if (!isAuthenticated) {
  console.error('Authentication failed')
}
```

## 사용법

### 기본 사용법

```typescript
import { OutlookAdapter, type OutlookFetchOptions } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({
  accessToken: process.env.MICROSOFT_ACCESS_TOKEN!
})

// Fetch data with default options
const data = await adapter.fetchData({
  limit: 200,
  includeReplies: true
})

// Extract raw text with personality insights
const result = await adapter.extractRawText({
  limit: 200,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeSentEmails: true,
  includeReceivedEmails: true,
  includeCalendar: true,
  includeContacts: true,
  includeTasks: true,
  includeTodo: true
})

console.log(result.metadata.personalityInsights)
```

### 고급 옵션

```typescript
const options: OutlookFetchOptions = {
  // General options
  limit: 500,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true,

  // Outlook-specific options
  includeSentEmails: true,      // Fetch sent emails
  includeReceivedEmails: true,   // Fetch received emails
  includeCalendar: true,         // Fetch calendar events
  includeContacts: true,         // Fetch contacts
  includeTasks: true,            // Fetch Outlook tasks
  includeTodo: true,             // Fetch Microsoft Todo items
  includeDrafts: false,          // Include draft emails
  folderNames: [],               // Specific mail folders
  categories: []                 // Filter by categories
}

const data = await adapter.fetchData(options)
```

### 개별 데이터 가져오기

특정 타입의 데이터만 가져올 수도 있습니다:

```typescript
// Fetch only sent emails
const sentEmails = await adapter.fetchSentEmails({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch calendar events
const events = await adapter.fetchEvents({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch contacts
const contacts = await adapter.fetchContacts({
  limit: 200
})

// Fetch tasks
const tasks = await adapter.fetchTasks({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// Fetch inbox rules (organizational patterns)
const rules = await adapter.fetchInboxRules()

// Fetch categories (how user organizes information)
const categories = await adapter.fetchCategories()
```

### 상태 확인

```typescript
const health = await adapter.healthCheck()
console.log(health)
// { healthy: true, latency: 245 }
```

### 메트릭 조회

```typescript
const metrics = adapter.getMetrics()
console.log(metrics)
// {
//   requests: 45,
//   cacheHits: 1,
//   cacheMisses: 0,
//   retries: 0,
//   errors: 0,
//   avgLatency: 0
// }
```

## 반환되는 데이터

각 데이터 항목은 다음을 포함합니다:

- **id**: 고유 식별자
- **type`: 콘텐츠 타입 (email, event, contact, task, todo)
- **text**: 분석용 텍스트 콘텐츠
- **created_at**: 생성 타임스탬프
- **author**: 작성자 정보
- **metrics**: 참여 지표 (사용 가능한 경우)
- **metadata**: 플랫폼별 메타데이터

### 이메일 메타데이터

```typescript
{
  subject: string
  importance: 'low' | 'normal' | 'high'
  isRead: boolean
  isDraft: boolean
  hasAttachments: boolean
  from: string
  sender: string
  toRecipients: string
  ccRecipients: string
  bccRecipients: string
  sentDateTime: string
  receivedDateTime: string
  conversationId: string
  webLink: string
  wordCount: number
  sentenceCount: number
}
```

### 이벤트 메타데이터

```typescript
{
  subject: string
  location: string
  isAllDay: boolean
  showAs: string
  importance: string
  start: string
  end: string
  duration: number  // minutes
  attendeeCount: number
  attendees: string
  isOrganizer: boolean
  responseRequested: boolean
  recurrence: string
  webLink: string
  onlineMeetingUrl: string
}
```

### 작업 메타데이터

```typescript
{
  title: string
  status: 'notStarted' | 'inProgress' | 'completed' | 'waitingOnOthers' | 'deferred'
  importance: string
  dueDateTime: string
  startDateTime: string
  completedDateTime: string
  hasAttachments: boolean
  isReminderOn: boolean
  recurrence: string
}
```

## 성격 인사이트

어댑터는 성격 인사이트를 자동으로 계산합니다:

```typescript
{
  emailStyle: {
    avgWordCount: 45,
    avgSentenceCount: 3,
    formalityScore: 0.7,
    responsePattern: 'frequent'  // 'frequent' | 'moderate' | 'selective'
  },
  calendarOrganization: {
    avgMeetingsPerDay: 3.2,
    preferredMeetingTimes: ['9:00', '10:00', '14:00'],
    planningHorizon: 'long-term'  // 'long-term' | 'medium-term' | 'short-term'
  },
  taskManagement: {
    completionRate: 85,
    priorityPattern: 'balanced',
    organizationalStyle: 'highly-organized'
  },
  communicationPreferences: {
    directness: 0.6,
    emailFrequency: 'moderate',
    contactNetworkSize: 234
  }
}
```

## 레이트 리밋

Microsoft Graph API는 넉넉한 레이트 리밋을 제공합니다:
- **위임된 권한**: 10분당 20,000회 요청
- **애플리케이션 권한**: 10분당 10,000회 요청

이 어댑터는 다음과 같은 방식으로 레이트 리밋을 자동 처리합니다:
- 한도에 근접할 때 요청 스로틀링
- 지수 백오프를 사용한 자동 재시도
- 429 (Too Many Requests) 응답의 적절한 처리

## 에러 처리

```typescript
try {
  const data = await adapter.fetchData()
} catch (error) {
  if (error.message.includes('authentication')) {
    // Handle auth errors
  } else if (error.message.includes('rate limit')) {
    // The adapter handles this automatically
  } else {
    console.error('Error:', error)
  }
}
```

## API 참조

### `OutlookAdapter`

#### 생성자

```typescript
constructor(auth: OutlookAuth)
```

#### 메서드

- **`authenticate(): Promise<boolean>`** - Microsoft Graph API로 인증
- **`fetchData(options): Promise<RawContent[]>`** - 모든 데이터 가져오기
- **`normalize(raw): NormalizedContent`** - 콘텐츠를 표준 형식으로 정규화
- **`extractRawText(options): Promise<OutlookAdapterOutput>`** - 성격 인사이트와 함께 텍스트 추출
- **`fetchUserProfile(): Promise<OutlookUser | null>`** - 사용자 프로필 가져오기
- **`fetchSentEmails(options): Promise<OutlookMessage[]>`** - 보낸 이메일 가져오기
- **`fetchReceivedEmails(options): Promise<OutlookMessage[]>`** - 받은 이메일 가져오기
- **`fetchDrafts(options): Promise<OutlookMessage[]>`** - 임시 이메일 가져오기
- **`fetchEvents(options): Promise<OutlookEvent[]>`** - 캘린더 이벤트 가져오기
- **`fetchContacts(options): Promise<OutlookContact[]>`** - 연락처 가져오기
- **`fetchTasks(options): Promise<OutlookTask[]>`** - 작업 가져오기
- **`fetchTodoTasks(options): Promise<OutlookTodoTask[]>`** - 할 일 항목 가져오기
- **`fetchInboxRules(): Promise<OutlookRule[]>`** - 받은 편지함 규칙 가져오기
- **`fetchCategories(): Promise<OutlookCategory[]>`** - 카테고리 가져오기
- **`healthCheck(): Promise<object>`** - 어댑터 상태 확인
- **`getMetrics(): object`** - 사용량 메트릭 조회
- **`reset(): Promise<void>`** - 캐시된 데이터 초기화
- **`dispose(): Promise<void>`** - 리소스 정리

## 타입 정의

```typescript
interface OutlookAuth {
  accessToken: string
  userId?: string
  tenantId?: string
}

interface OutlookFetchOptions extends FetchOptions {
  includeSentEmails?: boolean
  includeReceivedEmails?: boolean
  includeCalendar?: boolean
  includeContacts?: boolean
  includeTasks?: boolean
  includeTodo?: boolean
  includeDrafts?: boolean
  folderNames?: string[]
  categories?: string[]
}

interface OutlookAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    personalityInsights?: PersonalityInsights
  }
}
```

## 예제

### 예제 1: 이메일 글쓰기 스타일 분석

```typescript
import { OutlookAdapter } from '@idiomark/adapter-outlook'

const adapter = new OutlookAdapter({ accessToken: token })
await adapter.authenticate()

// Fetch only sent emails for writing style analysis
const emails = await adapter.fetchSentEmails({ limit: 200 })

// Calculate writing metrics
const totalWords = emails.reduce((sum, email) => {
  const text = email.body?.content || ''
  return sum + text.split(/\s+/).length
}, 0)

const avgWordsPerEmail = totalWords / emails.length
console.log(`Average: ${avgWordsPerEmail} words per email`)
```

### 예제 2: 캘린더 구성 분석

```typescript
// Fetch calendar events for the past year
const events = await adapter.fetchEvents({
  limit: 100,
  startDate: new Date(Date.now() - 365 * 24 * 60 * 60 * 1000),
  endDate: new Date()
})

// Analyze meeting patterns
const hourCounts: Record<number, number> = {}
events.forEach(event => {
  if (event.start?.dateTime) {
    const hour = new Date(event.start.dateTime).getHours()
    hourCounts[hour] = (hourCounts[hour] || 0) + 1
  }
})

console.log('Meeting frequency by hour:', hourCounts)
```

### 예제 3: 작업 완료율

```typescript
// Fetch tasks
const tasks = await adapter.fetchTasks({ limit: 100 })

// Calculate completion rate
const completed = tasks.filter(t => t.status === 'completed').length
const rate = (completed / tasks.length) * 100

console.log(`Task completion rate: ${rate.toFixed(1)}%`)
```

## Microsoft Graph API 문서

- [Microsoft Graph API Overview](https://docs.microsoft.com/graph/overview)
- [Mail API](https://docs.microsoft.com/graph/api/resources/mail-api-overview)
- [Calendar API](https://docs.microsoft.com/graph/api/resources/calendar-api-overview)
- [Contacts API](https://docs.microsoft.com/graph/api/resources/contacts-api)
- [Tasks API](https://docs.microsoft.com/graph/api/resources/task-api-overview)
- [Authentication](https://docs.microsoft.com/graph/auth/auth-concepts)

## 라이선스

BUSL 1.1

## 기여하기

기여를 환영합니다! PR을 제출하기 전에 기여 가이드라인을 읽어주세요.

## 지원

문제와 질문:
- GitHub Issues: [이슈 생성](https://github.com/your-repo/idiomark/issues)
- 문서: [Idiomark Docs](https://docs.idiomark.org)
