---
title: Instagram
sidebar_label: Instagram
---

# @idiomark/adapter-instagram

Instagram 适配器，通过 Instagram Graph API 进行 Idiomark 数据提取。

## 功能特性

- **用户资料**：个人简介、网站、粉丝/关注数、媒体数量
- **帖子**：带文字说明和话题标签的照片、视频和轮播相册
- **快拍（Story）**：带提及和贴纸的 24 小时限时内容
- **评论**：讨论与互动，支持回复
- **Reels**：短视频内容过滤
- **话题标签**：提取并分析话题标签使用情况

## 身份验证

使用 OAuth 2.0 与来自 Instagram Graph API 的访问令牌。

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

const adapter = new InstagramAdapter({
  accessToken: 'your_access_token',
  userId: 'optional_user_id'
})

await adapter.authenticate()
```

## 速率限制

- **请求**：每个用户访问令牌每小时 200 次
- **速率限制响应头**：`x-ratelimit-remaining` 和 `x-ratelimit-reset`
- **重试**：超出速率限制时自动按指数退避重试
- **文档**：https://developers.facebook.com/docs/instagram-api/

## 用法

```typescript
import { InstagramAdapter } from '@idiomark/adapter-instagram'

// 初始化适配器
const adapter = new InstagramAdapter({
  accessToken: process.env.INSTAGRAM_ACCESS_TOKEN
})

// 身份验证
await adapter.authenticate()

// 获取用于个性分析的数据
const content = await adapter.fetchData({
  limit: 100,
  includeReplies: true,
  includeStories: true,
  includeReels: true,
  includeComments: true
})

// 或使用特定方法
const posts = await adapter.fetchPosts({ limit: 50 })
const stories = await adapter.fetchStories({ limit: 25 })
const comments = await adapter.fetchComments({ limit: 100 })
const reels = await adapter.fetchReels({ limit: 25 })

// 提取原始文本用于个性分析
const result = await adapter.extractRawText({ limit: 100 })
console.log(result.rawContent)
console.log(result.metadata)

// 健康检查
const health = await adapter.healthCheck()

// 获取指标
const metrics = adapter.getMetrics()
console.log(`Requests: ${metrics.requests}`)
console.log(`Calls remaining: ${metrics.callsRemaining}`)
console.log(`Reset time: ${new Date(metrics.resetTime)}`)
```

## 数据类型

| 类型 | 描述 |
|------|-------------|
| `profile` | 用户资料信息 |
| `post` | 帖子（照片、视频、轮播相册） |
| `story` | 限时快拍 |
| `comment` | 评论与回复 |
| `reel` | 短视频内容 |

## API 参考

### `authenticate(): Promise<boolean>`

验证访问令牌并获取用户资料。

### `fetchData(options: FetchOptions): Promise<RawContent[]>`

获取所有内容类型用于个性分析。

选项：
- `limit`：最多获取的条目数（默认：50）
- `startDate`：过滤此日期之后的内容
- `endDate`：过滤此日期之前的内容
- `includeReplies`：包含评论回复（默认：true）
- `includeStories`：包含快拍（默认：true）
- `includeReels`：包含 Reels（默认：true）
- `includeComments`：包含评论（默认：true）

### `fetchPosts(options): Promise<InstagramMedia[]>`

获取用户的媒体帖子，包括照片、视频和轮播相册。

### `fetchStories(options): Promise<InstagramStory[]>`

获取用户的限时快拍（24 小时后过期）。

### `fetchComments(options): Promise<InstagramComment[]>`

获取用户媒体上的评论及嵌套回复。

### `fetchReels(options): Promise<InstagramMedia[]>`

获取 Reels（短视频内容）。

### `normalize(raw: RawContent): NormalizedContent`

将原始 Instagram 内容转换为 Idiomark 规范化格式。

### `healthCheck(): Promise<{ healthy: boolean; latency?: number; error?: string }>`

检查适配器健康状态与 API 连通性。

### `getMetrics(): Metrics`

获取当前速率限制指标和请求统计。

### `reset(): Promise<void>`

重置适配器状态和速率限制跟踪。

### `dispose(): Promise<void>`

清除敏感数据并重置状态。

## 内容结构

每个内容条目包括：
- `id`：唯一标识符
- `type`：内容类型（profile、post、comment）
- `text`：文字说明、评论文本或资料信息
- `created_at`：ISO 时间戳
- `author`：用户信息
- `metrics`：点赞、评论、分享
- `metadata`：平台特定数据（媒体类型、话题标签等）

## 错误处理

适配器会处理：
- 速率限制错误（429）并自动重试
- 身份验证错误（401）并给出清晰的错误信息
- 网络错误并记录日志
- 无效数据并优雅降级

## 许可证

BUSL 1.1
