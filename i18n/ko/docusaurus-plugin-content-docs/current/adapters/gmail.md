---
title: Gmail
sidebar_label: Gmail
---

# @idiomark/adapter-gmail

Idiomark용 Gmail 어댑터입니다. 이 어댑터는 성격 분석을 위해 Gmail 계정에서 이메일 커뮤니케이션, 스레드, 임시 보관함, 구성 패턴을 추출합니다.

## 기능

- **이메일 추출**: 보낸 이메일, 받은 이메일, 임시 저장 이메일을 가져옵니다
- **스레드 분석**: 대화 패턴을 위해 이메일 스레드를 분석합니다
- **라벨 구성**: 구성 선호도 분석을 위해 사용자 정의 라벨을 추출합니다
- **성격 신호**: 커뮤니케이션 패턴, 글쓰기 스타일, 상호작용 선호도를 감지합니다
- **OAuth2 인증**: Gmail API를 사용한 안전한 인증
- **레이트 리밋**: Gmail의 일일 250 쿼터 단위 제한을 준수합니다

## 설치

```bash
pnpm install @idiomark/adapter-gmail
```

## 인증

이 어댑터에는 Gmail OAuth2 액세스 토큰이 필요합니다. 다음이 필요합니다:

1. [Google Cloud Console](https://console.cloud.google.com/)에서 프로젝트 생성
2. Gmail API 활성화
3. OAuth 2.0 자격증명 생성
4. 액세스 토큰 획득

### OAuth2 설정

[Gmail API 인증 가이드](https://developers.google.com/gmail/api/quickstart/nodejs)를 따라 OAuth2 인증을 설정하세요.

## 사용법

### 기본 사용법

```typescript
import { GmailAdapter } from '@idiomark/adapter-gmail'

// Initialize with OAuth2 access token
const adapter = new GmailAdapter({
  accessToken: 'your-oauth2-access-token'
})

// Authenticate (optional - will happen automatically on first request)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Authentication failed')
}

// Fetch data for personality analysis
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Normalize content
const normalized = content.map(item => adapter.normalize(item))
```

### 고급 사용법

```typescript
// Fetch specific types of content
const sentMessages = await adapter.fetchMessages({
  query: 'in:sent',
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

const threads = await adapter.fetchThreads({
  query: 'in:inbox',
  limit: 20
})

const drafts = await adapter.fetchDrafts({ limit: 10 })

const labels = await adapter.fetchLabels()

// Extract personality signals
const signals = adapter.extractPersonalitySignals(sentMessages, threads)
console.log('Writing style:', signals.writingStyle)
console.log('Communication patterns:', signals.communicationPatterns)
```

### 메시지 내용 파싱

```typescript
// Parse individual message for detailed analysis
const message = await adapter.fetchMessageById('message-id')
const parsed = adapter.parseMessageContent(message)

console.log('From:', parsed.from)
console.log('To:', parsed.to)
console.log('Subject:', parsed.subject)
console.log('Body:', parsed.bodyPlain)
console.log('Signature:', parsed.signature)
console.log('Attachments:', parsed.attachments)
```

## API 참조

### GmailAdapter

#### 생성자

```typescript
constructor(auth: GmailAuth)
```

**파라미터:**
- `auth.accessToken`: Gmail API용 OAuth2 액세스 토큰
- `auth.userId`: 사용자 ID (기본값: 인증된 사용자는 `'me'`)

#### 메서드

##### `authenticate()`

Gmail로 인증하고 사용자 프로필을 가져옵니다.

```typescript
async authenticate(): Promise<boolean>
```

**반환:** 인증 성공 시 `true`, 그 외에는 `false`

##### `fetchData(options)`

성격 분석에 필요한 모든 데이터를 가져옵니다.

```typescript
async fetchData(options: FetchOptions): Promise<RawContent[]>
```

**파라미터:**
- `options.limit`: 가져올 최대 항목 수 (기본값: 100)
- `options.startDate`: 메시지 필터링 시작 날짜
- `options.endDate`: 메시지 필터링 종료 날짜
- `options.includeReplies`: 받은 메시지 포함 여부 (기본값: true)

**반환:** 원본 콘텐츠 항목 배열

##### `fetchMessages(options)`

선택적 쿼리와 함께 메시지를 가져옵니다.

```typescript
async fetchMessages(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailMessage[]>
```

**쿼리 예제:**
- `in:sent` - 보낼 편지함의 메시지
- `in:inbox` - 받은 편지함의 메시지
- `is:unread` - 읽지 않은 메시지
- `has:attachment` - 첨부 파일이 있는 메시지
- `from:example@gmail.com` - 특정 발신자의 메시지
- `subject:important` - 특정 제목의 메시지

##### `fetchThreads(options)`

대화 분석을 위한 이메일 스레드를 가져옵니다.

```typescript
async fetchThreads(options: {
  query?: string
  limit?: number
  startDate?: Date
  endDate?: Date
  pageToken?: string
}): Promise<GmailThread[]>
```

##### `fetchDrafts(options)`

임시 저장 이메일을 가져옵니다.

```typescript
async fetchDrafts(options: {
  limit?: number
}): Promise<GmailDraft[]>
```

##### `fetchLabels()`

모든 사용자 정의 라벨을 가져옵니다.

```typescript
async fetchLabels(): Promise<GmailLabel[]>
```

##### `parseMessageContent(message)`

Gmail 메시지를 파싱하여 구조화된 콘텐츠를 추출합니다.

```typescript
parseMessageContent(message: GmailMessage): GmailParsedContent | null
```

**반환:** 다음을 포함하는 파싱된 콘텐츠:
- `from`: 발신자 이메일 주소
- `to`: 수신자 이메일 주소
- `cc`: CC 수신자
- `bcc`: BCC 수신자
- `subject`: 이메일 제목
- `bodyPlain`: 일반 텍스트 본문
- `bodyHtml`: HTML 본문
- `date`: 전송 날짜
- `signature`: 감지된 서명
- `attachments`: 첨부 파일 정보

##### `extractPersonalitySignals(messages, threads)`

Gmail 콘텐츠에서 성격 신호를 추출합니다.

```typescript
extractPersonalitySignals(
  messages: GmailMessage[],
  threads: GmailThread[]
): GmailPersonalitySignals
```

**반환:** 다음을 포함하는 성격 신호:
- `communicationPatterns`: 응답 시간, 이메일 빈도, 시간대 선호
- `writingStyle`: 인사/맺음말 패턴, 격식 수준, 일반적인 길이
- `interactionPatterns`: 수신자, 답장/전달 빈도
- `topicPreferences`: 주요 제목, 키워드, 도메인

##### `healthCheck()`

어댑터 상태와 API 연결을 확인합니다.

```typescript
async healthCheck(): Promise<{
  healthy: boolean
  latency?: number
  error?: string
}>
```

##### `getMetrics()`

현재 메트릭과 쿼터 사용량을 조회합니다.

```typescript
getMetrics(): {
  quotaUsed: number
  quotaLimit: number
  quotaRemaining: number
  requests: number
  resetTime: string
}
```

##### `reset()`

캐시된 데이터를 초기화합니다.

```typescript
async reset(): Promise<void>
```

##### `dispose()`

리소스를 정리합니다.

```typescript
async dispose(): Promise<void>
```

## 감지되는 성격 신호

### 커뮤니케이션 패턴

- **이메일 빈도**: 사용자가 이메일을 보내는 빈도
- **시간대 선호**: 이메일이 주로 전송되는 시간
- **요일 선호**: 가장 활동적인 요일
- **평균 응답 시간**: 이메일에 응답하는 데 걸리는 시간

### 글쓰기 스타일

- **인사 패턴**: 일반적인 인사 표현 (Hi, Hello, Dear 등)
- **맺음말 패턴**: 일반적인 맺음말 표현 (Regards, Thanks 등)
- **서명 사용**: 감지된 이메일 서명
- **격식 수준**: formal, casual, 또는 mixed
- **일반적인 길이**: 최소, 최대, 평균 이메일 길이

### 상호작용 패턴

- **To 수신자**: 직접 자주 이메일을 보내는 사람
- **CC 수신자**: 자주 CC되는 사람
- **답장 빈도**: 답장 대 새로 시작하는 빈도
- **전달 빈도**: 이메일을 전달하는 빈도
- **스레드 시작**: 대화를 시작하는지 참여하는지 여부

### 주제 선호

- **제목**: 주요 이메일 제목
- **주요 키워드**: 자주 사용하는 단어
- **도메인**: 자주 연락하는 조직

## 레이트 리밋

Gmail API는 **사용자당 일일 250 쿼터 단위**의 제한이 있습니다. 작업마다 소모하는 쿼터가 다릅니다:

| 작업 | 쿼터 비용 |
|-----------|------------|
| Get message | 1 |
| List messages | 1-100 |
| Get thread | 10 |
| List threads | 1-100 |
| Get draft | 5 |
| List drafts | 1-100 |
| Get attachment | 5 |
| Get labels | 1 |

이 어댑터는 쿼터 사용량을 자동으로 추적하며 한도에 근접하면 경고합니다. 쿼터가 소진되면 쿼터가 리셋되는 자정(태평양 표준시)까지 기다려야 합니다.

## 에러 처리

```typescript
try {
  const content = await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error.message.includes('quota exhausted')) {
    console.error('Gmail quota exhausted. Please try again tomorrow.')
  } else if (error.message.includes('Authentication failed')) {
    console.error('Invalid or expired access token')
  } else {
    console.error('Error fetching Gmail data:', error.message)
  }
}
```

## 타입

### GmailAuth

```typescript
interface GmailAuth {
  accessToken: string
  userId?: string // Default: 'me'
}
```

### GmailProfile

```typescript
interface GmailProfile {
  emailAddress: string
  messagesTotal: number
  threadsTotal: number
  historyId: string
}
```

### GmailMessage

```typescript
interface GmailMessage {
  id: string
  threadId: string
  labelIds: string[]
  snippet: string
  historyId: string
  internalDate: string
  payload?: GmailMessagePayload
  sizeEstimate: number
}
```

### GmailThread

```typescript
interface GmailThread {
  id: string
  historyId: string
  messages: GmailMessage[]
}
```

### GmailPersonalitySignals

전체 구조는 위의 "감지되는 성격 신호" 섹션을 참고하세요.

## Gmail 쿼리 참조

어댑터는 메시지 필터링을 위해 Gmail의 검색 문법을 지원합니다:

| 쿼리 | 설명 |
|-------|-------------|
| `in:sent` | 보낼 편지함의 메시지 |
| `in:inbox` | 받은 편지함의 메시지 |
| `is:unread` | 읽지 않은 메시지 |
| `is:read` | 읽은 메시지 |
| `is:starred` | 별표 표시된 메시지 |
| `has:attachment` | 첨부 파일이 있는 메시지 |
| `from:email@example.com` | 특정 발신자의 메시지 |
| `to:email@example.com` | 특정 수신자에게 보낸 메시지 |
| `subject:keyword` | 제목에 키워드가 포함된 메시지 |
| `after:YYYY/MM/DD` | 특정 날짜 이후 |
| `before:YYYY/MM/DD` | 특정 날짜 이전 |
| `label:label-name` | 특정 라벨이 있는 메시지 |

더 많은 검색 연산자는 [Gmail 검색 연산자 문서](https://support.google.com/mail/answer/7190)를 참고하세요.

## 프라이버시와 보안

- 이 어댑터는 OAuth2 인증이 필요합니다. 액세스 토큰을 절대 공유하지 마세요
- 이메일 콘텐츠에는 민감한 정보가 포함될 수 있습니다
- 타인의 이메일을 분석하기 전에 반드시 적절한 동의를 받으세요
- 저장 전에 민감한 정보를 익명화하거나 삭제하는 것을 고려하세요
- 관련 프라이버시 법률(GDPR, CCPA 등)을 준수하세요

## 기여하기

기여를 환영합니다! 자세한 내용은 메인 [Idiomark 기여 가이드라인](../contributing.md)을 읽어주세요.

## 라이선스

BUSL 1.1

## 링크

- [Gmail API Documentation](https://developers.google.com/gmail/api/guides/)
- [Gmail API Reference](https://developers.google.com/gmail/api/reference/rest)
- [Idiomark Documentation](../)
- [어댑터 개발 가이드](../adapter-framework.md)
