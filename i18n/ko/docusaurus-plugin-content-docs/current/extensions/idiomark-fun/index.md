---
title: Idiomark-Fun
sidebar_label: Idiomark-Fun
description: GitHub와 Twitter를 위한 바이럴 성격 민팅 도구
---

# Idiomark-Fun

Idiomark-Fun은 공개 GitHub와 Twitter 데이터를 기반으로 성격 프로필을 생성하는 가볍고 상태 없는(stateless) 웹 애플리케이션입니다. Idiomark 생태계로의 **바이럴 진입로**로 설계되었습니다.

:::info Design vs Usage

- **설계 문서:** [Idiomark-Fun 화이트페이퍼](/whitepaper/idiomark-fun-v0)에서 아키텍처와 설계 결정을 설명합니다
- **거버넌스:** [PEP-0](/whitepaper/peps/pep-0000)은 최초 제안입니다
- **이 가이드:** Idiomark-Fun 사용 방법

:::

## 빠른 시작

### 웹 인터페이스

[fun.idiomark.org](https://fun.idiomark.org)에 접속하세요 (또는 로컬에서 `http://localhost:3000/playground/idiomark-fun`):

1. 소스 선택: **GitHub** 또는 **Twitter**
2. 사용자명/핸들 입력
3. **Mint Profile** 클릭
4. 선호하는 형식으로 다운로드

### API

**엔드포인트:** `POST /api/mint`

```bash
curl -X POST https://fun.idiomark.org/api/mint \
  -H "Content-Type: application/json" \
  -d '{
    "source": "github",
    "query": "torvalds",
    "options": {
      "limit": 100
    }
  }'
```

**응답:**

```json
{
  "success": true,
  "data": {
    "personality": { /* Idiomark personality object */ },
    "metadata": {
      "samples_analyzed": 150,
      "sources": ["github"],
      "generated_at": "2026-02-14T12:00:00Z",
      "confidence": 0.85
    },
    "fun": {
      "roast": "Your commits have more exclamation points than a teenager's texts!!!",
      "facts": [
        "Uses 🔥 52 times. It's fine. Everything's fine.",
        "Commits 40% more on Fridays (TGIF?)"
      ],
      "spiciness": 72
    },
    "exports": {
      "tavern_card": { /* Silly Tavern V2 card */ },
      "idiomark_file": { /* Standard Idiomark file */ },
      "system_prompt": "You are an AI coding assistant...",
      "markdown": "# Personality Profile..."
    }
  }
}
```

## 내보내기 형식

### 1. Silly Tavern 카드

`extensions.idiomark`에 Idiomark 데이터를 담아 V2/V3 사양을 완전히 준수합니다:

```json
{
  "spec": "chara_card_v2",
  "spec_version": "2.0",
  "data": {
    "name": "username",
    "description": "Uses 🔥 way too much • Idiomark profile",
    "extensions": {
      "idiomark": {
        "idiomark": "1.0.0",
        "personality": { /* Full Idiomark object */ }
      }
    }
  }
}
```

### 2. 시스템 프롬프트

Cursor, VS Code 또는 어떤 LLM 인터페이스에든 바로 붙여넣을 수 있습니다:

```
You are an AI coding assistant with the following personality profile:

VOICE & TONE
- Primary tone: casual
- Formality: 0.2/1.0
- Humor: 0.6/1.0

COMMUNICATION PATTERNS
- Sentence length: 8 words (avg)
- Emoji usage: high

When generating code:
1. Match tone and personality
2. Use similar sentence structures
3. Reflect values and communication style
```

### 3. Idiomark 파일

미래의 도구를 위한 표준 Idiomark 1.0.0 형식입니다:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    "voice": { /* ... */ },
    "domains": [ /* ... */ ],
    "values": [ /* ... */ ]
  },
  "metadata": {
    "source": "github",
    "generated_at": "2026-02-14T12:00:00Z"
  }
}
```

### 4. Markdown

이모지 스타일 섹션이 있는 GitHub README 호환 요약입니다.

## Fun 레이어

Fun 레이어는 다음을 통해 참여를 유도합니다:

### Roast

성격 특성에서 파생된 패턴 기반의 장난스러운 놀림입니다:

| 특성 | Roast 패턴 |
|-------|---------------|
| 낮은 격식 (`<0.3`) | 캐주얼/짧은 농담 |
| 높은 격식 (`>0.7`) | 격식 있는/디딘 농담 |
| 높은 이모지 사용량 | "Is this a commit or a rave?" |
| 높은 비꼬음 (`>0.7`) | "Your commits have negative sincerity" |

### 재미있는 사실

통계적 이상 감지입니다:

- **금요일 집착**: "Commits 40% more on Fridays (TGIF?)"
- **이모지 중독**: "Uses 🔥 52 times. It's fine."
- **폴리글랫 자격**: "Fluent in 9 languages. Jack of all trades?"

### Spiciness 미터

성격 특성 기반의 0-100 척도입니다:

```
score = 50  // Base
+20 if casual    -10 if formal
+15 if humorous  +25 if sarcastic
+20 if emoji-heavy
```

## 프라이버시

**저희는 저장하지 않습니다:**
- ❌ 생성된 성격 프로필
- ❌ 사용자 쿼리 (어떤 사용자명이 검색되었는지)
- ❌ 속도 제한 창을 넘어서는 IP 주소

**저희는 저장합니다:**
- ✅ 속도 제한 카운터 (임시, 5분 TTL)
- ✅ 공유 URL 페이로드 (암호화, 24시간 만료)

## 속도 제한

- IP당 분당 10회 요청
- 속도 제한 오류에는 `retry_after` 초가 포함됩니다

## 로컬 개발

```bash
# Terminal 1: Web app
cd web && pnpm dev

# Terminal 2: Idiomark-Fun API (if not using main API)
cd packages/fun-api && pnpm dev
```

**포트:**
- Web: `3000`
- Idiomark-Fun API: `3002`

## 관련 자료

- [Idiomark-Fun 화이트페이퍼](/whitepaper/idiomark-fun-v0) - 아키텍처와 설계
- [PEP-0](/whitepaper/peps/pep-0000) - 최초 제안
- [Silly Tavern](https://docs.sillytavern.app/) - 캐릭터 카드 형식
