# Idiomark 프라이버시 기능 해설

> **암호학자가 아닌 일반인을 위한 설명입니다.**

---

## 프라이버시 기능이 중요한 이유

Idiomark는 당신의 **성격 프로필**을 다룹니다. 당신이 누구이고, 어떻게 소통하며, 무엇을 가치 있게 여기는지에 관한 것입니다. 이것은 민감한 정보입니다. 누군가 이것에 접근하면, 그들은 당신의 친구보다 당신을 더 잘 알게 됩니다.

이 프라이버시 기능들은 다음을 보장합니다:
1. 설치한 코드가 실제로 우리가 배포한 코드인 것
2. 해킹을 당하더라도 과거 대화는 비밀로 유지되는 것
3. 동기화 데이터가 종단 간 암호화되어 우리 서버조차 읽을 수 없는 것

---

## 기능 1: 재현 가능한 빌드

### 문제 상황

npm에서 `@idiomark/core`를 다운로드합니다. GitHub의 코드는 안전해 보입니다. 하지만...

**npm 패키지가 실제로 그 GitHub 코드로 빌드된 것임을 어떻게 알 수 있을까요?**

```
GitHub Code ──build──> npm Package

        ??? Did anyone tamper with it ???
```

누군가는 이런 일을 할 수 있습니다:
- 빌드 서버 해킹
- 데이터를 훔치는 코드 몰래 삽입
- "오염된" 패키지 배포

당신은 절대 알 수 없습니다. 정상으로 보입니다. 버전 번호도 같고, 배포자도 같습니다. 하지만 GitHub에 있는 것과는 다른 코드입니다.

### 해결책

**레시피**에 비유해 봅시다:

1. **모두가 정확히 같은 레시피를 사용합니다** - 같은 오븐 온도, 같은 재료, 같은 시간
2. **모두가 정확히 같은 결과를 얻습니다** - 100명이 구워도 100개의 똑같은 케이크
3. **우리는 "지문(fingerprint)"을 공개합니다** - 결과가 어떠해야 하는지에 대한 수학적 요약
4. **당신은 로컬에서 검증합니다** - 직접 구워 보고, 지문을 비교합니다

```
Your Build ──fingerprint──> Hash A
                              │
                              ├── Match? ✅ You're safe
                              │
Our Published ─fingerprint─> Hash B
```

### 사용 방법

```bash
# 특정 패키지 검증
idiomark verify @idiomark/core

# 출력:
# 🔍 Verifying package integrity...
#    Package: @idiomark/core
#
#    Fetching published manifest...
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
```

#### 더 많은 예시

```bash
# 상세 파일 목록과 함께 검증
idiomark verify @idiomark/core --verbose

# 출력:
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
#
#    Files verified:
#    ✓ index.mjs
#    ✓ index.d.ts
#    ✓ crypto/index.mjs
#    ✓ crypto/index.d.ts
#    ... and 8 more

# 여러 패키지 검증
idiomark verify @idiomark/sdk
idiomark verify @idiomark/sync

# 개발 시: 로컬 빌드와 비교 검증
idiomark verify @idiomark/core --local
```

#### 검증이 실패하면 어떻게 되나

```bash
idiomark verify @idiomark/core

# 출력:
# ❌ @idiomark/core v1.0.0 FAILED
#
#    Mismatched files:
#    ✗ index.mjs (hash mismatch)
#    ✗ crypto/ratchet.mjs (missing)
#
# ⚠️  Package may have been tampered with!
#    Do not use this package. Reinstall from official sources.
```

검증이 실패하면 **그 패키지를 사용하지 마세요** - 무언가 잘못된 것입니다.

### 이것이 방어하는 위협

| 위협 | 보호됨? |
|--------|------------|
| 해커가 npm의 코드를 변조 | ✅ 예 |
| 빌드 서버 침해 | ✅ 예 |
| 악의적인 npm 직원 | ✅ 예 |
| 중간자(man-in-the-middle) 공격 | ✅ 예 |
| 자신의 코드를 직접 수정 | ❌ 아니요 (그건 본인 책임입니다) |

---

## 기능 2: 순방향 완전성(Forward Secrecy)

### 문제 상황

대부분의 암호화는 모든 것에 **하나의 키**를 사용합니다. 집 열쇠처럼요.

```
Your Key ──opens──> All your messages, forever
```

누군가 당신의 키를 훔치면:
- ✅ **오늘의** 메시지를 읽을 수 있습니다
- ✅ **내일의** 메시지를 읽을 수 있습니다
- ✅ **5년 전의** 메시지를 읽을 수 있습니다

**하나의 키 = 당신이 했던 모든 말이 노출됩니다.**

### 해결책

하나의 키 대신 **모든 메시지마다 새로운 키**를 사용합니다. 그리고 사용 후 파기합니다.

