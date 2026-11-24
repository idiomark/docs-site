---
title: Vrchat
sidebar_label: Vrchat
---

# VRChat 适配器

Idiomark 适配器，用于从 VRChat 用户资料、世界和社交互动中提取个性数据。

## 功能特性

- 🥽 **用户资料** - 提取个人简介和资料信息
- 🌍 **世界历史** - 分析访问过的世界和偏好
- 💬 **聊天分析** - 处理聊天消息和沟通模式
- 👥 **好友活动** - 追踪社交关系
- 🎭 **化身（Avatar）兴趣** - 了解通过化身表达的创意
- 📊 **个性洞察** - 游戏风格、社交 vs 独处、创造力

## 安装

```bash
npm install @idiomark/adapter-vrchat
```

## 用法

```typescript
import { createVRChatAdapter, fetchVRChatUser } from '@idiomark/adapter-vrchat'

// 基本用法
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

// 获取用户数据
const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  includeFriends: true,
  includeChat: true,
  limit: 100
})

console.log(output.personalitySignals)
```

### 配合 CLI 使用

```bash
# 从 VRChat 个人资料提取数据
idiomark extract --vrchat --auth-token xxx -o personality.json

# 带选项
idiomark extract --vrchat \
  --auth-token xxx \
  --include-worlds \
  --include-friends \
  -o personality.json
```

## 身份验证

### Auth Token

1. 在浏览器中登录 VRChat
2. 打开开发者工具 → Application → Local Storage
3. 找到 `authToken` 值
4. 复制该令牌值

```typescript
const adapter = createVRChatAdapter('your_auth_token')
```

### 安全提示

**警告**：请像对待密码一样对待你的 VRChat auth token。切勿将其提交到版本控制中。

## 提取的个性信号

### 游戏风格分析

| 风格 | 指标 |
|--------|-------------|
| **社交型** | 社交世界、休闲实例 |
| **玩家型** | 游戏世界、竞技实例 |
| **探索者** | 世界多样性高、探索频繁 |
| **化身爱好者** | 频繁更换化身、化身相关世界 |

### 价值观分析

- **社交性** - 基于好友数量和社交世界访问情况
- **创造力** - 化身定制和世界创作
- **领导力** - 社区组织、活动
- **探索性** - 世界多样性和发现
- **技术型游戏** - VR 硬件和技术讨论

### 兴趣

- 偏爱的世界类型
- 访问最多的世界
- 化身偏好
- 社交关系

## 配置选项

| 选项 | 类型 | 默认值 | 描述 |
|--------|------|----------|-------------|
| `authToken` | string | 必填 | VRChat API 认证令牌 |
| `apiKey` | string | undefined | 可选的 API 密钥 |
| `limit` | number | 100 | 最多获取的活动数 |
| `includeWorlds` | boolean | true | 包含世界访问历史 |
| `includeFriends` | boolean | false | 包含好友活动 |
| `includeChat` | boolean | false | 包含聊天历史 |
| `startDate` | Date | undefined | 过滤该日期之后的活动 |
| `endDate` | Date | undefined | 过滤该日期之前的活动 |

## 示例

### 分析世界偏好

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeWorlds: true,
  limit: 50
})

// 获取偏爱的类型
console.log('Genres:', output.personalitySignals.interests.favoriteGenres)
// 输出: ['social', 'avatar', 'game']
```

### 了解社交与独处倾向

```typescript
const adapter = createVRChatAdapter(process.env.VRCHAT_AUTH_TOKEN)

const output = await adapter.getStructuredOutput({
  includeChat: true
})

// 1.0 = 完全社交，0.0 = 完全独处
const socialVsSolo = output.personalitySignals.gaming.socialVsSolo
console.log(`Social vs Solo: ${(socialVsSolo * 100).toFixed(0)}%`)
```

## 速率限制

- **每分钟 100 次请求**
- 触发速率限制时自动按指数退避重试

## 许可证

BUSL 1.1
