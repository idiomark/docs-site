---
title: Tiktok
sidebar_label: Tiktok
---

# @idiomark/adapter-tiktok

TikTok 适配器，通过网页抓取进行 Idiomark（内容个性协议）数据提取。

## 概述

TikTok 没有为第三方应用提供公开 API。本适配器使用网页抓取技术从 TikTok 的网页界面提取数据，并配置了适当的请求头、速率限制和错误处理以确保可靠运行。

**注意：** 由于 TikTok 激进的速率限制和反抓取措施，本适配器应谨慎使用，并且随着 TikTok 更改其网页界面，可能需要更新。

## 功能特性

- **用户资料**：获取用户信息，包括个人简介、粉丝数、认证状态
- **视频**：提取视频内容、字幕说明和统计数据（浏览、点赞、分享、评论）
- **评论**：从视频中获取评论用于个性信号提取
- **音乐**：追踪视频中的音乐选择和声音使用
- **话题标签**：分析话题标签模式和热门内容
- **特效**：提取滤镜和特效使用模式
- **个性信号**：全面分析，包括：
  - 语音表达（表情符号使用、字幕风格、俚语）
  - 沟通（发布频率、互动程度）
  - 兴趣（音乐类型、话题标签、主题）
  - 价值观（创造力、真实性、社区参与）
  - 幽默感（表情符号模式、热点/挑战参与）
  - 行为（发布时间表、合拍/拼接频率）

## 安装

```bash
npm install @idiomark/adapter-tiktok
```

## 身份验证

TikTok 身份验证需要从浏览器获取的会话 cookie：

### 获取你的会话 Cookie

1. 在网页浏览器中登录 TikTok
2. 打开开发者工具（F12）
3. 进入 Network 标签页
4. 刷新页面
5. 找到任意发往 tiktok.com 的请求
6. 复制 `Cookie` 请求头的值

### 使用适配器

```typescript
import { TikTokAdapter, createTikTokAdapter } from '@idiomark/adapter-tiktok'

// 方法 1：使用类
const adapter = new TikTokAdapter({
  sessionCookie: 'your_session_cookie_here',
  username: 'target_username', // 可选 - 可以使用 '@username' 格式
  csrfToken: 'optional_csrf_token'
})

// 方法 2：使用工厂函数
const adapter = createTikTokAdapter('your_session_cookie', {
  username: 'target_username',
  csrfToken: 'optional_csrf_token'
})

// 身份验证
await adapter.authenticate()

// 获取数据
const result = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true
})
```

## API 参考

### TikTokAdapter

#### 构造函数

```typescript
new TikTokAdapter(auth: TikTokAuth)
```

**参数：**
- `sessionCookie`：必填。来自浏览器认证的会话 cookie
- `username`：目标用户名（不带 @）
- `apiKey`：可选。部分端点使用的 API 密钥
- `csrfToken`：可选。POST 请求使用的 CSRF 令牌

#### 方法

##### `authenticate(): Promise<boolean>`

验证身份并获取用户资料。

```typescript
const authenticated = await adapter.authenticate()
console.log(authenticated) // 成功时为 true
```

##### `fetchData(options?: FetchOptions): Promise<RawContent[]>`

获取目标用户的所有可用内容。

```typescript
const content = await adapter.fetchData({
  limit: 50,
  includeVideos: true,
  includeComments: true
})
```

##### `fetchVideos(options?: TikTokFetchOptions): Promise<TikTokVideo[]>`

获取用户资料中的视频。

```typescript
const videos = await adapter.fetchVideos({
  limit: 30
})
```

##### `fetchComments(options?: TikTokFetchOptions): Promise<TikTokComment[]>`

获取用户视频下的评论。

```typescript
const comments = await adapter.fetchComments({
  videoLimit: 5,
  commentLimit: 100
})
```

##### `getStructuredOutput(options?: TikTokFetchOptions): Promise<TikTokAdapterOutput>`

返回针对 Idiomark 个性分析优化的结构化数据。

