---
title: Whatsapp
sidebar_label: Whatsapp
---

# @idiomark/adapter-whatsapp

Idiomark(Personality Compression Protocol) 시스템용 WhatsApp 어댑터입니다. 이 어댑터는 메시지 내용, 타임스탬프, 커뮤니케이션 패턴, 그룹 상호작용 등 WhatsApp 채팅 내보내기에서 성격 관련 데이터를 추출합니다.

## WhatsApp 접근에 대해

WhatsApp은 채팅 히스토리 접근을 위한 공개 API를 제공하지 **않습니다**. 이 어댑터는 여러 우회 방법을 지원합니다:

1. **이메일 채팅 내보내기** (권장) - WhatsApp에서 직접 채팅 내보내기
2. **데이터베이스 내보내기** - 서드파티 도구로 WhatsApp 백업에서 추출
3. **향후: 세션 파일** - whatsapp-web.js 등의 라이브러리 사용 (계획됨)

## 설치

```bash
npm install @idiomark/adapter-whatsapp
```

## 채팅 데이터 가져오기

### 방법 1: 이메일 채팅 내보내기 (권장)

WhatsApp 채팅을 내보내는 가장 쉬운 방법:

1. 휴대폰에서 WhatsApp 열기
2. 내보낼 채팅 열기
3. 점 세 개 메뉴(Android) 또는 채팅 이름(iOS) 탭
4. **더보기** 또는 **채팅 정보** 선택
5. **채팅 내보내기** 선택
6. **미디어 제외** 선택 (성격 분석에 권장)
7. 파일을 자신에게 이메일로 보내거나 클라우드 저장소에 저장

내보내기는 다음 형식의 메시지가 담긴 `.txt` 파일입니다:
```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Jane Smith: This is a reply
```

### 방법 2: 여러 내보내기

더 나은 성격 분석을 위해 여러 대화를 내보내세요:
- 가까운 친구/가족과의 개인 채팅
- 활동적으로 참여하는 그룹 채팅
- 업무/전문 대화

내보낸 모든 `.txt` 파일을 하나의 디렉터리에 넣으세요.

### 방법 3: 데이터베이스 내보내기 (고급)

[WhatsApp Viewer](https://github.com/andreas-mausch/WhatsAppViewer) 등의 도구 사용:

1. 휴대폰에서 WhatsApp 데이터 백업
2. 도구로 메시지를 JSON 형식으로 추출
3. 이 어댑터에서 사용할 수 있도록 내보내기 저장

*참고: 데이터베이스 내보내기 지원은 향후 업데이트에서 제공될 예정입니다.*

## 사용법

### 기본 사용법 - 단일 채팅 내보내기

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/WhatsApp Chat with John Doe.txt'
})

// Authenticate (loads and parses the export)
await adapter.authenticate()

// Fetch all messages with default options
const content = await adapter.fetchData()

// Extract raw text for personality analysis
const { rawContent, metadata } = await adapter.extractRawText()

console.log(`Extracted ${rawContent.length} messages`)
console.log(`Communication patterns:`, metadata.communicationPatterns)
```

### 고급 사용법 - 여러 채팅 디렉터리

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'

const adapter = new WhatsAppAdapter({
  type: 'local-export',
  exportPath: '/path/to/whatsapp-exports/', // Directory with .txt files
})

await adapter.authenticate()

// Fetch with custom options
const content = await adapter.fetchData({
  limit: 500,              // Maximum number of messages
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeReplies: true
})

// Get statistics
const stats = await adapter.getStatistics()
console.log(`Total messages: ${stats.totalMessages}`)
console.log(`My messages: ${stats.myMessages}`)
console.log(`Total chats: ${stats.totalChats}`)
```

### 커뮤니케이션 패턴 분석

```typescript
const { rawContent, metadata } = await adapter.extractRawText({
  limit: 1000
})

// Access personality-relevant patterns
const patterns = metadata.communicationPatterns

if (patterns) {
  console.log('Message frequency:', patterns.messageFrequency)
  console.log('Average message length:', patterns.avgMessageLength)
  console.log('Emoji usage:', patterns.emojiUsage)
  console.log('Most active hours:', patterns.activeHours)
}
```

