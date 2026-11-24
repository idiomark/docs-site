# Idiomark：竞争格局研究
## 数字身份与游戏平台分析 - 2026 年 2 月

**研究目的：** 识别 Idiomark 作为通用数字身份层的竞争格局、技术路线与战略定位

---

## 摘要

| 类别 | 关键发现 | Idiomark 的机遇 |
|-----------|--------------|---------------------|
| **游戏身份** | 割裂在 5 大围墙花园中 | **高** - 统一的成就/画像层 |
| **身份验证** | 监管驱动（年龄 KYC）、平台专属 | **高** - 隐私保护的 ZK 证明 |
| **跨平台标准** | RCS、eIDAS 正在兴起但非身份导向 | **中** - Idiomark 作为"身份的 JSON" |
| **现有方案** | PlayTracker、Raptr、TrueKey - 功能割裂 | **中** - 借助平台合作实现更优 UX |

**市场空白：** 目前没有任何方案能同时在游戏、社交、职业与创作场景中解决"通用可移植身份"问题。

---

## 第 1 部分：游戏平台身份体系

### 1.1 现状 - "围墙花园"分析

| 平台 | 用户数（估算） | API 访问 | 导出能力 | 跨平台 | 身份可移植 |
|-----------|----------------|-------------|-------------------|----------------------|
| **Steam** | 450M+ | ✅ 开放 API | ❌ 无官方导出 | ❌ | ❌ |
| **Xbox** | 100M+ | ✅ Xbox Live API | ❌ 成就不互通 | ❌ | ❌ |
| **PlayStation** | 50M+ | ⚠️ 非官方 API | ❌ 奖杯孤立 | ❌ | ❌ |
| **Nintendo** | 50M+（Switch） | ⚠️ 无公开 API | ❌ 仅限好友码 | ❌ | ❌ |
| **Epic Games** | 80M+ | ✅ Epic Games API | ✅ 成就同步 | ❌ | ❌ |
| **Fortnite** | 400M+ | 经由 Epic | ✅ 统一画像 | ✅ | ✅ |

**关键洞察：**
- **Epic Games 最具前瞻性** - 提供跨平台成就、统一画像，以及 Fortnite、Rocket League、Fall Guys 之间的账号关联
- **Steam/Xbox/PSN 没有互操作的动力** - 每个平台都想要锁定
- **Nintendo 最封闭** - Switch 好友码是手动的，无 API，无跨平台意图
- **成就割裂是痛点** - 投入 100+ 小时的游戏，成就却无法延续

### 1.2 监管压力（2026）

**年龄验证要求：**
- **英国：** Xbox 正在实现年龄验证（遵守 Online Safety Act）
- **美国：** PlayStation 预计到 2026 年要求身份验证
- **欧盟：** 2026 年 5 月前强制集成 eIDAS 2.0 数字身份钱包

**对 Idiomark 的影响：** 监管合规成为功能，而非负担。
- Idiomark 可以提供基于隐私保护 ZK 证明的**"年龄验证身份"**
- 平台集成必须支持区域性合规
- 有机会与年龄验证服务商合作（Yoti、Veriff、Onfido）

### 1.3 验证方法分析

| 方法 | 隐私 | 可验证性 | 平台支持 | 实现复杂度 |
|---------|-----------|----------------|---------------------|
| **平台 OAuth** | 低 | 高 | 中 | OAuth + API 调用核实 |
| **API Key 验证** | 中 | 高 | 低 | 存储密钥，发起签名请求 |
| **密码学证明** | 高 | 高 | 高 | ZK-SNARKs、可验证凭据 |
| **社交恢复** | 中 | 中 | 中 | 可信联系人作保 |
| **生物特征** | 低 | 高 | 非常高 | 硬件集成，隐私担忧 |
| **统计分析** | 高 | 低 | 低 | 基于 ML 的异常检测 |

**对 Idiomark 的建议：** 支持多种方法，让用户自行选择隐私与便利的权衡

### 1.4 现有跨平台方案（竞争对手）

**PlayTracker（playtracker.net）**
```
Features: Cross-platform game tracking, unified profile
Platforms: 50+ including Steam, Xbox, PS, Nintendo, Epic
Limitations: No identity verification, basic achievements only
Strength: Comprehensive platform coverage
Weakness: No verification layer, not a "standard"
Revenue Model: Freemium + advertising
```

