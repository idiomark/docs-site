---
title: Minecraft
sidebar_label: Minecraft
---

# Minecraft 适配器

Idiomark 适配器，用于从 Minecraft 服务器日志和玩家互动中提取个性数据。

## 功能特性

- 🎮 **多种日志格式支持** - 原版（Vanilla）、Bukkit、Spigot、Paper、Forge
- 💬 **聊天分析** - 提取玩家消息和沟通模式
- 🏆 **成就追踪** - 解析成就与进度（advancements）
- 📊 **玩家统计** - 分析游戏风格、活动和偏好
- 🌍 **世界追踪** - 检测玩家偏好的世界和维度
- 🎯 **战斗分析** - 了解 PvP 与 PvE 倾向

## 安装

```bash
npm install @idiomark/adapter-minecraft
```

## 用法

```typescript
import { createMinecraftAdapter, fetchMinecraftLogs } from '@idiomark/adapter-minecraft'

// 基本用法
const adapter = createMinecraftAdapter('./logs/latest.log', {
  username: 'PlayerName',
  serverType: 'vanilla'
})

// 获取日志
const output = await adapter.getStructuredOutput({
  limit: 1000,
  includeSystemMessages: true,
  playerFilter: 'PlayerName'
})

console.log(output.personalitySignals)
```

### 配合 CLI 使用

```bash
# 从服务器日志提取数据
idiomark extract --minecraft --log-path ./logs/latest.log -o personality.json

# 带选项
idiomark extract --minecraft \
  --log-path ./logs/latest.log \
  --player-filter PlayerName \
  --limit 1000 \
  -o personality.json
```

## 日志格式支持

### 原版 Minecraft

```
[12:34:56] [Server] Steve joined the game
[12:35:01] [Server] <Steve> Hello everyone!
```

### Bukkit/Spigot/Paper

```
[12:34:56] [INFO] Steve logged in
[12:35:01] [INFO] Steve: Hello everyone!
```

### 现代 Log4j 格式（1.14+）

```
[12:34:56] [Server thread/INFO]: Steve joined the game
[12:35:01] [Server thread/INFO]: <Steve> Hello everyone!
```

## 提取的个性信号

### 语音与沟通
- 常用语和俚语使用
- 表情符号使用模式
- 平均消息长度
- 指令使用频率

### 兴趣与活动
- 偏爱的物品（在聊天中提及）
- 偏爱的生物
- 建造 vs 挖矿 vs PvP 的侧重
- 世界和维度偏好

### 游戏风格
- 游戏风格检测（建造者、战士、探索者、红石玩家、社交玩家）
- 偏好的游玩时段
- 游玩最多的世界
- 成就专注领域

### 价值观
- **合作** - 帮助他人、团队协作
- **领导力** - 指导玩家、服务器指令
- **创造力** - 建造、设计
- **探索** - 发现新区域
- **PvP 倾向** - 战斗 vs 和平侧重

## 配置

### 日志路径

适配器需要访问 Minecraft 日志文件：

- **服务器日志**：`logs/latest.log`
- **玩家日志**：`logs/username.log`（如果可用）

### 选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|----------|-------------|
| `logPath` | string | 必填 | 日志文件路径 |
| `username` | string | undefined | 按特定玩家过滤 |
| `serverType` | string | 'vanilla' | 服务器格式检测 |
| `limit` | number | 1000 | 最多解析的消息数 |
| `includeSystemMessages` | boolean | true | 包含加入、离开、死亡消息 |
| `playerFilter` | string | undefined | 仅包含该玩家的消息 |

## 速率限制

无 API 速率限制 - 仅处理本地日志文件。

## 示例

### 分析玩家行为

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  playerFilter: 'Steve',
  limit: 500
})

// 获取游戏风格
console.log('Playstyle:', output.personalitySignals.gaming.playstyle)
// 输出: ['builder', 'explorer']

// 获取兴趣
console.log('Interests:', output.personalitySignals.interests)
// 输出: { mentionedItems: ['diamond', 'redstone'], ... }
```

### 对比多名玩家

```typescript
const adapter = createMinecraftAdapter('./logs/latest.log')

const output = await adapter.getStructuredOutput({
  includeSystemMessages: false
})

// 获取所有提及的玩家
const players = output.metadata.playersSeen
console.log('Players seen:', players)
```

## 许可证

BUSL 1.1
