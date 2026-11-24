---
title: Xbox
sidebar_label: Xbox
---

# Idiomark Xbox 适配器

通过 Xbox Live API 获取游戏库、成就、剪辑和个人资料数据，用于个性分析。

## 功能特性

- ✅ 带玩家分数（gamerscore）和注册年限的个人资料
- ✅ 带成就数据的游戏库
- ✅ 成就进度追踪
- ✅ 游戏剪辑（内容创作信号）
- ✅ 动态信息流
- ✅ 好友列表与社交关系
- ✅ 速率限制（每分钟 200 次请求）
- ✅ 通过 Microsoft Identity Platform 的 OAuth 2.0 身份验证

## 身份验证

需要 **Microsoft OAuth 2.0** 访问令牌：

1. 在 [Azure Portal](https://portal.azure.com/) 注册你的应用
2. 配置 OAuth 2.0 重定向流程
3. 用户授权后你会收到访问令牌
4. 在本适配器中使用该令牌

```typescript
import { createXboxAdapter } from '@idiomark/adapter-xbox'

const adapter = createXboxAdapter('YOUR_ACCESS_TOKEN', {
  userId: 'xuid(123456789)', // 可选
  gamertag: 'Gamertag' // 可选
})

// 身份验证
await adapter.authenticate()

// 获取数据
const data = await adapter.getStructuredOutput({
  includeProfile: true,
  includeGames: true,
  includeAchievements: true,
  includeClips: true,
  includeActivity: true
})
```

## 提取的个性信号

| 信号类型 | 描述 |
|-------------|-------------|
| **游戏风格** | 成就导向型、社交型、竞技型、休闲型或创作者型 |
| **类型偏好** | 玩得最多的游戏类型 |
| **投入程度** | 基于每日玩家分数 |
| **创造力** | 剪辑创作频率 |
| **社交游戏** | 多人游戏侧重、派对活动 |
| **价值观** | 投入、创造力、社交参与、竞争性 |

## 使用的 API 端点

| 端点 | 用途 |
|----------|---------|
| Achievements API | 用户成就 |
| Profile API | 用户资料和玩家分数 |
| Titles API | 游戏库 |
| Activity API | 动态信息流 |
| Clips API | 游戏剪辑 |
| People/Social API | 好友列表 |

## 速率限制

- **每分钟 200 次请求**（保守限制）
- 内置自动节流

## 数据类型

```typescript
interface XboxProfileStats {
  totalGames: number
  totalGamerscore: number
  totalAchievements: number
  achievementCompletionRate: number
  clipCount: number
  screenshotCount: number
  friendCount: number
  accountAge: number // 天
  favoriteGenres: string[]
  mostPlayedGames?: Array<{
    name: string
    gamerscore: number
  }>
  activityLevel: 'low' | 'medium' | 'high'
}
```

## 身份验证流程

Xbox 适配器需要 OAuth 2.0 访问令牌。生产环境使用流程：

1. **注册应用**：在 Azure Portal
2. **重定向用户**：到 Microsoft 登录页
3. **接收回调**：获得授权码
4. **兑换代码**：换取访问令牌
5. **获取 XUID**：从 Xbox 资料服务

## 许可证

BUSL 1.1
