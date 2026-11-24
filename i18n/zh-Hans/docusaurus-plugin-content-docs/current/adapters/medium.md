---
title: Medium
sidebar_label: Medium
---

# @idiomark/adapter-medium

Medium 适配器，用于 Idiomark（个性与内容画像）数据提取。本适配器从 Medium 获取长篇文章、出版物和用户互动，用于个性分析。

## 功能特性

- **文章**：通过 RSS 订阅源（公开）或 API（已认证）获取完整文章
- **出版物**：用户投稿的精选出版物
- **评论**：用户文章下的回复与讨论
- **高亮标注**：用户在文章中高亮的段落
- **系列**：多部分故事合集
- **写作风格分析**：字数、阅读时长、主题提取

## 身份验证

Medium 适配器支持两种运行模式：

### 1. RSS 订阅源模式（无需身份验证）

通过 Medium 的 RSS 订阅源获取公开文章。只需要用户名。

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  username: 'username-here'
})
```

### 2. OAuth API 模式（已认证）

通过 Medium 的 OAuth API 完全访问用户内容，包括评论和高亮标注。

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-medium-access-token',
  username: 'username-here'
})
```

要获取访问令牌，你需要向 Medium 注册一个应用并完成 OAuth 2.0 流程。详情请参见 [Medium OAuth 文档](https://docs.medium.com/docs/oauth-20)。

## 速率限制

适配器实现了礼貌抓取，速率限制可配置：

- **RSS 订阅源访问**：每分钟最多 30 次请求
- **最小请求间隔**：请求之间间隔 1 秒
- **自动速率限制处理**：达到限制时自动等待

## 用法

### 基本用法（RSS 订阅源）

```typescript
import { MediumAdapter, createMediumAdapter } from '@idiomark/adapter-medium'

// 仅使用用户名创建适配器
const adapter = new MediumAdapter({
  username: 'johndoe'
})

// 获取用户的文章
await adapter.authenticate()
const content = await adapter.fetchData({
  limit: 50,
  startDate: new Date('2024-01-01'),
  endDate: new Date('2024-12-31')
})

// 获取结构化输出用于 Idiomark 分析
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,
  includeReplies: false,
  includeHighlights: false,
  includeSeries: false
})

console.log('Articles fetched:', result.rawContent.length)
console.log('Writing style:', result.personalitySignals?.writingStyle)
```

### 已认证用法（完整 API 访问）

```typescript
import { MediumAdapter } from '@idiomark/adapter-medium'

const adapter = new MediumAdapter({
  accessToken: 'your-access-token',
  username: 'johndoe'
})

await adapter.authenticate()

// 获取所有内容类型
const result = await adapter.getStructuredOutput({
  limit: 100,
  includePublications: true,   // 用户投稿的出版物
  includeReplies: true,        // 用户文章下的评论
  includeHighlights: true,     // 用户的高亮标注
  includeSeries: true          // 多部分系列
})
```

### 便捷函数

```typescript
import { fetchUserPosts, fetchAuthenticatedPosts } from '@idiomark/adapter-medium'

// 快速从 RSS 订阅源获取
const result = await fetchUserPosts('johndoe', {
  limit: 50
})

// 快速带认证获取
const result = await fetchAuthenticatedPosts('your-access-token', {
  limit: 50,
  includeReplies: true
})
```

## 数据类型

| 类型 | 描述 | 需要认证 |
|------|-------------|---------------|
| `post` | 文章和博客帖子 | 否（RSS） |
| `publication` | 精选出版物 | 部分 |
| `comment` | 讨论与回复 | 是 |
| `highlight` | 高亮段落 | 是 |
| `series` | 多部分合集 | 是 |

## 输出结构

```typescript
{
  rawContent: string[]           // 用于分析的文本内容
  metadata: {
    sampleSize: number           // 获取的条目数
    timeframe: {
      from: string              // ISO 起始日期
      to: string                // ISO 结束日期
    }
    sources: string[]           // 包含的数据类型
  }
  personalitySignals?: {
    writingStyle: {
      avgWordCount: number      // 每篇文章平均字数
      avgReadingTime: number    // 平均阅读时长（分钟）
      topics: string[]          // 提取的主题/标签
    }
    interests: {
      tags: string[]            // 使用过的所有标签
      publications: string[]    // 投稿过的出版物
    }
    engagement: {
      totalClaps: number       // 收到的鼓掌（claps）总数
      totalComments: number    // 发表的评论总数
    }
  }
}
```

## 获取选项

```typescript
interface MediumFetchOptions {
  limit?: number              // 最多获取的条目数（默认：50）
  startDate?: Date           // 过滤该日期之后的文章
  endDate?: Date             // 过滤该日期之前的文章
  includeReplies?: boolean    // 包含评论（默认：true）
  includePublications?: boolean // 包含出版物（默认：true）
  includeHighlights?: boolean  // 包含高亮标注（默认：false）
  includeSeries?: boolean      // 包含系列（默认：false）
}
```

## 速率限制管理

```typescript
// 查看速率限制状态
const stats = adapter.getRateLimitStats()
console.log('Requests remaining:', stats.remainingPerMinute)

// 重置速率限制器（谨慎使用）
adapter.resetRateLimiter()
```

## 错误处理

适配器提供了特定的错误类型：

```typescript
import {
  MediumAdapterError,
  MediumAuthError,
  MediumFetchError,
  MediumRateLimitError
} from '@idiomark/adapter-medium'

try {
  await adapter.fetchData({ limit: 100 })
} catch (error) {
  if (error instanceof MediumAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof MediumRateLimitError) {
    console.error('Rate limit exceeded, please wait')
  } else if (error instanceof MediumFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## 限制

1. **公开 API 访问**：Medium 的公开 API 功能有限。大多数功能需要 OAuth 认证。

2. **出版物抓取**：由于 JavaScript 渲染，出版物难以抓取。在没有 API 访问权限的情况下，此功能受限。

3. **互动指标**：鼓掌数和详细指标需要 API 访问权限，且并非所有文章都可用。

4. **历史数据**：RSS 订阅源通常只包含最近的帖子（最后 10-20 篇文章）。

5. **私密内容**：RSS 只能访问公开文章。私密/草稿文章需要完整的 OAuth 认证。

## API 参考

### 类：MediumAdapter

实现了 `@idiomark/core` 中的 `PlatformAdapter` 接口。

#### 方法

- `authenticate(): Promise<boolean>` - 与 Medium 进行身份验证
- `fetchData(options): Promise<RawContent[]>` - 获取所有内容
- `normalize(raw): NormalizedContent` - 将内容规范化为标准格式
- `fetchPosts(options): Promise<MediumPost[]>` - 获取文章
- `fetchPublications(options): Promise<MediumPublication[]>` - 获取出版物
- `fetchComments(options): Promise<MediumComment[]>` - 获取评论
- `fetchHighlights(options): Promise<MediumHighlight[]>` - 获取高亮标注
- `fetchSeries(): Promise<MediumSeries[]>` - 获取系列
- `getStructuredOutput(options): Promise<MediumAdapterOutput>` - 获取格式化输出
- `getRateLimitStats()` - 获取速率限制统计
- `resetRateLimiter()` - 重置速率限制器

### 工厂函数

- `createMediumAdapter(options): MediumAdapter` - 创建适配器实例
- `fetchUserPosts(username, options): Promise<MediumAdapterOutput>` - 快速 RSS 获取
- `fetchAuthenticatedPosts(token, options): Promise<MediumAdapterOutput>` - 快速已认证获取

## 许可证

BUSL 1.1

## 链接

- [Medium API 文档](https://docs.medium.com/docs/api)
- [Medium OAuth 文档](https://docs.medium.com/docs/oauth-20)
- [RSS 订阅源格式](https://medium.com/feed/@username)
