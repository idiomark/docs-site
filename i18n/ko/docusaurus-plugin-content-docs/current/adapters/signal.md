---
title: Signal
sidebar_label: Signal
---

# Idiomark용 Signal 어댑터

Signal Desktop의 로컬 SQLite 데이터베이스에서 성격 신호를 추출하는 Idiomark(Personality Capture Protocol) 어댑터입니다.

## 개요

Signal은 공개 API를 제공하지 않으므로, 이 어댑터는 Signal Desktop이 사용하는 로컬 SQLite 데이터베이스를 직접 읽습니다. 이를 통해 다음을 기반으로 포괄적인 성격 분석이 가능합니다:

- 메시지 내용과 시간 패턴
- 커뮤니케이션 스타일과 메시지 길이
- 리액션과 응답 패턴
- 인용/답장 행동
- 그룹 대 1:1 메시지 다이내믹
- 편집 행동과 메시지 다듬기
- 이모지 사용 패턴

## 사전 요구사항

### Signal Desktop 설치

[Signal Desktop](https://signal.org/download/)이 설치되어 Signal 계정과 동기화되어 있어야 합니다. 어댑터는 Signal Desktop이 생성한 로컬 데이터베이스 파일을 읽습니다.

### 데이터베이스 위치

Signal Desktop은 다음 위치에 SQLite 데이터베이스를 저장합니다:

| 플랫폼 | 경로 |
|----------|------|
| **Windows** | `%AppData%\Signal\sql\db.sqlite` |
| **macOS** | `~/Library/Application Support/Signal/sql/db.sqlite` |
| **Linux** | `~/.config/Signal/sql/db/db.sqlite` |

## 설치

```bash
npm install @idiomark/adapter-signal
# or
pnpm add @idiomark/adapter-signal
# or
yarn add @idiomark/adapter-signal
```

### 의존성

이 어댑터는 데이터베이스 접근에 `better-sqlite3`를 사용하며, 네이티브 컴파일이 필요합니다. 빌드 도구를 설치해야 할 수 있습니다:

```bash
# Windows
npm install -g windows-build-tools

# macOS
xcode-select --install

# Linux
sudo apt-get install build-essential
```

## 사용법

### 기본 사용법

```typescript
import { SignalAdapter, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Find the default Signal database path
const dbPath = findSignalDatabasePath()

if (!dbPath) {
  console.error('Signal database not found. Please ensure Signal Desktop is installed.')
  process.exit(1)
}

// Create adapter instance
const adapter = new SignalAdapter({
  databasePath: dbPath,
  phoneNumber: '+1234567890' // Optional: your phone number
})

// Authenticate (validates database file)
const authenticated = await adapter.authenticate()
if (!authenticated) {
  console.error('Failed to authenticate with Signal database')
  process.exit(1)
}

// Fetch messages and conversations
const content = await adapter.fetchData({
  includeDirectMessages: true,
  includeGroupMessages: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  maxMessagesPerConversation: 100
})

// Normalize content for Idiomark analysis
const normalized = content.map(c => adapter.normalize(c))

// Extract personality signals
const signals = adapter.extractPersonalitySignals(content)
console.log('Personality signals:', signals)

// Get structured output
const output = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log('Sample size:', output.metadata.sampleSize)
console.log('Messages:', output.metadata.statistics.messages)

// Clean up
await adapter.dispose()
```

### 편의 함수 사용

```typescript
import { fetchSignalMessages, findSignalDatabasePath } from '@idiomark/adapter-signal'

const dbPath = findSignalDatabasePath()

if (dbPath) {
  const output = await fetchSignalMessages(dbPath, {
    includeDirectMessages: true,
    includeGroupMessages: false,
    startDate: new Date('2024-01-01'),
    endDate: new Date(),
    minMessageLength: 10
  })

  console.log('Raw content:', output.rawContent)
  console.log('Statistics:', output.metadata.statistics)
}
```

### 데이터베이스 정보 조회

```typescript
import { getSignalDatabaseInfo, findSignalDatabasePath } from '@idiomark/adapter-signal'

// Auto-detect database
const dbPath = findSignalDatabasePath()

// Get database info
const info = getSignalDatabaseInfo(dbPath)

console.log('Database path:', info.path)
console.log('Database exists:', info.exists)
console.log('Database size:', info.size, 'bytes')
console.log('Message count:', info.messageCount)
console.log('Conversation count:', info.conversationCount)
```

## 가져오기 옵션

```typescript
interface SignalFetchOptions {
  // Include direct messages (1-on-1 conversations)
  includeDirectMessages?: boolean  // default: true

  // Include group conversations
  includeGroupMessages?: boolean   // default: true

  // Include story replies
  includeStories?: boolean         // default: false

  // Include reactions in the data
  includeReactions?: boolean        // default: true

  // Include attachment metadata
  includeAttachments?: boolean      // default: true

  // Include quote/reply information
  includeQuotes?: boolean           // default: true

  // Include message edits
  includeEdits?: boolean            // default: true

  // Maximum messages per conversation
  maxMessagesPerConversation?: number  // default: 1000

  // Filter by conversation IDs
  conversationIds?: string[]

  // Filter by date range
  startDate?: Date
  endDate?: Date

  // Minimum message length (to filter out noise)
  minMessageLength?: number         // default: 1

  // Include expired/disappeared messages
  includeExpiredMessages?: boolean  // default: false
}
```

## 출력 구조

```typescript
interface SignalAdapterOutput {
  rawContent: string[]              // Array of message texts
  metadata: {
    sampleSize: number              // Total content items
    timeframe: {
      from: string                  // ISO date string
      to: string                    // ISO date string
    }
    sources: string[]               // ['signal']
    statistics: {
      messages: {
        totalMessages: number
        incomingMessages: number
        outgoingMessages: number
        editedMessages: number
        messagesWithReactions: number
        messagesWithAttachments: number
        messagesWithQuotes: number
        directMessages: number
        groupMessages: number
        averageMessageLength: number
        mostActiveConversations: Array<{
          conversationId: string
          name?: string
          messageCount: number
        }>
        hourlyDistribution: Array<{
          hour: number
          count: number
        }>
        dailyDistribution: Array<{
          day: number
          count: number
        }>
      }
      conversations: {
        totalConversations: number
        directConversations: number
        groupConversations: number
        activeConversations: number
        archivedConversations: number
        pinnedConversations: number
        totalUnreadMessages: number
      }
    }
  }
}
```

## 추출되는 성격 신호

어댑터는 다음과 같은 성격 신호를 추출합니다:

### Voice
- **이모지 사용**: 사용된 이모지의 빈도와 종류
- **자주 쓰는 표현**: 반복되는 2~3단어 문구
- **메시지 패턴**: 길이, 시간, 구조

### 커뮤니케이션 스타일
- **메시지 수**: 보내고 받은 총 메시지 수
- **답장 행동**: 인용/답장 빈도
- **편집 빈도**: 메시지를 다듬는 빈도
- **리액션 패턴**: 리액션을 주고받는 패턴

### 관심사 & 소셜 다이내믹
- **주제**: 자주 논의되는 테마
- **연락처**: 가장 자주 연락하는 사람
- **활동 패턴**: 가장 활동적인 시간대

## 에러 처리

```typescript
import {
  SignalAdapterError,
  SignalDatabaseError,
  SignalAuthError,
  SignalConfigError
} from '@idiomark/adapter-signal'

try {
  const adapter = new SignalAdapter({ databasePath: '/path/to/db.sqlite' })
  await adapter.authenticate()
} catch (error) {
  if (error instanceof SignalAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof SignalDatabaseError) {
    console.error('Database error:', error.message, error.details)
  } else if (error instanceof SignalConfigError) {
    console.error('Configuration error:', error.message)
  } else {
    console.error('Unknown error:', error)
  }
}
```

## PlatformAdapter 구현

이 어댑터는 `PlatformAdapter` 인터페이스 전체를 구현합니다:

- **authenticate()**: 데이터베이스 파일이 존재하고 접근 가능한지 검증
- **fetchData(options)**: 메시지, 대화, 프로필 데이터 조회
- **normalize(raw)**: 원본 Signal 콘텐츠를 Idiomark 형식으로 변환
- **healthCheck()**: 데이터베이스 연결 확인
- **reset()**: 캐시를 비우고 연결을 다시 엶
- **dispose()**: 데이터베이스 연결 닫기
- **getMetrics()**: 어댑터 통계 반환

## 프라이버시 고려사항

**중요**: 이 어댑터는 로컬 Signal 데이터베이스에서 개인 커뮤니케이션 데이터를 읽습니다. 다음을 유의하세요:

1. **민감한 콘텐츠**: 메시지에는 개인적이거나 민감한 정보가 포함될 수 있습니다
2. **연락처 정보**: 연락처의 전화번호와 이름에 접근할 수 있습니다
3. **미디어 메타데이터**: 공유된 미디어에 대한 정보가 포함됩니다
4. **데이터베이스 잠금**: 읽는 동안 Signal Desktop을 종료해야 할 수 있습니다

### 권장사항

- 접근 권한이 있는 데이터만 분석하세요
- 성격 분석의 윤리적 함의를 고려하세요
- 생성된 Idiomark 파일을 안전하게 보관하세요
- 동의 없이 원본 메시지 내용을 공유하지 마세요

## 문제 해결

### 데이터베이스를 찾을 수 없음

```
Error: Signal database not found at /path/to/db.sqlite
```

**해결 방법**: Signal Desktop이 설치되어 있고 최소 한 번 사용되었는지 확인하세요. 플랫폼에 맞는 데이터베이스 경로인지 확인하세요.

### 데이터베이스 잠김

```
Error: Database is locked
```

**해결 방법**: 어댑터를 실행하기 전에 Signal Desktop을 종료하거나, 데이터베이스 파일을 복사해서 그 사본을 읽으세요.

### 네이티브 모듈 빌드 에러

```
Error: Cannot find module 'better-sqlite3'
```

**해결 방법**: 네이티브 의존성을 다시 빌드하세요:

```bash
npm rebuild better-sqlite3
```

### 메시지가 없음

메시지가 반환되지 않으면 다음을 확인하세요:
1. 데이터베이스 파일이 올바른 Signal Desktop 설치에서 온 것인지
2. Signal 계정에 메시지가 있는지 (새 설치는 비어 있을 수 있음)
3. 날짜 범위 필터가 실제 메시지 날짜를 포함하는지

## 라이선스

BUSL 1.1 - 자세한 내용은 LICENSE 파일을 참고하세요

## 기여하기

기여를 환영합니다! PR을 제출하기 전에 기여 가이드라인을 읽어주세요.

## 관련 패키지

- [@idiomark/core](https://github.com/idiomark/idiomarkengine/tree/main/packages/core) - 핵심 Idiomark 프로토콜 타입과 유틸리티
- [@idiomark/cli](https://github.com/idiomark/idiomarkengine/tree/main/packages/cli) - Idiomark 추출 CLI 도구

## 지원

문제, 질문, 기여는 [Idiomark 리포지토리](https://github.com/idiomark/idiomarkengine)를 방문해 주세요.