```
Message 1 ──Key A──> Encrypt ──Send──> DELETE Key A
Message 2 ──Key B──> Encrypt ──Send──> DELETE Key B
Message 3 ──Key C──> Encrypt ──Send──> DELETE Key C
```

이제 누군가 당신의 기기를 훔쳐도:

- ✅ **오늘의** 메시지는 읽을 수 있습니다 (현재 키가 존재)
- ❌ 어제의 메시지는 읽을 수 **없습니다** (키 파기됨)
- ❌ 지난달의 메시지는 읽을 수 **없습니다** (키 파기됨)
- ❌ 작년의 메시지는 읽을 수 **없습니다** (키 파기됨)

**과거는 비밀로 남습니다. 그것이 "순방향(forward)" 완전성입니다.**

### 그런데 상대방은 어떻게 복호화하나요?

좋은 질문입니다! 여기에 마법이 숨어 있습니다:

1. 당신과 친구는 **시크릿 시드**를 공유합니다 (안전하게 교환, 딱 한 번)
2. 둘 다 그 시드로부터 **같은 키 트리를 키웁니다**
3. Key #5가 필요할 때, 둘 다 시드로부터 생성합니다. 전송이 필요 없습니다
4. Key #5를 사용한 후, 둘 다 파기합니다
5. Key #6가 필요할 때, 둘 다 같은 방식으로 생성합니다

```
Secret Seed
    │
    ├── You generate: Key 1, Key 2, Key 3...
    │
    └── Friend generates: Key 1, Key 2, Key 3...

    (Same keys! No sending! Both delete after use!)
```

두 사람이 같은 레시피를 가지고 있는 것과 같습니다. 필요할 때마다 각자 "Key #5"를 구워낼 수 있습니다. 하지만 한 번 사용하면 레시피는 "버리라고" 말합니다. 오늘 레시피를 훔친 해커는 "Key #1부터 Key #1000"이 어떤 모습이었는지 알아낼 수 없습니다. 그것들은 이미 구워지고, 사용되고, 버려졌기 때문입니다.

### 이것이 방어하는 위협

| 위협 | 보호됨? |
|--------|------------|
| 오늘 기기 도난 | ✅ 과거 메시지 안전 |
| 비밀번호 유출 | ✅ 과거 메시지 안전 |
| 정부의 노트북 압수 | ✅ 과거 메시지 안전 |
| 현재 키 유출 | ✅ 현재 메시지만 노출 |
| 암호화 트래픽을 수년간 기록한 후 키를 확보 | ✅ 그래도 과거 트래픽은 복호화 불가 |

### 시각적 요약

```
WITHOUT Forward Secrecy:
═══════════════════════

Key compromised ──────────────────────────────────> 🔴 ALL messages exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Exposed:   [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]  😱


WITH Forward Secrecy:
════════════════════

Key compromised ──────────────────────────────────> 🟡 Only NOW exposed

Messages: [Jan] [Feb] [Mar] [Apr] [May] [Jun] [Jul]
                 ▼     ▼     ▼     ▼     ▼     ▼     ▼
Keys:      [del] [del] [del] [del] [del] [del] [active]
Exposed:                                    [Jul] only  😌
```

---

## 기능 3: 보안 동기화

### 문제 상황

여러 기기에 걸쳐 Idiomark 프로필을 동기화하고 싶습니다. 하지만...

**서버에 데이터를 드러내지 않고 어떻게 동기화할 수 있을까요?**

```
Your Device ──sync──> Server ──sync──> Your Other Device

        ??? Can the server read your data ???
```

전통적인 동기화에서는 서버가 모든 것을 봅니다. "저장 시(at rest)" 암호화되어 있더라도 서버는 필요할 때 복호화할 수 있습니다.

### 해결책

**순방향 완전성을 갖춘 종단 간 암호화.**

```
Your Device ──encrypted──> Server ──encrypted──> Your Other Device

        The server only sees encrypted blobs
        It can NEVER read your data
```

게다가 모든 동기화 메시지는 서로 다른 키를 사용합니다. 따라서 다음과 같은 상황에서도:
- 서버가 해킹당해도
- 기기가 도난당해도
- 누군가 모든 트래픽을 기록해도

...과거 동기화는 비밀로 유지됩니다.

### 동작 방식

두 기기가 동기화하려 할 때:

1. **핸드셰이크를 합니다** - 공개 키를 교환합니다 (공개적으로 공유해도 안전)
2. **공유 시크릿을 도출합니다** - 두 기기가 같은 암호화 키를 계산합니다
3. **매 동기화마다 새 키를 사용합니다** - 사용 후 오래된 키는 파기됩니다
4. **서버는 그저 메시지를 전달할 뿐입니다** - 아무것도 복호화할 수 없습니다

