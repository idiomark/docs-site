---
title: Idiomark | AI를 위한 성격 특성화
description: AI 생성을 위한 인간 성격 특성을 포착, 저장, 사용하기 위한 표준화된 형식입니다. 일관되고 휴대 가능한 AI 성격을 만드세요.
keywords: [idiomark, personality, ai, protocol, characterization, ai personality, digital twin, portable personality]
sidebar_position: 1
slug: /intro
---

# Idiomark — AI를 위한 성격 특성화

<div style={{display: 'flex', gap: '0.5rem', marginBottom: '1rem'}}>
  <span style={{
    background: 'rgba(201, 168, 108, 0.15)',
    color: '#C9A86C',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  }}>v1.0 Stable</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>MIT License</span>
  <span style={{
    background: 'rgba(201, 168, 108, 0.08)',
    color: '#D4A574',
    padding: '0.25rem 0.75rem',
    borderRadius: '4px',
    fontSize: '0.75rem',
    fontWeight: '500'
  }}>TypeScript</span>
</div>

**AI 성격을 위한 그 동안 없던 표준.** 어떤 플랫폼에서든 나의 목소리를 추출하고, 단 하나의 `.idiomark` 파일을 생성하고, 어떤 AI 시스템에서든 사용하세요.

---

## Idiomark란 무엇인가요?

**Idiomark**는 다음을 기술하는 JSON 기반 파일 형식입니다:

- 🗣️ **목소리 & 톤** - 소통하는 방식
- 📝 **글쓰기 패턴** - 문장 구조, 이모지 사용, 구두점
- 🧠 **도메인 지식** - 전문 분야와 기술적 깊이
- 💭 **가치관 & 신념** - 무엇을 중시하는지
- 🧠 **인지 스타일** - 생각하고 문제를 해결하는 방식
- 🎭 **커뮤니케이션 스타일** - 사회적 역학과 상호작용 패턴
- 🌊 **Big Five 특성** - 개방성, 성실성, 외향성, 우호성, 신경성

### 왜 Idiomark인가?

AI 모델은 기본적으로 획일적인 응답을 생성합니다. Idiomark 파일은 AI에게 다음을 갖춘 **내구성 있고 휴대 가능한 성격 프로필**을 제공합니다:

- ✅ 일관되고 알아볼 수 있는 응답 생성
- ✅ 미묘한 성격 뉘앙스 포착 (완곡 표현, 절대적 언어, 사회적 역학)
- ✅ 서로 다른 AI 시스템 간의 성격 이식성 확보
- ✅ 호환성을 깨지 않고 버전 관리와 실험 가능

---

## 빠른 시작

:::tip 처음 오셨나요?
[빠른 시작 가이드](quickstart.md)로 5분 안에 첫 성격 프로필을 만들어 보세요 - 사전 경험이 필요 없습니다!
:::

### 설치

```bash
# Install CLI
npm install -g @idiomark/cli

# Or use with a project
npm install @idiomark/core
```

### 기본 사용법

```bash
# 1. Extract a personality from text
idiomark extract --twitter --github -o my-personality.idiomark.json

# 2. View the personality profile
idiomark info my-personality.idiomark.json

# 3. Chat with the personality
idiomark chat my-personality.idiomark.json

# 4. Start an inference server
idiomark serve my-personality.idiomark.json -p 3000
```

---

## 문서

| 문서                      | 설명                          |
| ----------------------------- | ------------------------------------ |
| [빠른 시작](quickstart.md)  | 5분 만에 시작하기      |
| [명세](spec.md)      | Idiomark 파일 형식 전체 명세   |
| [CLI 레퍼런스](cli.md)       | 커맨드라인 인터페이스 문서 |
| [SDK 가이드](sdk.md)           | 프로그래밍 방식 사용                   |
| [어댑터](adapters/index.md) | 커스텀 플랫폼 어댑터 만들기    |

---

## Idiomark 파일 구조

```json
{
  "idiomark": "1.0.0",
  "id": "idiomark_abc123",
  "created": "2025-01-15T00:00:00Z",
  "updated": "2025-01-15T00:00:00Z",
  "metadata": {
    "entity": {
      "name": "Optional Name",
      "type": "human",
      "sources": ["twitter", "github"]
    },
    "extraction": {
      "date": "2025-01-15T00:00:00Z",
      "sample_size": 2500,
      "timeframe": {
        "from": "2024-10-15T00:00:00Z",
        "to": "2025-01-15T00:00:00Z"
      }
    }
  },
  "personality": {
    "voice": { ... },
    "patterns": { ... },
    "domains": [ ... ],
    "values": [ ... ],
    "knowledge": { ... }
  }
}
```

---

## 버전 전략: V1 코어 + V2 베타

:::info 병렬 개발 모델
Idiomark는 **메타 스타일 병렬 개발**을 따릅니다 - 안정적인 코어와 실험적 기능이 동시에 운영됩니다. 즉, 안정적인 V1 기능에 의존하면서 선택적으로 최신 V2 기능을 탐색할 수 있습니다.
:::

| 버전      | 상태        | 기능                                                                             |
| ------------ | ------------- | ------------------------------------------------------------------------------------ |
| `1.x.x`      | **안정**    | V1 코어 성격 차원 (목소리, 패턴, 도메인, 가치관, 지식)         |
| `2.x.x-beta` | **베타**      | V1 코어 + 실험적 차원 (Big Five, 언어 마커, 인지 패턴) |
| `1.1.x`      | **졸업** | 검증된 V2 기능이 코어로 승격                                                  |

**핵심 원칙:** 절대 호환성을 깨지 않습니다. V2 기능은 **선택적**이며 **하위 호환**입니다.

완전한 실험적 기능 문서는 [V2 사용 가이드](v2-usage.md)를 참고하세요.

---

## 링크

- **npm**: [@idiomark/cli](https://www.npmjs.com/package/@idiomark/cli)
- **GitHub**: [idiomark](https://github.com/idiomark/idiomarkengine)
- **Discord**: [커뮤니티 참여](https://discord.gg/idiomark)

---

<div align="center">

**AI가 당신처럼 들려야 한다고 믿는 사람들이 🤍로 만들었습니다**

</div>