**Raptr（exophase.com）**
```
Features: Cross-platform achievement tracking, statistics
Platforms: Steam, Xbox, PlayStation, Nintendo, Epic, Stadia, Riot
Strengths: Detailed stats, historical tracking
Weakness: Read-only (no write capability), complex UI
```

**TrueKey（McAfee）**
```
Features: Password manager, secure storage, digital wallet
Platforms: Chrome extension, mobile apps, desktop apps
Strengths: Encrypted storage, brand recognition
Weakness: Not an identity layer, no personality/social portability
```

**Idiomark 竞争优势：**
- ✅ 内置身份验证
- ✅ 游戏原生的成就数据结构
- ✅ 面向 AI 生成的个性层（独特）
- ✅ 浏览器扩展 + 移动端 + API
- ✅ 平台专属的 prompt 优化

### 1.5 "Epic Games"案例研究 - 隐藏的冠军

**为什么 Epic 可能成为切入点：**

```
┌─────────────────────────────────────────────────────────────────┐
│                  FORTNITE DATA FLOW                          │
│                                                                      │
│  ┌────────────────┐  ┌────────────────┐  ┌────────────────┐     │
│  │ Epic Account │  │ Console A │  │ Console B │     │
│  │ (400M users)  │  │ (PS5)     │  │ (Xbox)        │     │
│  └────────────────┘  └────────────────┘  └────────────────┘     │
│                                                                      │
│         │ All Unified via Epic Account                            │
│         │                                                           │
│   Single Identity:                                              │
│   - Username (portable)                                        │
│   - Friends list (portable)                                    │
│   - Achievements (portable)                                    │
│   - Stats (portable)                                          │
│   - In-game purchases (portable)                                 │
│         │                                                           │
│   ┌──────────────────────────────────────────────────────────────┐     │
│   │              CROSS-PLATFORM IDENTITY LAYER             │     │
│   │                                                           │
│   │  If Idiomark exists here:                                   │     │
│   │  - Gaming identity claims automatically populated                  │     │
│   │  - Achievements from all platforms unified                    │     │
│   │  - Personality-based matchmaking recommendations                 │     │
│   │  - Verified identity (no doxxing, real proof)                │     │
│   │                                                           │
│   └──────────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────────────┘
```

**为什么这对 Idiomark 重要：**
- Epic 的 4 亿用户已经拥有统一身份
- Fortnite 的跨平台游玩证明了需求
- Rocket League、Fall Guys 共享同一账号体系
- **Idiomark 可以作为首要游戏身份提供方与 Epic 集成**
- 没有竞争对手占据这个切入点

---

## 第 2 部分：身份验证基础设施

### 2.1 新兴标准（2026）

**eIDAS 2.0（欧洲数字身份钱包）**
- **强制要求：** 所有欧盟成员国必须在 2026 年前提供欧盟数字身份钱包
- **能力：** 存储并共享身份凭据（类似数字身份证）
- **相关性：** Idiomark 的身份声明可以作为可验证凭据存储
- **集成机遇：** 为欧盟用户构建兼容 eIDAS 的钱包

**OpenID for Verifiable Credentials**
- **2026 年 2 月：** OpenID Foundation 启动一致性测试
- **标准：** 可互操作的数字身份凭据
- **用例：** 年龄验证、身份证明、账号可移植
- **Idiomark 应用：** 每条身份声明都成为可验证凭据

**去中心化标识符（DID）**
- **W3C 标准：** 去中心化标识符正走向生产可用
- **隐私保护：** 在不暴露底层数据的前提下使用零知识证明
- **用例：** 用户可选择性地揭示的匿名验证

**mDocs（移动驾照）**
- **标准化：** 移动驾照的全球标准
- **相关性：** 游戏年龄验证、身份验证
- **Idiomark 应用：** 将游戏执照/证件作为可验证凭据存储

### 2.2 验证的技术架构

