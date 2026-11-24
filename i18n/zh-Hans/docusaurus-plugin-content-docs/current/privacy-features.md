# Idiomark 隐私特性详解

> **写给普通人，而不是密码学家。**

---

## 为什么隐私特性很重要

Idiomark 处理的是你的**人格档案** —— 你是谁、你如何沟通、你看重什么。这是敏感信息。如果有人拿到它，他们对你比你的朋友还了解。

这些隐私特性确保：
1. 你安装的代码确实是我们发布的代码
2. 即使你被黑，历史对话依然保密
3. 你的同步数据是端到端加密的 —— 连我们的服务器都读不了

---

## 特性 1：可复现构建

### 问题所在

你从 npm 下载 `@idiomark/core`。GitHub 上的代码看起来安全。但是……

**你怎么知道 npm 包确实是基于那份 GitHub 代码构建的？**

```
GitHub Code ──build──> npm Package

        ??? Did anyone tamper with it ???
```

有人可以：
- 入侵构建服务器
- 混入窃取你数据的代码
- 发布这个"投毒"的包

你永远察觉不到。它看起来合法：版本号一样、发布者一样。但它不是 GitHub 上那份代码。

### 解决方案

把它想象成一份**食谱**：

1. **每个人都用一模一样的食谱** —— 同样的炉温、同样的配料、同样的时间
2. **每个人都得到一模一样的结果** —— 100 个人烤，得到 100 个一样的蛋糕
3. **我们发布一个"指纹"** —— 结果应有的数学摘要
4. **你本地验证** —— 自己烤一遍，比对指纹

```
Your Build ──fingerprint──> Hash A
                              │
                              ├── Match? ✅ You're safe
                              │
Our Published ─fingerprint─> Hash B
```

### 如何使用

```bash
# 验证指定包
idiomark verify @idiomark/core

# 输出：
# 🔍 Verifying package integrity...
#    Package: @idiomark/core
#
#    Fetching published manifest...
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
```

#### 更多示例

```bash
# 验证并列出详细文件清单
idiomark verify @idiomark/core --verbose

# 输出：
# ✅ @idiomark/core v1.0.0 verified
#    12 files match published fingerprints
#
#    Files verified:
#    ✓ index.mjs
#    ✓ index.d.ts
#    ✓ crypto/index.mjs
#    ✓ crypto/index.d.ts
#    ... and 8 more

# 验证多个包
idiomark verify @idiomark/sdk
idiomark verify @idiomark/sync

# 开发场景：对照本地构建验证
idiomark verify @idiomark/core --local
```

#### 验证失败时会怎样

```bash
idiomark verify @idiomark/core

# 输出：
# ❌ @idiomark/core v1.0.0 FAILED
#
#    Mismatched files:
#    ✗ index.mjs (hash mismatch)
#    ✗ crypto/ratchet.mjs (missing)
#
# ⚠️  Package may have been tampered with!
#    Do not use this package. Reinstall from official sources.
```

如果验证失败，**不要使用这个包** —— 一定出了问题。

### 它能防住什么

| 威胁 | 能防住吗？ |
|--------|------------|
| 黑客篡改 npm 上的代码 | ✅ 能 |
| 构建服务器被入侵 | ✅ 能 |
| npm 恶意员工 | ✅ 能 |
| 中间人攻击 | ✅ 能 |
| 你修改自己的代码 | ❌ 不能（那是你自己的事） |

---

## 特性 2：前向保密

### 问题所在

大多数加密对一切都用**同一把钥匙**。就像家门钥匙。

```
Your Key ──opens──> All your messages, forever
```

如果有人偷走了你的钥匙：
- ✅ 他们能读**今天的**消息
- ✅ 他们能读**明天的**消息
- ✅ 他们能读**5 年前的**消息

**一把钥匙 = 你说过的每一句话都暴露。**

### 解决方案

不要一把钥匙，而是**每条消息都用一把新钥匙**，用完即毁。

```
Message 1 ──Key A──> Encrypt ──Send──> DELETE Key A
Message 2 ──Key B──> Encrypt ──Send──> DELETE Key B
Message 3 ──Key C──> Encrypt ──Send──> DELETE Key C
```

现在如果有人偷走了你的设备：

- ✅ 他们能读**今天的**消息（当前钥匙还在）
- ❌ 他们**读不了**昨天（钥匙已删除）
- ❌ 他们**读不了**上个月（钥匙已删除）
- ❌ 他们**读不了**去年（钥匙已删除）

**过去依然保密。这就是"前向"保密。**

### 那对方怎么解密？

好问题！魔法在这里：

1. 你和朋友共享一个**秘密种子**（安全交换过一次）
2. 双方都能从这个种子**长出同一棵钥匙树**
3. 需要第 5 把钥匙时，双方各自从种子推导 —— 无需发送
4. 第 5 把钥匙用完后，双方都删掉它
5. 需要第 6 把钥匙时，双方用同样的方式生成

```
Secret Seed
    │
    ├── You generate: Key 1, Key 2, Key 3...
    │
    └── Friend generates: Key 1, Key 2, Key 3...

    (Same keys! No sending! Both delete after use!)
```

