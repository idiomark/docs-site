---
title: Twitter
sidebar_label: Twitter
---

# @idiomark/adapter-twitter

Twitter/X 适配器，用于 Idiomark（个性画像协议）提取系统。

## 概述

本适配器从 Twitter API v2 获取数据并提取用于分析的个性信号。支持获取：

- 用户资料信息
- 用户推文（支持日期过滤）
- 推文回复
- 转发推文（作为兴趣信号）
- 点赞推文（作为价值观信号）

## 安装

```bash
npm install @idiomark/adapter-twitter
```

## 身份验证

### 获取 Twitter Bearer Token

使用本适配器需要来自 Twitter 开发者门户的 Twitter API Bearer Token：

1. 访问 [developer.twitter.com](https://developer.twitter.com/)
2. 创建开发者账号或登录
3. 创建新的 Project/App
4. 进入 **Keys and tokens**
5. 生成 **Bearer Token**（位于"Authentication tokens"下）
6. 复制该令牌 - 初始化适配器时需要用到

### API 访问层级

Twitter API v2 有不同的访问层级，速率限制各不相同：

| 层级 | 请求数 | 窗口 | 费用 | 功能 |
|------|----------|--------|------|----------|
| **Free** | 15 | 15 分钟 | 免费 | 推文查询、用户查询 |
| **Basic** | 100 | 24 小时 | $100/月 | 搜索、转推、点赞 |
| **Pro** | 300 | 3 小时 | $5,000/月 | 全量搜索、过滤 |
| **Enterprise** | 1000+ | 1 小时 | 定制 | 全部功能 + 流式传输 |

**注意：** 创建适配器时请指定你的层级，以获得准确的速率限制：

```typescript
const adapter = createTwitterAdapter(bearerToken, { tier: 'free' })
```

## 快速开始

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

// 使用你的 bearer token 初始化
const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!, {
  tier: 'free' // 或 'basic'、'pro'、'enterprise'
})

// 获取用于个性分析的结构化输出
const result = await adapter.getStructuredOutput({
  limit: 100,              // 最多获取的推文数
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})

console.log(result)
```

## API 参考

### TwitterAdapter

用于从 Twitter 获取数据的主类。

#### 构造函数

```typescript
new TwitterAdapter(auth: TwitterAuth, tier?: TwitterAPITier)
```

**参数：**
- `auth.bearerToken` - 你的 Twitter API Bearer Token
- `auth.userId` - （可选）Twitter 用户 ID
- `auth.username` - （可选）Twitter 用户名
- `tier` - API 访问层级：`'free' | 'basic' | 'pro' | 'enterprise'`（默认：`'free'`）

#### 方法

##### `authenticate()`

与 Twitter API 进行身份验证并获取用户信息。

```typescript
await adapter.authenticate()
```

返回 `Promise<boolean>` - 认证成功时为 true。

##### `fetchData(options)`

从 Twitter 获取原始内容。

```typescript
const content = await adapter.fetchData({
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date(),
  includeReplies: true,
  includeRetweets: true,
  includeLikes: true
})
```

返回 `Promise<RawContent[]>`

##### `fetchUser()`

获取详细的用户资料信息。

```typescript
const user = await adapter.fetchUser()
console.log(user) // TwitterUser
```

##### `normalize(raw)`

将原始推文规范化为标准 Idiomark 格式。

```typescript
const normalized = adapter.normalize(rawTweet)
```

##### `getStructuredOutput(options)`

获取并返回带个性信号的结构化输出。

```typescript
const output = await adapter.getStructuredOutput({
  limit: 100,
  includeReplies: true
})

console.log(output)
// {
//   rawContent: string[],
//   metadata: { sampleSize, timeframe, sources, ... },
//   personalitySignals: { voice, communication, interests, values, humor }
// }
```

##### `getRateLimitStats()`

获取当前速率限制状态。

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   tier: 'free',
//   requestsMade: 5,
//   maxRequests: 15,
//   remaining: 10,
//   resetsAt: Date
// }
```

### 便捷函数

#### `createTwitterAdapter(bearerToken, options)`

用于创建新适配器实例的工厂函数。

```typescript
const adapter = createTwitterAdapter(bearerToken, {
  userId: '123456789',
  username: 'username',
  tier: 'free'
})
```

#### `fetchUserTweets(bearerToken, options)`

无需创建适配器实例的快速获取方式。

```typescript
const result = await fetchUserTweets(bearerToken, {
  limit: 50,
  includeLikes: true
})
```

## 数据类型

### TwitterAdapterOutput

```typescript
interface TwitterAdapterOutput {
  rawContent: string[]              // 所有推文文本内容
  metadata: {
    sampleSize: number              // 条目总数
    timeframe: {
      from: string                  // ISO 日期
      to: string                    // ISO 日期
    }
    sources: string[]               // ['twitter']
    tweetCount: number              // 原创推文
    replyCount: number              // 回复
    retweetCount: number            // 转推
    likeCount: number               // 点赞的推文
  }
  personalitySignals?: {
    voice: {
      hashtags: string[]            // 前 20 个话题标签
      emojiUsage: Array<{           // 前 10 个表情符号及次数
        emoji: string
        count: number
      }>
      commonPhrases: string[]       // 常见的 2-3 词短语
    }
    communication: {
      threadCount: number           // 自回复（会话串）
      replyCount: number            // 回复总数
      selfReplyCount: number        // 对自己推文的回复
    }
    interests: {
      hashtags: string[]            // 主要话题标签
      mentions: string[]            // 前 20 个被提及的账号
      domains: string[]             // 分享 URL 的域名
    }
    values: {
      likedTopics: string[]         // 来自点赞推文的主题
      retweetedTopics: string[]     // 来自转推内容的主题
    }
    humor: {
      sarcasmIndicators: string[]   // 检测到的讽刺模式
      jokePatterns: string[]        // 玩笑类推文样本
    }
  }
}
```