```
┌─────────────────────────────────────────────────────────────────────────┐
│                    Idiomark IDENTITY VERIFICATION SERVICE              │
│                                                                 │
│  ┌──────────────────────────────────────────────────────────────────┐      │
│  │  VERIFICATION ENGINE                                        │      │
│  │  ┌─────────────┐  ┌──────────────┐  ┌──────────────┐  │      │
│  │  │ Platform    │  │ Third-Party   │  │ Cryptographic │  │      │
│  │  │ Verification│  │ Attestation    │  │ ZK Proofs    │  │      │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │              VERIFICATION METHODS                            │      │
│  │  ┌─────────────────┐  ┌─────────────────┐  ┌──────────────┐ │      │
│  │  │ OAuth +       │  │ API Key         │  │ Social        │  │      │
│  │  │ API Call      │  │ Signed Request   │  │ Recovery      │  │      │
│  │  └─────────────────┘  └─────────────────┘  └──────────────┘  │      │
│  │                                                          │      │
│  Supported Platforms:                                          │      │
│  ┌──────────────────────────────────────────────────────────────┐      │
│  │  STEAM │ XBOX │ PLAYSTATION │ EPIC │ NINTENDO │       │      │
│  │ ✅       │ ✅   │ ⚠️           │ ✅    │  🚧    │      │
│  │ OAuth   │ OAuth │ Unofficial     │ OAuth  │ Manual    │       │      │
│  └──────────────────────────────────────────────────────────────┘      │
│                                                                 │
│  User Chooses Verification Method Per-Platform                   │
└─────────────────────────────────────────────────────────────────────────┘
```

**验证层级：**
1. **密码学**（信任最高） - 平台签名的证明
2. **OAuth + 平台 API**（信任高） - 直接 API 核实
3. **社交恢复**（信任中） - 可信联系人作保
4. **统计型**（信任低） - 基于 ML 的欺诈检测

---

## 第 3 部分：标准与协议机遇

### 3.1 Idiomark 在标准格局中的位置

| 标准 | 聚焦 | Idiomark 契合点 | 机遇 |
|-----------|---------|-----------|------------|
| **eIDAS 2.0** | 欧盟数字身份钱包 | ✅ 将声明作为可验证凭据存储 |
| **OpenID** | 可验证凭据 | ✅ 标准化的身份声明格式 |
| **W3C DID** | 去中心化标识符 | ✅ DID 作为用户身份 URI |
| **mDocs** | 移动身份 | ✅ 游戏年龄/身份验证 |
| **RCS** | 富通信 | ❌ 不直接相关 |
| **ActivityPub** | 联邦宇宙 | ⚠️ 未来 - 去中心化社交图谱 |
| **OAuth 2.0** | 授权 | ✅ 已用于平台鉴权 |

**战略定位：**
- **"个性即身份"** - 把 Idiomark 定位为身份协议，而不只是 AI prompt
- **"已验证身份"** - 每条声明都有密码学证明选项
- **"可移植凭据"** - 以标准 VC（可验证凭据）导出
- **"隐私优先"** - 用户控制哪些数据被共享

### 3.2 协议扩展策略

**当前 Idiomark Schema 扩展：**
```json
{
  "idiomark": "2.0.0",

  // Existing
  "personality": { ... },
  "personality_v2": { ... },

  // NEW: Identity Layer
  "identity": {
    "claims": [
      {
        "type": "gaming",
        "platform": "steam",
        "identifier": "765611980123456",
        "verified": false,
        "proof": null,
        "confidence": 0.95,
        "source": "user_provided"
      },
      {
        "type": "gaming",
        "platform": "xbox",
        "identifier": "NeonRider42",
        "verified": true,
        "proof": {
          "method": "oauth_xbox_live",
          "signature": "base64...",
          "timestamp": "2026-02-11T12:00:00Z"
        },
        "confidence": 1.0,
        "source": "platform_verified"
      }
    ],

    // Verification metadata
    "verification_methods": {
      "steam": ["oauth", "api_key"],
      "xbox": ["oauth"],
      "playstation": ["api_key", "third_party"],
      "nintendo": ["manual", "friend_code"],
      "epic": ["oauth"]
    },

    // Privacy controls
    "privacy": {
      "share_with": ["public", "friends", "team"],
      "selective_disclosure": {
        "gaming_achievements": true,
        "gaming_friends": true,
        "social_posts": true,
        "professional_history": true
      }
    }
  }
}
```

---

## 第 4 部分：战略建议

### 4.1 上市优先级

