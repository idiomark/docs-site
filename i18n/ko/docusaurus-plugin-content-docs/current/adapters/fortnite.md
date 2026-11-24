---
title: Fortnite
sidebar_label: Fortnite
---

# Fortnite 어댑터

Fortnite 플레이어 통계와 매치 히스토리에서 성격 데이터를 추출하는 Idiomark 어댑터입니다.

## 기능

- 🎯 **플레이어 통계** - K/D 비율, 승률, 플레이한 매치 수
- 🏆 **매치 히스토리** - 순위와 성과가 포함된 최근 매치
- 📊 **플레이스타일 분석** - 공격형, 전략형, 빌더형 등
- 🎮 **모드 선호도** - 솔로, 듀오, 스쿼드 선호
- ⏱️ **시간 패턴** - 플레이 시간대와 플레이량
- 💡 **성격 인사이트** - 팀워크, 끈기, 창의성, 경쟁심

## 설치

```bash
npm install @idiomark/adapter-fortnite
```

## 사용법

```typescript
import {
  createFortniteAdapter,
  fetchFortniteStats,
} from "@idiomark/adapter-fortnite";

// Basic usage
const adapter = createFortniteAdapter(
  process.env.FORTNITE_API_KEY,
  "player_username",
  { platform: "epic" },
);

// Fetch stats
const output = await adapter.getStructuredOutput({
  includeMatches: true,
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
  limit: 100,
});

console.log(output.personalitySignals);
```

### CLI와 함께 사용

```bash
# Extract from Fortnite profile
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  -o personality.json

# With options
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  --platform epic \
  --include-matches \
  -o personality.json
```

## 인증

### API 키

Epic Games는 공개 통계 API를 제공하지 않으므로, Fortnite 어댑터는 서드파티 트래커 API를 사용합니다.

주요 옵션:

- **FortniteTracker API** - [https://fortnitetracker.com/](https://fortnitetracker.com/)
- **FortniteAPI** - [https://fortnite-api.com/](https://fortnite-api.com/)
- **FNTracker** - [https://fntracker.net/](https://fntracker.net/)

1. 선택한 트래커에 API 키 등록
2. 어댑터 생성 시 API 키 사용

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");
```

### 보안 참고

**경고**: Fortnite API 키는 패스워드처럼 취급하세요. 절대 버전 관리에 커밋하지 마세요.

## 추출되는 성격 신호

### 게이밍 스타일 분석

| 스타일          | K/D 범위 | 지표                    |
| -------------- | --------- | ----------------------------- |
| **공격형** | 3.0+      | 높은 킬 수, 낮은 생존 시간 |
| **전략형**  | &lt;1.5   | 높은 순위, 낮은 사망 수    |
| **빌더형**    | 1.5-3.0   | 창의적인 건축 패턴    |
| **균형형**   | 1.5-3.0   | 전투와 건축의 혼합    |

### 가치관 분석

- **경쟁심** - K/D 비율과 승률 기반
- **팀워크** - 듀오/스쿼드 승률 대 솔로
- **전략적 사고** - Top 10 순위 일관성
- **끈기** - 총 플레이 매치 수와 누적 시간
- **창의성** - 감지된 빌드/편집 활동

### 관심사

- 선호 게임 모드 (솔로, 듀오, 스쿼드)
- 무기 선호 (AR, 산탄총, 저격총 등)
- 맵 선호
- 플레이리스트 관심사

## 설정 옵션

| 옵션            | 타입    | 기본값   | 설명                       |
| ----------------- | ------- | --------- | --------------------------------- |
| `apiKey`          | string  | required  | 트래커 서비스의 API 키      |
| `accountName`     | string  | required  | 플레이어 이름 또는 Epic ID        |
| `platform`        | string  | 'epic'    | 'epic', 'psn', 'xbl', 또는 'switch' |
| `trackerUrl`      | string  | undefined | 커스텀 트래커 API URL            |
| `limit`           | number  | 100       | 가져올 최대 매치 수              |
| `includeMatches`  | boolean | false     | 매치 히스토리 포함             |
| `includeSolo`     | boolean | true      | 솔로 모드 통계 포함           |
| `includeDuo`      | boolean | true      | 듀오 모드 통계 포함           |
| `includeSquad`    | boolean | true      | 스쿼드 모드 통계 포함          |
| `includeCreative` | boolean | false     | 크리에이티브 모드 통계 포함       |
| `startDate`       | Date    | undefined | 이 날짜 이후의 매치 필터     |
| `endDate`         | Date    | undefined | 이 날짜까지의 매치 필터    |

## 예제

### 플레이어 성과 분석

```typescript
const adapter = createFortniteAdapter(apiKey, "Ninja");

const output = await adapter.getStructuredOutput({
  includeMatches: true,
  limit: 50,
});

// Get performance metrics
console.log("K/D:", output.metadata.kd);
console.log("Win Rate:", `${(output.metadata.winRate * 100).toFixed(1)}%`);
console.log("Playstyle:", output.personalitySignals.gaming.playstyle);
```

### 솔로 대 팀 플레이 비교

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");

const output = await adapter.getStructuredOutput({
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
});

const teamwork = output.personalitySignals.values.teamwork;
console.log(`Teamwork Score: ${(teamwork * 100).toFixed(0)}%`);
```

## 레이트 리밋

- **분당 60회 요청** (트래커 API에 따라 다름)
- 레이트 리밋 시 지수 백오프를 사용한 자동 재시도

## 참고

- Epic Games는 플레이어 통계에 대한 공개 API를 제공하지 않습니다
- 이 어댑터는 자체 레이트 리밋이 있을 수 있는 서드파티 트래커 API를 사용합니다
- 매치 히스토리 가용성은 트래커 서비스에 따라 다릅니다
- 일부 플랫폼(PSN, XBL)은 데이터 접근이 제한될 수 있습니다

## 라이선스

BUSL 1.1