### 특정 데이터 다루기

```typescript
// Get all chats
const chats = await adapter.getChats()
console.log(`Found ${chats.length} conversations`)

// Get all contacts
const contacts = await adapter.getContacts()
console.log(`Interacted with ${contacts.length} contacts`)

// Get messages from a specific chat
const chatMessages = await adapter.getChatMessages('chat_abc123')
console.log(`Chat has ${chatMessages.length} messages`)

// Get only messages sent by you
const myMessages = await adapter.getMyMessages()
console.log(`You sent ${myMessages.length} messages`)
```

## 데이터 소스

어댑터는 다음에서 성격 신호를 추출합니다:

### 1. 메시지 내용
- 사용자가 보낸 모든 메시지의 텍스트 내용
- 언어 패턴과 어휘
- 감정 표현 (이모지, 느낌표)
- 질문 대 진술 패턴
- 약어와 은어 사용

### 2. 시간 패턴
- 가장 활동적인 시간대
- 요일 선호
- 시간에 따른 메시지 빈도
- 응답 시간 (그룹 맥락에서)

### 3. 커뮤니케이션 스타일
- 평균 메시지 길이
- 이모지 사용 빈도와 종류
- 문장부호 패턴
- 질문 행동
- 답장/전달 행동

### 4. 소셜 패턴
- 활성 대화 수
- 그룹 대 개인 채팅 비율
- 연락처별 커뮤니케이션 볼륨
- 채팅 시작 패턴

### 5. 프로필 정보
- 상태 메시지
- 소개/바이오 텍스트
- 프로필 사진 선택 (메타데이터만)

## 감지되는 성격 신호

어댑터는 다음과 같은 성격 관련 신호를 포착합니다:

### 커뮤니케이션 스타일
- **직접성**: 직접적인 진술 대 질문의 비율
- **표현력**: 이모지 사용 빈도
- **격식**: 약어 사용, 문장 구조
- **감정 톤**: 느낌표, 감정 단어

### 시간 패턴
- **크로노타입**: 아침형/저녁형 (메시지 시간 기반)
- **일관성**: 규칙적인 메시지 패턴 대 산발적 패턴
- **응답성**: 메시지 답장 패턴

### 소셜 행동
- **외향성**: 대화 수, 메시지 볼륨
- **그룹 지향**: 개인 대 그룹 채팅 선호
- **주도성**: 대화 시작 대 응답

### 콘텐츠 패턴
- **주제**: 사용된 단어와 문구에서
- **자기 개방**: 개인 정보 공유
- **지지성**: 격려하는 응답, 도움이 되는 메시지

## 내보내기 형식 지원

### 지원되는 형식

| 형식 | 확장자 | 상태 | 비고 |
|--------|-----------|--------|-------|
| 이메일 채팅 내보내기 | `.txt` | ✅ 지원 | 기본 방법 |
| JSON 데이터베이스 내보내기 | `.json` | 🚧 계획됨 | v1.1용 |
| Crypt12 백업 | `.db` | 🚧 계획됨 | v1.2용 |
| whatsapp-web.js 세션 | `.json` | 🚧 계획됨 | v2.0용 |

### WhatsApp 내보내기 파일 형식

어댑터는 표준 WhatsApp 이메일 내보내기 형식을 기대합니다:

```
[12/31/23, 9:41:23 AM] John Doe: This is a message
[12/31/23, 9:42:15 AM] Messages to this chat are now secured with end-to-end encryption.
[12/31/23, 9:43:00 AM] Jane Smith: This is a reply with an emoji 😀
[12/31/23, 9:44:30 AM] John Doe: Check this link! https://example.com
```

**주요 특징:**
- 날짜 형식: M/D/YY 또는 M/D/YYYY
- 시간 형식: H:MM:SS AM/PM
- 작성자 이름 뒤에 콜론
- 시스템 메시지는 자동으로 필터링됩니다

## 설정 옵션

### 인증 타입

```typescript
interface WhatsAppAuth {
  type: 'local-export' | 'session-file' | 'qr-code' | 'paired-device'
  exportPath?: string      // For local-export: path to file or directory
  sessionPath?: string     // For session-file: path to saved session
  phoneNumber?: string     // For qr-code/paired: phone to link
  clientId?: string        // Optional: session identifier
}
```

