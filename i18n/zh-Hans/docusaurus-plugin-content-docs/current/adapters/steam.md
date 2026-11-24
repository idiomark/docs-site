---
title: Steam
sidebar_label: Steam
---

# Idiomark Steam 适配器

通过 Steam Web API 获取游戏库、成就、评价和个人资料数据，用于个性分析。

## 功能特性

- ✅ 带游玩时长统计的游戏库
- ✅ 成就数据（全成就模式）
- ✅ 用户评价（用于个性分析的丰富文本内容）
- ✅ 创意工坊贡献（创造力信号）
- ✅ 好友列表（社交关系）
- ✅ 个人资料信息
- ✅ 速率限制（每分钟 300 次请求）
- ✅ 从自定义 URL 自动解析 Steam ID

## 身份验证

需要 **Steam Web API 密钥**：

1. 在 [steamcommunity.com/dev](https://steamcommunity.com/dev) 获取你的 API 密钥
2. 使用你的 Steam 账号注册
3. 在本适配器中使用该密钥

```typescript
import { createSteamAdapter } from '@idiomark/adapter-steam'

const adapter = createSteamAdapter('YOUR_API_KEY', {
  steamId: '76561198000000000', // 可选
  username: 'gaben' // 可选的自定义 URL 名称
})

// 身份验证
await adapter.authenticate()

// 获取数据
const data = await adapter.getStructuredOutput({
  includeLibrary: true,
  includeAchievements: true,
  includeReviews: true,
  includeWorkshop: true
})
```

## 提取的个性信号

| 信号类型 | 描述 |
|-------------|-------------|
| **游戏风格** | 全成就型、探索型、竞技型、社交型或休闲型 |
| **类型偏好** | 玩得最多的游戏类型 |
| **投入程度** | 低、中、高或极高（基于游玩时长） |
| **成就完成率** | 已解锁成就的百分比 |
| **社交游戏** | 合作 vs 竞技游玩时长分析 |
| **沟通** | 评价文本分析（情感、词汇） |
| **创造力** | 创意工坊贡献和模组 |

## 使用的 API 端点

| 端点 | 用途 |
|----------|---------|
| `ISteamUser/GetPlayerSummaries` | 个人资料数据 |
| `IPlayerService/GetOwnedGames` | 游戏库 |
| `ISteamUserStats/GetPlayerAchievements` | 成就 |
| `ISteamUser/GetReviews` | 用户评价 |
| `ISteamRemoteStorage/GetPublishedFileDetails` | 创意工坊物品 |
| `ISteamUser/GetFriendList` | 好友列表 |
| `ISteamUser/ResolveVanityURL` | 用户名转 Steam ID |

## 速率限制

- **每分钟 300 次请求**（保守限制）
- 每天约 100,000 次调用（Steam 实际限制）
- 内置自动节流

## 数据类型

```typescript
interface SteamProfileStats {
  totalGames: number
  totalPlaytime: number // 小时
  favoriteGenres: string[]
  achievementCount: number
  achievementCompletionRate: number
  reviewCount: number
  workshopContributions: number
  friendCount: number
  accountAge: number // 天
  mostPlayedGames: Array<{
    name: string
    playtime: number
  }>
  genrePreferences: Array<{
    genre: string
    totalPlaytime: number
    gameCount: number
  }>
}
```

## 许可证

BUSL 1.1
