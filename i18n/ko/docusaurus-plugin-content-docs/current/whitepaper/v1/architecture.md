# Idiomark v1.0 아키텍처

**현재**: Production | **버전**: 1.0.0 | **상태**: Stable

---

## 시스템 아키텍처 개요

Idiomark v1.0은 성격을 추출, 저장, 주입하기 위해 함께 동작하는 **7개의 핵심 패키지**로 구성됩니다:

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Monorepo)                  │
│  • Extraction, validation, Idiomark format              │
│  • @idiomark/adapters (60 platforms)                 │
│  • @idiomark/analyzers                     │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/cli (Command Line)              │
│  • idiomark extract (multi-platform)                     │
│  • idiomark validate (schema check)                  │
│  • idiomark chat (interactive)                       │
│  • idiomark serve (inference server)                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/sdk (TypeScript SDK)              │
│  • IdiomarkReader, IdiomarkWriter classes                   │
│  • Provider-agnostic interface                  │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Web Application)              │
│  • Demo: idiomark.org                       │
│  • Results viewer                                  │
└─────────────────────────────────────────────────────┘
```

---

## 구성 요소 책임

| 구성 요소 | 책임 |
|-----------|---------------|
| **@idiomark/core** | Idiomark 파일 포맷, 추출 로직, 검증 스키마 |
| **@idiomark/adapters** | 플랫폼 통합 (Twitter, GitHub, Reddit 등) |
| **@idiomark/cli** | 모든 작업을 위한 커맨드라인 인터페이스 |
| **@idiomark/sdk** | 프로그래매틱 접근을 위한 TypeScript SDK |
| **@idiomark/web** | 데모 웹사이트와 결과 뷰어 |

---

## 데이터 흐름

```
User → CLI → Adapter(s) → Raw Content → Analyzer → Idiomark File v1.0
```

### 단계별 흐름

1. **사용자 실행**: `idiomark extract --twitter --github`
2. **CLI가 OAuth 자격 증명으로** 어댑터를 초기화
3. **어댑터가** 최근 콘텐츠(게시물, 댓글, 커밋)를 가져옴
4. **분석기가** NLP + LLM 분석으로 콘텐츠를 처리
5. **성격 차원을 갖춘** Idiomark 파일이 생성됨
6. **사용자 검증**: `idiomark validate personality.idiomark.json`

---

## 패키지 상호작용

```
@idiomark/cli
├── imports → @idiomark/core (extraction, validation)
├── imports → @idiomark/adapters (platform fetching)
└── outputs → Idiomark file (to disk or @idiomark/storage)

@idiomark/sdk
├── imports → @idiomark/core (IdiomarkReader, IdiomarkWriter)
├── imports → @idiomark/adapters (optional direct usage)
└── exports → Easy API for developers
```

---

**Copyright © 2026 Idiomark Contributors**

**라이선스**: MIT
EOFMK'
echo "v1/architecture.md created"