### 가져오기 옵션

```typescript
interface FetchOptions {
  limit?: number           // Max messages to fetch
  startDate?: Date         // Start of date range
  endDate?: Date           // End of date range
  includeReplies?: boolean // Include quoted/replied messages
}
```

## 출력 형식

### 원본 콘텐츠 구조

각 메시지는 다음으로 변환됩니다:

```typescript
{
  id: string              // Unique message ID
  type: 'message' | 'reply'
  text: string            // Message text content
  created_at: string      // ISO timestamp
  author: {
    id: string
    username: string
    name: string
  }
  metadata: {
    chatId: string
    isFromMe: boolean
    isQuoted: boolean
    isQuestion: boolean
    exclamationCount: number
    emojiCount: number
    emojis: string[]
    hourOfDay: number
    dayOfWeek: number
    messageLength: number
    wordCount: number
  }
}
```

### 어댑터 출력

```typescript
interface WhatsAppAdapterOutput {
  rawContent: string[]
  metadata: {
    sampleSize: number
    timeframe: { from: string; to: string }
    sources: string[]
    communicationPatterns?: {
      messageFrequency: {
        daily: number
        hourly: Record<number, number>
      }
      avgResponseTime: number
      avgMessageLength: number
      emojiUsage: number
      activeHours: Record<number, number>
    }
  }
}
```

## 에러 처리

```typescript
import { WhatsAppAdapterError } from '@idiomark/adapter-whatsapp'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof WhatsAppAdapterError) {
    switch (error.code) {
      case 'FILE_NOT_FOUND':
        console.error('Export file not found:', error.message)
        break
      case 'INVALID_EXPORT_FORMAT':
        console.error('Invalid WhatsApp export format')
        break
      case 'PARSE_ERROR':
        console.error('Failed to parse export:', error.details)
        break
      case 'AUTH_FAILED':
        console.error('Authentication failed')
        break
      case 'UNSUPPORTED_FORMAT':
        console.error('This format is not yet supported')
        break
    }
  }
}
```

## 예제

### 전체 성격 추출

```typescript
import { WhatsAppAdapter } from '@idiomark/adapter-whatsapp'
import { IdiomarkExtractor } from '@idiomark/core'

async function extractWhatsAppPersonality(exportPath: string) {
  const adapter = new WhatsAppAdapter({
    type: 'local-export',
    exportPath
  })

  await adapter.authenticate()

  // Get last 6 months of messages
  const sixMonthsAgo = new Date(Date.now() - 180 * 24 * 60 * 60 * 1000)

  const { rawContent, metadata } = await adapter.extractRawText({
    startDate: sixMonthsAgo,
    limit: 2000
  })

  // Use Idiomark extractor to analyze
  const extractor = new IdiomarkExtractor()
  const idiomark = await extractor.extract(rawContent, {
    entity: {
      name: 'WhatsApp User',
      type: 'human',
      sources: ['whatsapp']
    },
    sampleSize: metadata.sampleSize,
    timeframe: metadata.timeframe
  })

  return {
    idiomark,
    communicationPatterns: metadata.communicationPatterns
  }
}
```

### 커뮤니케이션 스타일 비교

```typescript
async function compareCommunicationStyles(
  user1Path: string,
  user2Path: string
) {
  const [user1, user2] = await Promise.all([
    analyzeUser(user1Path),
    analyzeUser(user2)
  ])

  return {
    user1: {
      avgMessageLength: user1.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user1.metadata.communicationPatterns?.emojiUsage,
      activeHours: user1.metadata.communicationPatterns?.activeHours
    },
    user2: {
      avgMessageLength: user2.metadata.communicationPatterns?.avgMessageLength,
      emojiUsage: user2.metadata.communicationPatterns?.emojiUsage,
      activeHours: user2.metadata.communicationPatterns?.activeHours
    }
  }
}

async function analyzeUser(path: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath: path })
  await adapter.authenticate()
  return adapter.extractRawText({ limit: 1000 })
}
```

### 시간에 따른 채팅 활동 분석