**第一阶段：游戏切入点（第 1-6 个月）**
1. **Epic Games 集成**（最高优先级）
   - 面向统一游戏身份的 OAuth 合作
   - 以成就同步作为身份证明
   - 跨平台好友列表管理
   - 4 亿现有用户等待转化

2. **Steam Adapter**（高优先级）
- 使用最广的 PC 游戏平台
   - 有官方 API 文档
   - 徽章："Steam Verified"

3. **Xbox Live 集成**（中优先级）
   - 2026 年年龄验证要求持续增加
   - 有官方 API
   - Gamertag 作为可移植标识符

4. **PlayStation 社区**（中优先级）
   - 利用现有社区 API（psn-api、psnawp）
   - 即便没有官方支持也实现奖杯同步
   - 用户自建的奖杯追踪

**第二阶段：身份验证层（第 4-9 个月）**
1. **ZK 证明体系**（研发）
   - 实现面向隐私保护验证的 zk-SNARKs
   - 支持 Bulletproofs、Groth16、PLONK
   - 研究：哪种协议最适合游戏身份？

2. **OAuth 验证服务**
   - 平台身份验证服务器
   - 令牌管理与刷新
   - 签发已验证凭据

3. **社交恢复网络**
   - 已验证用户的信任网络
   - 面向身份声明的作保体系
   - 通过社交图谱抵抗女巫攻击

**第三阶段：标准合规（第 10-12 个月）**
1. **eIDAS 集成**
   - 支持欧盟数字身份钱包
   - 将年龄验证作为可验证凭据存储
   - 符合欧盟 2026 年强制要求

2. **OpenID Foundation**
   - 实现 OpenID Connect 身份验证
   - 可互操作的身份提供方支持

---

### 4.2 竞争定位声明

**Idiomark 不是：**
- ❌ 又一个 AI 个性 prompt 库
- ❌ 一个简单的 adapter 框架
- ❌ 用于生成画像的开发者工具

**Idiomark 是：**
- ✅ 可移植数字身份缺失的标准
- ✅ 跨所有平台的统一游戏身份
- ✅ 带 ZK 证明的隐私保护验证
- ✅ 带可验证身份声明的 AI 个性注入
- ✅ 跨平台的成就与好友同步
- ✅ 浏览器扩展 + 移动 SDK + 云同步 + API

**独特价值主张：**
> "你的完整数字身份 - 个性、成就、社交关系与验证 - 收录在一份可移植文件中，在你游戏、创作与沟通的每个地方都能使用。"

---

## 第 5 部分：实施风险

### 5.1 技术风险

| 风险 | 概率 | 影响 | 缓解措施 |
|-------|--------------|--------|--------------|
| **平台 API 变更** | 高 | 用户失去验证 | 多 adapter 降级策略 |
| **ZK 证明漏洞** | 中 | 身份伪造 | 专家密码学家审计 |
| **社交恢复被利用** | 中 | 虚假作保 | 渐进式推出、限流 |
| **OAuth 令牌窃取** | 低 | 身份声明 | 短时效令牌、刷新轮换 |
| **密钥丢失** | 严重 | 身份丢失 | 社交恢复、硬件密钥、门限签名 |

### 5.2 商业风险

| 风险 | 概率 | 影响 | 缓解措施 |
|-------|--------------|--------|--------------|
| **Epic Games 拒绝** | 中 | 被关键游戏平台拒之门外 | 替代：先从其他平台入手，提供价值 |
| **平台 ToS 违规** | 中 | adapter 被封禁 | ToS 监测、优雅降级 |
| **监管变化** | 低 | 合规负担 | 法律监测、可适配的架构 |
| **用户采用** | 高 | 用户不迁移 | 免费层价值、网络效应 |

---

## 第 6 部分：成功指标与 KPI

### 6.1 达成的竞争优势

| 优势 | 如何衡量 |
|-----------|----------------|--------------|
| **首个可移植身份** | Idiomark 文件创建 + 导出 | 含身份声明的 Idiomark 文件数量 |
| **首个游戏验证** | 集成验证的平台 | Steam/Xbox/Epic 已验证用户数 |
| **跨平台同步** | 用户跨设备同步 | 拥有 2+ 台设备的用户占比 |
| **身份互操作** | 平台到平台的成功转移 | 已解析的跨平台身份声明数量 |

