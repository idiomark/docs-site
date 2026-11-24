# IdiomarkG - 面向游戏玩家的 Idiomark

Idiomark 的可移植游戏身份基础设施。

## 概述

IdiomarkG（PEP-4）为 Idiomark 扩展了游戏专用类型，用于创建可移植的跨平台游戏身份。它支持：

- **跨平台身份** - 覆盖 Steam、Xbox、PlayStation、Epic 等平台的统一档案
- **NPC 个性化** - 游戏能够适应玩家个性
- **更好的匹配** - 基于个性 + 技能的匹配
- **社交发现** - 志同道合的玩家相互找到彼此

## 文档

| 文档 | 说明 |
|----------|-------------|
| [上手指南](./GETTING_STARTED.md) | 快速开始指南与示例 |
| [API 参考](./API_REFERENCE.md) | 完整 API 文档 |
| [测试指南](./TESTING.md) | 如何测试 IdiomarkG 集成 |
| [PEP-4 规范](/whitepaper/peps/pep-0004) | 协议规范 |

## 快速示例

```typescript
import { IdiomarkGNormalizer, validateIdiomarkGFile } from '@idiomark/core'

const normalizer = new IdiomarkGNormalizer()

// Normalize raw gaming data
const profile = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer123',
      verified: true,
      games: [
        { app_id: '730', name: 'Counter-Strike 2', playtime_minutes: 5000, genres: ['fps'] }
      ]
    }
  ]
})

// Result includes inferred play style
console.log(profile.play_style.archetype) // ['fighter']
console.log(profile.play_style.competition) // 0.85+
```

## 核心类型

| 类型 | 说明 |
|------|-------------|
| `PlayStyle` | 你如何对待游戏（原型、竞技性、合作性） |
| `PlatformPresence` | 你在哪些平台游戏（Steam、Xbox、PS、Epic 等） |
| `AchievementRecord` | 你取得过什么（重要成就、统计数据） |
| `SocialGraph` | 你和谁一起游戏（好友、公会、战队） |
| `SkillProfile` | 你的水平如何（段位、MMR、战绩） |

## 架构

```
Raw Platform Data (Steam, Xbox, Riot, etc.)
         ↓
    IdiomarkG Normalizer
         ↓
   IdiomarkG Gaming Profile
         ↓
    Consumer Apps
  (NPCs, Matchmaking, Social)
```

## 支持的平台

| 平台 | API 状态 | 优先级 |
|----------|------------|----------|
| Steam | 优秀 | P0 |
| Xbox | 良好 | P0 |
| PlayStation | 非官方 | P0 |
| Epic Games | 良好 | P0 |
| Riot Games | 官方 | P0 |
| Discord | 良好 | P1 |
| Nintendo | 较差 | P1 |
| Roblox | 有限 | P2 |

## 相关内容

- Idiomark Core - 核心协议实现
- [PEP 体系](/whitepaper/peps) - 协议扩展提案
- [游戏身份博客](/blog/2025/01/22/why-gaming-identity-is-the-killer-feature) - 为什么游戏身份至关重要

## 许可证

BUSL 1.1