```typescript
async function analyzeActivityTrends(exportPath: string) {
  const adapter = new WhatsAppAdapter({ type: 'local-export', exportPath })
  await adapter.authenticate()

  const stats = await adapter.getStatistics()
  const messages = await adapter.getMyMessages()

  // Group by hour of day
  const hourlyActivity = new Map<number, number>()
  for (const msg of messages) {
    const hour = new Date(msg.timestamp).getHours()
    hourlyActivity.set(hour, (hourlyActivity.get(hour) || 0) + 1)
  }

  // Find peak hours
  const sortedHours = Array.from(hourlyActivity.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)

  return {
    totalMessages: stats.totalMessages,
    myMessages: stats.myMessages,
    dateRange: stats.dateRange,
    peakHours: sortedHours,
    hourlyDistribution: Object.fromEntries(hourlyActivity)
  }
}
```

## API 참조

### 메서드

| 메서드 | 설명 |
|--------|-------------|
| `authenticate()` | 내보내기 데이터 로드 및 검증 |
| `fetchData(options)` | RawContent로 메시지 가져오기 |
| `normalize(raw)` | NormalizedContent로 변환 |
| `extractRawText(options)` | 텍스트 + 커뮤니케이션 패턴 가져오기 |
| `getChats()` | 모든 대화 메타데이터 가져오기 |
| `getContacts()` | 모든 연락처 가져오기 |
| `getChatMessages(chatId)` | 특정 채팅의 메시지 가져오기 |
| `getMyMessages()` | 사용자가 보낸 메시지만 가져오기 |
| `getStatistics()` | 전체 통계 가져오기 |
| `healthCheck()` | 어댑터 상태 확인 |
| `reset()` | 캐시된 데이터 지우기 |
| `dispose()` | 리소스 정리 |

## 제한사항

1. **실시간 접근 없음**: 내보낸 데이터로만 동작하며 라이브 WhatsApp은 지원하지 않습니다
2. **수동 내보내기 필요**: 사용자가 직접 채팅을 내보내야 합니다
3. **미디어 없음**: 미디어 파일은 분석되지 않습니다 (텍스트만)
4. **단방향**: 현재는 사용자가 보낸 메시지만 분석하며 받은 메시지는 분석하지 않습니다
5. **응답 시간**: 정확한 응답 시간 계산에는 연속된 메시지가 필요합니다
6. **암호화**: 종단간 암호화 때문에 서버 측 접근이 불가능합니다

## 프라이버시 & 보안

- 모든 처리는 사용자의 머신에서 로컬로 이루어집니다
- 데이터는 외부 서버로 전송되지 않습니다
- 내보내기 파일에는 사용자 자신의 메시지만 포함됩니다 (이미 연락처와 공유한 내용입니다)
- 분석 전에 민감한 정보를 제거하는 것을 고려하세요
- 채팅에 있는 타인의 프라이버시를 존중하세요

## 로드맵

### v1.1 (계획됨)
- JSON 데이터베이스 내보내기 형식 지원
- 연락처 그룹화와 관계 분석
- 감성 분석 통합

### v1.2 (계획됨)
- Crypt12 백업 파일 지원
- 다국어 감지
- 주제 클러스터링

### v2.0 (향후)
- 라이브 접근을 위한 whatsapp-web.js 통합
- 실시간 모니터링
- 그룹별 분석
- 봇 감지

## 기여하기

기여를 환영합니다! 관심 분야:
- 추가 내보내기 형식 파서
- 향상된 패턴 감지 알고리즘
- 언어별 분석 개선
- 대용량 내보내기를 위한 성능 최적화

기여 가이드라인은 메인 Idiomark 리포지토리를 참고하세요.

## 라이선스

BUSL 1.1

## 링크

- [Idiomark](https://github.com/idiomark/idiomarkengine)
- [WhatsApp Export Guide](https://faq.whatsapp.com/general/how-to-save-and-export-your-chat-history/)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) (향후 통합)

## 감사의 말

이 어댑터는 표준 WhatsApp 이메일 내보내기 형식과 함께 동작합니다. WhatsApp은 WhatsApp Inc.의 상표입니다.