```typescript
const output = await adapter.getStructuredOutput({
  limit: 30,
  includeVideos: true,
  includeComments: true,
  startDate: new Date('2024-01-01'),
  endDate: new Date()
})

console.log(output.personalitySignals)
```

##### `getRateLimitStats()`

返回当前的速率限制状态。

```typescript
const stats = adapter.getRateLimitStats()
console.log(stats)
// {
//   requestsMade: 15,
//   maxRequests: 30,
//   remaining: 15,
//   resetsAt: Date
// }
```

### TikTokFetchOptions

```typescript
interface TikTokFetchOptions {
  limit?: number              // 最多获取的条目数（默认：30）
  startDate?: Date            // 内容过滤的起始日期
  endDate?: Date              // 内容过滤的结束日期
  includeVideos?: boolean     // 包含视频（默认：true）
  includeComments?: boolean   // 包含评论（默认：false）
  includeReplies?: boolean    // 包含评论回复
  includeMusic?: boolean      // 包含音乐元数据
  includeHashtags?: boolean   // 包含话题标签数据
  includeEffects?: boolean     // 包含特效数据
  includeDuets?: boolean       // 包含合拍视频
  includeStitches?: boolean   // 包含拼接（stitch）视频
  videoLimit?: number         // 限制要处理的视频数
  commentLimit?: number       // 限制每个视频的评论数
  scrapeLikes?: boolean       // 尝试抓取点赞的视频
  scrapeShares?: boolean      // 尝试抓取分享的视频
}
```

## 个性信号

适配器提取以下个性信号：

### 语音表达
- **表情符号使用**：使用表情符号的频率和类型
- **常用短语**：字幕说明中重复出现的短语
- **俚语检测**：TikTok 特有的俚语模式
- **字幕风格**：分类（幽默、励志、知识型等）

### 沟通
- **发布频率**：平均每天发布条数
- **评论风格**：评论中的互动模式
- **互动程度**：与受众的整体互动情况

### 兴趣
- **音乐类型**：使用的音轨和艺人
- **话题标签模式**：最常用的话题标签
- **特效使用**：滤镜和特效偏好
- **内容主题**：内容中的主导主题

### 价值观
- **创造力评分**：基于特效使用和原创性
- **真实性评分**：基于俚语和自然语言模式
- **社区参与**：评论互动指标
- **协作程度**：合拍与拼接参与情况

### 幽默感
- **表情符号模式**：与幽默相关的表情符号使用
- **热点参与**：跟随病毒式流行趋势
- **挑战参与**：参与话题标签挑战
- **玩笑模式**：检测幽默内容模式

### 行为
- **发布时间表**：发布高峰时段和日期
- **合拍频率**：通过合拍进行协作
- **拼接频率**：回应和反应类内容
- **响应时间**：回复评论所需时间
- **特效使用**：滤镜和特效使用统计
- **规律性评分**：发布时间表的规律程度

## 速率限制

TikTok 的速率限制非常严格。适配器内置了速率限制：

- **最大请求**：每分钟 30 次（保守设置）
- **自动等待**：达到速率限制时自动等待
- **指数退避**：针对速率限制错误

### 最佳实践

1. **批量请求**：在每次会话中尽可能多地获取数据
2. **缓存结果**：将获取的数据存储在本地，避免重复请求
3. **监控限额**：使用 `getRateLimitStats()` 跟踪使用情况
4. **处理错误**：务必捕获并处理 `TikTokRateLimitError`

```typescript
try {
  const data = await adapter.fetchData({ limit: 50 })
} catch (error) {
  if (error instanceof TikTokRateLimitError) {
    console.log('Rate limited. Wait before retrying.')
    // 等待 retryAfter 指定的时长
    await new Promise(resolve => setTimeout(resolve, error.retryAfter || 60000))
  }
}
```

## 错误处理

适配器提供了特定的错误类型：