### 6.2 差异化指标

| 指标 | 目标（6 个月） | 目标（12 个月） |
|----------|----------------|------------------|
| **已验证的游戏身份** | 10K | 50K |
| **带验证的平台集成** | 3 | 6 |
| **浏览器扩展 MAU** | 5K | 25K |
| **移动 SDK 安装量** | 2K | 15K |
| **企业合同** | 5 | 25 |
| **开发者采用** | 100 | 500 |
| **经 ZK 验证的身份声明** | N/A | 1K+ |

---

## 第 7 部分：先发优势分析

### 7.1 机会窗口

**正在关闭：2026 年 12 月 - 2027 年初：**
- eIDAS 2.0 合规截止日临近
- OpenID for verifiable credentials 进入生产
- 游戏平台加速推进年龄验证
- 欧盟数字身份钱包铺开

**为什么 Idiomark 必须立即行动：**
1. **标准之战即将来临** - 别人一定会创建身份协议
2. **平台合作** - Epic、Steam、Xbox 不会等"标准"
3. **监管东风** - 年龄验证正在成为强制要求
4. **用户期待上升** - "为什么我的 Steam ID 不能处处使用？"

### 7.2 建议的立即行动

| 优先级 | 行动 | 负责方 | 时间线 |
|-----------|--------|---------|--------------|
| **P0** | 就"可移植数字身份系统"提交临时专利 | 第 1 周 | 法律评审 |
| **P0** | 联系 Epic Games 谈战略合伙 | 第 2 周 | 商务提案 |
| **P0** | 启动 Steam/Xbox adapter 开发 | 第 2 周 | 工程资源 |
| **P1** | 实现基础 ZK 证明体系 | 第 4 周 | 研发 |
| **P1** | 上线 Idiomark Identity Cloud 封闭测试 | 第 6 周 | 100 名用户 |
| **P1** | 发布 OpenID/eIDAS 集成路线图 | 第 6 周 | 公开定位 |
| **P2** | 开始探索 PlayStation 社区 API | 第 8 周 | 社区共建 |

---

## 结语

**机遇：**
游戏平台是割裂的围墙花园，彼此没有互操作的动力。Idiomark 作为"通用身份层"能带给它们：
- 统一的成就/奖杯追踪（对用户有益）
- 跨平台可用的已验证身份（减少作弊）
- 基于个性的匹配（更好的体验）
- 可移植的游戏画像（随用户迁移）

**不作为的风险：**
- Epic Games 可能推出自己的统一体系
- Steam/Xbox 可能增加身份功能
- 新标准（eIDAS、OpenID）可能把 Idiomark 排除在外
- 监管要求将带来合规负担

**前进路径：**
1. **游戏优先的切入点** - 先把 Idiomark 确立为游戏身份层
2. **平台合作** - 与 Epic Games、Steam、Xbox 建立官方集成
3. **隐私保护验证** - 以 ZK 证明作为相对竞争对手的差异化
4. **参与标准** - 加入 eIDAS、OpenID Foundation 工作组
5. **监管合规** - 构建年龄/身份验证以满足 2026-2027 年的要求

**Idiomark 将成为："数字身份的 TCP/IP" - 可移植、可验证、统一的数字个性与身份的标准协议。**

---

*来源：*
- [Steam Web API Documentation](https://steamcommunity.com/dev)
- [Xbox Live API Documentation](https://learn.microsoft.com/en-us/gaming/gdk/docs/reference/live/rest/uri/achievements/uri/achievementsusersxuidachievementsgetv2?view=gdk-2510)
- [PlayStation Trophies API (Community)](https://github.com/andshrew/PlayStation-Trophies)
- [Epic Games](https://www.epicgames.com)
- [eIDAS Specification](https://ec.europa.eu/digital-building-blocks/sites/spaces/eudigital-identity-wallet/pages/694487738/eu-digital-identity-wallet-home)
- [OpenID Foundation](https://openid.net/openid-for-verifiable-credential-self-certification-to-launch-feb-2026/)
- [zk-SNARK research](https://medium.com/@rocketmeupcybersecurity/zero-knowledge-proofs-zkps-for-privacy-preserving-digital-identity-in-decentralized-systems-69ab615473f6)