就像你们拿着同一份食谱。各自需要"5 号钥匙"时随时可以烤一个。但一旦用过，食谱上写着"扔掉"。今天偷到食谱的黑客**无法**知道"1 号到 1000 号钥匙"长什么样，因为那些钥匙已经烤过、用过、扔掉了。

### 它能防住什么

| 威胁 | 能防住吗？ |
|--------|------------|
| 今天设备失窃 | ✅ 历史消息安全 |
| 密码泄露 | ✅ 历史消息安全 |
| 政府扣押笔记本 | ✅ 历史消息安全 |
| 当前钥匙泄露 | ✅ 只有当前消息暴露 |
| 有人记录多年加密流量后再拿到钥匙 | ✅ 依然解不开旧流量 |

### 图解总结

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

## 特性 3：安全同步

### 问题所在

你想在多台设备间同步 Idiomark 档案。但是……

**怎么在不把数据暴露给服务器的情况下同步？**

```
Your Device ──sync──> Server ──sync──> Your Other Device

        ??? Can the server read your data ???
```

传统同步：服务器能看到一切。哪怕数据是"静态加密"的，服务器需要时也能解密。

### 解决方案

**带前向保密的端到端加密。**

```
Your Device ──encrypted──> Server ──encrypted──> Your Other Device

        The server only sees encrypted blobs
        It can NEVER read your data
```

此外，每条同步消息都使用不同的钥匙。所以即使：
- 服务器被黑
- 你的设备失窃
- 有人记录了全部流量

……你的历史同步依然保密。

### 工作原理

两台设备要同步时：

1. **它们先握手** —— 交换公钥（公开分享是安全的）
2. **它们推导共享秘密** —— 两台设备计算出相同的加密钥匙
3. **每次同步用新钥匙** —— 旧钥匙用后即删
4. **服务器只负责转发消息** —— 它什么都解不开

```
Device A: "Here's my public key"
Device B: "Here's mine too"
Both:     *secretly compute the same keys*
Device A: "Here's encrypted sync data (Key #1)"
Both:     *delete Key #1*
Device B: "Here's encrypted reply (Key #2)"
Both:     *delete Key #2*
```

### 它能防住什么

| 威胁 | 能防住吗？ |
|--------|------------|
| 服务器读取你的数据 | ✅ 能 |
| 服务器被黑 | ✅ 历史同步安全 |
| 你的设备失窃 | ✅ 历史同步安全 |
| 网络流量被记录 | ✅ 事后无法解密 |
| 恶意服务器管理员 | ✅ 读不了你的数据 |

---

## 一图速览

| 特性 | 大白话 | 为什么重要 |
|---------|---------------|----------------|
| **可复现构建** | 验证没人篡改过你下载的代码 | 信任你运行的软件 |
| **前向保密** | 今天被黑，过去依然保密 | 你的历史受保护 |
| **安全同步** | 同步数据端到端加密 + 前向保密 | 连服务器都读不了你的数据 |

---

## 给开发者：使用安全同步

Idiomark Sync 现已支持带前向保密的端到端加密同步。用法如下：

### 建立安全会话

```typescript
import { SecureSyncSession } from '@idiomark/sync'

// Alice（发起方）创建 offer
const aliceSession = new SecureSyncSession()
const offer = await aliceSession.createOffer()

// 把 offer 发给 Bob（任何信道都行 —— 公开分享是安全的）
sendToBob(offer)

// Bob（响应方）接受 offer
const bobSession = new SecureSyncSession()
const answer = await bobSession.acceptOffer(offer)

// 把 answer 发回给 Alice
sendToAlice(answer)

// Alice 完成握手
await aliceSession.completeHandshake(answer)

// 现在双方都能发送加密消息了！
```

### 发送加密数据

```typescript
// Alice 发送同步更新
const encrypted = await aliceSession.send({
  type: 'sync',
  data: { /* your sync data */ },
  timestamp: Date.now()
})

// Bob 接收并解密
const decrypted = await bobSession.receive(encrypted)
console.log(decrypted.data) // { /* your sync data */ }
```

### 为什么这是安全的

1. **每条消息用不同的钥匙** —— 即使拿到一把钥匙，也读不了其他消息
2. **钥匙用后即删** —— 历史消息无法解密
3. **服务器永远看不到明文** —— 只能看到加密数据块
4. **会话状态可以保存** —— 但要用你自己的钥匙加密

### 保存会话状态

```typescript
// 保存会话以备后用（用你自己的钥匙加密）
const savedState = await aliceSession.exportState('my-secret-password')

// 之后恢复会话
const newSession = new SecureSyncSession()
await newSession.importState(savedState, 'my-secret-password')

// 从上次中断的地方继续
const encrypted = await newSession.send({ ... })
```

### 幕后发生了什么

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

即使有人记录了所有加密消息，之后再偷走你的设备，他们也**无法**解密旧消息 —— 那些钥匙已经不存在了。

---

## 给开发者

想看技术细节：

- **可复现构建**：[ADR-011](/engineering/adr#adr-011)
- **前向保密**：[ADR-012](/engineering/adr#adr-012)

---

*有疑问？在 GitHub 上开 issue，或加入我们的 Discord。*
