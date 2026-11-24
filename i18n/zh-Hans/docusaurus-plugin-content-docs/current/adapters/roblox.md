---
title: Roblox
sidebar_label: Roblox
---

# Roblox 适配器

Idiomark 适配器，用于从 Roblox 用户资料、游戏和活动中提取个性数据。

## 功能特性

- 🎮 **用户资料** - 提取用户描述和个人简介信息
- 🕹️ **游戏历史** - 分析玩过的游戏和游戏时长
- 👥 **好友活动** - 追踪好友互动
- 📊 **游戏风格分析** - 建造者、战士、探索者、社交玩家检测
- 🏆 **成就追踪** - 了解游戏偏好和目标

## 安装

```bash
npm install @idiomark/adapter-roblox
```

## 用法

```typescript
import { createRobloxAdapter, fetchRobloxUser } from '@idiomark/adapter-roblox'

// 基本用法
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

// 获取用户数据
const output = await adapter.getStructuredOutput({
  includeGames: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### 配合 CLI 使用

```bash
# 从 Roblox 个人资料提取数据
idiomark extract --roblox --cookie .ROBLOSECURITY=xxx -o personality.json

# 带选项
idiomark extract --roblox \
  --cookie .ROBLOSECURITY=xxx \
  --include-games \
  --include-friends \
  -o personality.json
```

## 身份验证

### Cookie（.ROBLOSECURITY）

1. 在浏览器中登录 Roblox
2. 打开开发者工具 → Application → Cookies
3. 找到 `.ROBLOSECURITY` cookie
4. 复制 cookie 值

```typescript
const adapter = createRobloxAdapter('your_cookie_value')
```

### 安全提示

**警告**：请像对待密码一样对待你的 `.ROBLOSECURITY` cookie。切勿将其提交到版本控制中。

## 提取的个性信号

### 游戏风格分析

| 风格 | 指标 |
|--------|-------------|
| **建造者** | 大亨类、建造类、城市类游戏 |
| **战士** | 战斗类、战争类、射击类游戏 |
| **探索者** | 冒险类、生存类游戏 |
| **社交型** | 角色扮演类、休闲类、聊天类游戏 |
| **创作者** | Studio 类、设计类、创作类游戏 |

### 价值观分析

- **社交性** - 基于好友数量和活跃度
- **创造力** - 建造、设计和创作类游戏
- **领导力** - 家族、军事和团队类游戏
- **竞争性** - PvP 和排名类游戏
- **探索性** - 冒险和生存倾向

### 兴趣

- 偏爱的游戏类型（如冒险、Obby、大亨类）
- 玩得最多的游戏
- 偏爱的创作者/开发者
- 群组成员身份

## 配置选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|----------|-------------|
| `cookie` | string | 必填 | `.ROBLOSECURITY` cookie 令牌 |
| `apiKey` | string | undefined | 可选的 API 密钥 |
| `limit` | number | 100 | 最多获取的活动数 |
| `includeGames` | boolean | true | 包含游戏历史 |
| `includeFriends` | boolean | false | 包含好友活动 |
| `includeChat` | boolean | false | 包含聊天历史 |
| `startDate` | Date | undefined | 过滤该日期之后的活动 |
| `endDate` | Date | undefined | 过滤该日期之前的活动 |

## 示例

### 分析游戏偏好

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true,
  limit: 50
})

// 获取游戏风格
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// 输出: ['builder', 'social']

// 获取偏爱的类型
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// 输出: ['Tycoon', 'Building', 'Adventure']
```

### 对比社交与单人游戏

```typescript
const adapter = createRobloxAdapter(process.env.ROBLOX_COOKIE)

const output = await adapter.getStructuredOutput({
  includeGames: true
})

// 1.0 = 完全社交，0.0 = 完全单人
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## 速率限制

- **每分钟 60 次请求**
- 触发速率限制时自动按指数退避重试

## 许可证

BUSL 1.1
