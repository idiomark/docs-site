# IdiomarkG 上手指南

使用 IdiomarkG（面向游戏玩家的 Idiomark）创建可移植游戏身份档案的快速上手指南。

## 什么是 IdiomarkG？

IdiomarkG 专门面向游戏场景扩展了 Idiomark。它捕获：

- **游戏风格**：你如何对待游戏（原型、竞技性、合作性、探索性）
- **平台足迹**：你在哪些平台游戏（Steam、Xbox、PlayStation、Epic 等）
- **成就记录**：你取得过什么（稀有成就、统计数据）
- **社交图谱**：你和谁一起游戏（好友信息、公会、战队）
- **技能画像**：你的水平如何（段位、MMR、战绩数据）

## 为什么需要 IdiomarkG？

玩家面临身份割裂的问题：

1. **平台锁定**：Steam 成就不显示在 Xbox 上
2. **人格无法迁移**：NPC 无法适应你的游戏风格
3. **匹配维度有限**：只看技能，不看个性
4. **社交孤岛**：好友列表被困在各自平台里

IdiomarkG 通过提供 **可移植的游戏身份基础设施** 来解决这些问题，平台、游戏和服务都可以直接消费。

## 快速开始

### 方式一：编程方式使用

```typescript
import {
  IdiomarkGNormalizer,
  createEmptyPlayStyle,
  validateIdiomarkGFile
} from '@idiomark/core'

// Create normalizer instance
const normalizer = new IdiomarkGNormalizer()

// Normalize raw platform data
const gamingProfile = normalizer.normalize({
  platforms: [
    {
      platform: 'steam',
      account_id: '76561198000000000',
      display_name: 'ProGamer123',
      verified: true,
      games: [
        { app_id: '730', name: 'Counter-Strike 2', playtime_minutes: 5000, genres: ['fps'] },
        { app_id: '1172470', name: 'Apex Legends', playtime_minutes: 3000, genres: ['battle_royale'] }
      ],
      stats: {
        total_achievements: 150,
        total_games: 25,
        total_playtime_minutes: 15000
      }
    }
  ]
})

console.log(gamingProfile.play_style.archetype) // ['fighter']
console.log(gamingProfile.play_style.competition) // 0.85+ (high competition)
```

### 方式二：手动创建 IdiomarkG 档案

```typescript
import {
  createEmptyPlayStyle,
  createEmptyPlatformPresence,
  createEmptyAchievementRecord,
  createEmptySocialGraph,
  createEmptySkillProfile,
  validateIdiomarkGFile
} from '@idiomark/core'

// Build profile piece by piece
const playStyle = {
  ...createEmptyPlayStyle(),
  archetype: ['explorer', 'social'],
  competition: 0.3,
  cooperation: 0.8,
  exploration: 0.9
}

const profile = {
  idiomark: '1.0.0',
  personality: {},
  extensions: {
    idiomarkg: {
      version: '1.0.0',
      gaming: {
        play_style: playStyle,
        platforms: createEmptyPlatformPresence(),
        achievements: createEmptyAchievementRecord(),
        social: createEmptySocialGraph(),
        skill_profile: createEmptySkillProfile()
      }
    }
  }
}

// Validate
const result = validateIdiomarkGFile(profile)
if (result.valid) {
  console.log('Valid IdiomarkG profile!')
}
```

### 方式三：使用辅助函数

```typescript
import {
  mmrToSkillLevel,
  calculateWinRate
} from '@idiomark/core'

// Convert MMR to skill level
const skill = mmrToSkillLevel(2500) // 'advanced'

// Calculate win rate
const winRate = calculateWinRate(60, 40) // 0.6 (60%)
```

## 核心概念

### 游戏风格原型

| 原型 | 说明 | 典型游戏 |
|-----------|-------------|---------------|
| **Builder（建造者）** | 创建、搭建、设计 | Minecraft、Cities: Skylines |
| **Fighter（战斗者）** | 竞技、注重对抗 | CS2、Valorant、Street Fighter |
| **Explorer（探索者）** | 发现、调查 | Zelda、Skyrim、No Man's Sky |
| **Social（社交者）** | 多人、社区驱动 | MMO、Among Us |
| **Creator（创作者）** | 制作内容、模组 | Roblox、Dreams |

### 游戏平台

| 平台 | API 状态 | 可获取数据 |
|----------|------------|----------------|
| **Steam** | 优秀 | 游戏、成就、游戏时长 |
| **Xbox** | 良好 | 成就、好友 |
| **PlayStation** | 非官方 | 奖杯、游戏 |
| **Epic Games** | 良好 | Fortnite 数据、账号 |
| **Riot Games** | 官方 | LoL/Valorant 段位、MMR |
| **Discord** | 良好 | 关联账号、动态 |

### 游戏类型

- `fps` - 第一人称射击
- `moba` - 多人在线战术竞技
- `rpg` - 角色扮演
- `strategy` - RTS、回合制策略
- `sports` - 体育模拟
- `racing` - 竞速
- `puzzle` - 益智解谜
- `sandbox` - 创造/开放世界
- `mmo` - 大型多人在线
- `battle_royale` - 大逃杀

## 使用场景

### 1. NPC 个性化

```typescript
const profile = await getIdiomarkGProfile(playerId)
const dialogueStyle = profile.play_style.archetype.includes('explorer')
  ? 'curious_and_helpful'
  : 'direct_and_efficient'
```

### 2. 匹配机制增强

```typescript
function calculateCompatibility(p1: PlayStyle, p2: PlayStyle): number {
  const archetypeMatch = p1.archetype.filter(a => p2.archetype.includes(a)).length
  const competitionDiff = Math.abs(p1.competition - p2.competition)
  return (archetypeMatch * 0.5) + ((1 - competitionDiff) * 0.5)
}
```

### 3. 社交发现

```typescript
// Find similar gamers
const similar = gamers.filter(g => {
  const sharedArchetypes = g.play_style.archetype.filter(
    a => myProfile.play_style.archetype.includes(a)
  )
  return sharedArchetypes.length > 0
})
```

## 校验

所有 IdiomarkG 类型都附带 Zod schema，支持运行时校验：

```typescript
import { validatePlayStyle, validateSkillProfile } from '@idiomark/core'

const result = validatePlayStyle({
  archetype: ['invalid'], // Will fail
  competition: 0.5,
  cooperation: 0.5,
  exploration: 0.5,
  preferred_modes: [],
  session: {
    avg_duration_minutes: 60,
    preferred_time: 'evening',
    frequency: 'daily'
  }
})

if (!result.valid) {
  console.log('Errors:', result.errors)
  // { "archetype.0": "Invalid enum value..." }
}
```

## 下一步

- [API 参考](./API_REFERENCE.md) - 完整 API 文档
- [测试指南](./TESTING.md) - 如何测试 IdiomarkG 集成
- [PEP-4 规范](/whitepaper/peps/pep-0004) - 协议规范
