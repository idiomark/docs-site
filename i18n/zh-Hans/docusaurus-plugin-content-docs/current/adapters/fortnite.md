---
title: Fortnite
sidebar_label: Fortnite
---

# Fortnite 适配器

Idiomark 适配器，用于从 Fortnite 玩家统计数据和对局历史中提取个性数据。

## 功能特性

- 🎯 **玩家统计** - K/D 比、胜率、对局数
- 🏆 **对局历史** - 包含名次和表现的近期对局
- 📊 **游戏风格分析** - 激进型、策略型、建造型等
- 🎮 **模式偏好** - 单排、双排、小队偏好
- ⏱️ **时间模式** - 玩家的游玩时间和时段
- 💡 **个性洞察** - 团队协作、坚持性、创造力、竞争性

## 安装

```bash
npm install @idiomark/adapter-fortnite
```

## 用法

```typescript
import {
  createFortniteAdapter,
  fetchFortniteStats,
} from "@idiomark/adapter-fortnite";

// 基本用法
const adapter = createFortniteAdapter(
  process.env.FORTNITE_API_KEY,
  "player_username",
  { platform: "epic" },
);

// 获取统计数据
const output = await adapter.getStructuredOutput({
  includeMatches: true,
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
  limit: 100,
});

console.log(output.personalitySignals);
```

### 配合 CLI 使用

```bash
# 从 Fortnite 个人资料提取数据
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  -o personality.json

# 带选项
idiomark extract --fortnite \
  --api-key xxx \
  --account-name player_username \
  --platform epic \
  --include-matches \
  -o personality.json
```

## 身份验证

### API 密钥

由于 Epic Games 没有提供公开的统计数据 API，Fortnite 适配器使用第三方追踪 API。

常用选项：

- **FortniteTracker API** - [https://fortnitetracker.com/](https://fortnitetracker.com/)
- **FortniteAPI** - [https://fortnite-api.com/](https://fortnite-api.com/)
- **FNTracker** - [https://fntracker.net/](https://fntracker.net/)

1. 在你选择的追踪服务注册 API 密钥
2. 创建适配器时使用该 API 密钥

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");
```

### 安全提示

**警告**：请像对待密码一样对待你的 Fortnite API 密钥。切勿将其提交到版本控制中。

## 提取的个性信号

### 游戏风格分析

| 风格          | K/D 范围 | 指标                    |
| -------------- | --------- | ----------------------------- |
| **激进型** | 3.0+      | 高击杀数、低生存时间 |
| **策略型**  | &lt;1.5   | 高名次、低死亡数    |
| **建造型**    | 1.5-3.0   | 富有创意的建造模式    |
| **均衡型**   | 1.5-3.0   | 战斗与建造兼顾    |

### 价值观分析

- **竞争性** - 基于 K/D 比和胜率
- **团队协作** - 双排/小队胜率与单排对比
- **策略思维** - 进入前 10 名次的稳定性
- **坚持性** - 总对局数和累计游戏时长
- **创造力** - 检测到的建造/编辑行为

### 兴趣

- 偏爱的游戏模式（单排、双排、小队）
- 武器偏好（突击步枪、霰弹枪、狙击枪等）
- 地图偏好
- 播放列表兴趣

## 配置选项

| 选项            | 类型    | 默认值   | 描述                       |
| ----------------- | ------- | --------- | --------------------------------- |
| `apiKey`          | string  | 必填  | 来自追踪服务的 API 密钥      |
| `accountName`     | string  | 必填  | 玩家用户名或 Epic ID        |
| `platform`        | string  | 'epic'    | 'epic'、'psn'、'xbl' 或 'switch' |
| `trackerUrl`      | string  | undefined | 自定义追踪 API URL            |
| `limit`           | number  | 100       | 最多获取的对局数              |
| `includeMatches`  | boolean | false     | 包含对局历史             |
| `includeSolo`     | boolean | true      | 包含单排模式数据           |
| `includeDuo`      | boolean | true      | 包含双排模式数据            |
| `includeSquad`    | boolean | true      | 包含小队模式数据          |
| `includeCreative` | boolean | false     | 包含创造模式数据       |
| `startDate`       | Date    | undefined | 过滤该日期之后的对局     |
| `endDate`         | Date    | undefined | 过滤该日期之前的对局    |

## 示例

### 分析玩家表现

```typescript
const adapter = createFortniteAdapter(apiKey, "Ninja");

const output = await adapter.getStructuredOutput({
  includeMatches: true,
  limit: 50,
});

// 获取表现指标
console.log("K/D:", output.metadata.kd);
console.log("Win Rate:", `${(output.metadata.winRate * 100).toFixed(1)}%`);
console.log("Playstyle:", output.personalitySignals.gaming.playstyle);
```

### 对比单排与团队表现

```typescript
const adapter = createFortniteAdapter(apiKey, "player_username");

const output = await adapter.getStructuredOutput({
  includeSolo: true,
  includeDuo: true,
  includeSquad: true,
});

const teamwork = output.personalitySignals.values.teamwork;
console.log(`Teamwork Score: ${(teamwork * 100).toFixed(0)}%`);
```

## 速率限制

- **每分钟 60 次请求**（因追踪 API 而异）
- 触发速率限制时自动按指数退避重试

## 注意事项

- Epic Games 没有提供玩家统计数据的公开 API
- 本适配器使用的第三方追踪 API 可能有自己的速率限制
- 对局历史的可用性取决于追踪服务
- 部分平台（PSN、XBL）的数据访问可能受限

## 许可证

BUSL 1.1