```typescript
import {
  TikTokAdapterError,
  TikTokRateLimitError,
  TikTokAuthError,
  TikTokFetchError
} from '@idiomark/adapter-tiktok'

try {
  await adapter.authenticate()
} catch (error) {
  if (error instanceof TikTokAuthError) {
    console.error('Authentication failed:', error.message)
  } else if (error instanceof TikTokRateLimitError) {
    console.error('Rate limited. Wait:', error.retryAfter)
  } else if (error instanceof TikTokFetchError) {
    console.error('Fetch failed:', error.message, error.statusCode)
  }
}
```

## 数据类型

### TikTokUser

```typescript
interface TikTokUser {
  id: string
  username: string
  displayName: string
  avatarUrl: string
  bio: string
  verified: boolean
  followerCount: number
  followingCount: number
  likesCount: number
  videoCount: number
  isPrivate: boolean
  isBusiness: boolean
}
```

### TikTokVideo

```typescript
interface TikTokVideo {
  id: string
  desc: string
  createTime: string
  author: TikTokUser
  music: TikTokMusic
  stats: TikTokVideoStats
  duration: number
  hashtags: TikTokHashtag[]
  effects: TikTokEffect[]
  duetEnabled: boolean
  stitchEnabled: boolean
}
```

### TikTokComment

```typescript
interface TikTokComment {
  id: string
  text: string
  user: TikTokUser
  createTime: string
  likes: number
  isPinned: boolean
  isReply: boolean
  replies?: TikTokComment[]
}
```

## 用法示例

### 基本资料分析

```typescript
import { TikTokAdapter } from '@idiomark/adapter-tiktok'

const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'example_user'
})

await adapter.authenticate()
const result = await adapter.getStructuredOutput({
  limit: 50,
  includeVideos: true,
  includeComments: true
})

console.log('Personality Signals:', result.personalitySignals)
console.log('Metadata:', result.metadata)
```

### 热点趋势分析

```typescript
const adapter = new TikTokAdapter({
  sessionCookie: process.env.TIKTOK_SESSION_COOKIE,
  username: 'trending_creator'
})

const { personalitySignals } = await adapter.getStructuredOutput({
  limit: 100
})

// 分析热点参与情况
console.log('Trend Participation:', personalitySignals.humor.trendParticipation)
console.log('Challenge Participation:', personalitySignals.humor.challengeParticipation)
console.log('Top Hashtags:', personalitySignals.interests.hashtags)
```

### 音乐偏好分析

```typescript
const { personalitySignals } = await adapter.getStructuredOutput()

// 分析音乐选择
console.log('Music Genres:', personalitySignals.interests.musicGenres)

// 与发布风格关联
console.log('Caption Style:', personalitySignals.voice.captionStyle)
console.log('Posting Schedule:', personalitySignals.behavior.postingSchedule)
```

## 限制

1. **无官方 API**：依赖网页抓取，如果 TikTok 更改其界面可能会失效
2. **速率限制**：激进的速率限制要求谨慎使用
3. **身份验证**：会话 cookie 会过期，需要刷新
4. **私密账号**：无法访问你未关注账号的私密内容
5. **历史数据**：对较旧内容的访问受限

## 参与贡献

为本适配器做贡献时：

1. **保守测试**：使用贴近真实的速率限制
2. **记录变更**：为新功能更新 README
3. **处理错误**：始终实现适当的错误处理
4. **尊重隐私**：不要暴露用户凭据

## 法律声明

本适配器仅供教育和研究用途。用户需自行负责：
- 遵守 TikTok 的服务条款
- 尊重用户隐私和版权
- 以合乎道德和法律的方式使用数据
- 为数据收集获得必要的许可

## 许可证

BUSL 1.1

## 支持

如有问题和疑问：
- GitHub Issues：[idiomark](https://github.com/idiomark/idiomarkengine)
- 文档：参见 `/packages/adapters/tiktok/docs`

## 更新日志

### v1.0.0
- 首次发布
- 网页抓取实现
- 资料、视频和评论获取
- 个性信号提取
- 速率限制与错误处理