```
Device A: "Here's my public key"
Device B: "Here's mine too"
Both:     *secretly compute the same keys*
Device A: "Here's encrypted sync data (Key #1)"
Both:     *delete Key #1*
Device B: "Here's encrypted reply (Key #2)"
Both:     *delete Key #2*
```

### 이것이 방어하는 위협

| 위협 | 보호됨? |
|--------|------------|
| 서버가 당신의 데이터를 읽음 | ✅ 예 |
| 서버 해킹 | ✅ 과거 동기화 안전 |
| 기기 도난 | ✅ 과거 동기화 안전 |
| 네트워크 트래픽 기록 | ✅ 나중에 복호화 불가 |
| 악의적인 서버 관리자 | ✅ 당신의 데이터를 읽을 수 없음 |

---

## TL;DR

| 기능 | 쉬운 설명 | 중요한 이유 |
|---------|---------------|----------------|
| **재현 가능한 빌드** | 다운로드한 코드를 아무도 변조하지 않았음을 검증 | 실행 중인 소프트웨어를 신뢰 |
| **순방향 완전성** | 오늘 해킹당해도 과거는 비밀로 유지 | 당신의 이력이 보호됨 |
| **보안 동기화** | 동기화 데이터가 순방향 완전성을 갖춘 종단 간 암호화로 보호됨 | 서버조차 당신의 데이터를 읽을 수 없음 |

---

## 개발자를 위한 안내: 보안 동기화 사용하기

Idiomark Sync는 이제 순방향 완전성을 갖춘 종단 간 암호화 동기화를 포함합니다. 사용 방법은 다음과 같습니다:

### 보안 세션 설정

```typescript
import { SecureSyncSession } from '@idiomark/sync'

// Alice (발시자)가 오퍼를 생성합니다
const aliceSession = new SecureSyncSession()
const offer = await aliceSession.createOffer()

// 오퍼를 Bob에게 전송합니다 (어떤 채널로든 - 공유해도 안전합니다)
sendToBob(offer)

// Bob (응답자)이 오퍼를 수락합니다
const bobSession = new SecureSyncSession()
const answer = await bobSession.acceptOffer(offer)

// 답변을 Alice에게 다시 전송합니다
sendToAlice(answer)

// Alice가 핸드셰이크를 완료합니다
await aliceSession.completeHandshake(answer)

// 이제 둘 다 암호화된 메시지를 보낼 수 있습니다!
```

### 암호화된 데이터 전송

```typescript
// Alice가 동기화 업데이트를 전송합니다
const encrypted = await aliceSession.send({
  type: 'sync',
  data: { /* your sync data */ },
  timestamp: Date.now()
})

// Bob이 수신하고 복호화합니다
const decrypted = await bobSession.receive(encrypted)
console.log(decrypted.data) // { /* your sync data */ }
```

### 안전한 이유

1. **모든 메시지가 서로 다른 키를 사용합니다** - 누군가 하나의 키를 얻어도 다른 메시지는 읽을 수 없습니다
2. **키는 사용 후 파기됩니다** - 과거 메시지는 복호화할 수 없습니다
3. **서버는 평문을 절대 보지 못합니다** - 암호화된 블롭만 봅니다
4. **세션 상태를 저장할 수 있습니다** - 하지만 그것은 당신의 키로 암호화됩니다

### 세션 상태 저장

```typescript
// 나중을 위해 세션을 저장합니다 (자신의 키로 암호화)
const savedState = await aliceSession.exportState('my-secret-password')

// 나중에 세션을 복원합니다
const newSession = new SecureSyncSession()
await newSession.importState(savedState, 'my-secret-password')

// 중단한 곳에서 계속합니다
const encrypted = await newSession.send({ ... })
```

### 내부에서 일어나는 일

```
Alice                                          Bob
  │                                              │
  │───── Offer (public key) ────────────────────>│
  │                                              │
  │<──── Answer (public key) ───────────────────│
  │                                              │
  │    Both derive SAME encryption keys         │
  │    from the exchanged public keys           │
  │                                              │
  │───── Encrypted Message #1 ─────────────────>│
  │       (Key A, then delete Key A)            │
  │                                              │
  │<──── Encrypted Message #2 ─────────────────│
  │       (Key B, then delete Key B)            │
  │                                              │
```

누군가 모든 암호화 메시지를 기록하고 나중에 기기를 훔쳤더라도, 과거 메시지는 **복호화할 수 없습니다**. 그 키들은 이미 사라졌기 때문입니다.

---

## 개발자 참고

기술적인 세부 사항이 필요하다면:

- **재현 가능한 빌드**: [ADR-011](/engineering/adr#adr-011)
- **순방향 완전성**: [ADR-012](/engineering/adr#adr-012)

---

*질문이 있으신가요? GitHub에서 이슈를 열거나 Discord에 참여하세요.*
