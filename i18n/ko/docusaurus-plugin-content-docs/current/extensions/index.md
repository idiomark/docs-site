---
title: Idiomark 익스텐션
sidebar_label: 익스텐션 개요
description: 구현된 Idiomark 익스텐션을 위한 사용자 가이드
---

# Idiomark 익스텐션

익스텐션은 특정 사용 사례를 위해 핵심 프로토콜을 확장하는 **구현된** Idiomark 기능입니다. 각 익스텐션은 자체 사용자 가이드, API 참조, 예제를 갖추고 있습니다.

:::info PEP vs Extension

- **PEP** = 익스텐션을 제안한 거버넌스 문서 ([PEP](/whitepaper/peps) 참고)
- **익스텐션** = 실제로 사용하는 구현된 기능 (이 섹션)

:::

## 사용 가능한 익스텐션

| 익스텐션 | PEP | 상태 | 설명 |
|-----------|-----|--------|-------------|
| [**Idiomark-Fun**](/extensions/idiomark-fun) | [PEP-0](/whitepaper/peps/pep-0000) | ✅ Final | GitHub/Twitter용 바이럴 성격 민팅 도구 |
| [**IdiomarkD**](/idiomarkd) | [PEP-1](/whitepaper/peps/pep-0001) | ✅ Active | 코드 샘플 기반 개발자 행동 분석 |
| **IdiomarkH** | [PEP-2](/whitepaper/peps/pep-0002) | 📝 Draft | 헬스케어 익스텐션 (환자 커뮤니케이션) |
| **IdiomarkA** | [PEP-3](/whitepaper/peps/pep-0003) | 📝 Draft | 분석 익스텐션 (시간 추적) |

## 익스텐션 사용하기

익스텐션은 모듈형이며 하나의 Idiomark 프로필에서 조합할 수 있습니다:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* developer behavioral patterns */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### 우아한 성능 저하 (Graceful Degradation)

특정 익스텐션을 지원하지 않는 도구는 다음과 같이 동작해야 합니다:
1. 핵심 Idiomark 필드를 정상적으로 파싱
2. 알 수 없는 익스텐션 필드 무시
3. 익스텐션 데이터 없이도 정상 동작

## 익스텐션 수명 주기

| 단계 | 상태 | 위치 |
|-------|--------|----------|
| 아이디어 | Draft PEP | `whitepaper/peps/pep-XXXX.md` |
| 승인됨 | Final PEP | `whitepaper/peps/pep-XXXX.md` |
| 구현됨 | Active | `extensions/{name}/` 또는 `docs/{name}/` |
| 지원 중단 | Withdrawn | PEP 인덱스에 표시 |

## 익스텐션 만들기

1. **제안** - `whitepaper/peps/`에 PEP 생성
2. **개발** - `packages/`에 익스텐션 구현
3. **문서화** - `extensions/{name}/` 또는 `docs/{name}/`에 사용자 가이드 추가
4. **출시** - 사이드바 업데이트 및 릴리스

## 관련 자료

- [PEP 개요](/whitepaper/peps) - 거버넌스 및 사양
- [서비스 카탈로그](/service-catalog) - 서비스 실행
- [API 참조](/api-reference) - 핵심 API 문서