### TwitterFetchOptions

```typescript
interface TwitterFetchOptions {
  limit?: number                   // 最大推文数（默认：100）
  startDate?: Date                 // 按起始日期过滤
  endDate?: Date                   // 按结束日期过滤
  includeReplies?: boolean         // 获取回复（默认：false）
  includeRetweets?: boolean        // 获取转推（默认：false）
  includeLikes?: boolean           // 获取点赞的推文（默认：false）
  maxRepliesPerTweet?: number      // 每条推文的最大回复数（默认：10）
  maxLikes?: number                // 最多获取的点赞数（默认：100）
}
```

## 错误处理

适配器提供了特定的错误类型：

```typescript
import {
  TwitterAdapterError,
  TwitterRateLimitError,
  TwitterAuthError,
  TwitterFetchError
} from '@idiomark/adapter-twitter'

try {
  const result = await adapter.getStructuredOutput()
} catch (error) {
  if (error instanceof TwitterRateLimitError) {
    console.log(`Rate limited. Retry after: ${error.retryAfter}ms`)
  } else if (error instanceof TwitterAuthError) {
    console.log('Authentication failed. Check your bearer token.')
  } else if (error instanceof TwitterFetchError) {
    console.log(`Fetch error: ${error.message}`)
  }
}
```

## 速率限制

适配器包含自动速率限制：

- 达到限制时自动等待
- 跟踪剩余请求数
- 可按 API 层级配置
- 接近限制时记录警告

查看当前状态：

```typescript
const stats = adapter.getRateLimitStats()
console.log(`${stats.remaining} requests remaining`)
console.log(`Resets at: ${stats.resetsAt}`)
```

## 个性信号提取

适配器自动从获取的内容中提取个性信号：

### 语音分析
- 话题标签的频率和模式
- 按频率统计的表情符号使用
- 常用短语（n-gram 提取）

### 沟通模式
- 会话串检测（自回复）
- 回复频率
- 互动模式

### 兴趣与领域
- 来自话题标签的主题
- 有影响力账号的提及
- 链接域名

### 价值观
- 来自点赞推文的主题
- 来自转推内容的主题

### 幽默与讽刺
- 讽刺指标检测（`/s`、`jk` 等）
- 玩笑模式检测（双关语、铺垫/笑点结构）

## 用法示例

### 基本用法

```typescript
import { createTwitterAdapter } from '@idiomark/adapter-twitter'

const adapter = createTwitterAdapter(process.env.TWITTER_BEARER_TOKEN!)

// 获取最近 90 天的推文
const result = await adapter.getStructuredOutput({
  limit: 200,
  includeReplies: true,
  includeRetweets: true
})

console.log(`Fetched ${result.metadata.sampleSize} items`)
console.log(`Top hashtags: ${result.personalitySignals?.voice.hashtags}`)
```

### 按日期过滤获取

```typescript
// 获取特定日期范围内的推文
const result = await adapter.getStructuredOutput({
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  limit: 500
})
```

### 获取用户资料

```typescript
const user = await adapter.fetchUser()
console.log(`@${user.username}: ${user.description}`)
console.log(`Followers: ${user.public_metrics?.followers_count}`)
```

### 规范化单条推文

```typescript
const content = await adapter.fetchData({ limit: 10 })
for (const item of content) {
  const normalized = adapter.normalize(item)
  console.log({
    id: normalized.id,
    type: normalized.type,
    text: normalized.text,
    hashtags: normalized.metadata?.hashtags
  })
}
```

### 错误处理示例

```typescript
import { TwitterRateLimitError, TwitterAuthError } from '@idiomark/adapter-twitter'

async function fetchWithRetry() {
  try {
    return await adapter.getStructuredOutput({ limit: 100 })
  } catch (error) {
    if (error instanceof TwitterRateLimitError) {
      console.log('Rate limited, waiting...')
      await new Promise(r => setTimeout(r, error.retryAfter || 60000))
      return fetchWithRetry() // 重试
    } else if (error instanceof TwitterAuthError) {
      console.error('Invalid credentials')
      throw error
    }
    throw error
  }
}
```

## 限制

- **Free 层级**：每 15 分钟仅 15 次请求
- **Search API**：需要 Basic 层级或更高
- **全量归档**：需要 Enterprise 层级
- **流式传输**：本适配器不支持

## 许可证

BUSL 1.1

## 参与贡献

欢迎贡献！请先阅读贡献指南。

## 支持

相关问题请参考：
- **本适配器**：在 GitHub 上创建 issue
- **Twitter API**：查看 [Twitter API 文档](https://developer.twitter.com/en/docs/twitter-api)
- **Idiomark**：参见主包文档
