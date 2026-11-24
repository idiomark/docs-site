# Idiomark v2.0 아키텍처

**상태**: Vision | **버전**: 2.0.0 | **날짜**: 2026년 2월

---

## 보편 구성 요소 개요

Idiomark v2.0 비전은 무한한 플랫폼 지원을 위한 **보편 패키지**로 현재 아키텍처를 확장합니다:

```
┌─────────────────────────────────────────────────────┐
│                    @idiomark/core (Universal)                 │
│  • Extended extraction, validation, generation   │
│  • V1 Core + V2 Experimental dimensions        │
│  • Universal adapter framework for community      │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/adapters (∞)              │
│  • 60+ stable adapters (current)            │
│  • Community framework for infinite expansion      │
│  • Any platform with API or public content       │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/cli (Universal)            │
│  • Cross-platform extraction                  │
│  • Universal personality capture             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│               @idiomark/web (Universal)           │
│  • Demo and universal results page                 │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│              @idiomark/storage (New)               │
│  • Multi-provider cloud storage                     │
│  • Encrypted Idiomark vault                             │
└─────────────────────────────────────────────────────┘
                          ↓
┌─────────────────────────────────────────────────────┐
│                @idiomark/sync (New)                  │
│  • Real-time synchronization across devices        │
└─────────────────────────────────────────────────────┘
```

---

## 확장 데이터 흐름

```
User → CLI → Universal Adapters → Raw Content → Universal Analyzer → Idiomark File v2.0
```

### 보편 어댑터 카테고리 (비전)

| 카테고리              | 현재    | 비전 (v2.0)                                |
| --------------------- | ------- | ------------------------------------------ |
| **소셜 미디어**       | 12+     | ∞ (모든 플랫폼, 현재 + 미래)               |
| **개발**              | 7+      | ∞ (모든 개발 플랫폼)                       |
| **포럼**              | 6+      | ∞ (모든 포럼과 커뮤니티)                   |
| **채팅과 메시징**     | 5+      | ∞ (모든 커뮤니케이션 플랫폼)               |
| **콘텐츠 플랫폼**     | 12+     | ∞ (모든 콘텐츠 제작 플랫폼)                |
| **전문직**            | 3+      | ∞ (모든 전문 네트워크)                     |
| **게이밍**            | 7+      | ∞ (모든 게이밍 플랫폼)                     |
| **건강과 피트니스**   | 4+      | ∞ (모든 건강 플랫폼)                       |
| **이메일**            | 2+      | ∞ (모든 이메일 제공자)                     |
| **어떤 플랫폼이든**   | —       | 무한 확장을 위한 보편 프레임워크    |

---

## 보편 코어의 책임

| 구성 요소         | V1.0 (현재)                                                 | V2.0 (비전)                                                           |
| ----------------- | ----------------------------------------------------------- | --------------------------------------------------------------------- |
| **@idiomark/core**     | V1 차원 (voice, patterns, domains, values, knowledge)       | V1 + V2 차원 (Big Five, 언어학적 마커, 인지 패턴)                     |
| **@idiomark/adapters** | 60개 플랫폼 어댑터                                          | 보편 프레임워크 + 커뮤니티 주도 무한 어댑터                    |
| **@idiomark/cli**      | V1 추출과 검증                                              | 보편 추출 + v2 차원 분석                                       |
| **@idiomark/web**      | V1 데모 인터페이스                                          | 모든 차원을 지원하는 보편 인터페이스                           |

---

## 커뮤니티 어댑터 프레임워크

v2.0 비전에는 **커뮤니티 주도 어댑터 레지스트리**가 포함됩니다:

```typescript
// Universal Adapter Interface
interface UniversalAdapter {
  register(): Promise<void>;
  fetchContent(user: string): Promise<UniversalContent[]>;
  normalizeContent(raw: any): UniversalNormalizedContent;
}

// Community contributions
interface AdapterRegistry {
  list(): Promise<AdapterMetadata[]>;
  verify(adapter: UniversalAdapter): Promise<boolean>;
  submit(adapter: UniversalAdapter): Promise<void>;
}
```

