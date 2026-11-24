---
title: Idiomark Enhancement Proposals (PEPs)
sidebar_label: PEPs 개요
description: 핵심 Idiomark의 확장 및 변형
---

# Idiomark Enhancement Proposals (PEPs)

Idiomark Enhancement Proposals (PEPs)는 특정 사용 사례, 도메인, 커뮤니티를 위해 핵심 Idiomark를 확장하는 설계 문서입니다. 각 PEP는 특화된 기능을 추가하는 동시에 핵심 명세와의 하위 호환성을 유지합니다.

## PEP란 무엇인가?

**PEP**는:

- ✅ 핵심 Idiomark의 **확장**입니다
- ✅ Idiomark v1.0+와 **하위 호환**입니다
- ✅ 핵심 명세와 **독립적으로 버저닝**됩니다
- ✅ **커뮤니티 주도**이며 제안을 환영합니다

PEP는 다음이 **아닙니다**:

- ❌ 핵심 프로토콜의 대체물
- ❌ Idiomark에 대한 breaking change
- ❌ 독점적이거나 폐쇄적인 명세

## 활성 PEP {#active-peps}

### Standards Track

이 PEP들은 프로토콜에 대한 새로운 기능과 확장을 정의합니다:

| PEP                 | 제목        | 상태   | 설명                                                          |
| ------------------- | ----------- | ------ | ------------------------------------------------------------- |
| [PEP-0](/whitepaper/peps/pep-0000) | **Idiomark-Fun** | Final  | GitHub/Twitter용 바이럴 성격 발행 도구                        |
| [PEP-1](/whitepaper/peps/pep-0001) | **IdiomarkD**    | Active | 개발자 확장 (코딩 스타일, 워크플로, 도구)                     |
| [PEP-2](/whitepaper/peps/pep-0002) | **IdiomarkH**    | Draft  | 헬스케어 확장 (환자 커뮤니케이션, 건강 정보 이해력)          |
| [PEP-3](/whitepaper/peps/pep-0003) | **IdiomarkA**    | Draft  | 애널리틱스 확장 (시간 추적, 비교 지표)                        |

### Informational

이 PEP들은 가이드라인과 베스트 프랙티스를 제공합니다:

| PEP | 제목           | 상태 | 설명                                  |
| --- | -------------- | ---- | ------------------------------------- |
| TBD | 베스트 프랙티스 | -    | Idiomark 구현을 위한 가이드라인       |
| TBD | 보안 가이드    | -    | Idiomark 도구의 보안 고려사항         |

## PEP 상태 정의

| 상태          | 의미                                                 |
| ------------- | ---------------------------------------------------- |
| **Draft**     | 진행 중인 작업, 프로덕션 준비 미완                    |
| **Review**    | 완성된 제안, 커뮤니티 피드백 대기                     |
| **Final**     | 수용되어 확정된 명세                                  |
| **Active**    | Final + 활발히 유지되는 참조 구현                     |
| **Withdrawn** | 저자가 제안을 철회함                                  |
| **Rejected**  | 커뮤니티가 제안을 거부함                              |

## PEP 사용 방법

### 사용자를 위해

**사용 사례에 맞는 PEP를 선택하세요:**

- 🎮 **바이럴 도구를 만드나요?** → PEP-0 (Idiomark-Fun) 사용
- 💻 **개발자 중심 앱인가요?** → PEP-1 (IdiomarkD) 사용
- 🏥 **헬스케어 애플리케이션인가요?** → PEP-2 (IdiomarkH) 사용 [Draft]
- 📊 **애널리틱스 플랫폼인가요?** → PEP-3 (IdiomarkA) 사용 [Draft]

**PEP는 모듈형입니다** - 하나의 프로파일에 여러 PEP를 조합할 수 있습니다:

```json
{
  "idiomark": "1.0.0",
  "personality": {
    /* core Idiomark fields */
  },
  "extensions": {
    "idiomarkd": {
      /* development traits */
    },
    "idiomarka": {
      /* analytics metadata */
    }
  }
}
```

### 개발자를 위해

**PEP 지원 구현:**

1. **핵심 Idiomark부터 시작** - 먼저 Idiomark v1.0을 구현합니다
2. **PEP 확장 추가** - `extensions.<pep-name>` 필드를 파싱합니다
3. **정상적인 저하(graceful degradation)** - 알 수 없는 PEP는 무시합니다
4. **스키마 검증** - PEP 전용 검증기를 사용합니다

**예제:**

```typescript
import { validateIdiomark } from "@idiomark/validator";
import { validateIdiomarkD } from "@idiomark/idiomarkd";

const profile = JSON.parse(idiomarkFile);

// Validate core Idiomark
if (!validateIdiomark(profile)) {
  throw new Error("Invalid Idiomark profile");
}

// Validate IdiomarkD extension (if present)
if (profile.extensions?.idiomarkd) {
  if (!validateIdiomarkD(profile.extensions.idiomarkd)) {
    console.warn("Invalid IdiomarkD extension, ignoring");
    delete profile.extensions.idiomarkd;
  }
}
```

## 새로운 PEP 제안하기

Idiomark 확장에 대한 아이디어가 있나요? 제안 방법은 다음과 같습니다:

### 1. 기존 PEP 확인

