---
title: Vrchat
sidebar_label: Vrchat
---

# VRChat 어댑터

VRChat 사용자 프로필, 월드, 소셜 상호작용에서 성격 데이터를 추출하는 Idiomark 어댑터입니다.

## 기능

- 🥽 **사용자 프로필** - 바이오와 프로필 정보 추출
- 🌍 **월드 히스토리** - 방문한 월드와 선호도 분석
- 💬 **채팅 분석** - 채팅 메시지와 커뮤니케이션 패턴 처리
- 👥 **친구 활동** - 소셜 커넥션 추적
- 🎭 **아바타 관심사** - 아바타를 통한 창의적 표현 이해
- 📊 **성격 인사이트** - 게이밍 스타일, 소셜 대 솔로, 창의성

## 설치

```bash
npm install @idiomark/adapter-vrchat
```

## 사용법

```typescript
import { createVRChatAdapter, fetchVRChatUser } from '@idiomark/adapter-vrchat'

// Basic usage
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

// Fetch user data
const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### CLI와 함께 사용

```bash
# Extract from VRChat profile
idiomark extract --vrchat --auth-token xxx -o personality.json

# With options
idiomark extract --vrchat \
  --auth-token xxx \
  --include-worlds \
  --include-friends \
  -o personality.json
```

## 인증

### 인증 토큰

1. 브라우저에서 VRChat에 로그인
2. 개발자 도구 → Application → Local Storage 열기
3. `authToken` 값 찾기
4. 토큰 값 복사

```typescript
const adapter = createVRChatAdapter('your_auth_token')
```

### 보안 참고

**경고**: VRChat 인증 토큰은 패스워드처럼 취급하세요. 절대 버전 관리에 커밋하지 마세요.

## 추출되는 성격 신호

### 게이밍 스타일 분석

| 스타일 | 지표 |
|--------|-------------|
| **소셜** | 소셜 월드, 행아웃 인스턴스 |
| **게이머** | 게임 월드, 경쟁 인스턴스 |
| **탐험가** | 높은 월드 다양성, 탐험 |
| **아바타 애호가** | 잦은 아바타 변경, 아바타 월드 |

### 가치관 분석

- **사교성** - 친구 수와 소셜 월드 방문 기반
- **창의성** - 아바타 커스터마이징과 월드 제작
- **리더십** - 커뮤니티 조직, 이벤트
- **탐험** - 월드 다양성과 발견
- **테크니컬 게이밍** - VR 하드웨어와 기술 토론

### 관심사

- 선호 월드 장르
- 가장 많이 방문한 월드
- 아바타 선호도
- 소셜 커넥션

## 설정 옵션

| 옵션 | 타입 | 기본값 | 설명 |
|--------|------|----------|-------------|
| `authToken` | string | required | VRChat API 인증 토큰 |
| `apiKey` | string | undefined | 선택적 API 키 |
| `limit` | number | 100 | 가져올 최대 활동 수 |
| `includeWorlds` | boolean | true | 월드 방문 히스토리 포함 |
| `includeFriends` | boolean | false | 친구 활동 포함 |
| `includeChat` | boolean | false | 채팅 히스토리 포함 |
| `startDate` | Date | undefined | 이 날짜 이후의 활동 필터 |
| `endDate` | Date | undefined | 이 날짜까지의 활동 필터 |

## 예제

### 월드 선호도 분석

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  limit: 50
})

// Get favorite genres
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// Output: ['social', 'avatar', 'game']
```

### 소셜 대 솔로 게이밍 이해

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeChat: true
})

// 1.0 = fully social, 0.0 = fully solo
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## 레이트 리밋

- **분당 100회 요청**
- 레이트 리밋 시 지수 백오프를 사용한 자동 재시도

## 라이선스

BUSL 1.1
