---
title: Minecraft
sidebar_label: Minecraft
---

# Minecraft 어댑터

Minecraft 서버 로그와 플레이어 상호작용에서 성격 데이터를 추출하는 Idiomark 어댑터입니다.

## 기능

- 🎮 **다양한 로그 형식 지원** - Vanilla, Bukkit, Spigot, Paper, Forge
- 💬 **채팅 분석** - 플레이어 메시지와 커뮤니케이션 패턴 추출
- 🏆 **업적 추적** - 업적과 발전 과제 파싱
- 📊 **플레이어 통계** - 플레이스타일, 활동, 선호도 분석
- 🌍 **월드 추적** - 플레이어가 선호하는 월드와 차원 감지
- 🎯 **전투 분석** - PvP 대 PvE 성향 이해

## 설치

```bash
npm install @idiomark/adapter-minecraft
```

## 사용법

```typescript
import { createMinecraftAdapter, fetchMinecraftLogs } from '@idiomark/adapter-minecraft'

// Basic usage
const adapter = createMinecraftAdapter('./logs/latest.log', {
  username: 'PlayerName',
  serverType: 'vanilla'
})

// Fetch logs
const output = await adapter.getStructuredOutput({
  limit: 1000,
  includeSystemMessages: true,
  playerFilter: 'PlayerName'
})

console.log(output.personalitySignals)
```

### CLI와 함께 사용

```bash
# Extract from server logs
idiomark extract --minecraft --log-path ./logs/latest.log -o personality.json

# With options
idiomark extract --minecraft \
  --log-path ./logs/latest.log \
  --player-filter PlayerName \
  --limit 1000 \
  -o personality.json
```

## 로그 형식 지원

### Vanilla Minecraft

```
[12:34:56] [Server] Steve joined the game
[12:35:01] [Server] <Steve> Hello everyone!
```

### Bukkit/Spigot/Paper

```
[12:34:56] [INFO] Steve logged in
[12:35:01] [INFO] Steve: Hello everyone!
```

### 최신 Log4j 형식 (1.14+)

```
[12:34:56] [Server thread/INFO]: Steve joined the game
[12:35:01] [Server thread/INFO]: <Steve> Hello everyone!
```

## 추출되는 성격 신호

### Voice & 커뮤니케이션
- 자주 쓰는 표현과 은어 사용
- 이모지 사용 패턴
- 평균 메시지 길이
- 명령어 사용 빈도

### 관심사 & 활동
- 선호 아이템 (채팅에서 언급)
- 선호 몹/생물
- 건축 대 채굴 대 PvP 집중도
- 월드와 차원 선호도

### 게이밍 스타일
- 플레이스타일 감지 (빌더, 파이터, 탐험가, 레드스톤러, 소셜)
- 선호하는 플레이 시간대
- 가장 많이 플레이한 월드
- 업적 집중 분야

### 가치관
- **협동** - 다른 사람 돕기, 팀워크
- **리더십** - 플레이어 안내, 서버 명령
- **창의성** - 건축, 디자인
- **탐험** - 새로운 지역 발견
- **PvP 성향** - 전투 대 평화로운 플레이 집중도

## 설정

### 로그 경로

어댑터는 Minecraft 로그 파일에 접근해야 합니다:

- **서버 로그**: `logs/latest.log`
- **플레이어 로그**: `logs/username.log` (사용 가능한 경우)

### 옵션

| 옵션 | 타입 | 기본값 | 설명 |
|--------|------|----------|-------------|
| `logPath` | string | required | 로그 파일 경로 |
| `username` | string | undefined | 특정 플레이어로 필터 |
| `serverType` | string | 'vanilla' | 서버 형식 감지 |
| `limit` | number | 1000 | 파싱할 최대 메시지 수 |
| `includeSystemMessages` | boolean | true | 접속/퇴장/사망 메시지 포함 |
| `playerFilter` | string | undefined | 이 플레이어의 메시지만 포함 |

## 레이트 리밋

API 레이트 리밋 없음 - 로컬 로그 파일만 처리합니다.

## 예제

### 플레이어 행동 분석

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  playerFilter: 'Steve',
  limit: 500
})

// Get playstyle
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// Output: ['builder', 'explorer']

// Get interests
console.log('Interests:', output.personalitySignals.interests)
// Output: { mentionedItems: ['diamond', 'redstone'], ... }
```

### 여러 플레이어 비교

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  includeSystemMessages: false
})

// Get all mentioned players
const players = output.metadata.playersSeen
console.log('Players seen:', players)
```

## 라이선스

BUSL 1.1
