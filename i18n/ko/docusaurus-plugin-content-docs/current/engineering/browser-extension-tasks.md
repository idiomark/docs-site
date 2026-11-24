# Idiomark 브라우저 확장 - 남은 작업

## ✅ 완료 (로컬 전용)
- [x] 플랫폼 감지 (ChatGPT, Claude, Perplexity)
- [x] 로컬 프로필 저장 (chrome.storage.local)
- [x] 성격 프롬프트 빌딩
- [x] 콘텐츠 스크립트를 통한 프로필 주입
- [x] 시각적 표시기 (활성 프로필 배지)
- [x] 샘플 프로필 포함
- [x] SPA 내비게이션 처리

## 🚧 누락된 구성 요소

### 높은 우선순위

#### 1. Idiomark 클라우드 API 백엔드
**상태:** 외부 API 배포에 막힘
**파일:** 없음 (신규 서비스)
**공수:** 2-3일

**필요한 엔드포인트:**
```
POST   /api/v1/auth/oauth          - OAuth token exchange
GET    /api/v1/profiles           - List user profiles
POST   /api/v1/profiles           - Upload profile
PUT    /api/v1/profiles/:id        - Update profile
DELETE /api/v1/profiles/:id     - Delete profile
POST   /api/v1/profiles/:id/share  - Generate share token
GET    /api/v1/profiles/import/:token - Import shared profile
```

**기술 스택:** Fastify/Express + PostgreSQL + Redis

---

#### 2. 실제 암호화 (Libsodium)
**상태:** 템플릿에 불과
**파일:** `packages/browser-extension/src/services/cloud-api.ts`
**공수:** 1일

**현재:**
```typescript
private encryptProfile(profile: IdiomarkProfile): string {
  // TODO: Implement proper encryption using Libsodium
  return btoa(JSON.stringify(profile))  // ❌ Not real encryption
}
```

**필요한 것:**
```typescript
import { crypto_secretbox, crypto_secretbox_easy } from 'libsodium-wrappers'

export class EncryptionService {
  async encryptProfile(profile: IdiomarkProfile, key: Uint8Array): Promise<EncryptedProfile> {
    const message = msgpack.encode(profile)
    const nonce = randombytes_buf(crypto_secretbox_NONCEBYTES)
    // ... actual Libsodium encryption
  }

  async decryptProfile(encrypted: EncryptedProfile, key: Uint8Array): Promise<IdiomarkProfile> {
    // ... actual Libsodium decryption
  }
}
```

---

#### 3. X (Twitter) 플랫폼 지원
**상태:** 미착수
**파일:** `src/content-scripts/x.ts` 생성 필요
**공수:** 4-6시간

**플랫폼 특성:**
- 트윗 작성기 주입 (채팅 인터페이스가 아님)
- 글자 수 제한 처리 (280자)
- 해시태그 삽입 로직
- 다른 UI 셀렉터 (Grok 통합)

---

#### 4. Copilot 플랫폼 지원
**상태:** 미착수
**파일:** `src/content-scripts/copilot.ts` 생성 필요
**공수:** 4-6시간

**플랫폼 특성:**
- Bing 채팅 통합
- Microsoft 계정 OAuth
- 다른 대화 컨텍스트 구조

---

### 중간 우선순위

#### 5. 프로필 에디터 UI
**상태:** 템플릿에 불과 (popup.html 존재하지만 기본적)
**파일:** `src/popup.ts`, `src/popup.html`, `src/popup.css`
**공수:** 3-5일

**필요한 기능:**
- 실시간 성격 슬라이더 (톤, 격식, 유머 등)
- 생성된 프롬프트의 라이브 미리보기
- 시각적 트레이트 빌더
- 상위 이모지를 위한 이모지 피커
- 지식 도메인 에디터
- 가치관 감성 에디터

---

#### 6. 사용량 분석
**상태:** 미착수
**파일:** `packages/browser-extension/src/services/analytics.ts`
**공수:** 2-3일

**추적할 이벤트:**
- 프로필 주입 이벤트
- 플랫폼 사용량 (가장 많이 사용되는 플랫폼)
- 에러율
- 동기화 성공/실패
- 프로필 생성/삭제

**프라이버시:** 익명, 로컬 전용 (사용자 데이터를 서버로 전송하지 않음)

---

### 낮은 우선순위 (있으면 좋음)

#### 7. 프로필 공유/내보내기
**상태:** 미착수
**공수:** 2-3일

**기능:**
- 프로필을 .idiomark 파일로 내보내기
- 공유 링크를 클립보드로 복사
- 모바일 임포트용 QR 코드
- 공개/비공개 프로필 토글

---

#### 8. Chrome 웹 스토어 게시
**상태:** 준비 안 됨
**공수:** 1주

**체크리스트:**
- [ ] 스토어 목록 생성 (스크린샷, 설명)
- [ ] $5 개발자 수수료 결제
- [ ] 개인정보 처리방침 페이지
- [ ] 서비스 약관
- [ ] 리뷰 제출
- [ ] 리뷰 프로세스 처리

---

## 권장 에이전트 배정

**에이전트 1: 클라우드 API 백엔드** (범용 에이전트)
- Fastify/Express API 서버 구축
- 모든 엔드포인트 구현
- PostgreSQL 스키마 설정
- Redis 캐싱 계층
- OAuth 토큰 처리

**에이전트 2: X 플랫폼 콘텐츠 스크립트** (범용 에이전트)
- `src/content-scripts/x.ts` 생성
- 트윗 작성기 감지 구현
- 글자 수 제한 처리
- 해시태그/멘션 로직
- Grok 인터페이스에서 주입 테스트

**에이전트 3: Libsodium 암호화** (범용 에이전트)
- base64 인코딩을 실제 암호화로 교체
- 키 쌍 생성
- 프로필 암호화/복호화
- 클라우드 API 클라이언트와 통합

---

## 실행 순서

1. **에이전트 1 시작** (클라우드 API) - 에이전트 2와 3에 막힘 (공유에는 암호화 + API 필요)
2. **에이전트 2 시작** (X 플랫폼) - 독립적
3. **에이전트 3 시작** (암호화) - 에이전트 1의 API 엔드포인트가 준비된 후

---

## 시간 추정

| 작업 | 공수 | 의존성 |
|-------|----------|--------------|
| 클라우드 API 백엔드 | 2-3일 | 없음 |
| X 플랫폼 지원 | 4-6시간 | 없음 |
| Libsodium 암호화 | 1일 | 클라우드 API (테스트용) |
| **총 크리티컬 패스** | **약 5-7일** | |

---

*에이전트를 시작할 준비가 되었습니다. 어떤 것부터 시작할까요?*
