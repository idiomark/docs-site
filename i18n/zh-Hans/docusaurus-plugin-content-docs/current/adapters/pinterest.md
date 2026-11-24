---
title: Pinterest
sidebar_label: Pinterest
---

# @idiomark/adapter-pinterest

Pinterest 适配器，用于 Idiomark（个性与沟通协议）数据提取。

## 功能特性

- **Pin**：带描述、链接和元数据的视觉书签
- **看板（Board）**：反映兴趣和组织模式的收藏集合
- **看板分区**：看板内的子集合
- **评论**：Pin 上的讨论
- **用户资料**：账号信息和统计数据
- **个性信号**：审美偏好、兴趣和沟通模式分析

## 身份验证

使用 OAuth 2.0 与来自 Pinterest API v5 的访问令牌。

### 获取访问令牌

1. 在 https://developers.pinterest.com/ 创建 Pinterest 开发者账号
2. 在 Pinterest 开发者门户创建新应用
3. 使用 OAuth 2.0 流程获取访问令牌
4. 将访问令牌传给适配器

## 速率限制

Pinterest v5 API 允许：
- 已认证请求**每小时 1000 次**
- 速率限制器在接近限制时自动等待
- 使用 `getRateLimitStats()` 查看当前速率限制状态

文档：https://developers.pinterest.com/docs/api/v5/

## 用法

### 基本用法

```typescript
import { PinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = new PinterestAdapter({
  accessToken: 'your_access_token'
})

// 身份验证
await adapter.authenticate()

// 获取数据
const result = await adapter.fetchData({ limit: 100 })

// 获取带个性信号的结构化输出
const structured = await adapter.getStructuredOutput({
  limit: 100,
  includeComments: true,
  includeLikes: true
})

console.log(structured.metadata)
console.log(structured.personalitySignals)
```

### 使用工厂函数

```typescript
import { createPinterestAdapter } from '@idiomark/adapter-pinterest'

const adapter = createPinterestAdapter('your_access_token', {
  userId: 'optional_user_id',
  username: 'optional_username'
})

const data = await adapter.fetchData({ limit: 50 })
```

### 快速数据获取

```typescript
import { fetchUserPinterestData } from '@idiomark/adapter-pinterest'

const result = await fetchUserPinterestData('your_access_token', {
  limit: 100,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31'),
  includeComments: true,
  includeBoards: true
})
```

## 方法

### `authenticate(): Promise<boolean>`

与 Pinterest API 进行身份验证并获取用户资料。

### `fetchData(options): Promise<RawContent[]>`

获取用于个性分析的所有相关数据。

**选项：**
- `limit`：最多获取的条目数（默认：100）
- `startDate`：过滤此日期之后创建的内容
- `endDate`：过滤此日期之前创建的内容
- `includeComments`：包含 Pin 上的评论（默认：false）
- `includeLikes`：包含点赞的 Pin（默认：false）
- `includeBoards`：包含用户看板（默认：true）
- `maxPins`：最多获取的 Pin 数
- `maxBoards`：最多获取的看板数
- `maxComments`：最多获取的评论数
- `maxLikes`：最多获取的点赞数

### `fetchPins(options): Promise<PinterestPin[]>`

从用户资料获取 Pin，支持分页。

### `fetchBoards(options): Promise<PinterestBoard[]>`

从用户资料获取看板，支持分页。

### `fetchBoardSections(boardId, options): Promise<PinterestBoardSection[]>`

获取特定看板内的分区。

### `fetchBoardPins(boardId, options): Promise<PinterestPin[]>`

获取特定看板中的 Pin。

### `fetchComments(options): Promise<PinterestComment[]>`

获取用户 Pin 上的评论。

### `fetchLikes(options): Promise<PinterestLike[]>`

获取用户点赞/保存的 Pin。

### `fetchUser(): Promise<PinterestUser>`

获取用户资料信息。

### `getStructuredOutput(options): Promise<PinterestAdapterOutput>`

获取数据并返回带个性信号的结构化输出。

### `getRateLimitStats()`

返回当前速率限制统计：
- `requestsMade`：当前窗口内已发出的请求数
- `maxRequests`：每个窗口允许的最大请求数
- `remaining`：当前窗口内剩余的请求数
- `resetsAt`：速率限制窗口重置时间

### `normalize(raw): NormalizedContent`

将原始 Pinterest 内容规范化为标准 Idiomark 格式。

## 数据类型

### Pin

表示一个视觉书签，包含：
- `id`：唯一标识符
- `title`：Pin 标题
- `description`：Pin 描述
- `link`：来源 URL
- `media`：媒体信息（图片、视频）
- `created_at`：创建时间戳
- `metrics`：互动指标（保存数、评论数）

### Board

表示一个精选收藏集，包含：
- `id`：唯一标识符
- `name`：看板名称
- `description`：看板描述
- `category`：看板类别
- `pin_count`：看板中的 Pin 数量
- `follower_count`：粉丝数量
- `privacy`：隐私设置（PUBLIC、SECRET 等）

### Comment

表示 Pin 上的一条讨论，包含：
- `id`：唯一标识符
- `text`：评论文本
- `created_at`：创建时间戳
- `likes`：点赞数
- `reply_count`：回复数

### 个性信号

适配器提取的个性信号包括：

- **Voice**：常用短语、描述长度、类别
- **兴趣**：看板名称、Pin 域名、类别
- **审美**：Pin/看板数量、富媒体使用、偏爱的颜色
- **沟通**：评论模式、情感分析

## 错误处理

适配器提供了特定的错误类型：

```typescript
import {
  PinterestAdapterError,
  PinterestRateLimitError,
  PinterestAuthError,
  PinterestFetchError
} from '@idiomark/adapter-pinterest'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof PinterestRateLimitError) {
    console.log('Rate limit exceeded, please wait')
  } else if (error instanceof PinterestAuthError) {
    console.log('Authentication failed, check your token')
  } else if (error instanceof PinterestFetchError) {
    console.log('Fetch error:', error.message)
  }
}
```

## 许可证

BUSL 1.1