**→ 어떤 개발자든 어떤 플랫폼을 위한 어댑터를 만들고 제출할 수 있습니다.**

---

## 시스템 한계 (현재 → 비전)

| 영역                       | 현재 (V1.0)            | 비전 (V2.0)                                                         |
| -------------------------- | ---------------------- | ------------------------------------------------------------------- |
| **플랫폼 커버리지**        | 60개 어댑터            | 커뮤니티 프레임워크를 통한 ∞개 어댑터                              |
| **성격 차원**              | V1 핵심 (5개 차원)     | V1 + V2 확장 (Big Five, 언어학적 마커, 인지 패턴)                   |
| **언어 지원**              | 8개 언어               | 보편 (모든 언어)                                             |
| **인증**                   | 수동 API 키            | 보편 OAuth 흐름                                              |
| **저장소**                 | 로컬 파일              | 암호화된 클라우드 저장소 + 동기화                                   |

---

## 커뮤니티 기여 아키텍처

```
┌───────────────────────────────────────────────────┐
│              Community Contributors                │
│  • Adapter developers                          │
│  • Platform maintainers                     │
│  • Test suite contributors                  │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│         Adapter Registry & Verification          │
│  • Automated testing                       │
│  • Schema validation                      │
│  • Quality metrics                          │
└───────────────────────────────────────────────────┘
                          ↓
┌───────────────────────────────────────────────────┐
│            Universal Adapter Repository         │
│  • All verified adapters                    │
│  • Community ratings                        │
│  • Usage statistics                         │
└───────────────────────────────────────────────────┘
```

---

## 데이터 프라이버시 아키텍처

### 프라이버시 원칙 (v2.0)

| 원칙                       | 구현                                          |
| -------------------------- | --------------------------------------------- |
| **사용자 동의**            | 플랫폼별 명시적 옵트인                        |
| **데이터 최소화**          | 필요한 성격 데이터만 수집                     |
| **삭제권**                 | 사용자는 클라우드 저장소에서 Idiomark 파일 삭제 가능 |
| **원본 저장 없음**         | 원본 플랫폼 데이터는 절대 영구 저장하지 않음  |
| **클라이언트 측 암호화**   | 클라우드 업로드 전 AES-256-GCM                |

### 암호화 저장 흐름

```
Local Idiomark File
       ↓
Client-Side Encryption (AES-256-GCM)
       ↓
Encrypted Upload to @idiomark/storage
       ↓
Decryption on Device
       ↓
Universal Usage
```

---

## 차세대 AI 통합

어떤 AI 시스템을 위한 보편 성격 주입:

```typescript
// Works with any AI provider
const providers = ["openai", "anthropic", "google", "meta", "cohere", "xai"];

for (const provider of providers) {
  const response = await provider.generate({
    prompt: userQuery,
    personality: universalIdiomark, // Same Idiomark file works everywhere
    dimensions: ["v1", "v2"], // Include all personality dimensions
    model: "latest",
  });

  console.log(`${provider}:`, response.content);
}
```

---

## 성능 목표 (v2.0 비전)

| 지표                 | V1.0         | V2.0 목표                     |
| -------------------- | ------------ | ----------------------------- |
| **추출 시간**        | `<30s`       | `<60s` (v2 차원 포함 시)      |
| **파일 크기**        | `~50KB`      | `~100KB` (v2 차원 포함 시)    |
| **어댑터 커버리지**  | 60개 플랫폼  | 커뮤니티를 통한 ∞개 플랫폼    |
| **언어 지원**        | 8개 언어     | 보편 (모든 언어)       |

---

**Copyright © 2026 Idiomark Contributors**

**라이선스**: MIT
