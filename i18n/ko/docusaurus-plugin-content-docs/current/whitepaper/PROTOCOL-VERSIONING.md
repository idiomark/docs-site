---
title: 프로토콜 버저닝 가이드
sidebar_label: 버저닝 가이드
description: Idiomark가 프로토콜 버전과 확장을 관리하는 방법
---

# 프로토콜 버저닝 가이드

이 문서는 Idiomark가 명확성, 안정성, 확장성을 보장하기 위해 버전, 확장, 문서를 관리하는 방법을 설명합니다.

## 개요

Idiomark는 IETF RFC, Python PEP, Ethereum EIP 같은 업계 표준에서 영감을 받은 **듀얼 트랙 버저닝 모델**을 따릅니다:

1. **핵심 프로토콜 버전** - 기반이 되는 Idiomark 명세 (시맨틱 버저닝)
2. **Idiomark Enhancement Proposals (PEPs)** - 핵심 프로토콜의 확장 및 변형

## 핵심 프로토콜 버저닝

### 시맨틱 버저닝

핵심 Idiomark는 [시맨틱 버저닝 2.0.0](https://semver.org/)을 사용합니다:

```
MAJOR.MINOR.PATCH
```

- **MAJOR** (v1.0 → v2.0): 핵심 명세에 대한 breaking change
- **MINOR** (v1.0 → v1.1): 하위 호환 기능 추가
- **PATCH** (v1.0.0 → v1.0.1): 하위 호환 버그 수정

### 버전 수명 주기

각 메이저/마이너 버전은 다음 수명 주기를 따릅니다:

```
Draft → Review → Stable → Superseded → Deprecated
```

| 상태           | 설명                               | 지원 수준           |
| -------------- | ---------------------------------- | ------------------- |
| **Draft**      | 활발한 개발 중                     | 실험용에 한함       |
| **Review**     | 기능 완성, 피드백 대기             | 베타 테스트         |
| **Stable**     | 프로덕션 준비 완료, 권장           | 전체 지원           |
| **Superseded** | 더 새로운 버전으로 대체됨          | 유지보수에 한함     |
| **Deprecated** | 서비스 종료(EOL) 발표됨            | 보안 수정에 한함    |

### 현재 버전

| 버전     | 상태       | 릴리스     | EOL 날짜   |
| -------- | ---------- | ---------- | ---------- |
| **v2.0** | Draft      | TBD        | -          |
| **v1.0** | Stable     | 2025-01-15 | TBD        |
| **v0.0** | Superseded | 2024-06-01 | 2026-06-01 |

## Idiomark Enhancement Proposals (PEPs)

### PEP란 무엇인가?

**PEP**는 다음과 같은 설계 문서입니다:

- 특정 사용 사례를 위해 핵심 Idiomark 프로토콜을 확장합니다
- 핵심 명세와의 하위 호환성을 유지합니다
- 요구하는 핵심 프로토콜 버전을 선언합니다
- 자체적인 독립 버전과 수명 주기를 갖습니다

### PEP 번호 매기기

PEP는 0부터 순차적으로 번호가 매겨집니다:

- **PEP-0**: Idiomark-Fun (바이럴/실험적)
- **PEP-1**: IdiomarkD (개발자 확장)
- **PEP-2**: IdiomarkH (헬스케어 확장) [Draft]
- **PEP-3**: IdiomarkA (애널리틱스 확장) [Draft]

### PEP 구조

각 PEP는 이 템플릿을 따릅니다:

```markdown
---
pep: <number>
title: <descriptive title>
status: Draft | Review | Final | Active | Withdrawn | Rejected
type: Standards Track | Informational | Process
created: <YYYY-MM-DD>
requires: Idiomark v<X.Y>+
replaces: <PEP number(s)> (optional)
superseded-by: <PEP number(s)> (optional)
---

# Abstract

Brief (200-word) summary of the proposal.

# Motivation

Why does this extension exist? What problem does it solve?

# Specification

Technical details of the extension.

# Rationale

Design decisions and alternatives considered.

# Backwards Compatibility

How does this interact with the core protocol?

# Reference Implementation

Link to working code demonstrating the extension.

# Security Considerations

Potential security implications.

# Copyright

License information.
```

### PEP 상태 워크플로

```
Draft → Review → Final → Active
  ↓       ↓
Withdrawn  Rejected
```

| 상태          | 설명                                                 |
| ------------- | ---------------------------------------------------- |
| **Draft**     | 진행 중인 작업, 검토 준비 미완                        |
| **Review**    | 완성된 제안, 커뮤니티 피드백 대기                     |
| **Final**     | 수용되어 확정된 명세                                  |
| **Active**    | Final + 활발히 유지되는 참조 구현                     |
| **Withdrawn** | 저자가 제안을 철회함                                  |
| **Rejected**  | 커뮤니티가 제안을 거부함                              |

### PEP 유형

| 유형                | 목적                        | 예제                 |
| ------------------- | --------------------------- | -------------------- |
| **Standards Track** | 새로운 기능/확장            | IdiomarkD, IdiomarkH |
| **Informational**   | 설계 패턴, 가이드라인       | 베스트 프랙티스 가이드 |
| **Process**         | Idiomark 거버넌스의 변경    | PEP 프로세스 자체    |

## 버전 관리 전략

### 핵심 프로토콜의 경우

**저장소 구조:**

```
docs/whitepaper/
├── v0/                 # Genesis version (historical)
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
├── v1/                 # Current stable version
│   ├── index.md
│   ├── specification.md
│   ├── architecture.md
│   └── examples.md
└── v2/                 # Future vision
    ├── index.md
    ├── specification.md
    ├── architecture.md
    └── examples.md
```

**불변성 규칙:**

- 버전이 **Stable**로 표시되면 그 명세 파일은 **불변**입니다
- 버그 수정은 원본 명세가 아닌 정오표(errata) 문서로 들어갑니다
- breaking change는 새로운 메이저 버전이 필요합니다

### PEP의 경우

**저장소 구조:**

```
docs/whitepaper/peps/
├── pep-0000.md         # PEP-0: Idiomark-Fun
├── pep-0001.md         # PEP-1: IdiomarkD
├── pep-0002.md         # PEP-2: IdiomarkH (Draft)
├── pep-0003.md         # PEP-3: IdiomarkA (Draft)
└── template.md         # PEP template for new proposals
```

**버저닝:**

- 각 PEP는 자체 버전을 갖습니다 (예: IdiomarkD v1.2)
- PEP는 핵심 프로토콜 버전과의 호환성을 선언합니다
- 예: `requires: Idiomark v1.0+`는 "v1.0 이상과 함께 동작"을 의미합니다

## 문서 내비게이션

### Docusaurus 메뉴 구조

```
📜 Idiomark Whitepaper
├── 📘 Core Protocol
│   ├── v0.0 (Genesis)
│   ├── v1.0 (Current) ⭐
│   └── v2.0 (Vision)
│
└── 🧩 Extensions (PEPs)
    ├── PEP-0: Idiomark-Fun (Viral)
    ├── PEP-1: IdiomarkD (Development)
    ├── PEP-2: IdiomarkH (Healthcare) [Draft]
    └── PEP-3: IdiomarkA (Analytics) [Draft]
```

### URL 구조

```
/docs/whitepaper/v1/                    # Core protocol v1.0
/docs/whitepaper/v2/                    # Core protocol v2.0
/docs/whitepaper/peps/pep-0000          # PEP-0: Idiomark-Fun
/docs/whitepaper/peps/pep-0001          # PEP-1: IdiomarkD
```

## 새로운 확장 제안 방법 {#how-to-propose-a-new-extension}

### 1. 기존 PEP 확인

새로운 PEP를 만들기 전에 중복을 피하기 위해 기존 제안을 검토하세요.

### 2. PEP 초안 작성

[PEP 템플릿](./peps/template.md)을 사용해 제안의 구조를 잡으세요.

### 3. 검토 제출

PEP 초안을 `docs/whitepaper/peps/`에 담아 풀 리퀘스트를 열어주세요.

### 4. 커뮤니티 피드백

피드백에 참여하고 제안을 반복 개선하세요.

### 5. 최종 승인

합의가 이루어지면 PEP는 **Final** 상태로 이동합니다.

## 실제 사례

### Ethereum의 접근

- **Yellow Paper**: 핵심 프로토콜 명세
- **EIP**: 확장과 개선
  - EIP-20: 토큰 표준
  - EIP-721: NFT 표준
  - EIP-1559: 수수료 시장

### Python의 접근

- **언어 명세**: 핵심 Python
- **PEP**: 개선 제안
  - PEP-8: 스타일 가이드
  - PEP-484: 타입 힌트
  - PEP-3156: Async/Await

### HTTP/IETF의 접근

- **핵심 RFC**: HTTP/1.1 (RFC 2616), HTTP/2 (RFC 7540)
- **확장 RFC**: WebSockets (RFC 6455), CORS (RFC 6454)

## 이 모델의 이점

✅ **하나의 정본(canonical) 백서** - "어느 Idiomark 백서인지"에 대한 혼란이 없습니다
✅ **명확한 확장 메커니즘** - 변형과 사용 사례를 위한 PEP
✅ **전문적인 버전 관리** - 안정성을 위한 시맨틱 버저닝
✅ **확장성** - 핵심 문서를 어지럽히지 않고 새로운 확장을 쉽게 추가
✅ **업계 부합** - 검증된 주요 프로토콜의 패턴을 따름

## FAQ

### Q: IdiomarkD는 별도의 프로토콜인가요?

**A:** 아닙니다. IdiomarkD는 핵심 Idiomark 프로토콜의 **확장**(PEP-1)입니다. Idiomark v1.0과 완전히 호환되는 상태에서 개발 특화 기능을 추가합니다.

### Q: Idiomark v1.0과 IdiomarkD를 함께 사용할 수 있나요?

**A:** 네! IdiomarkD는 Idiomark v1.0+를 요구하며 이를 확장합니다. 핵심 Idiomark 기능과 IdiomarkD 기능을 함께 사용할 수 있습니다.

### Q: Idiomark v2.0이 릴리스되면 어떻게 되나요?

**A:** Idiomark v1.0은 **Superseded** 상태로 이동하지만 계속 지원됩니다. 확장(PEP)은 갱신되면서 v2.0과의 호환성을 선언하게 됩니다.

### Q: 어떤 버전을 사용해야 하는지 어떻게 알 수 있나요?

**A:** 핵심 프로토콜의 최신 **Stable** 버전(현재 v1.0)을 사용하세요. 확장의 경우 사용 사례에 맞는 PEP를 선택하세요.

### Q: 나만의 PEP를 만들 수 있나요?

**A:** 물론입니다! [PEP 제안 프로세스](#how-to-propose-a-new-extension)를 따라 확장을 커뮤니티 검토에 제출하세요.

## 관련 문서

- [핵심 프로토콜 명세](./v1/specification.md)
- [PEP 템플릿](./peps/template.md)
- [기여 가이드](../contributing.md)
- [로드맵](../roadmap.md)

---

**최종 업데이트:** 2026-02-14  
**상태:** 살아있는 문서(Living Document)  
**관리자:** Idiomark Core Team