중복을 피하기 위해 [활성 PEP](#active-peps)를 검토하세요.

### 2. 템플릿 사용

[PEP 템플릿](https://github.com/idiomark/idiomarkengine/blob/main/docs-site/docs/whitepaper/peps/template.md)으로 시작해 제안의 구조를 잡으세요.

### 3. PEP 초안 작성

다음을 포함합니다:

- **초록** - 어떤 문제를 해결하나요?
- **명세** - 기술 세부사항과 스키마
- **근거** - 왜 이 접근 방식인가요?
- **하위 호환성** - 핵심 Idiomark와 어떻게 상호작용하나요?
- **참조 구현** - 확장을 시연하는 동작하는 코드

### 4. 검토 제출

PEP 초안을 담아 [Idiomark 저장소](https://github.com/idiomark/idiomarkengine)에 풀 리퀘스트를 열어주세요.

### 5. 커뮤니티 피드백

피드백에 참여하고, 제안을 반복 개선하며, 우려 사항에 답하세요.

### 6. 최종 승인

합의가 이루어지면 PEP는 **Final** 상태로 이동합니다.

## PEP 거버넌스

### 누가 PEP를 제안할 수 있나요?

**누구나!** PEP는 커뮤니티 주도입니다. 핵심 프로토콜이 다루지 않는 사용 사례가 있다면 확장을 제안하세요.

### 누가 PEP를 승인하나요?

**Idiomark Core Team**이 커뮤니티의 의견을 받아 제안을 검토합니다. 승인 기준:

- ✅ 실제 문제를 해결함
- ✅ 하위 호환성을 유지함
- ✅ 참조 구현이 있음 (또는 명확한 구현 경로가 있음)
- ✅ 기존 PEP를 복제하지 않음
- ✅ Idiomark 설계 원칙을 따름

### PEP가 거부될 수 있나요?

네. 일반적인 거부 사유:

- ❌ 하위 호환성을 깨뜨림
- ❌ 지나치게 좁고/구체적임 (PEP가 아니라 도구로 더 적합)
- ❌ 기존 기능을 복제함
- ❌ 커뮤니티 지원 부족
- ❌ 보안/프라이버시 우려

## PEP의 설계 원칙

모든 PEP는 다음 원칙을 따라야 합니다:

### 1. 하위 호환

PEP는 기존 Idiomark 구현을 깨뜨려서는 **안 됩니다**. PEP를 지원하지 않는 도구는 다음을 할 수 있어야 합니다:

- 핵심 Idiomark 필드를 파싱
- PEP 확장을 무시하고 정상 동작
- PEP 데이터 없이 기능 수행

### 2. 네임스페이스화

PEP는 고유한 네임스페이스로 `extensions` 필드 안에 존재합니다:

```json
{
  "extensions": {
    "idiomarkd": {
      /* PEP-1 data */
    },
    "idiomarkh": {
      /* PEP-2 data */
    }
  }
}
```

### 3. 독립적 버저닝

각 PEP는 핵심 Idiomark와 독립적인 자체 버전을 갖습니다:

```json
{
  "idiomark": "1.0.0",
  "extensions": {
    "idiomarkd": {
      "version": "1.2.0" // ← PEP-specific version
    }
  }
}
```

### 4. 요구사항 선언

PEP는 요구하는 핵심 Idiomark 버전을 선언해야 합니다:

```yaml
---
pep: 1
requires: Idiomark v1.0+
---
```

### 5. 프라이버시 존중

PEP는 다음을 해야 합니다:

- 민감한 데이터 수집 최소화
- 옵트인/옵트아웃 지원
- 데이터 이동성 활성화
- 프라이버시 영향 문서화

## 자주 묻는 질문

### Q: 여러 PEP를 함께 사용할 수 있나요?

**A:** 네! PEP는 조합 가능하도록 설계되었습니다. 하나의 프로파일에 여러 확장을 포함할 수 있습니다.

### Q: 두 PEP가 충돌하면 어떻게 되나요?

**A:** PEP는 충돌을 피하도록 설계되어야 합니다. 충돌이 발생하면 PEP 거버넌스 프로세스가 이를 해결합니다.

### Q: 회사를 위한 사설 PEP를 만들 수 있나요?

**A:** 네, 하지만 "공식" PEP는 되지 않습니다. 자체 네임스페이스(예: `extensions.acme-corp`)로 `extensions` 필드를 사용할 수 있습니다.

### Q: 어떤 도구가 어떤 PEP를 지원하는지 어떻게 알 수 있나요?

**A:** 도구는 PEP 지원 여부를 문서화해야 합니다. 다음과 같은 배지를 찾아보세요:

- ✅ Idiomark v1.0 지원
- ✅ PEP-1 (IdiomarkD) 지원
- ⚠️ PEP-3 (IdiomarkA) 부분 지원

### Q: PEP가 핵심 프로토콜의 일부가 될 수 있나요?

**A:** 네! PEP가 광범위하게 채택되면 향후 메이저 버전(예: Idiomark v2.0)에서 핵심 명세로 승격될 수 있습니다.

## 관련 문서

- [핵심 프로토콜 명세](/whitepaper/v1/specification) - 기본 Idiomark 명세
- [기여 가이드](/contributing) - Idiomark에 기여하는 방법

## 참여하기

- 💬 **PEP 토론** - [Idiomark Discord](https://discord.gg/idiomark) 참여
- 📝 **PEP 제안** - 제안과 함께 PR 열기
- 🐛 **이슈 보고** - 기존 PEP의 버그 제기
- ⭐ **GitHub 스타** - 지지 표현

---

**최종 업데이트:** 2026-02-14  
**관리자:** Idiomark Core Team
